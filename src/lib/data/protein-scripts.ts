/** Scripts of the mass spectrometry tools. They pass on two tables: the identified spectra, then the peptides measured in each sample, in the layout of MSstats. */

export const SAGE_SCRIPT = String.raw`# Usage: python run_sage.py <samples.tsv> <proteins.fasta> <peptides.tsv> <precursor tolerance> <fragment tolerance> <missed cleavages>
# samples.tsv has one line per sample and the columns: sample, condition, file (its spectra, in mzML). The tolerances are in ppm.
# Sage searches all the samples together, then measures each peptide in each sample, even where it was not identified.
# Writes sage_out (everything Sage found) and the table of peptides, in the layout that MSstats reads.
import csv
import json
import os
import re
import subprocess
import sys

sheet, fasta, output = sys.argv[1:4]
precursor, fragment, missed = float(sys.argv[4]), float(sys.argv[5]), int(sys.argv[6])
with open(sheet, newline="") as f:
    samples = list(csv.DictReader(f, delimiter="\t"))

# The gene of each protein, as UniProt writes it (GN=...): the later steps know the genes by their name.
names = {}
with open(fasta) as f:
    for line in f:
        if line.startswith(">"):
            key, _, title = line[1:].strip().partition(" ")
            accession = key.split("|")[1] if key.count("|") == 2 else key
            gene = re.search(r"\bGN=(\S+)", title)
            names[key] = (accession, gene.group(1) if gene else accession)

# Sage names its columns after the files: each sample gets a link with its own name.
os.makedirs("sage_in", exist_ok=True)
links = {}
for s in samples:
    link = os.path.join("sage_in", s["sample"] + ".mzML")
    if os.path.lexists(link):
        os.remove(link)
    os.symlink(os.path.abspath(s["file"]), link)
    links[os.path.basename(link)] = s

settings = {
    "database": {
        "fasta": fasta,
        "decoy_tag": "rev_",
        "generate_decoys": True,
        "enzyme": {"cleave_at": "KR", "restrict": "P", "missed_cleavages": missed, "min_len": 7, "max_len": 50},
        "static_mods": {"C": 57.021464},  # carbamidomethylation
        "variable_mods": {"M": [15.994915], "[": [42.010565]},  # oxidation, acetylation of the start of the protein
        "max_variable_mods": 2,
    },
    "precursor_tol": {"ppm": [-precursor, precursor]},
    "fragment_tol": {"ppm": [-fragment, fragment]},
    "isotope_errors": [0, 1],
    "deisotope": True,
    "quant": {"lfq": True},
    "output_directory": "sage_out",
    "mzml_paths": [os.path.join("sage_in", name) for name in links],
}
with open("sage.json", "w") as f:
    json.dump(settings, f, indent=2)
# One file at a time: a file takes several GB of memory.
subprocess.run(["sage", "--batch-size", "1", "--disable-telemetry-i-dont-want-to-improve-sage", "sage.json"], check=True)

# At most 1 % of errors, on the spectra, on the peptides and on the proteins.
identified, proteins = {name: 0 for name in links}, set()
with open("sage_out/results.sage.tsv", newline="") as f:
    for row in csv.DictReader(f, delimiter="\t"):
        if row["label"] == "1" and float(row["spectrum_q"]) <= 0.01:
            identified[os.path.basename(row["filename"])] += 1
            if float(row["peptide_q"]) <= 0.01 and float(row["protein_q"]) <= 0.01:
                proteins.add(row["proteins"])

columns = ["ProteinName", "PeptideSequence", "PrecursorCharge", "FragmentIon", "ProductCharge", "IsotopeLabelType", "Condition", "BioReplicate", "Run", "Intensity", "Gene"]
kept, shared, measured = 0, 0, set()
with open("sage_out/lfq.tsv", newline="") as f, open(output, "w", newline="") as out:
    write = csv.writer(out, delimiter="\t", lineterminator="\n").writerow
    write(columns)
    for row in csv.DictReader(f, delimiter="\t"):
        protein = row["proteins"]
        if float(row["q_value"]) > 0.01 or protein.startswith("rev_") or protein not in proteins:
            continue
        # A peptide that several proteins share cannot tell which one changed.
        if ";" in protein:
            shared += 1
            continue
        kept += 1
        measured.add(protein)
        accession, gene = names.get(protein, (protein, protein))
        for name, s in links.items():
            value = float(row[name])
            write([accession, row["peptide"], 0, "NA", "NA", "L", s["condition"], s["sample"], s["sample"], value if value > 0 else "NA", gene])
for name, n in identified.items():
    print(links[name]["sample"], "spectra identified:", n, file=sys.stderr)
print(kept, "peptides of", len(measured), "proteins measured;", shared, "peptides shared by several proteins left out.", file=sys.stderr)
if not kept:
    sys.exit("No peptide passed. Check that the proteins are those of the species, and the tolerances.")
`;

