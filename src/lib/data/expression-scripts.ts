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
# Bring the samples to the same depth, then log so that a highly expressed gene does not flatten the rest.
# Adding 10 keeps weakly expressed genes, whose counts are mostly noise, from looking the most variable.
depth <- colSums(counts)
logged <- log2(sweep(counts, 2, depth / median(depth), "/") + 10)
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

/** Opens the figure that the extension asks for, without needing the svglite package. */
export const OPEN_FIGURE = String.raw`open_figure <- function(file, width = 8, height = 7) {
  switch(tolower(tools::file_ext(file)),
         pdf = pdf(file, width, height),
         svg = svg(file, width, height),
         png = png(file, width, height, units = "in", res = 200),
         stop("The figure must be a .pdf, .png or .svg file: ", file))
}
`;

/** Reads the result table of DESeq2, edgeR, limma and the others, which do not name their columns alike. */
export const READ_RESULTS = String.raw`pick <- function(table, names) {
  found <- intersect(names, colnames(table))
  if (length(found) == 0) stop("This is not a table of differential expression: no column named ", paste(names, collapse = ", "), ".")
  table[[found[1]]]
}
read_results <- function(file) {
  x <- read.delim(file, check.names = FALSE)
  res <- data.frame(gene = as.character(x[[1]]),
                    log2FoldChange = pick(x, c("log2FoldChange", "logFC", "log2FC")),
                    pvalue = pick(x, c("pvalue", "PValue", "P.Value")),
                    padj = pick(x, c("padj", "FDR", "adj.P.Val")))
  res[!is.na(res$log2FoldChange) & !is.na(res$pvalue), ]
}
`;

export const ROTS_SCRIPT = String.raw`# Usage: Rscript run_rots.R <samples.tsv> <results.tsv>
# samples.tsv has one line per sample and the columns: sample, condition, file (its table of counts).
# The condition of the first sample is the reference: a positive log2FoldChange means "higher than in the reference".
# ROTS tunes its own test on the data, by looking for the genes that stay on top when the samples are redrawn.
suppressPackageStartupMessages({ library(ROTS); library(edgeR) })
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")

` + READ_COUNTS + String.raw`
counts <- read_matrix(samples)
condition <- factor(samples$condition, levels = unique(samples$condition))
dge <- DGEList(counts = counts, group = condition)
dge <- normLibSizes(dge[filterByExpr(dge), , keep.lib.sizes = FALSE])
logged <- cpm(dge, log = TRUE)
fit <- ROTS(data = logged, groups = as.integer(condition), B = 1000, seed = 1, log = TRUE)
change <- rowMeans(logged[, condition == levels(condition)[2]]) - rowMeans(logged[, condition == levels(condition)[1]])
res <- data.frame(gene = rownames(logged), log2FoldChange = change, statistic = fit$d, pvalue = fit$pvalue, padj = fit$FDR)
write.table(res[order(res$padj, res$pvalue), ], args[2], sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(res$padj < 0.05, na.rm = TRUE), " genes differ between ", paste(rev(levels(condition)), collapse = " and "), " (adjusted p < 0.05).")
`;

export const EBSEQ_SCRIPT = String.raw`# Usage: Rscript run_ebseq.R <samples.tsv> <results.tsv>
# samples.tsv has one line per sample and the columns: sample, condition, file (its table of counts).
# The condition of the first sample is the reference: a positive log2FoldChange means "higher than in the reference".
# EBSeq gives each gene the probability that it differs (PPDE); padj is the probability that it does not.
suppressPackageStartupMessages(library(EBSeq))
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")

` + READ_COUNTS + String.raw`
counts <- read_matrix(samples)
condition <- factor(samples$condition, levels = unique(samples$condition))
counts <- counts[rowMeans(counts) >= 5, ]
sizes <- MedianNorm(counts)
fit <- EBTest(Data = counts, Conditions = condition, sizeFactors = sizes, maxround = 10)
found <- GetPPMat(fit)
normalised <- GetNormalizedMat(counts, sizes)[rownames(found), ]
mean_of <- function(level) rowMeans(normalised[, condition == level, drop = FALSE])
res <- data.frame(gene = rownames(found),
                  log2FoldChange = log2((mean_of(levels(condition)[2]) + 0.5) / (mean_of(levels(condition)[1]) + 0.5)),
                  PPDE = found[, "PPDE"], pvalue = found[, "PPEE"], padj = found[, "PPEE"])
write.table(res[order(res$padj, res$pvalue), ], args[2], sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(res$padj < 0.05, na.rm = TRUE), " genes differ between ", paste(rev(levels(condition)), collapse = " and "), " (probability over 0.95).")
`;

