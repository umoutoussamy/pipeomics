/** R scripts of the gene expression steps that the exported pipeline writes next to itself. */

const READ_COUNTS = String.raw`# Raw counts of one sample, whatever tool wrote them.
read_counts <- function(file) {
  first <- readLines(file, n = 1)
  if (startsWith(first, "Name\t")) { # Salmon: one line per transcript
    x <- read.delim(file)
    setNames(round(x$NumReads), x$Name)
  } else if (startsWith(first, "N_unmapped\t")) { # STAR: column 2 is for unstranded libraries
    x <- read.delim(file, header = FALSE)
    x <- x[!startsWith(x$V1, "N_"), ]
    setNames(x$V2, x$V1)
  } else if (startsWith(first, "# Program:featureCounts") || startsWith(first, "Geneid\t") || startsWith(first, "gene\t")) {
    x <- read.delim(file, comment.char = "#")
    setNames(round(as.numeric(x[[ncol(x)]])), x[[1]])
  } else {
    stop("Not a table of counts from featureCounts, Rsubread, STAR or Salmon: ", file)
  }
}

read_matrix <- function(samples) {
  counts <- lapply(samples$file, read_counts)
  genes <- names(counts[[1]])
  if (!all(vapply(counts, function(x) setequal(names(x), genes), logical(1)))) stop("The samples do not list the same genes.")
  counts <- vapply(counts, function(x) as.integer(x[genes]), integer(length(genes)))
  dimnames(counts) <- list(genes, samples$sample)
  counts
}
`;

export const EDGER_SCRIPT = String.raw`# Usage: Rscript run_edger.R <samples.tsv> <results.tsv>
# samples.tsv has one line per sample and the columns: sample, condition, file (its table of counts).
# The condition of the first sample is the reference: a positive logFC means "higher than in the reference".
suppressPackageStartupMessages(library(edgeR))
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")

` + READ_COUNTS + String.raw`
counts <- read_matrix(samples)
condition <- factor(samples$condition, levels = unique(samples$condition))
dge <- DGEList(counts = counts, group = condition)
dge <- dge[filterByExpr(dge), , keep.lib.sizes = FALSE]
dge <- normLibSizes(dge)
design <- model.matrix(~condition)
dge <- estimateDisp(dge, design)
fit <- glmQLFit(dge, design)
res <- topTags(glmQLFTest(fit, coef = 2), n = Inf)$table
write.table(cbind(gene = rownames(res), res), args[2], sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(res$FDR < 0.05, na.rm = TRUE), " genes differ between ", paste(rev(levels(condition)), collapse = " and "), " (FDR < 0.05).")
`;

export const LIMMA_SCRIPT = String.raw`# Usage: Rscript run_limma.R <samples.tsv> <results.tsv>
# samples.tsv has one line per sample and the columns: sample, condition, file (its table of counts).
# limma-voom weighs each count by how precise it is, then fits the same linear model as for microarrays.
suppressPackageStartupMessages({ library(limma); library(edgeR) })
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")

` + READ_COUNTS + String.raw`
counts <- read_matrix(samples)
condition <- factor(samples$condition, levels = unique(samples$condition))
dge <- DGEList(counts = counts, group = condition)
dge <- normLibSizes(dge[filterByExpr(dge), , keep.lib.sizes = FALSE])
design <- model.matrix(~condition)
fit <- eBayes(lmFit(voom(dge, design), design))
res <- topTable(fit, coef = 2, number = Inf, sort.by = "P")
write.table(cbind(gene = rownames(res), res), args[2], sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(res$adj.P.Val < 0.05, na.rm = TRUE), " genes differ between ", paste(rev(levels(condition)), collapse = " and "), " (adjusted p < 0.05).")
`;

export const PHEATMAP_SCRIPT = String.raw`# Usage: Rscript run_pheatmap.R <samples.tsv> <figure.pdf|png|svg>
# samples.tsv has one line per sample and the columns: sample, condition, file (its table of counts).
# Draws the genes that vary the most between the samples, on a scale of colour.
suppressPackageStartupMessages(library(pheatmap))
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")

` + READ_COUNTS + String.raw`
counts <- read_matrix(samples)
if (ncol(counts) < 2) stop("A heat map needs several samples.")
# log so that a highly expressed gene does not flatten the rest, then centre each gene on its own mean.
logged <- log2(counts + 1)
logged <- logged[apply(logged, 1, var) > 0, , drop = FALSE]
keep <- head(order(apply(logged, 1, var), decreasing = TRUE), min(50, nrow(logged)))
annotation <- data.frame(condition = samples$condition, row.names = samples$sample)
pheatmap(logged[keep, , drop = FALSE], scale = "row", filename = args[2], annotation_col = annotation,
         main = paste("The", length(keep), "genes that vary the most"), fontsize_row = 7)
message("Heat map of ", length(keep), " genes over ", ncol(counts), " samples written to ", args[2], ".")
`;

export const TXIMPORT_SCRIPT = String.raw`# Usage: Rscript run_tximport.R <quant.sf> <transcript_to_gene.tsv> <counts.tsv>
# Salmon counts transcripts; most analyses want genes. tximport adds up the transcripts of each gene,
# and corrects for their length, which a plain sum does not do.
suppressPackageStartupMessages(library(tximport))
args <- commandArgs(trailingOnly = TRUE)
tx2gene <- read.delim(args[2], header = FALSE, col.names = c("transcript", "gene"), colClasses = "character")
if (startsWith(tx2gene$transcript[1], "transcript")) tx2gene <- tx2gene[-1, ]
# dropInfReps avoids needing the jsonlite package, which Salmon's bootstrap samples would be read with.
imported <- tximport(args[1], type = "salmon", tx2gene = tx2gene, ignoreTxVersion = TRUE, dropInfReps = TRUE)
counts <- round(imported$counts[, 1])
write.table(data.frame(Geneid = names(counts), count = as.integer(counts)), args[3],
            sep = "\t", quote = FALSE, row.names = FALSE)
message(length(counts), " genes counted from ", nrow(tx2gene), " transcripts.")
`;