export const MSSTATS_SCRIPT = String.raw`# Usage: Rscript run_msstats.R <peptides.tsv>
# peptides.tsv has one line per peptide and per sample, in the layout of MSstats.
# The condition of the first sample is the reference: a positive log2FoldChange means "higher than in the reference".
# Writes msstats_out/proteins_compared.tsv and msstats_out/protein_abundance.tsv (one column per sample, on a log2 scale).
suppressPackageStartupMessages(library(MSstats))
args <- commandArgs(trailingOnly = TRUE)
dir.create("msstats_out", showWarnings = FALSE)
peptides <- read.delim(args[1], colClasses = c(Condition = "character", BioReplicate = "character", Run = "character"))
conditions <- unique(peptides$Condition)
gene_of <- if (is.null(peptides$Gene)) identity else {
  genes <- peptides$Gene[!duplicated(peptides$ProteinName)]
  names(genes) <- unique(peptides$ProteinName)
  function(protein) unname(genes[protein])
}
peptides$Gene <- NULL
if (length(conditions) != 2) stop("This step compares two conditions, and the table holds ", length(conditions), ".")

# Brings the samples to the same scale, then sums up the peptides of each protein. A missing value is taken as too low to be seen.
# (MSstats draws progress bars that would fill the log: they are not kept.)
invisible(capture.output(data <- dataProcess(peptides, logTrans = 2, normalization = "equalizeMedians", summaryMethod = "TMP",
  censoredInt = "NA", MBimpute = TRUE, use_log_file = FALSE, verbose = FALSE)))
contrast <- matrix(ifelse(levels(data$ProteinLevelData$GROUP) == conditions[2], 1, -1), nrow = 1,
  dimnames = list(paste(conditions[2], "vs", conditions[1]), levels(data$ProteinLevelData$GROUP)))
invisible(capture.output(test <- groupComparison(contrast, data, use_log_file = FALSE, verbose = FALSE)$ComparisonResult))

# A protein seen in one condition only has no ratio: it is listed at the end, with the reason.
result <- data.frame(gene = gene_of(as.character(test$Protein)), protein = as.character(test$Protein), log2FoldChange = test$log2FC, lfcSE = test$SE,
  pvalue = test$pvalue, padj = test$adj.pvalue, note = ifelse(is.na(test$issue), "", test$issue))
only <- is.infinite(result$log2FoldChange)
result$note[only] <- paste("seen only in", ifelse(result$log2FoldChange[only] > 0, conditions[2], conditions[1]))
result[only, c("log2FoldChange", "pvalue", "padj")] <- NA
result <- result[order(result$padj, result$pvalue), ]
write.table(result, "msstats_out/proteins_compared.tsv", sep = "\t", quote = FALSE, row.names = FALSE)

levels_long <- data$ProteinLevelData
samples <- unique(peptides$Run)
abundance <- with(levels_long, tapply(LogIntensities, list(as.character(Protein), as.character(originalRUN)), mean))[, samples]
write.table(data.frame(protein = rownames(abundance), abundance, check.names = FALSE), "msstats_out/protein_abundance.tsv",
  sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(result$padj < 0.05, na.rm = TRUE), " of ", sum(!is.na(result$padj)), " proteins differ between ",
  conditions[2], " and ", conditions[1], " (adjusted p < 0.05); ", sum(only), " seen in one condition only.")
`;

export const DEQMS_SCRIPT = String.raw`# Usage: Rscript run_deqms.R <peptides.tsv>
# peptides.tsv has one line per peptide and per sample, in the layout of MSstats.
# The condition of the first sample is the reference: a positive log2FoldChange means "higher than in the reference".
# Writes deqms_out/proteins_compared.tsv and deqms_out/protein_abundance.tsv (one column per sample, on a log2 scale).
suppressPackageStartupMessages(library(DEqMS))
args <- commandArgs(trailingOnly = TRUE)
dir.create("deqms_out", showWarnings = FALSE)
long <- read.delim(args[1], colClasses = c(Condition = "character", Run = "character"))
samples <- unique(long[c("Run", "Condition")])
conditions <- unique(samples$Condition)
if (length(conditions) != 2) stop("This step compares two conditions, and the table holds ", length(conditions), ".")
group <- factor(samples$Condition, levels = conditions)

# One line per peptide, one column per sample, on a log2 scale, with the same median in every sample.
long$feature <- paste(long$ProteinName, long$PeptideSequence, long$PrecursorCharge, long$FragmentIon, long$ProductCharge, sep = "\t")
peptides <- log2(tapply(long$Intensity, list(long$feature, long$Run), sum))[, samples$Run]
peptides <- peptides[rowSums(!is.na(peptides)) > 0, ]
medians <- apply(peptides, 2, median, na.rm = TRUE)
peptides <- sweep(peptides, 2, medians - mean(medians))

# The peptides of a protein are summed up by a median polish, which a stray peptide does not move.
polish <- function(x) {
  if (nrow(x) == 1) return(x[1, ])
  fit <- suppressWarnings(medpolish(x, na.rm = TRUE, trace.iter = FALSE, maxiter = 50))
  ifelse(colSums(!is.na(x)) > 0, fit$overall + fit$col, NA)
}
rows <- split(seq_len(nrow(peptides)), sub("\t.*", "", rownames(peptides)))
abundance <- t(vapply(rows, function(i) polish(peptides[i, , drop = FALSE]), numeric(ncol(peptides))))
colnames(abundance) <- samples$Run
write.table(data.frame(protein = rownames(abundance), abundance, check.names = FALSE), "deqms_out/protein_abundance.tsv",
  sep = "\t", quote = FALSE, row.names = FALSE)

# A protein needs two values in each condition to be compared.
enough <- apply(abundance, 1, function(x) all(tapply(!is.na(x), group, sum) >= 2))
if (!any(enough)) stop("No protein was measured twice in each condition.")
fit <- lmFit(abundance[enough, ], model.matrix(~group))
# With few samples, the values of a protein can fit exactly: its spread, 0, would stop the next step.
exact <- !is.finite(fit$sigma) | fit$sigma < 1e-8
fit$sigma[exact] <- min(fit$sigma[!exact])
fit <- eBayes(fit)
# DEqMS trusts a protein more when many peptides measured it.
fit$count <- lengths(rows)[rownames(fit$coefficients)]
fit <- spectraCounteBayes(fit)
test <- outputResult(fit, coef_col = 2)
genes <- if (is.null(long$Gene)) rownames(test) else long$Gene[match(rownames(test), long$ProteinName)]
result <- data.frame(gene = genes, protein = rownames(test), log2FoldChange = test$logFC, pvalue = test$sca.P.Value, padj = test$sca.adj.pval, peptides = test$count)
write.table(result[order(result$padj, result$pvalue), ], "deqms_out/proteins_compared.tsv", sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(result$padj < 0.05), " of ", nrow(result), " proteins differ between ", conditions[2], " and ", conditions[1],
  " (adjusted p < 0.05); ", sum(!enough), " measured too rarely to be compared.")
`;