export const NOISEQ_SCRIPT = String.raw`# Usage: Rscript run_noiseq.R <samples.tsv> <results.tsv>
# samples.tsv has one line per sample and the columns: sample, condition, file (its table of counts).
# The condition of the first sample is the reference: a positive log2FoldChange means "higher than in the reference".
# NOISeq compares the change of each gene with the noise between replicates, without assuming a distribution.
suppressPackageStartupMessages(library(NOISeq))
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")

` + READ_COUNTS + String.raw`
counts <- read_matrix(samples)
condition <- factor(samples$condition, levels = unique(samples$condition))
data <- readData(data = counts, factors = data.frame(condition = condition, row.names = colnames(counts)))
fit <- noiseqbio(data, norm = "tmm", factor = "condition", conditions = levels(condition), filter = 1, random.seed = 1)
found <- fit@results[[1]]
found <- found[!is.na(found$prob), ]
# The sign of its own log2FC follows an order of its own, so the change is computed from the means of the conditions.
mean_of <- function(level) found[[paste0(level, "_mean")]]
change <- log2(mean_of(levels(condition)[2]) / mean_of(levels(condition)[1]))
# For noiseqbio, 1 - prob plays the part of an adjusted p-value.
res <- data.frame(gene = rownames(found), log2FoldChange = change, prob = found$prob, pvalue = 1 - found$prob, padj = 1 - found$prob)
write.table(res[order(res$padj, res$pvalue), ], args[2], sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(res$padj < 0.05, na.rm = TRUE), " genes differ between ", paste(rev(levels(condition)), collapse = " and "), " (probability over 0.95).")
`;

export const ALDEX2_SCRIPT = String.raw`# Usage: Rscript run_aldex2.R <samples.tsv> <results.tsv>
# samples.tsv has one line per sample and the columns: sample, condition, file (its table of counts).
# The condition of the first sample is the reference: a positive log2FoldChange means "higher than in the reference".
# ALDEx2 treats the counts of a sample as shares of a whole, and redraws them to include the noise of the counting.
suppressPackageStartupMessages(library(ALDEx2))
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")

` + READ_COUNTS + String.raw`
counts <- read_matrix(samples)
condition <- factor(samples$condition, levels = unique(samples$condition))
set.seed(1)
labels <- ifelse(condition == levels(condition)[1], "a_reference", "b_compared") # ALDEx2 orders the conditions by name
fit <- aldex(counts[rowSums(counts) > 0, ], labels, mc.samples = 128, test = "t", effect = TRUE, denom = "iqlr")
res <- data.frame(gene = rownames(fit), log2FoldChange = fit$diff.btw, effect = fit$effect, overlap = fit$overlap,
                  pvalue = fit$we.ep, padj = fit$we.eBH)
write.table(res[order(res$padj, res$pvalue), ], args[2], sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(res$padj < 0.05, na.rm = TRUE), " genes differ between ", paste(rev(levels(condition)), collapse = " and "), " (adjusted p < 0.05).")
`;

