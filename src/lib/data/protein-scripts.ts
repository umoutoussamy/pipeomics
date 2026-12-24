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

export const ALPHAPEPTDEEP_SCRIPT = String.raw`# Usage: python run_peptdeep.py <identified_spectra.tsv> <library.tsv> <QE|timsTOF|SciexTOF>
# Turns the peptides identified by data-dependent acquisition into a library for data-independent acquisition:
# AlphaPeptDeep predicts the fragments of each peptide, and its time is the one that was observed.
# Keeps the peptides found with at most 1% of errors, and leaves out those that several proteins share.
import re
import sys

import numpy as np
import pandas as pd
from peptdeep.pretrained_models import ModelManager

source, output, instrument = sys.argv[1:4]
columns = ["peptide", "charge", "protein", "gene", "decoy", "q_value", "retention_time"]
found = pd.read_csv(source, sep="\t", usecols=columns, dtype={"protein": str, "gene": str})
found = found[(found["decoy"] == 0) & (found["q_value"] <= 0.01) & ~found["protein"].str.contains("[;,]", na=True)]
ions = found.groupby(["peptide", "charge"], sort=True).agg(
    protein=("protein", "first"), gene=("gene", "first"), rt=("retention_time", "median")).reset_index()

# From the ProForma notation to the one of AlphaPeptDeep: the sequence alone, then the changes and their places.
def split(peptide):
    names, sites, sequence = [], [], ""
    start = re.match(r"\[([^\]]+)\]-", peptide)
    if start:
        names.append(start.group(1) + ("@Protein_N-term" if start.group(1) == "Acetyl" else "@Any_N-term"))
        sites.append("0")
        peptide = peptide[start.end():]
    for letter, change in re.findall(r"([A-Z])(?:\[([^\]]+)\])?", peptide):
        sequence += letter
        if change:
            names.append(change + "@" + letter)
            sites.append(str(len(sequence)))
    return sequence, ";".join(names), ";".join(sites)

ions[["sequence", "mods", "mod_sites"]] = [split(p) for p in ions["peptide"]]
ions = ions[ions["sequence"].str.len().between(7, 35) & ions["charge"].between(2, 4)].copy()
ions["nce"] = 27.0 if instrument == "QE" else 30.0
ions["instrument"] = instrument

models = ModelManager(device="cpu")
models.load_installed_models()
predicted = models.predict_all(ions, predict_items=["ms2"], frag_types=["b_z1", "b_z2", "y_z1", "y_z2"], multiprocessing=False)
table = predicted["precursor_df"]
masses = predicted["fragment_mz_df"].to_numpy()
strengths = predicted["fragment_intensity_df"].to_numpy()
kinds = [(c[0], int(c[-1])) for c in predicted["fragment_mz_df"].columns]

# The six strongest fragments of each peptide, from the third amino acid on: shorter ones say little about the peptide.
written = 0
with open(output, "w") as out:
    out.write("\t".join(["PrecursorMz", "ProductMz", "PrecursorCharge", "ProductCharge", "LibraryIntensity", "NormalizedRetentionTime",
                         "PeptideSequence", "ModifiedPeptideSequence", "ProteinId", "GeneName", "FragmentType", "FragmentSeriesNumber",
                         "TransitionGroupId", "Decoy"]) + "\n")
    for row in table.itertuples():
        mz = masses[row.frag_start_idx:row.frag_stop_idx]
        strength = strengths[row.frag_start_idx:row.frag_stop_idx]
        length = len(row.sequence)
        choices = []
        for place, column in zip(*np.nonzero(strength > 0.01)):
            series, charge = kinds[column]
            number = place + 1 if series == "b" else length - 1 - place
            if number >= 3 and 200 <= mz[place, column] <= 1800:
                choices.append((float(strength[place, column]), float(mz[place, column]), series, number, charge))
        choices.sort(reverse=True)
        if len(choices) < 4:
            continue
        written += 1
        # OpenMS writes the changes between brackets, with their UniMod number.
        name = row.peptide
        for change, number in (("Carbamidomethyl", 4), ("Oxidation", 35), ("Acetyl", 1), ("Phospho", 21), ("Deamidated", 7)):
            name = name.replace("[" + change + "]-", ".(UniMod:%d)" % number).replace("[" + change + "]", "(UniMod:%d)" % number)
        for strength_, mz_, series, number, charge in choices[:6]:
            out.write("\t".join([
                "%.5f" % row.precursor_mz, "%.5f" % mz_, str(row.charge), str(charge), "%.4f" % (strength_ * 10000), "%.2f" % row.rt,
                row.sequence, name, row.protein, str(row.gene), series, str(number), row.peptide + "_" + str(row.charge), "0"]) + "\n")
print(written, "peptide ions of", table["protein"].nunique(), "proteins in the library.")
`;