export const COMET_SCRIPT = String.raw`# Usage: python run_comet.py <samples.tsv> <proteins.fasta> <spectra.tsv> <precursor tolerance> <fragment tolerance> <missed cleavages>
# samples.tsv has one line per sample and the columns: sample, condition, file (its spectra, in mzML).
# The precursor tolerance is in ppm; the fragment tolerance is in ppm too, and is turned into the bins of Comet at m/z 500.
# Writes one line per spectrum: the best peptide, its score, and the share of errors above that score (q_value).
# The lines of the decoys, false sequences that serve to count the errors, stay in the table: later steps need them.
import csv
import os
import re
import subprocess
import sys

sheet, fasta, output = sys.argv[1:4]
precursor, fragment, missed = float(sys.argv[4]), float(sys.argv[5]), int(sys.argv[6])
with open(sheet, newline="") as f:
    samples = list(csv.DictReader(f, delimiter="\t"))
os.makedirs("comet_in", exist_ok=True)

# The proteins, then the same ones reversed: a match to a reversed protein is an error.
names, sequences = {}, []
with open(fasta) as f:
    for line in f:
        line = line.strip()
        if line.startswith(">"):
            key, _, title = line[1:].partition(" ")
            gene = re.search(r"\bGN=(\S+)", title)
            accession = key.split("|")[1] if key.count("|") == 2 else key
            names[key] = (accession, gene.group(1) if gene else accession)
            sequences.append((key, []))
        elif line:
            sequences[-1][1].append(line)
with open("comet_in/proteins.fasta", "w") as f:
    for key, parts in sequences:
        f.write(">" + key + "\n" + "".join(parts) + "\n")
    for key, parts in sequences:
        f.write(">rev_" + key + "\n" + "".join(parts)[::-1] + "\n")

# Comet writes a file with all its settings; only those that matter here are changed.
subprocess.run(["comet", "-p"], check=True, cwd="comet_in", stdout=subprocess.DEVNULL)
bins = max(0.01, round(2 * fragment * 500 / 1e6, 3))
wanted = {
    "database_name": "proteins.fasta", "decoy_search": 0, "decoy_prefix": "rev_",
    "peptide_mass_tolerance_upper": precursor, "peptide_mass_tolerance_lower": -precursor, "peptide_mass_units": 2, "isotope_error": 1,
    "allowed_missed_cleavage": missed, "peptide_length_range": "7 50", "max_variable_mods_in_peptide": 2,
    "variable_mod01": "15.994915 M 0 2 -1 0 0 0.0",  # oxidation
    "variable_mod02": "42.010565 n 0 1 0 0 0 0.0",  # acetylation of the start of the protein
    "add_C_cysteine": 57.021464,  # carbamidomethylation
    "fragment_bin_tol": bins, "fragment_bin_offset": 0.0, "num_output_lines": 1,
    "output_pepxmlfile": 0, "output_txtfile": 1, "output_percolatorfile": 1,
}
with open("comet_in/comet.params.new") as f:
    lines = f.read().split("\n")
for i, line in enumerate(lines):
    name = line.split("=")[0].strip()
    if name in wanted and not line.startswith("#"):
        lines[i] = name + " = " + str(wanted[name])
with open("comet_in/comet.params", "w") as f:
    f.write("\n".join(lines))
# The index of the fragments keeps the memory low: about 1.5 GB instead of more than 10.
subprocess.run(["comet", "-Pcomet.params", "-i"], check=True, cwd="comet_in")

PROTON = 1.00727646688  # Comet gives the masses with one proton, the later steps want them without
MASS = {"15.9949": "Oxidation", "42.0106": "Acetyl", "57.0215": "Carbamidomethyl"}


def proforma(text):
    """R.n[42.0106]AM[15.9949]CK.L becomes [Acetyl]-AM[Oxidation]C[Carbamidomethyl]K, the common way to write peptides."""
    text = text[2:-2]
    start = ""
    if text.startswith("n["):
        start, text = "[Acetyl]-", text[text.index("]") + 1:]
    text = re.sub(r"\[([\d.]+)\]", lambda m: "[" + MASS.get(m.group(1), "+" + m.group(1)) + "]", text)
    return start + re.sub(r"C(?!\[)", "C[Carbamidomethyl]", text)


rows, features = [], []
for s in samples:
    link = os.path.join("comet_in", s["sample"] + ".mzML")
    if os.path.lexists(link):
        os.remove(link)
    os.symlink(os.path.abspath(s["file"]), link)
    subprocess.run(["comet", "-Pcomet.params", "-Dproteins.fasta.idx", s["sample"] + ".mzML"], check=True, cwd="comet_in")
    times = {}
    with open(link[:-5] + ".txt") as f:
        next(f)
        reader = csv.DictReader(f, delimiter="\t")
        for row in reader:
            times[row["scan"]] = float(row["retention_time_sec"])
    with open(link[:-5] + ".pin") as f:
        header = next(f).rstrip("\n").split("\t")
        features = header[header.index("CalcMass") + 1:header.index("Peptide")]
        for line in f:
            values = line.rstrip("\n").split("\t")
            row = dict(zip(header, values))
            proteins = values[header.index("Proteins"):]
            real = [p for p in proteins if not p.startswith("rev_")]
            charge = values[0].rsplit("_", 2)[1]
            accessions = [names.get(p, (p, p)) for p in (real or proteins)]
            rows.append({
                "sample": s["sample"], "condition": s["condition"], "file": os.path.abspath(s["file"]), "scan": row["ScanNr"],
                "retention_time": times.get(row["ScanNr"], ""), "charge": charge, "observed_mass": float(row["ExpMass"]) - PROTON, "mass": float(row["CalcMass"]) - PROTON,
                "peptide": proforma(row["Peptide"]), "protein": ";".join(a for a, _ in accessions), "gene": ";".join(g for _, g in accessions),
                "decoy": 0 if real else 1, "score": -float(row["lnExpect"]),
                **{"feature:" + name: row[name] for name in features},
            })


def add_errors(rows):
    """Counts the errors with the decoys: q_value, the share of errors down to this score, and pep, the risk of error of this line."""
    rows.sort(key=lambda r: -r["score"])
    decoys, shares = 0, []
    blocks = []  # [decoys, lines], merged so that the risk only grows as the score falls
    for i, r in enumerate(rows):
        decoys += r["decoy"]
        shares.append((decoys + 1) / max(1, i + 1 - decoys))
        blocks.append([r["decoy"], 1])
        while len(blocks) > 1 and blocks[-2][0] * blocks[-1][1] >= blocks[-1][0] * blocks[-2][1]:
            last = blocks.pop()
            blocks[-1][0] += last[0]
            blocks[-1][1] += last[1]
    best = 1.0
    for r, share in zip(reversed(rows), reversed(shares)):
        best = min(best, share)
        r["q_value"] = best
    i = 0
    for wrong, lines in blocks:
        for r in rows[i:i + lines]:
            r["pep"] = min(1.0, (wrong + 0.5) / max(1, lines - wrong))
        i += lines


def write_spectra(path, rows):
    first = ["sample", "condition", "file", "scan", "retention_time", "charge", "observed_mass", "mass", "peptide", "protein", "gene", "decoy", "score", "q_value", "pep"]
    others = [name for name in rows[0] if name not in first]
    with open(path, "w", newline="") as f:
        out = csv.DictWriter(f, first + others, delimiter="\t", lineterminator="\n")
        out.writeheader()
        out.writerows(rows)
    good = [r for r in rows if r["q_value"] <= 0.01 and not r["decoy"]]
    for name in dict.fromkeys(r["sample"] for r in rows):
        print(name, "spectra identified:", sum(r["sample"] == name for r in good), file=sys.stderr)
    print(len(set(r["peptide"] for r in good)), "different peptides, with at most 1 % of errors on the spectra.", file=sys.stderr)


add_errors(rows)
# The first sample stays first: its condition is the reference of the comparison.
order = [s["sample"] for s in samples]
rows.sort(key=lambda r: order.index(r["sample"]))
write_spectra(output, rows)
`;

