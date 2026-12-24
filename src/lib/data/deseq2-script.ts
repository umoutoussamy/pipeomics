/** R script that the exported pipeline writes next to itself, then runs for the DESeq2 step. */
export const DESEQ2_SCRIPT = String.raw`# Usage: Rscript run_deseq2.R <samples.tsv> <results.tsv>
# samples.tsv has one line per sample and the columns: sample, condition, file (its table of counts).
# The condition of the first sample is the reference: a positive log2FoldChange means "higher than in the reference".
suppressPackageStartupMessages(library(DESeq2))
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")

# Raw counts of one sample, whatever tool wrote them.
read_counts <- function(file) {
  first <- readLines(file, n = 1)
  if (startsWith(first, "Name\t")) { # Salmon: one line per transcript
    x <- read.delim(file)
    setNames(round(x$NumReads), x$Name)
  } else if (startsWith(first, "N_unmapped\t")) { # STAR: column 2 is for unstranded libraries
    x <- read.delim(file, header = FALSE)
    x <- x[!startsWith(x$V1, "N_"), ]
    setNames(x$V2, x$V1)
  } else if (startsWith(first, "# Program:featureCounts")) {
    x <- read.delim(file, comment.char = "#")
    setNames(x[[ncol(x)]], x$Geneid)
  } else if (startsWith(first, "Geneid\t") || startsWith(first, "gene\t")) { # featureCounts, Rsubread or any two-column table
    x <- read.delim(file, comment.char = "#")
    setNames(round(as.numeric(x[[ncol(x)]])), x[[1]])
  } else {
    stop("Not a table of counts from featureCounts, Rsubread, STAR or Salmon: ", file)
  }
}

counts <- lapply(samples$file, read_counts)
genes <- names(counts[[1]])
if (!all(vapply(counts, function(x) setequal(names(x), genes), logical(1)))) stop("The samples do not list the same genes.")
counts <- vapply(counts, function(x) as.integer(x[genes]), integer(length(genes)))
dimnames(counts) <- list(genes, samples$sample)

design <- data.frame(condition = factor(samples$condition, levels = unique(samples$condition)), row.names = samples$sample)
dds <- DESeqDataSetFromMatrix(counts, design, ~condition)
dds <- DESeq(dds[rowSums(counts(dds)) >= 10, ])
res <- as.data.frame(results(dds))
res <- res[order(res$padj, res$pvalue), ]
write.table(cbind(gene = rownames(res), res), args[2], sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(res$padj < 0.05, na.rm = TRUE), " genes differ between ", paste(rev(levels(design$condition)), collapse = " and "), " (adjusted p < 0.05).")
`;