export const OPENSWATH_SCRIPT = String.raw`# Usage: python run_openswath.py <spectra.mzML> <library.tsv> <scores.osw> <tolerance>
# The library has one line per fragment, in the layout of OpenSWATH (tab-separated). The tolerance is in ppm.
# OpenSWATH draws the signal of each fragment of the library over time, and scores the places where they rise together.
import os
import re
import shutil
import subprocess
import sys

spectra, library, output, tolerance = sys.argv[1:5]
threads = str(os.cpu_count())
work = "openswath_in"
os.makedirs(work, exist_ok=True)
name = os.path.splitext(os.path.basename(spectra))[0]


def run(command):
    log = os.path.join(work, "log.txt")
    with open(log, "w") as f:
        code = subprocess.run(command, stdout=f, stderr=subprocess.STDOUT).returncode
    if code != 0:
        with open(log, errors="replace") as f:
            sys.exit("".join(f.readlines()[-20:]) + command[0] + " stopped: its last messages are above.")
    os.remove(log)


# False peptides, the real ones read backwards, are added once: they serve to count the errors in the next step.
# Shuffling them would give other ones at each run, and the samples could not be put together.
decoys = os.path.join(work, "library_with_decoys.pqp")
if not os.path.exists(decoys):
    run(["OpenSwathDecoyGenerator", "-in", library, "-out", "openswath_in/making.pqp", "-method", "pseudo-reverse", "-threads", threads])
    os.rename("openswath_in/making.pqp", decoys)

# The windows of masses that the instrument went through, from the first spectra.
# Where two of them overlap, each peptide is measured in the one where it lies closest to the middle.
windows = []
with open(spectra, errors="replace") as f:
    target = below = None
    repeated = 0
    for line in f:
        found = re.search(r'accession="MS:100082([789])"[^>]*value="([^"]+)"', line)
        if not found:
            continue
        kind, value = found.group(1), float(found.group(2))
        if kind == "7":
            target = value
        elif kind == "8":
            below = value
        elif target is not None and below is not None:
            if any(abs(w[0] - target + below) < 0.01 and abs(w[1] - target - value) < 0.01 for w in windows):
                repeated += 1
            else:
                windows.append([target - below, target + value])
            if repeated > len(windows) + 5:
                break
if len(windows) < 2:
    sys.exit("No windows of masses in " + spectra + ": is it data-independent acquisition?")
limits = [list(w) for w in windows]
order = sorted(range(len(windows)), key=lambda i: windows[i][0] + windows[i][1])
for a, b in zip(order, order[1:]):
    if windows[a][1] > windows[b][0]:
        limits[a][1] = limits[b][0] = (windows[a][1] + windows[b][0]) / 2
with open(os.path.join(work, name + "_windows.tsv"), "w") as f:
    f.write("start\tend\n" + "".join("%.4f\t%.4f\n" % tuple(w) for w in limits))
print(len(windows), "windows of masses, from %.0f to %.0f m/z." % (min(w[0] for w in windows), max(w[1] for w in windows)), flush=True)

# A fragment is looked for over the ten minutes around its expected time.
cache = os.path.join(work, name + "_cache")
os.makedirs(cache, exist_ok=True)
if os.path.exists(output):
    os.remove(output)
run(["OpenSwathWorkflow", "-in", spectra, "-tr", decoys, "-swath_windows_file", os.path.join(work, name + "_windows.tsv"),
     "-out_features", output, "-readOptions", "cacheWorkingInMemory", "-tempDirectory", cache, "-threads", threads,
     "-mz_extraction_window", str(2 * float(tolerance)), "-mz_extraction_window_ms1", str(2 * float(tolerance)),
     "-irt_mz_extraction_window", "40", "-rt_extraction_window", "600", "-enable_ipf", "false", "-no_progress"])
shutil.rmtree(cache)
print("The signals of the library were scored in " + output + ".")
`;