export const PERCOLATOR_SCRIPT = String.raw`# Usage: python run_percolator.py <spectra.tsv> <rescored.tsv>
# spectra.tsv has one line per spectrum, decoys included, and the measures of the search engine in columns named feature:...
# Percolator learns from these measures to tell the real matches from the decoys, then scores every line again.
import csv
import subprocess
import sys

source, output = sys.argv[1:3]
with open(source, newline="") as f:
    rows = list(csv.DictReader(f, delimiter="\t"))
features = [name for name in rows[0] if name.startswith("feature:")]
if not features:
    sys.exit("This table holds no measure to learn from: Percolator needs the table of a search engine.")
if not any(r["decoy"] == "1" for r in rows):
    sys.exit("This table holds no decoy: Percolator cannot count the errors.")

runs = {name: i for i, name in enumerate(dict.fromkeys(r["sample"] for r in rows))}
with open("percolator_in.pin", "w") as f:
    f.write("\t".join(["SpecId", "Label", "ScanNr", "ExpMass", "CalcMass"] + [name[8:] for name in features] + ["Peptide", "Proteins"]) + "\n")
    for i, r in enumerate(rows):
        # Two runs can bear the same scan number: the number of the run goes in front.
        scan = runs[r["sample"]] * 10_000_000 + int(r["scan"])
        label = "-1" if r["decoy"] == "1" else "1"
        proteins = [("rev_" if r["decoy"] == "1" else "") + p.replace("rev_", "") for p in r["protein"].split(";")]
        f.write("\t".join([str(i), label, str(scan), r["observed_mass"], r["mass"]] + [r[name] for name in features] + ["-." + r["peptide"] + ".-"] + proteins) + "\n")
subprocess.run(["percolator", "--seed", "1", "--only-psms", "--post-processing-tdc", "--results-psms", "percolator_real.tsv",
                "--decoy-results-psms", "percolator_decoys.tsv", "percolator_in.pin"], check=True)

kept = []
for name in ("percolator_real.tsv", "percolator_decoys.tsv"):
    with open(name) as f:
        header = next(f).rstrip("\n").split("\t")
        for line in f:
            found = dict(zip(header, line.rstrip("\n").split("\t")))
            r = rows[int(found["PSMId"])]
            r.update(score=float(found["score"]), q_value=float(found["q-value"]), pep=float(found["posterior_error_prob"]), decoy=int(r["decoy"]))
            kept.append(r)
kept.sort(key=lambda r: runs[r["sample"]])


def write_spectra(path, rows):
    first = ["sample", "condition", "file", "scan", "retention_time", "charge", "observed_mass", "mass", "peptide", "protein", "gene", "decoy", "score", "q_value", "pep"]
    others = [name for name in rows[0] if name not in first]
    with open(path, "w", newline="") as f:
        out = csv.DictWriter(f, first + others, delimiter="\t", lineterminator="\n")
        out.writeheader()
        out.writerows(rows)
    good = [r for r in rows if r["q_value"] <= 0.01 and not r["decoy"]]
    for name in dict.fromkeys(r["sample"] for r in rows):
        print(name, "spectra identified:", sum(r["sample"] == name for r in good), file=sys.stderr)
    print(len(set(r["peptide"] for r in good)), "different peptides, with at most 1 % of errors on the spectra.", file=sys.stderr)


write_spectra(output, kept)
`;