export const SVA_SCRIPT = String.raw`# Usage: Rscript run_sva.R <samples.tsv> <results.tsv>
# samples.tsv has one line per sample and the columns: sample, condition, file (its table of counts).
# The condition of the first sample is the reference: a positive log2FoldChange means "higher than in the reference".
# sva looks for differences between samples that the conditions do not explain, such as the day of the experiment,
# and edgeR then tests the genes while taking them into account.
suppressPackageStartupMessages({ library(sva); library(edgeR) })
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")

` + READ_COUNTS + String.raw`
counts <- read_matrix(samples)
condition <- factor(samples$condition, levels = unique(samples$condition))
dge <- DGEList(counts = counts, group = condition)
dge <- normLibSizes(dge[filterByExpr(dge), , keep.lib.sizes = FALSE])
design <- model.matrix(~condition)
null <- model.matrix(~1, data = data.frame(condition))
set.seed(1)
hidden <- num.sv(cpm(dge, log = TRUE), design, method = "be")
hidden <- min(hidden, ncol(counts) - 4) # keep at least two degrees of freedom for the test
if (hidden > 0) {
  factors <- svaseq(cpm(dge), design, null, n.sv = hidden)$sv
  colnames(factors) <- paste0("hidden_", seq_len(ncol(factors)))
  design <- cbind(design, factors)
}
message(max(hidden, 0), " hidden factor(s) found and taken into account.")
fit <- glmQLFit(estimateDisp(dge, design), design)
found <- topTags(glmQLFTest(fit, coef = 2), n = Inf)$table
res <- data.frame(gene = rownames(found), log2FoldChange = found$logFC, pvalue = found$PValue, padj = found$FDR)
write.table(res[order(res$padj, res$pvalue), ], args[2], sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(res$padj < 0.05, na.rm = TRUE), " genes differ between ", paste(rev(levels(condition)), collapse = " and "), " (adjusted p < 0.05).")
`;

export const CONSENSUS_SCRIPT = String.raw`# Usage: Rscript run_consensusclusterplus.R <samples.tsv> <groups.tsv|figure.pdf>
# samples.tsv has one line per sample and the columns: sample, condition, file (its table of counts).
# Groups the samples without looking at their condition, and keeps the groups that come back when the data is redrawn.
suppressPackageStartupMessages({ library(ConsensusClusterPlus); library(edgeR) })
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")

` + READ_COUNTS + String.raw`
counts <- read_matrix(samples)
condition <- factor(samples$condition, levels = unique(samples$condition))
dge <- DGEList(counts = counts, group = condition)
dge <- normLibSizes(dge[filterByExpr(dge), , keep.lib.sizes = FALSE])
# The prior keeps weakly expressed genes, whose counts are mostly noise, from looking the most variable.
logged <- cpm(dge, log = TRUE, prior.count = 10)
logged <- logged[head(order(apply(logged, 1, mad), decreasing = TRUE), 1000), ]
logged <- sweep(logged, 1, apply(logged, 1, median))
if (ncol(logged) < 5) stop("Grouping needs at least five samples; there are ", ncol(logged), ".")
most <- max(3, min(6, floor(0.8 * ncol(logged)) - 1)) # each draw holds 80 % of the samples
fits <- ConsensusClusterPlus(logged, maxK = most, reps = 500, pItem = 0.8, pFeature = 1, clusterAlg = "hc",
                             distance = "pearson", seed = 1, plot = "pdf", title = "consensusclusterplus_out")
# Two samples should always, or never, fall together: keep the number of groups with the fewest pairs in between.
unsure <- vapply(2:most, function(k) {
  together <- fits[[k]]$consensusMatrix
  mean(together[lower.tri(together)] > 0.1 & together[lower.tri(together)] < 0.9)
}, numeric(1))
k <- which.min(unsure) + 1
if (tolower(tools::file_ext(args[2])) == "pdf") {
  invisible(file.copy("consensusclusterplus_out/consensus.pdf", args[2], overwrite = TRUE))
} else {
  write.table(data.frame(sample = samples$sample, condition = samples$condition, group = fits[[k]]$consensusClass),
              args[2], sep = "\t", quote = FALSE, row.names = FALSE)
}
message(k, " groups of samples.")
`;