export const PYPROPHET_SCRIPT = String.raw`# Usage: python run_pyprophet.py <samples.tsv> <peptides.tsv>
# samples.tsv has one line per sample and the columns: sample, condition, file (its scores, written by OpenSWATH in .osw).
# PyProphet learns to tell the real peptides from the false ones, over all the samples together,
# and keeps those that hold with at most 1% of errors on peptides and on proteins.
# Writes pyprophet_out (the scored file) and the table of peptides, in the layout that MSstats reads.
import csv
import math
import os
import sqlite3
import subprocess
import sys

sheet, output = sys.argv[1:3]
with open(sheet, newline="") as f:
    samples = list(csv.DictReader(f, delimiter="\t"))
os.makedirs("pyprophet_out", exist_ok=True)
merged = "pyprophet_out/all_samples.osw"
if os.path.exists(merged):
    os.remove(merged)


def run(*arguments):
    if subprocess.run(["pyprophet", *arguments]).returncode != 0:
        sys.exit("pyprophet " + " ".join(arguments[:2]) + " stopped: its messages are above.")


# Which run is which sample: the numbers of the runs stay the same once the files are together.
runs = {}
for s in samples:
    with sqlite3.connect(s["file"]) as db:
        for (number,) in db.execute("SELECT ID FROM RUN"):
            if number in runs:
                sys.exit("The files of " + s["sample"] + " and " + runs[number]["sample"] + " come from the same spectra.")
            runs[number] = s

run("merge", "osw", "--template", samples[0]["file"], "--out", merged, *[s["file"] for s in samples])
# --test fixes the seed, so that the same files always give the same result.
run("score", "--in", merged, "--level", "ms1ms2", "--threads", str(os.cpu_count()), "--test")
for kind in ("peptide", "protein"):
    run("infer", kind, "--in", merged, "--context", "global")

# A peptide accepted over the whole experiment is measured in each sample where its signal has less than 5% of errors.
db = sqlite3.connect(merged)
for table, column in (("PRECURSOR_PEPTIDE_MAPPING", "PRECURSOR_ID"), ("PEPTIDE_PROTEIN_MAPPING", "PEPTIDE_ID"), ("PEPTIDE_GENE_MAPPING", "PEPTIDE_ID"),
                      ("PEPTIDE", "ID"), ("PROTEIN", "ID"), ("GENE", "ID"), ("SCORE_PEPTIDE", "PEPTIDE_ID"), ("SCORE_PROTEIN", "PROTEIN_ID"),
                      ("FEATURE", "ID"), ("FEATURE_MS2", "FEATURE_ID"), ("PRECURSOR", "ID")):
    db.execute("CREATE INDEX IF NOT EXISTS look_%s ON %s (%s)" % (table, table, column))
db.execute("ANALYZE")
rows = db.execute("""
    SELECT FEATURE.RUN_ID, PROTEIN.PROTEIN_ACCESSION, PEPTIDE.MODIFIED_SEQUENCE, PRECURSOR.CHARGE, FEATURE_MS2.AREA_INTENSITY,
           (SELECT MIN(GENE.GENE_NAME) FROM PEPTIDE_GENE_MAPPING g JOIN GENE ON GENE.ID = g.GENE_ID WHERE g.PEPTIDE_ID = PEPTIDE.ID),
           (SELECT COUNT(*) FROM PEPTIDE_PROTEIN_MAPPING p WHERE p.PEPTIDE_ID = PEPTIDE.ID)
    FROM SCORE_MS2
    JOIN FEATURE ON FEATURE.ID = SCORE_MS2.FEATURE_ID
    JOIN FEATURE_MS2 ON FEATURE_MS2.FEATURE_ID = FEATURE.ID
    JOIN PRECURSOR ON PRECURSOR.ID = FEATURE.PRECURSOR_ID
    JOIN PRECURSOR_PEPTIDE_MAPPING m ON m.PRECURSOR_ID = PRECURSOR.ID
    JOIN PEPTIDE ON PEPTIDE.ID = m.PEPTIDE_ID
    JOIN PEPTIDE_PROTEIN_MAPPING pp ON pp.PEPTIDE_ID = PEPTIDE.ID
    JOIN PROTEIN ON PROTEIN.ID = pp.PROTEIN_ID
    JOIN SCORE_PEPTIDE ON SCORE_PEPTIDE.PEPTIDE_ID = PEPTIDE.ID AND SCORE_PEPTIDE.CONTEXT = 'global'
    JOIN SCORE_PROTEIN ON SCORE_PROTEIN.PROTEIN_ID = PROTEIN.ID AND SCORE_PROTEIN.CONTEXT = 'global'
    WHERE PRECURSOR.DECOY = 0 AND SCORE_MS2.RANK = 1 AND SCORE_MS2.QVALUE <= 0.05
      AND SCORE_PEPTIDE.QVALUE <= 0.01 AND SCORE_PROTEIN.QVALUE <= 0.01""")
quantities = {}
for number, protein, peptide, charge, area, gene, proteins in rows:
    # A peptide that several proteins share says nothing about either of them.
    if proteins == 1 and area and area > 0 and math.isfinite(area):
        quantities.setdefault((protein, peptide, charge, gene or protein), {})[runs[number]["sample"]] = area
db.close()

with open(output, "w", newline="") as f:
    out = csv.writer(f, delimiter="\t", lineterminator="\n")
    out.writerow(["ProteinName", "PeptideSequence", "PrecursorCharge", "FragmentIon", "ProductCharge", "IsotopeLabelType",
                  "Condition", "BioReplicate", "Run", "Intensity", "Gene"])
    for (protein, peptide, charge, gene), found in sorted(quantities.items()):
        for s in samples:
            out.writerow([protein, peptide, charge, "NA", "NA", "L", s["condition"], s["sample"], s["sample"], found.get(s["sample"], "NA"), gene])
print(len(quantities), "peptide ions of", len({k[0] for k in quantities}), "proteins measured.")
`;