export const MS2RESCORE_SCRIPT = String.raw`# Usage: python run_ms2rescore.py <spectra.tsv> <rescored.tsv> <fragmentation model>
# spectra.tsv has one line per spectrum, decoys included, with the path of the mzML file of its sample.
# MS2Rescore predicts the fragments (MS2PIP) and the retention time (DeepLC) of each peptide, and scores the lines again
# from how well they agree with what was measured.
import csv
import json
import math
import os
import subprocess
import sys

source, output, model = sys.argv[1:4]
with open(source, newline="") as f:
    rows = list(csv.DictReader(f, delimiter="\t"))
if not any(r["decoy"] == "1" for r in rows):
    sys.exit("This table holds no decoy: MS2Rescore cannot count the errors.")
features = [name for name in rows[0] if name.startswith("feature:")]
LETTERS = set("ACDEFGHIKLMNPQRSTVWY")


def usual(peptide):
    """The predictions exist for the 20 usual amino acids only, and for 30 of them at most."""
    text, plain, depth = peptide.split("-")[-1], [], 0
    for c in text:
        depth += (c == "[") - (c == "]")
        if depth == 0 and c != "]":
            plain.append(c)
    return set(plain) <= LETTERS and len(plain) <= 30


def add_errors(rows):
    """Counts the errors with the decoys: q_value, the share of errors down to this score, and pep, the risk of error of this line."""
    rows.sort(key=lambda r: -r["score"])
    decoys, shares = 0, []
    blocks = []  # [decoys, lines], merged so that the risk only grows as the score falls
    for i, r in enumerate(rows):
        decoys += r["decoy"]
        shares.append((decoys + 1) / max(1, i + 1 - decoys))
        blocks.append([r["decoy"], 1])
        while len(blocks) > 1 and blocks[-2][0] * blocks[-1][1] >= blocks[-1][0] * blocks[-2][1]:
            last = blocks.pop()
            blocks[-1][0] += last[0]
            blocks[-1][1] += last[1]
    best = 1.0
    for r, share in zip(reversed(rows), reversed(shares)):
        best = min(best, share)
        r["q_value"] = best
    i = 0
    for wrong, lines in blocks:
        for r in rows[i:i + lines]:
            r["pep"] = min(1.0, (wrong + 0.5) / max(1, lines - wrong))
        i += lines


def write_spectra(path, rows):
    first = ["sample", "condition", "file", "scan", "retention_time", "charge", "observed_mass", "mass", "peptide", "protein", "gene", "decoy", "score", "q_value", "pep"]
    others = [name for name in rows[0] if name not in first]
    with open(path, "w", newline="") as f:
        out = csv.DictWriter(f, first + others, delimiter="\t", lineterminator="\n")
        out.writeheader()
        out.writerows(rows)
    good = [r for r in rows if r["q_value"] <= 0.01 and not r["decoy"]]
    for name in dict.fromkeys(r["sample"] for r in rows):
        print(name, "spectra identified:", sum(r["sample"] == name for r in good), file=sys.stderr)
    print(len(set(r["peptide"] for r in good)), "different peptides, with at most 1 % of errors on the spectra.", file=sys.stderr)


# One sample at a time: each takes several GB of memory.
kept = []
for sample in dict.fromkeys(r["sample"] for r in rows):
    lines = {r["scan"]: r for r in rows if r["sample"] == sample and usual(r["peptide"])}
    folder = os.path.join("ms2rescore_in", sample)
    os.makedirs(folder, exist_ok=True)
    link = os.path.join(folder, sample + ".mzML")
    if os.path.lexists(link):
        os.remove(link)
    os.symlink(next(iter(lines.values()))["file"], link)
    with open(os.path.join(folder, "spectra.tsv"), "w", newline="") as f:
        names = ["peptidoform", "spectrum_id", "run", "is_decoy", "score", "precursor_mz", "retention_time", "protein_list", "rank"]
        out = csv.writer(f, delimiter="\t", lineterminator="\n")
        out.writerow(names + ["rescoring:" + name[8:] for name in features])
        for r in lines.values():
            charge = int(r["charge"])
            proteins = [("rev_" if r["decoy"] == "1" else "") + p.replace("rev_", "") for p in r["protein"].split(";")]
            out.writerow([r["peptide"] + "/" + r["charge"], r["scan"], sample, r["decoy"] == "1", r["score"],
                          float(r["observed_mass"]) / charge + 1.00727646688, float(r["retention_time"]) / 60, json.dumps(proteins), 1]
                         + [r[name] for name in features])
    settings = os.path.join(folder, "settings.json")
    with open(settings, "w") as f:
        json.dump({"ms2rescore": {
            "feature_generators": {"basic": {}, "ms2pip": {"model": model}, "deeplc": {}},
            "psm_file": os.path.join(folder, "spectra.tsv"), "psm_file_type": "tsv", "spectrum_path": folder,
            "spectrum_id_pattern": ".*scan=(\\d+)$", "output_path": os.path.join(folder, "rescored"),
            "write_report": False, "processes": os.cpu_count(),
        }}, f, indent=2)
    subprocess.run(["ms2rescore", "--disable-update-check", "-c", settings], check=True)
    with open(os.path.join(folder, "rescored.tsv"), newline="") as f:
        found = [dict(lines[r["spectrum_id"].split("scan=")[-1]], score=float(r["score"])) for r in csv.DictReader(f, delimiter="\t")]
    for r in found:
        r["decoy"] = int(r["decoy"])
    add_errors(found)
    # The scores of two samples are not on the same scale; the risks of error are.
    for r in found:
        r["score"] = -math.log10(r["pep"]) + 1e-6 * r["score"]
    kept += found
write_spectra(output, kept)
`;

