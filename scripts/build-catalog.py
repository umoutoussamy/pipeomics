"""Turn the tool database (SQLite) into the compressed files the site reads.

Usage: python3 scripts/build-catalog.py path/to/pipeomics-tools.sqlite

Writes data/catalog/index.json.gz (one short row per tool, best documented first)
and data/catalog/records/<shard>.json.gz (the full records, see shardOf in src/lib/full-catalog.ts).
Nothing is guessed here: a field the sources do not give stays empty and is listed in "missing".
data/official-facts.json is applied last: facts read in the official documentation, each with its source,
and corrections of imported values that were wrong.
"""
import collections, gzip, json, os, re, shutil, sqlite3, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "data", "catalog")
SHARDS = 256

# Tools that already have a hand-checked page (src/lib/data/tools.ts), by id in the database.
CURATED = set(re.findall(r'^    id: "([^"]+)"', open(os.path.join(ROOT, "src/lib/data/tools.ts")).read(), re.M))
CURATED_ALIAS = {"hmmer3": "hmmer"}

SITE_FORMATS = {
    "FASTA": "fasta", "FASTQ": "fastq", "FASTQ-sanger": "fastq", "FASTQ-illumina": "fastq", "SAM": "sam", "BAM": "bam",
    "CRAM": "cram", "VCF": "vcf", "BCF": "bcf", "BED": "bed", "GFF3": "gff3", "GTF": "gtf", "bedGraph": "bedgraph",
    "bigWig": "bigwig", "TSV": "tsv", "HTML": "html", "newick": "newick", "PDB": "pdb", "mmCIF": "mmcif",
    "GenBank format": "genbank", "PAF": "paf",
}
DATA_TYPES = {
    "DNA": r"\bDNA\b|genom|GWAS|sequence assembly|genetic variation|ChIP-seq|exome|epigen",
    "RNA": r"\bRNA\b|transcript|gene expression",
    "Proteins": r"protein|proteom|enzyme",
    "Metagenomics": r"metagenom|microbial ecology|microbiome",
    "Structure": r"structure prediction|protein structure|structural biology|molecular dynamics|protein fold|structure analysis",
}
WARNINGS = {
    "article retracted": "A published article about this tool was retracted.",
    "declared legacy on bio.tools": "bio.tools lists this tool as legacy.",
    "package not rebuilt for 5 years": "Its Bioconda package has not been rebuilt for more than 5 years.",
    "superseded by HISAT2 (manual rule)": "Superseded by HISAT2.",
}


def split(s):
    return [x for x in (s or "").split("; ") if x]


def uniq(xs):
    return list(dict.fromkeys(xs))


def web(u):
    return u if u and re.match(r"https?://", u) else None


def short(s, n=170):
    s = (s or "").strip()
    return s if len(s) <= n else s[: n - 1].rsplit(" ", 1)[0].rstrip(",;:.") + "…"


def shard_of(tool_id):
    h = 0
    for b in tool_id.encode():
        h = (h * 31 + b) & 0xFFFFFFFF
    return h % SHARDS


def compact(d):
    return {k: v for k, v in d.items() if v not in (None, "", [], False)}