export const COMPLEXHEATMAP_SCRIPT = String.raw`# Usage: Rscript run_complexheatmap.R <samples.tsv> <figure.pdf|png|svg>
# samples.tsv has one line per sample and the columns: sample, condition, file (its table of counts).
# Draws the genes that vary the most, with the samples of each condition side by side.
suppressPackageStartupMessages({ library(ComplexHeatmap); library(edgeR) })
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")

` + READ_COUNTS + String.raw`
counts <- read_matrix(samples)
condition <- factor(samples$condition, levels = unique(samples$condition))
` + OPEN_FIGURE + String.raw`dge <- DGEList(counts = counts, group = condition)
dge <- normLibSizes(dge[filterByExpr(dge), , keep.lib.sizes = FALSE])
# The prior keeps weakly expressed genes, whose counts are mostly noise, from looking the most variable.
logged <- cpm(dge, log = TRUE, prior.count = 10)
keep <- head(order(apply(logged, 1, var), decreasing = TRUE), 50)
scaled <- t(scale(t(logged[keep, , drop = FALSE])))
colours <- setNames(c("#0f766e", "#d97706"), levels(condition))
heat <- Heatmap(scaled, name = "z-score", column_split = condition, cluster_column_slices = FALSE,
                top_annotation = HeatmapAnnotation(condition = condition, col = list(condition = colours)),
                row_names_gp = grid::gpar(fontsize = 7), column_title = NULL)
open_figure(args[2], height = 9)
draw(heat)
invisible(dev.off())
message("Heat map of ", length(keep), " genes over ", ncol(counts), " samples.")
`;

export const PCATOOLS_SCRIPT = String.raw`# Usage: Rscript run_pcatools.R <samples.tsv> <figure.pdf|png|svg|coordinates.tsv>
# samples.tsv has one line per sample and the columns: sample, condition, file (its table of counts).
# Places the samples on a map where similar samples are close together.
suppressPackageStartupMessages({ library(PCAtools); library(edgeR) })
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")

` + READ_COUNTS + String.raw`
counts <- read_matrix(samples)
condition <- factor(samples$condition, levels = unique(samples$condition))
` + OPEN_FIGURE + String.raw`dge <- DGEList(counts = counts, group = condition)
dge <- normLibSizes(dge[filterByExpr(dge), , keep.lib.sizes = FALSE])
# The prior keeps weakly expressed genes, whose counts are mostly noise, from looking the most variable.
logged <- cpm(dge, log = TRUE, prior.count = 10)
fit <- pca(logged, metadata = data.frame(condition = condition, row.names = colnames(logged)), removeVar = 0.1)
if (tolower(tools::file_ext(args[2])) == "tsv") {
  write.table(data.frame(sample = rownames(fit$rotated), condition = condition, fit$rotated), args[2],
              sep = "\t", quote = FALSE, row.names = FALSE)
} else {
  open_figure(args[2])
  print(biplot(fit, colby = "condition", legendPosition = "right", title = "Samples by gene expression"))
  invisible(dev.off())
}
message("The first two axes hold ", round(sum(fit$variance[1:2])), " % of the variation.")
`;

export const VOLCANO_SCRIPT = String.raw`# Usage: Rscript run_enhancedvolcano.R <results.tsv> <figure.pdf|png|svg> [adjusted p, 0.05] [fold, 2]
# results.tsv is the table that DESeq2, edgeR, limma or another test of differential expression wrote.
suppressPackageStartupMessages(library(EnhancedVolcano))
args <- commandArgs(trailingOnly = TRUE)

` + READ_RESULTS + String.raw`` + OPEN_FIGURE + String.raw`res <- read_results(args[1])
res <- res[!is.na(res$padj), ]
max_p <- if (length(args) > 2) as.numeric(args[3]) else 0.05
fold <- if (length(args) > 3) as.numeric(args[4]) else 2
open_figure(args[2], width = 9, height = 8)
print(EnhancedVolcano(res, lab = res$gene, x = "log2FoldChange", y = "padj", pCutoff = max_p, FCcutoff = log2(fold),
                      ylab = bquote(~-Log[10] ~ "adjusted p"), title = "Differential expression", subtitle = NULL,
                      legendLabels = c("Not significant", paste0("Change over ", fold, "-fold"), paste("Adjusted p <", max_p), "Both")))
invisible(dev.off())
message(sum(res$padj < max_p & abs(res$log2FoldChange) > log2(fold)), " genes pass both limits (adjusted p < ", max_p, ", change over ", fold, "-fold).")
`;

