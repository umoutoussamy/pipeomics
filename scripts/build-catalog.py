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
}
# "Structure" (3D shape of proteins, nucleic acids and their ligands). The topics given by the sources are not enough: sequence
# aligners are often filed under "Nucleic acid structure analysis", and OpenMM or ChimeraX under other topics. So a tool needs
# two different signs among its topics, its operations, its description and its file formats (see is_structure).
STRUCTURE_TOPICS = (
    r"structure prediction|protein structure|structural biology|structural genomics|molecular dynamics|biomolecular simulation|"
    r"molecular modelling|protein fold|structure analysis|structural motifs|structural domains|secondary structure|tertiary structure|"
    r"RNA structure|nucleic acid folding|X-ray|crystallograph|electron microscopy|\bNMR\b|electron tomography|structure determination"
)
STRUCTURE_OPERATIONS = (
    r"molecular dynamics|docking|"
    r"structure (visuali[sz]ation|prediction|analysis|comparison|validation|classification|clustering|alignment|assignment|database search|editing)|"
    r"structural similarity search|(protein|backbone|side chain|loop|homology) modelling|model (validation|refinement)|"
    r"molecular (surface|replacement)|protein fold recognition|protein folding|forcefield|residue (contact|distance)|protein geometry|"
    r"secondary structure|virtual ligand|ligand-binding|protein threading|protein design|crystalli"
)
STRUCTURE_WORDS = (
    r""
    r"(protein|RNA|nucleic acid|macromolecul\w+|tertiary|quaternary|secondary|molecular|crystal|complex|antibody|loop|3-?d|three-dimensional|atomic|NMR|PDB|peptide|native|domain|enzyme|backbone|biomolecular|membrane)[ -]+(\w+[ -]+)?(structur|fold|conformation)|"
    r"structure[- ]based|structural (bioinformatics|biology|alignment|similarity|model)|"
    r"structures? of (\w+ )?(protein|RNA|macromolec|biomolec|nucleic)|tertiary|\bdock(ing)?\b|"
    r"molecular (dynamics|simulation|modell?ing|graphics|visuali[sz]ation|replacement)|crystallograph|X-ray diffraction|"
    r"diffraction data|cryo-?(em|et|electron)|\bPDB\b|protein data bank|homology model|comparative model|force ?field|"
    r"protein (design|model|folding|stability|complex|structure|flexibility|dynamics)|macromolecul|conformer|conformational|normal mode|"
    r"biomolec|RNA folding|binding (site|pocket|affinit)|pockets?\b|virtual screening|ligand|side[- ]chain|residue contact|contact map|"
    r"protein-protein interface|electron density|single[- ]particle|cryo-microscopy|C-alphas?\b|alpha-carbon|lipid[- ]bilayer|effects? of (\w+ ){0,3}mutations? (on|in) (\w+[- ]){0,2}proteins?\b|NMR (struct|relax|assign)|chemical shift|coarse-grained|"
    r"molecular mechanics|\bGROMACS|\bAMBER\b|\bRosetta|AlphaFold|3-?d (model|coordinat|protein|RNA)|thermodynamic stability|"
    r"transmembrane (topology|heli)|intrinsically disordered|disordered (region|protein)|\bChimera\b|PyMOL|in silico mutagenesis|"
    r"coiled[- ]coil"
)
STRUCTURE_FORMATS = {"pdb", "mmcif", "mol2", "PDBQT", "PQR", "DCD", "XTC", "TRR", "Gromacs XTC", "MTZ", "MRC map", "NMR-STAR", "Tertiary structure format"}
# Words about RNA-protein binding along the genome, chromatin or metabolites: "binding site" or "folding" then mean something else.
NOT_STRUCTURE = r"circRNA|structural varia|CLIP-seq|PAR-CLIP|ChIP|Hi-C|metabolomic|chromatin"
# Words that leave no doubt count on their own: many records from Bioconda and publications have no topic at all.
STRUCTURE_WORDS_ALONE = (
    r"macromolecular (model|structure)|molecular modell?ing (suite|software)|AutoDock|structure-aware|local distance difference|"
    r"protein[- ](structures?|sequence design|ligand (dock|interaction)|design|fold(ing)?\b)|"
    r"(RNA|macromolecular|crystal|tertiary|quaternary|protein complex|antibody|3-?d|three-dimensional) (3-?d )?structures?\b.*(predict|protein|refine|determin)|"
    r"\bdocking\b|molecular dynamics|molecular (graphics|replacement)|crystallograph|cryo-?(em\b|et\b|electron)|protein data bank|"
    r"\bPDB\b|homology model|biomolecular simulation|virtual screening|structure-based drug|force ?fields?\b|normal mode|binding pocket|"
    r"AlphaFold"
)
NOT_STRUCTURE_ALONE = r"genome structure|population structure|metabolom|text mining"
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