def main(path):
    db = sqlite3.connect(path)
    db.row_factory = sqlite3.Row
    pubs, twins = collections.defaultdict(list), collections.defaultdict(list)
    for p in db.execute("select * from publications order by citations desc"):
        if p["doi"] or p["pmid"]:
            pubs[p["tool_id"]].append(compact({"doi": p["doi"], "pmid": p["pmid"], "title": p["title"], "journal": p["journal"], "year": (p["date"] or "")[:4], "preprint": bool(p["is_preprint"])}))
    by_package = {r["conda_package"]: r["id"] for r in db.execute("select id, conda_package from tools where source = 'Bioconda'")}
    for r in db.execute("select * from possible_duplicates"):
        other = by_package.get(r["conda_package"])
        if other and other != r["tool_id"]:
            twins[other].append(r["tool_id"])
            twins[r["tool_id"]].append(other)

    # Records proven to describe the same tool are merged: the kept one inherits what it lacks.
    rows = {r["id"]: dict(r) for r in db.execute("select * from tools")}
    for d in db.execute("select drop_id, keep_id from duplicates"):
        dropped, keep = rows.pop(d["drop_id"]), d["keep_id"]
        if keep not in rows:
            continue
        kept = rows[keep]
        if dropped["conda_package"] and not kept["conda_package"]:
            for k in ("conda_package", "conda_version", "license_bioconda", "reliability_issue"):
                kept[k] = dropped[k] or kept[k]
            kept["license"] = dropped["license"] or kept["license"]
            kept["source"] = "bio.tools+Bioconda"
        for k in ("license", "input_formats", "output_formats", "homepage", "languages", "topics", "operations"):
            kept[k] = kept[k] or dropped[k]
        have = {p.get("doi") for p in pubs[keep]}
        pubs[keep] += [p for p in pubs[d["drop_id"]] if p.get("doi") not in have]

    records, seen = [], set()
    curated_pubs = {}
    for t in rows.values():
        cid = CURATED_ALIAS.get(t["id"], t["id"])
        if cid in CURATED:
            curated_pubs[cid] = pubs[t["id"]][:5]
            continue
        issue = split(t["reliability_issue"])
        missing = []
        if not t["conda_package"]: missing.append("install")
        if not t["license"] or re.fullmatch(r"other|custom|unknown|see.*|file.*|none|not licensed", t["license"].strip(), re.I): missing.append("license")
        if not t["input_formats"]: missing.append("input")
        if not t["output_formats"]: missing.append("output")
        if not pubs[t["id"]]: missing.append("article")
        fm = lambda s: uniq(SITE_FORMATS.get(x, x) for x in split(s))
        topics = split(t["topics"])
        records.append(compact({
            "id": t["id"], "name": t["name"], "description": t["description"], "homepage": web(t["homepage"]),
            "license": None if "license" in missing else t["license"],
            "licenseNote": f"bio.tools says {t['license_biotools']}, Bioconda says {t['license_bioconda']}" if t["license_conflict"] else None,
            "languages": split(t["languages"]), "kinds": split(t["tool_types"]), "topics": topics, "operations": uniq(split(t["operations"])),
            "dataTypes": [k for k, rx in DATA_TYPES.items() if re.search(rx, "; ".join(topics), re.I)],
            "conda": t["conda_package"], "version": t["conda_version"], "inputs": fm(t["input_formats"]), "outputs": fm(t["output_formats"]),
            "pubs": pubs[t["id"]][:5], "citations": t["max_citations"], "warnings": [WARNINGS[i] for i in issue if i in WARNINGS],
            "missing": missing, "sameName": sorted(x for x in set(twins[t["id"]]) if x in rows)[:5], "origin": t["source"], "sourceUrl": t["source_url"],
        }))
        seen.add(t["id"])

    for c in db.execute("select * from publication_candidates where confidence = 'high' order by citations desc"):
        base = re.sub(r"[^a-z0-9._-]+", "-", c["name"].lower()).strip("-.") or "tool"
        cid, n = base, 2
        while cid in seen or cid in CURATED:
            cid, n = f"{base}-{n}", n + 1
        seen.add(cid)
        records.append(compact({
            "id": cid, "name": c["name"], "description": c["title"], "homepage": web(c["code_url"]),
            "pubs": [compact({"doi": c["doi"], "pmid": c["pmid"], "title": c["title"], "journal": c["venue"], "year": (c["date"] or "")[:4], "preprint": c["source"] == "Preprint"})],
            "citations": c["citations"], "warnings": [WARNINGS[c["reliability_issue"]]] if c["reliability_issue"] else [],
            "missing": ["install", "license", "input", "output"], "origin": "Publication",
            "sourceUrl": f"https://doi.org/{c['doi']}" if c["doi"] else f"https://pubmed.ncbi.nlm.nih.gov/{c['pmid']}/",
        }))

    apply_official({r["id"]: r for r in records}, {r["conda_package"]: r for r in rows.values() if r["conda_package"]})
    records = [compact(r) for r in records]

    # Best documented first; a warning always ranks below the same tool without one.
    records.sort(key=lambda r: (bool(r.get("warnings")), len(r.get("missing", [])), -r.get("citations", 0), r["name"].lower()))
    index = [compact({
        "id": r["id"], "name": r["name"], "summary": short(r.get("description")), "dataTypes": r.get("dataTypes"), "inputs": r.get("inputs"),
        "outputs": r.get("outputs"), "languages": r.get("languages"), "license": r.get("license"), "missing": r.get("missing"),
        "warn": bool(r.get("warnings")), "origin": r["origin"], "topics": (r.get("operations", []) + r.get("topics", []))[:6],
    }) for r in records]

    shutil.rmtree(OUT, ignore_errors=True)
    os.makedirs(os.path.join(OUT, "records"))
    dump("index.json.gz", index)
    dump("curated-articles.json.gz", curated_pubs)
    shards = collections.defaultdict(dict)
    for r in records:
        shards[shard_of(r["id"])][r["id"]] = r
    for i in range(SHARDS):
        dump(f"records/{i}.json.gz", shards[i])
    n = collections.Counter(len(r.get("missing", [])) for r in records)
    print(f"{len(records)} records, {n[0]} complete, {sum(bool(r.get('warnings')) for r in records)} with a warning; missing fields: {sorted(n.items())}")