export const FGSEA_SCRIPT = String.raw`# Usage: Rscript run_fgsea.R <results.tsv> <gene_sets.gmt> <pathways.tsv>
# results.tsv is the table that DESeq2, edgeR, limma or another test of differential expression wrote.
# gene_sets.gmt has one set per line: its name, a description, then its genes, all separated by tabs.
suppressPackageStartupMessages(library(fgsea))
args <- commandArgs(trailingOnly = TRUE)

` + READ_RESULTS + String.raw`res <- read_results(args[1])
sets <- gmtPathways(args[2])
# Genes go from the most clearly higher to the most clearly lower; ties are broken by the size of the change.
# A z-score grows slower than -log10(p), which would let a few genes with a p-value near 0 decide everything.
res$pvalue <- pmax(res$pvalue, .Machine$double.xmin)
rank <- sign(res$log2FoldChange) * qnorm(res$pvalue / 2, lower.tail = FALSE) + res$log2FoldChange * 1e-6
names(rank) <- res$gene
rank <- sort(rank[!duplicated(names(rank))], decreasing = TRUE)
known <- mean(unique(unlist(sets)) %in% names(rank))
if (known == 0) stop("No gene of the sets is in the table: do both use the same kind of gene names?")
set.seed(1)
found <- fgsea(pathways = sets, stats = rank, minSize = 10, maxSize = 500, eps = 0)
found <- as.data.frame(found[order(found$pval), ])
found$leadingEdge <- vapply(found$leadingEdge, paste, character(1), collapse = ",")
write.table(found, args[3], sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(found$padj < 0.05, na.rm = TRUE), " of ", nrow(found), " gene sets move together (adjusted p < 0.05); ",
        round(100 * known), " % of their genes are in the table.")
`;

export const CLUSTERPROFILER_SCRIPT = String.raw`# Usage: Rscript run_clusterprofiler.R <results.tsv> <gene_sets.gmt> <pathways.tsv|figure.pdf|png|svg> [adjusted p, 0.05] [fold, 1]
# results.tsv is the table that DESeq2, edgeR, limma or another test of differential expression wrote.
# gene_sets.gmt has one set per line: its name, a description, then its genes, all separated by tabs.
# A gene is "changed" when its adjusted p is under the first limit and its change is at least the second one.
suppressPackageStartupMessages(library(clusterProfiler))
args <- commandArgs(trailingOnly = TRUE)
max_p <- if (length(args) > 3) as.numeric(args[4]) else 0.05
fold <- if (length(args) > 4) as.numeric(args[5]) else 1

` + READ_RESULTS + OPEN_FIGURE + String.raw`res <- read_results(args[1])
sets <- read.gmt(args[2])
changed <- res$gene[!is.na(res$padj) & res$padj < max_p & abs(res$log2FoldChange) >= log2(fold)]
if (length(changed) == 0) stop("No gene passes the limits (adjusted p < ", max_p, ", change of at least ", fold, "-fold): there is no list of genes to look into.")
if (!any(res$gene %in% sets$gene)) stop("No gene of the sets is in the table: do both use the same kind of gene names?")
# The genes that were tested are the background: a gene that was never seen cannot be in the list.
found <- enricher(changed, universe = unique(res$gene), TERM2GENE = sets, pvalueCutoff = 1, qvalueCutoff = 1)
table <- if (is.null(found)) data.frame() else as.data.frame(found)
if (nrow(table) == 0) stop("None of the gene sets holds enough of the changed genes to be tested.")
if (tolower(tools::file_ext(args[3])) == "tsv") {
  write.table(table, args[3], sep = "\t", quote = FALSE, row.names = FALSE)
} else {
  open_figure(args[3], width = 9, height = 8)
  print(enrichplot::dotplot(found, showCategory = 20, title = "Gene sets over-represented among the changed genes"))
  invisible(dev.off())
}
message(sum(table$p.adjust < 0.05), " of ", nrow(table), " gene sets hold more of the ", length(changed),
        " changed genes than expected (adjusted p < 0.05).")
`;