export const ALPHADIA_SCRIPT = String.raw`# Usage: python run_alphadia.py <samples.tsv> <proteins.fasta> <peptides.tsv> <QE|timsTOF|SciexTOF> <precursor tolerance> <fragment tolerance> <missed cleavages>
# samples.tsv has one line per sample and the columns: sample, condition, file (its spectra, in mzML). The tolerances are in ppm.
# AlphaDIA predicts the spectra of every peptide of the species, then looks for them in all the samples together.
# Writes alphadia_out (everything AlphaDIA found) and the table of peptides, in the layout that MSstats reads.
import csv
import hashlib
import json
import os
import re
import subprocess
import sys

import pandas as pd

sheet, fasta, output = sys.argv[1:4]
instrument = sys.argv[4]
precursor, fragment, missed = float(sys.argv[5]), float(sys.argv[6]), int(sys.argv[7])
with open(sheet, newline="") as f:
    samples = list(csv.DictReader(f, delimiter="\t"))

# The gene of each protein, as UniProt writes it (GN=...): the later steps know the genes by their name.
genes = {}
with open(fasta) as f:
    for line in f:
        if line.startswith(">"):
            key, _, title = line[1:].strip().partition(" ")
            accession = key.split("|")[1] if key.count("|") == 2 else key
            gene = re.search(r"\bGN=(\S+)", title)
            genes[accession] = gene.group(1) if gene else accession

# AlphaDIA names its columns after the files: each sample gets a link with its own name.
os.makedirs("alphadia_in", exist_ok=True)
links = []
for s in samples:
    link = os.path.join("alphadia_in", s["sample"] + ".mzML")
    if os.path.lexists(link):
        os.remove(link)
    os.symlink(os.path.abspath(s["file"]), link)
    links.append(link)

# Each change allowed on the peptides would multiply the memory needed: only the fixed one of cysteine is searched.
# Only the masses that the instrument looked at are worth predicting: they are read from the first spectra.
low, high = [], []
with open(samples[0]["file"], errors="replace") as f:
    target = None
    for line in f:
        found = re.search(r'accession="(MS:1000827|MS:1000828|MS:1000829)"[^>]*value="([^"]+)"', line)
        if not found:
            continue
        value = float(found.group(2))
        if found.group(1) == "MS:1000827":
            target = value
        elif target is not None:
            (low if found.group(1) == "MS:1000828" else high).append(target - value if found.group(1) == "MS:1000828" else target + value)
        if len(high) == 500:
            break
if not high:
    sys.exit("No isolation window in " + samples[0]["file"] + ": is it data-independent acquisition?")

settings = {
    "general": {"thread_count": os.cpu_count(), "use_gpu": False, "random_state": 1, "save_figures": False,
                "save_library": True, "save_mbr_library": False, "fail_fast": True},
    "library_prediction": {
        "enabled": True, "missed_cleavages": missed, "max_var_mod_num": 0, "precursor_len": [7, 30],
        "precursor_charge": [2, 3], "precursor_mz": [int(min(low)), int(max(high)) + 1], "nce": 27.0 if instrument == "QE" else 30.0, "instrument": instrument},
    "search": {"target_ms1_tolerance": precursor, "target_ms2_tolerance": fragment, "optimized_peak_group_score": True},
}
print("Peptides from", settings["library_prediction"]["precursor_mz"][0], "to", settings["library_prediction"]["precursor_mz"][1], "m/z.", flush=True)

# The predictions are the long part. They are kept, and serve again when the proteins and the settings are the same.
with open(fasta, "rb") as f:
    wanted = hashlib.md5(f.read() + json.dumps(settings["library_prediction"]).encode()).hexdigest()
kept = os.path.join("alphadia_in", "predictions_" + wanted + ".hdf")
if os.path.exists(kept):
    print("The predictions of an earlier run serve again.", flush=True)
    settings["library_prediction"]["enabled"] = False
    settings["general"]["save_library"] = False
    source = ["--library", kept]
else:
    source = ["--fasta", fasta]
with open("alphadia_in/settings.json", "w") as f:
    json.dump(settings, f, indent=2)

command = ["alphadia", "--output", "alphadia_out", "--config", "alphadia_in/settings.json"] + source
for link in links:
    command += ["--file", link]
finished = subprocess.run(command).returncode == 0
if os.path.exists("alphadia_out/speclib.hdf"):
    os.replace("alphadia_out/speclib.hdf", kept)
if not finished:
    sys.exit("AlphaDIA stopped. Its messages are above; if there is none, the memory ran out: it needs more for more proteins.")

# One line per peptide and per sample. A peptide that several proteins share says nothing about either of them.
found = pd.read_parquet("alphadia_out/precursors.parquet")
found = found[(found["precursor.decoy"] == 0) & (found["precursor.intensity"] > 0)]
about = {s["sample"]: s for s in samples}


def written(sequence, names, sites):
    """The peptide with its changes between brackets, as in the ProForma notation."""
    start, letters = "", list(sequence)
    for name, site in zip(filter(None, str(names or "").split(";")), filter(None, str(sites or "").split(";"))):
        change = "[" + name.split("@")[0] + "]"
        if int(site) == 0:
            start = change + "-"
        else:
            letters[int(site) - 1] += change
    return start + "".join(letters)


quantities = {}
columns = ["raw.name", "precursor.sequence", "precursor.mods", "precursor.mod_sites", "precursor.charge", "pg.proteins", "precursor.intensity"]
for name, sequence, names, sites, charge, proteins, intensity in found[columns].itertuples(index=False):
    if ";" not in proteins:
        quantities.setdefault((proteins, written(sequence, names, sites), charge), {})[name] = intensity

with open(output, "w", newline="") as f:
    out = csv.writer(f, delimiter="\t", lineterminator="\n")
    out.writerow(["ProteinName", "PeptideSequence", "PrecursorCharge", "FragmentIon", "ProductCharge", "IsotopeLabelType",
                  "Condition", "BioReplicate", "Run", "Intensity", "Gene"])
    for (protein, peptide, charge), measured in sorted(quantities.items()):
        for name, s in about.items():
            out.writerow([protein, peptide, charge, "NA", "NA", "L", s["condition"], name, name, measured.get(name, "NA"), genes.get(protein, protein)])
print(len(quantities), "peptide ions of", len({k[0] for k in quantities}), "proteins measured.")
`;