export const FLASHLFQ_SCRIPT = String.raw`# Usage: python run_flashlfq.py <spectra.tsv> <peptides.tsv> <mass tolerance>
# spectra.tsv has one line per identified spectrum, with the path of the mzML file of its sample.
# FlashLFQ measures each peptide in each sample, and looks for it where it was not identified (match between runs).
# Writes flashlfq_out (everything FlashLFQ found) and the table of peptides, in the layout that MSstats reads.
import csv
import os
import re
import subprocess
import sys

source, output, tolerance = sys.argv[1:4]
with open(source, newline="") as f:
    rows = list(csv.DictReader(f, delimiter="\t"))


def accept(rows):
    """Keeps at most 1 % of errors on the spectra, on the peptides and on the proteins, and drops the peptides that several proteins share."""

    def passing(rows, key):
        best = {}
        for r in rows:
            if key(r) not in best or float(r["score"]) > float(best[key(r)]["score"]):
                best[key(r)] = r
        wrong, right, last, order = 0, 0, 0, sorted(best, key=lambda k: -float(best[k]["score"]))
        for i, k in enumerate(order):
            wrong += best[k]["decoy"] == "1"
            right += best[k]["decoy"] != "1"
            if wrong <= 0.01 * right:
                last = i + 1
        return set(order[:last])

    alone = [r for r in rows if ";" not in r["protein"]]
    peptides = passing(rows, lambda r: (r["decoy"], r["peptide"]))
    proteins = passing(alone, lambda r: (r["decoy"], r["protein"]))
    good = [r for r in alone if r["decoy"] != "1" and float(r["q_value"]) <= 0.01
            and (r["decoy"], r["peptide"]) in peptides and (r["decoy"], r["protein"]) in proteins]
    if not good:
        sys.exit("No spectrum passed. Check that the proteins are those of the species, and the tolerances.")
    print(len(good), "spectra kept, for", len(set(r["protein"] for r in good)), "proteins.", file=sys.stderr)
    return good


good = accept(rows)
samples = dict((r["sample"], r) for r in rows)
os.makedirs("flashlfq_in", exist_ok=True)
for name, r in samples.items():
    link = os.path.join("flashlfq_in", name + ".mzML")
    if os.path.lexists(link):
        os.remove(link)
    os.symlink(r["file"], link)
about = {}
with open("flashlfq_in/identified.tsv", "w") as f:
    f.write("File Name\tBase Sequence\tFull Sequence\tPeptide Monoisotopic Mass\tScan Retention Time\tPrecursor Charge\tProtein Accession\n")
    for r in good:
        plain = re.sub(r"\[[^\]]*\]-?", "", r["peptide"])
        about[r["peptide"]] = r
        f.write("\t".join([r["sample"], plain, r["peptide"], r["mass"], str(float(r["retention_time"]) / 60), r["charge"], r["protein"]]) + "\n")
subprocess.run(["FlashLFQ", "--idt", "flashlfq_in/identified.tsv", "--rep", "flashlfq_in", "--out", "flashlfq_out", "--ppm", tolerance], check=True)

columns = ["ProteinName", "PeptideSequence", "PrecursorCharge", "FragmentIon", "ProductCharge", "IsotopeLabelType", "Condition", "BioReplicate", "Run", "Intensity", "Gene"]
kept, measured = 0, set()
with open("flashlfq_out/QuantifiedPeptides.tsv", newline="") as f, open(output, "w", newline="") as out:
    write = csv.writer(out, delimiter="\t", lineterminator="\n").writerow
    write(columns)
    for row in csv.DictReader(f, delimiter="\t"):
        r = about[row["Sequence"]]
        values = {name: float(row["Intensity_" + name] or 0) for name in samples}
        if not any(values.values()):
            continue
        kept += 1
        measured.add(r["protein"])
        for name, s in samples.items():
            write([r["protein"], r["peptide"], 0, "NA", "NA", "L", s["condition"], name, name, values[name] or "NA", r["gene"]])
print(kept, "peptides of", len(measured), "proteins measured.", file=sys.stderr)
`;