def is_structure(r):
    """Whether a finished record is about 3D structures. Run last, once the official formats are in."""
    titles = [p.get("title", "") for p in r.get("pubs", [])[:3]]
    text = " ".join([r["name"], r.get("description") or "", *titles])
    topics = [t for t in r.get("topics", []) if re.search(STRUCTURE_TOPICS, t, re.I)]
    other_field = re.search(NOT_STRUCTURE, text, re.I)
    # An article title counts only when there is no topic to tell what the tool is about.
    alone = " ".join([r["name"], r.get("description") or ""] + ([] if r.get("topics") else titles[:1]))
    if re.search(STRUCTURE_WORDS_ALONE, alone, re.I) and not other_field and not re.search(NOT_STRUCTURE_ALONE, alone, re.I):
        return True
    signs = [
        topics,
        re.search(STRUCTURE_OPERATIONS, "; ".join(r.get("operations", [])), re.I),
        re.search(STRUCTURE_WORDS, text, re.I) and not other_field,
        any(f.lower() in {x.lower() for x in STRUCTURE_FORMATS} for f in r.get("inputs", []) + r.get("outputs", [])),
    ]
    return sum(map(bool, signs)) >= 2 or len(topics) >= 3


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

    records += added_records(seen)
    apply_official({r["id"]: r for r in records}, {r["conda_package"]: r for r in rows.values() if r["conda_package"]})
    # Structure tools that the rules miss, found while reading their documentation.
    by_hand = read_official()["structure"]
    for r in records:
        if r["id"] in by_hand or is_structure(r):
            r["dataTypes"] = r.get("dataTypes", []) + ["Structure"]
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


def read_official():
    return json.load(open(os.path.join(ROOT, "data", "official-facts.json")))


def added_records(seen):
    """Well-known tools that none of the sources lists. An id that the sources already give stops the build."""
    records = []
    for tid, tool in read_official()["added"].items():
        if tid in CURATED:
            continue
        if tid in seen:
            raise SystemExit(f"{tid} is already in the catalog: complete its record instead of adding it.")
        records.append({
            "id": tid, **{k: tool.get(k) for k in ("name", "description", "homepage", "kinds", "topics", "operations", "languages", "citations")},
            "dataTypes": [k for k, rx in DATA_TYPES.items() if re.search(rx, "; ".join(tool["topics"]), re.I)],
            "pubs": [tool["article"]] if "article" in tool else [],
            "missing": ["install", "license", "input", "output"] + ([] if "article" in tool else ["article"]),
            "origin": "PipeOmics", "sourceUrl": tool["homepage"],
        })
    return records


def apply_official(records, packages):
    """Official documentation wins over the imported values. An unknown id stops the build.

    Tools that have since entered the builder have a hand-checked page, which replaces their record.
    """
    official = read_official()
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
    for tid, article in official["articles"].items():
        if tid not in CURATED:
            r = records[tid]
            r["pubs"] = r.get("pubs", []) + [article]
            r["missing"] = [m for m in r.get("missing", []) if m != "article"]
    for tid, facts in official["records"].items():
        if tid in CURATED:
            continue
        r = records[tid]
        # Each record keeps the day it was read. The first lots share one date.
        r["checkedOn"] = facts.pop("checkedOn", official["checkedOn"])
        for field, fact in facts.items():
            if field == "install":
                stale = WARNINGS["package not rebuilt for 5 years"]
                if r.get("conda"):
                    # The imported package was the wrong one: what we said about it goes too.
                    r["warnings"] = [w for w in r.get("warnings", []) if w != stale]
                    if not fact.get("conda") and r["origin"] != "PipeOmics":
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


def dump(name, data):
    raw = json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode()
    with open(os.path.join(OUT, name), "wb") as f:
        f.write(gzip.compress(raw, 9, mtime=0))


main(sys.argv[1])
