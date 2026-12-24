/** Scripts of the mass spectrometry tools. They pass on one table: a line per peptide and per sample, in the layout of MSstats. */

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
fit <- eBayes(lmFit(abundance[enough, ], model.matrix(~group)))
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