export const OPENMS_SCRIPT = String.raw`# Usage: python run_openms.py <spectra.tsv> <proteins.fasta> <peptides.tsv> <mass tolerance>
# spectra.tsv has one line per identified spectrum, with the path of the mzML file of its sample.
# ProteomicsLFQ, of OpenMS, draws the signal of each peptide in each sample, aligns the samples, and works out which
# proteins are there. It writes the table of peptides that MSstats reads.
import csv
import os
import re
import subprocess
import sys
from xml.sax.saxutils import escape

source, fasta, output, tolerance = sys.argv[1:5]
with open(source, newline="") as f:
    rows = list(csv.DictReader(f, delimiter="\t"))
samples = dict((r["sample"], r) for r in rows)
genes = {}
for r in rows:
    genes.update(zip(r["protein"].split(";"), r["gene"].split(";")))
os.makedirs("openms_in", exist_ok=True)

# The proteins and their reversed twins, under the short names that the table uses.
with open(fasta) as f, open("openms_in/proteins.fasta", "w") as out:
    key, sequence = None, []

    def write_protein():
        if key:
            text = "".join(sequence)
            out.write(">" + key + "\n" + text + "\n>rev_" + key + "\n" + text[::-1] + "\n")

    for line in f:
        if line.startswith(">"):
            write_protein()
            key, sequence = line[1:].split()[0], []
            if key.count("|") == 2:
                key = key.split("|")[1]
        else:
            sequence.append(line.strip())
    write_protein()


def openms(peptide):
    """[Acetyl]-AM[Oxidation]K becomes .(Acetyl)AM(Oxidation)K."""
    start, _, rest = peptide.rpartition("-")
    return ("." + start if start else "").replace("[", "(").replace("]", ")") + rest.replace("[", "(").replace("]", ")")


def write_ids(path, found):
    """One idXML file per sample, the format in which OpenMS keeps the identified spectra."""
    proteins = {}
    for r in found:
        for p in r["names"]:
            proteins.setdefault(p, "PH_" + str(len(proteins)))
    with open(path, "w") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<IdXML version="1.5">\n')
        f.write('<SearchParameters id="SP_0" db="proteins.fasta" db_version="" taxonomy="" mass_type="monoisotopic" charges="+1-+6" enzyme="trypsin" missed_cleavages="2" '
                'precursor_peak_tolerance="10" precursor_peak_tolerance_ppm="true" peak_mass_tolerance="20" peak_mass_tolerance_ppm="true">\n'
                '<FixedModification name="Carbamidomethyl (C)"/>\n<VariableModification name="Oxidation (M)"/>\n<VariableModification name="Acetyl (Protein N-term)"/>\n</SearchParameters>\n')
        f.write('<IdentificationRun date="2020-01-01T00:00:00" search_engine="Percolator" search_engine_version="" search_parameters_ref="SP_0">\n'
                '<ProteinIdentification score_type="" higher_score_better="true" significance_threshold="0">\n')
        for p, i in proteins.items():
            kind = "decoy" if p.startswith("rev_") else "target"
            f.write('<ProteinHit id="%s" accession="%s" score="0" sequence=""><UserParam type="string" name="target_decoy" value="%s"/></ProteinHit>\n' % (i, escape(p), kind))
        f.write("</ProteinIdentification>\n")
        for r in found:
            charge = int(r["charge"])
            mz = float(r["observed_mass"]) / charge + 1.00727646688
            kind = "decoy" if r["decoy"] == "1" else "target"
            refs = " ".join(proteins[p] for p in r["names"])
            f.write('<PeptideIdentification score_type="Posterior Error Probability" higher_score_better="false" significance_threshold="0" MZ="%.6f" RT="%s" '
                    'spectrum_reference="controllerType=0 controllerNumber=1 scan=%s">\n<PeptideHit score="%s" sequence="%s" charge="%d" protein_refs="%s">'
                    '<UserParam type="string" name="target_decoy" value="%s"/></PeptideHit>\n</PeptideIdentification>\n'
                    % (mz, r["retention_time"], r["scan"], r["pep"], escape(openms(r["peptide"])), charge, refs, kind))
        f.write("</IdentificationRun>\n</IdXML>\n")


spectra, ids = [], []
for name, s in samples.items():
    link = os.path.join("openms_in", name + ".mzML")
    if os.path.lexists(link):
        os.remove(link)
    os.symlink(s["file"], link)
    found = [r for r in rows if r["sample"] == name and float(r["q_value"]) <= 0.01]
    for r in found:
        r["names"] = [("rev_" if r["decoy"] == "1" else "") + p.replace("rev_", "") for p in r["protein"].split(";")]
    write_ids(link[:-5] + ".idXML", found)
    spectra.append(link)
    ids.append(link[:-5] + ".idXML")
with open("openms_in/design.tsv", "w") as f:
    f.write("Fraction_Group\tFraction\tSpectra_Filepath\tLabel\tSample\n")
    for i, name in enumerate(samples, 1):
        f.write("%d\t1\topenms_in/%s.mzML\t1\t%d\n" % (i, name, i))
    f.write("\nSample\tMSstats_Condition\tMSstats_BioReplicate\n")
    for i, (name, s) in enumerate(samples.items(), 1):
        f.write("%d\t%s\t%d\n" % (i, s["condition"], i))
# OpenMS writes thousands of lines on its progress: they go to openms_in/log.txt.
with open("openms_in/log.txt", "w") as log:
    done = subprocess.run(["ProteomicsLFQ", "-in", *spectra, "-ids", *ids, "-design", "openms_in/design.tsv", "-fasta", "openms_in/proteins.fasta",
                    "-targeted_only", "true",  # looking for unidentified signals too takes more than 10 GB per sample
                    "-PeptideQuantification:extract:mz_window", tolerance, "-proteinFDR", "0.01", "-psmFDR", "0.01", "-picked_proteinFDR", "true",
                    "-protein_quantification", "unique_peptides", "-threads", str(os.cpu_count()), "-out", "openms_in/result.mzTab", "-out_msstats", "openms_in/msstats.csv"], stdout=log, stderr=subprocess.STDOUT)
if done.returncode:
    with open("openms_in/log.txt") as log:
        sys.exit("OpenMS stopped. The end of its log:\n" + "".join(log.readlines()[-15:]))
os.remove("openms_in/log.txt")

columns = ["ProteinName", "PeptideSequence", "PrecursorCharge", "FragmentIon", "ProductCharge", "IsotopeLabelType", "Condition", "BioReplicate", "Run", "Intensity", "Gene"]
kept, measured = {}, set()
with open("openms_in/msstats.csv", newline="") as f:
    for row in csv.DictReader(f):
        protein = row["ProteinName"]
        # A peptide that several proteins share cannot tell which one changed.
        if ";" in protein or protein.startswith("rev_"):
            continue
        name = os.path.basename(row["Reference"]).rsplit(".", 1)[0]
        values = kept.setdefault((protein, row["PeptideSequence"], row["PrecursorCharge"]), {})
        values[name] = values.get(name, 0) + float(row["Intensity"])
        measured.add(protein)
with open(output, "w", newline="") as out:
    write = csv.writer(out, delimiter="\t", lineterminator="\n").writerow
    write(columns)
    for (protein, peptide, charge), values in kept.items():
        for name, s in samples.items():
            write([protein, peptide, charge, "NA", "NA", "L", s["condition"], name, name, values.get(name) or "NA", genes.get(protein, protein)])
print(len(kept), "peptides of", len(measured), "proteins measured.", file=sys.stderr)
if not kept:
    sys.exit("Nothing was measured. Check that the proteins are those of the search.")
`;