export const IQ_SCRIPT = String.raw`# Usage: Rscript run_iq.R <peptides.tsv> <keep|leave>
# peptides.tsv has one line per peptide (or fragment) and per sample, in the layout of MSstats.
# The condition of the first sample is the reference: a positive log2FoldChange means "higher than in the reference".
# Writes iq_out/protein_abundance.tsv (MaxLFQ quantities, one column per sample, on a log2 scale) and iq_out/proteins_compared.tsv.
suppressPackageStartupMessages({ library(iq); library(limma) })
args <- commandArgs(trailingOnly = TRUE)
dir.create("iq_out", showWarnings = FALSE)
long <- read.delim(args[1], colClasses = c(Condition = "character", Run = "character"))
# Methionine oxidises while samples wait. When some waited longer, its peptides change without their protein changing.
if (args[2] == "leave") long <- long[!grepl("M", gsub("\\[[^]]*\\]|\\([^)]*\\)", "", long$PeptideSequence)), ]
samples <- unique(long[c("Run", "Condition")])
conditions <- unique(samples$Condition)
if (length(conditions) != 2) stop("This step compares two conditions, and the table holds ", length(conditions), ".")
group <- factor(samples$Condition, levels = conditions)

# Every sample gets the same median, then MaxLFQ works from the ratios between samples, peptide by peptide.
long <- long[!is.na(long$Intensity) & long$Intensity > 0, ]
quantities <- log2(long$Intensity)
medians <- tapply(quantities, long$Run, median)
quantities <- quantities - as.vector(medians[long$Run]) + mean(medians)
result <- fast_MaxLFQ(list(
  protein_list = long$ProteinName, sample_list = long$Run, quant = quantities,
  id = paste(long$PeptideSequence, long$PrecursorCharge, long$FragmentIon, long$ProductCharge, sep = "_")))
abundance <- result$estimate[, samples$Run]
genes <- if (is.null(long$Gene)) rownames(abundance) else long$Gene[match(rownames(abundance), long$ProteinName)]
write.table(data.frame(protein = rownames(abundance), gene = genes, abundance, check.names = FALSE), "iq_out/protein_abundance.tsv",
  sep = "\t", quote = FALSE, row.names = FALSE)

# A protein needs two values in each condition to be compared.
enough <- apply(abundance, 1, function(x) all(tapply(!is.na(x), group, sum) >= 2))
if (!any(enough)) stop("No protein was measured twice in each condition.")
fit <- eBayes(lmFit(abundance[enough, ], model.matrix(~group)), trend = TRUE, robust = TRUE)
test <- topTable(fit, coef = 2, number = Inf, sort.by = "none")
compared <- data.frame(gene = genes[enough], protein = rownames(abundance)[enough], log2FoldChange = test$logFC, pvalue = test$P.Value, padj = test$adj.P.Val)
write.table(compared[order(compared$padj, compared$pvalue), ], "iq_out/proteins_compared.tsv", sep = "\t", quote = FALSE, row.names = FALSE)
message(nrow(abundance), " proteins measured; ", sum(compared$padj < 0.05), " of ", nrow(compared), " differ between ", conditions[2], " and ", conditions[1],
  " (adjusted p < 0.05); ", sum(!enough), " measured too rarely to be compared.")
`;