def apply_official(records, packages):
    """Official documentation wins over the imported values. An unknown id stops the build.

    Tools that have since entered the builder have a hand-checked page, which replaces their record.
    """
    official = json.load(open(os.path.join(ROOT, "data", "official-facts.json")))
    for tid, fix in official["fixes"].items():
        if tid in CURATED:
            continue
        r = records[tid]
        for k in ("homepage", "description"):
            r[k] = fix.get(k) or r.get(k)
        if "warning" in fix:
            r["warnings"] = r.get("warnings", []) + [fix["warning"]]
        if fix.get("dropPackage"):
            # The imported package belongs to another program: its version and license go too.
            r["conda"] = r["version"] = r["license"] = None
            r["origin"] = "bio.tools"
            r["missing"] = ["install", "license"] + r.get("missing", [])
        if "dropFormats" in fix:
            for k in ("inputs", "outputs"):
                r[k] = [f for f in r.get(k, []) if f not in fix["dropFormats"]]
        if "dropPubs" in fix:
            # The citation count came from the article of another tool.
            r["pubs"] = [p for p in r["pubs"] if p.get("doi") not in fix["dropPubs"]]
            r["citations"] = None
            if not r["pubs"]:
                r["missing"] = r.get("missing", []) + ["article"]
    for tid, facts in official["records"].items():
        if tid in CURATED:
            continue
        r = records[tid]
        for field, fact in facts.items():
            if field == "install":
                stale = WARNINGS["package not rebuilt for 5 years"]
                if r.get("conda"):
                    # The imported package was the wrong one: what we said about it goes too.
                    r["warnings"] = [w for w in r.get("warnings", []) if w != stale]
                    if not fact.get("conda"):
                        r["origin"] = "bio.tools"
                r["conda"], r["installText"] = fact.get("conda"), fact.get("text")
                r["condaForge"] = fact.get("channel") == "conda-forge"
                package = {} if r["condaForge"] else packages.get(r["conda"], {})
                r["version"] = package.get("conda_version")
                if "package not rebuilt for 5 years" in split(package.get("reliability_issue")):
                    r["warnings"] = uniq(r.get("warnings", []) + [stale])
            elif field == "license":
                r["license"], r["licenseNote"] = fact["text"], None
            else:
                r[field + "s"] = uniq(fact["formats"])
        r["missing"] = [m for m in r.get("missing", []) if m not in facts]
        r["sources"] = {f: compact({"url": x["url"], "note": x.get("note")}) for f, x in facts.items()}
        r["checkedOn"] = official["checkedOn"]


def dump(name, data):
    raw = json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode()
    with open(os.path.join(OUT, name), "wb") as f:
        f.write(gzip.compress(raw, 9, mtime=0))


main(sys.argv[1])