export const LIMPA_SCRIPT = String.raw`# Usage: Rscript run_limpa.R <peptides.tsv> <keep|leave>
# peptides.tsv has one line per peptide and per sample, in the layout of MSstats.
# The condition of the first sample is the reference: a positive log2FoldChange means "higher than in the reference".
# Writes limpa_out/proteins_compared.tsv, limpa_out/protein_abundance.tsv (one column per sample, on a log2 scale)
# and limpa_out/detection_curve.pdf (the chance of seeing a peptide, given its quantity).
suppressPackageStartupMessages({ library(limpa); library(limma) })
args <- commandArgs(trailingOnly = TRUE)
dir.create("limpa_out", showWarnings = FALSE)
long <- read.delim(args[1], colClasses = c(Condition = "character", Run = "character"))
# Methionine oxidises while samples wait. When some waited longer, its peptides change without their protein changing.
if (args[2] == "leave") long <- long[!grepl("M", gsub("\\[[^]]*\\]|\\([^)]*\\)", "", long$PeptideSequence)), ]
samples <- unique(long[c("Run", "Condition")])
conditions <- unique(samples$Condition)
if (length(conditions) != 2) stop("This step compares two conditions, and the table holds ", length(conditions), ".")
group <- factor(samples$Condition, levels = conditions)

# One line per peptide, one column per sample, on a log2 scale, with the same median in every sample.
long$Intensity[which(long$Intensity <= 0)] <- NA
long$feature <- paste(long$ProteinName, long$PeptideSequence, long$PrecursorCharge, sep = "\t")
peptides <- log2(tapply(long$Intensity, list(long$feature, long$Run), function(x) if (all(is.na(x))) NA else sum(x, na.rm = TRUE)))[, samples$Run]
peptides <- peptides[rowSums(!is.na(peptides)) > 0, ]
medians <- apply(peptides, 2, median, na.rm = TRUE)
peptides <- sweep(peptides, 2, medians - mean(medians))
proteins <- sub("\t.*", "", rownames(peptides))

# limpa learns how the chance of missing a peptide grows when its quantity falls,
# then uses the holes of the table as information instead of filling them.
curve <- dpc(peptides)
pdf("limpa_out/detection_curve.pdf"); plotDPC(curve); invisible(dev.off())
abundance <- dpcQuant(peptides, protein.id = proteins, dpc = curve, verbose = FALSE)
measured <- abundance$E
genes <- if (is.null(long$Gene)) rownames(measured) else long$Gene[match(rownames(measured), long$ProteinName)]
write.table(data.frame(protein = rownames(measured), gene = genes, measured, check.names = FALSE), "limpa_out/protein_abundance.tsv",
  sep = "\t", quote = FALSE, row.names = FALSE)

fit <- eBayes(dpcDE(abundance, model.matrix(~group), plot = FALSE))
test <- topTable(fit, coef = 2, number = Inf, sort.by = "none")
compared <- data.frame(gene = genes, protein = rownames(measured), log2FoldChange = test$logFC, pvalue = test$P.Value, padj = test$adj.P.Val)
write.table(compared[order(compared$padj, compared$pvalue), ], "limpa_out/proteins_compared.tsv", sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(compared$padj < 0.05), " of ", nrow(compared), " proteins differ between ", conditions[2], " and ", conditions[1], " (adjusted p < 0.05).")
`;
