/** R scripts that read alignments and signals along the genome. The exported pipeline writes them next to itself. */
import { OPEN_FIGURE } from "./expression-scripts";

const SAMPLES = String.raw`# samples.tsv has one line per sample and the columns: sample, condition, file (its BAM file).
# The condition of the first sample is the reference: a positive log2FoldChange means "higher than in the reference".
`;

/** The package reads BAM files through their index, so they have to be sorted by position. */
const INDEXED_BAM = String.raw`# Sorts and indexes a BAM file when that was not done yet.
indexed_bam <- function(file) {
  header <- scanBamHeader(file)[[1]]$text
  if (!any(grepl("SO:coordinate", unlist(header[names(header) == "@HD"])))) {
    file <- sortBam(file, sub("[.]bam$", ".sorted", file))
  }
  if (!file.exists(paste0(file, ".bai")) && !file.exists(sub("[.]bam$", ".bai", file))) indexBam(file)
  file
}
`;

const GENE_STARTS = String.raw`# The first base of every gene of the annotation, on the chromosomes that the signal knows.
gene_starts <- function(annotation, signal, reach) {
  genes <- import(annotation, format = "gtf")
  genes <- unlist(range(split(genes, genes$gene_id)))
  known <- seqlengths(BigWigFile(signal))
  genes <- genes[as.character(seqnames(genes)) %in% names(known)]
  if (length(genes) == 0) stop("The signal and the annotation do not name the chromosomes alike.")
  starts <- resize(genes, 1)
  starts[start(starts) > reach & start(starts) + reach <= known[as.character(seqnames(starts))]]
}
`;

export const CSAW_SCRIPT = String.raw`# Usage: Rscript run_csaw.R <samples.tsv> <regions.tsv|regions.bed>
${SAMPLES}# The table lists every region that stands out of the background; the BED file, those that differ (FDR < 0.05).
suppressPackageStartupMessages({ library(csaw); library(edgeR); library(Rsamtools) })
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")
condition <- factor(samples$condition, levels = unique(samples$condition))

${INDEXED_BAM}
files <- vapply(samples$file, indexed_bam, character(1), USE.NAMES = FALSE)
paired <- testPairedEndBam(files[1])
reads <- if (paired) readParam(minq = 20, pe = "both", max.frag = 1000) else readParam(minq = 20)
# Without pairs, the length of the fragments is read from the shift between the two strands.
fragment <- if (paired) NA else maximizeCcf(correlateReads(files, max.dist = 500, param = reads))
if (!is.na(fragment)) fragment <- max(fragment, 100)
windows <- windowCounts(files, width = 150, spacing = 50, ext = fragment, filter = 10 * length(files), param = reads)
# Large bins are mostly background: they set the scale of the samples, and what "above the background" means.
bins <- windowCounts(files, bin = TRUE, width = 10000, param = reads)
keep <- filterWindowsGlobal(windows, bins)$filter > log2(3)
if (!any(keep)) stop("No region stands out of the background in these samples.")
windows <- normFactors(bins, se.out = windows[keep, ])
dge <- asDGEList(windows, group = condition)
design <- model.matrix(~condition)
fit <- glmQLFit(estimateDisp(dge, design), design, robust = TRUE)
tests <- glmQLFTest(fit, coef = 2)$table
regions <- mergeResults(windows, tests, tol = 100, merge.args = list(max.width = 5000))
best <- regions$best
res <- data.frame(chrom = as.character(seqnames(regions$regions)), start = start(regions$regions), end = end(regions$regions),
                  windows = regions$combined$num.tests, log2FoldChange = tests$logFC[best$rep.test],
                  pvalue = regions$combined$PValue, padj = regions$combined$FDR)
res <- res[order(res$pvalue), ]
changed <- res$padj < 0.05
if (tolower(tools::file_ext(args[2])) == "bed") {
  found <- res[changed, ]
  name <- ifelse(found$log2FoldChange > 0, paste0("higher_in_", levels(condition)[2]), paste0("higher_in_", levels(condition)[1]))
  bed <- data.frame(found$chrom, found$start - 1L, found$end, name, pmin(1000L, as.integer(-10 * log10(found$padj))), rep(".", nrow(found)))
  write.table(bed[order(bed[[1]], bed[[2]]), ], args[2], sep = "\t", quote = FALSE, row.names = FALSE, col.names = FALSE)
} else {
  write.table(res, args[2], sep = "\t", quote = FALSE, row.names = FALSE)
}
message(sum(changed), " of ", nrow(res), " regions differ between ", paste(rev(levels(condition)), collapse = " and "), " (FDR < 0.05).")
`;

export const DEXSEQ_SCRIPT = String.raw`# Usage: Rscript run_dexseq.R <samples.tsv> <annotation.gtf> <exons.tsv>
${SAMPLES}# The change is that of the exon compared with the rest of its gene, not that of the gene.
suppressPackageStartupMessages({ library(DEXSeq); library(txdbmaker); library(GenomicAlignments); library(Rsamtools); library(BiocParallel) })
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")
condition <- factor(samples$condition, levels = unique(samples$condition))

${INDEXED_BAM}
files <- setNames(vapply(samples$file, indexed_bam, character(1), USE.NAMES = FALSE), samples$sample)
genes <- suppressWarnings(makeTxDbFromGFF(args[2], format = "gtf"))
# Exons that overlap are cut into parts, so that each part belongs to the same transcripts all along.
parts <- exonicParts(genes, linked.to.single.gene.only = TRUE)
names(parts) <- sprintf("%s:E%03d", parts$gene_id, parts$exonic_part)
paired <- testPairedEndBam(files[[1]])
workers <- MulticoreParam(max(1L, min(nrow(samples), parallel::detectCores())))
counted <- summarizeOverlaps(parts, BamFileList(files), singleEnd = !paired, fragments = paired,
                             ignore.strand = TRUE, inter.feature = FALSE, BPPARAM = workers)
if (sum(assay(counted)) == 0) stop("No read falls on an exon: do the alignments and the annotation name the chromosomes alike?")
keep <- rowSums(assay(counted)) >= 10
parts <- parts[keep]
data <- DEXSeqDataSet(assay(counted)[keep, , drop = FALSE], data.frame(sample = factor(samples$sample), condition = condition),
                      design = ~sample + exon + condition:exon, featureID = sprintf("E%03d", parts$exonic_part), groupID = as.character(parts$gene_id),
                      featureRanges = granges(parts, use.names = FALSE))
data <- estimateDispersions(estimateSizeFactors(data), BPPARAM = workers, quiet = TRUE)
data <- estimateExonFoldChanges(testForDEU(data, BPPARAM = workers), fitExpToVar = "condition", BPPARAM = workers, denominator = levels(condition)[1])
found <- DEXSeqResults(data)
where <- found$genomicData
res <- data.frame(exon = rownames(found), gene = found$groupID, chrom = as.character(seqnames(where)), start = start(where), end = end(where),
                  strand = as.character(strand(where)), meanCount = found$exonBaseMean,
                  log2FoldChange = found[[grep("^log2fold_", colnames(found))[1]]], pvalue = found$pvalue, padj = found$padj)
write.table(res[order(res$pvalue), ], args[3], sep = "\t", quote = FALSE, row.names = FALSE)
changed <- !is.na(res$padj) & res$padj < 0.05
message(sum(changed), " exons of ", length(unique(res$gene[changed])), " genes are used differently between ",
        paste(rev(levels(condition)), collapse = " and "), " (adjusted p < 0.05).")
`;

export const DERFINDER_SCRIPT = String.raw`# Usage: Rscript run_derfinder.R <samples.tsv> <regions.tsv|regions.bed>
${SAMPLES}# The table lists every expressed region; the BED file, those that differ (adjusted p < 0.05).
suppressPackageStartupMessages({ library(derfinder); library(edgeR); library(Rsamtools); library(GenomicAlignments) })
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")
condition <- factor(samples$condition, levels = unique(samples$condition))

${INDEXED_BAM}
files <- setNames(vapply(samples$file, indexed_bam, character(1), USE.NAMES = FALSE), samples$sample)
reads <- idxstatsBam(files[1])
chromosomes <- as.character(reads$seqnames[reads$mapped > 0])
length_of_reads <- median(qwidth(readGAlignments(BamFile(files[1], yieldSize = 10000))))
coverage <- suppressMessages(fullCoverage(files = files, chrs = chromosomes, verbose = FALSE))
# A region is a run of bases covered by at least five reads on average.
found <- suppressMessages(regionMatrix(coverage, cutoff = 5, L = length_of_reads, verbose = FALSE))
found <- Filter(function(x) length(x$regions) > 0, found)
if (length(found) == 0) stop("No region is covered by five reads on average.")
regions <- unlist(GRangesList(lapply(found, function(x) granges(x$regions))), use.names = FALSE)
counts <- round(do.call(rbind, lapply(found, function(x) x$coverageMatrix)))
keep <- width(regions) >= 20
regions <- regions[keep]
dge <- DGEList(counts = counts[keep, , drop = FALSE], group = condition)
design <- model.matrix(~condition)
fit <- glmQLFit(estimateDisp(normLibSizes(dge), design), design, robust = TRUE)
tests <- glmQLFTest(fit, coef = 2)$table
res <- data.frame(region = paste0("ER", seq_along(regions)), chrom = as.character(seqnames(regions)), start = start(regions), end = end(regions),
                  log2FoldChange = tests$logFC, pvalue = tests$PValue, padj = p.adjust(tests$PValue, "BH"))
changed <- res$padj < 0.05
if (tolower(tools::file_ext(args[2])) == "bed") {
  bed <- data.frame(res$chrom, res$start - 1L, res$end, res$region, pmin(1000L, as.integer(-10 * log10(res$padj))), ".")[changed, ]
  write.table(bed, args[2], sep = "\t", quote = FALSE, row.names = FALSE, col.names = FALSE)
} else {
  write.table(res[order(res$pvalue), ], args[2], sep = "\t", quote = FALSE, row.names = FALSE)
}
message(sum(changed), " of ", nrow(res), " expressed regions differ between ", paste(rev(levels(condition)), collapse = " and "), " (adjusted p < 0.05).")
`;

export const SGSEQ_SCRIPT = String.raw`# Usage: Rscript run_sgseq.R <alignments.bam> <annotation.gtf> <splicing.tsv>
# One line per way of splicing a place of a gene, with the share of the transcripts that follow it.
suppressPackageStartupMessages({ library(SGSeq); library(txdbmaker); library(Rsamtools) })
args <- commandArgs(trailingOnly = TRUE)

${INDEXED_BAM}
file <- indexed_bam(args[1])
spliced <- scanBam(BamFile(file, yieldSize = 200000), param = ScanBamParam(what = "cigar", tag = "XS"))[[1]]
if (any(grepl("N", spliced$cigar)) && is.null(spliced$tag$XS)) {
  stop("The alignments do not say the strand of the introns (XS tag). HISAT2 writes it; STAR needs --outSAMstrandField intronMotif.")
}
genes <- suppressWarnings(makeTxDbFromGFF(args[2], format = "gtf"))
features <- convertToTxFeatures(genes)
present <- names(scanBamHeader(file)[[1]]$targets)
seqlevels(features, pruning.mode = "coarse") <- intersect(seqlevels(features), present)
if (length(features) == 0) stop("The alignments and the annotation do not name the chromosomes alike.")
sample <- getBamInfo(data.frame(sample_name = "sample", file_bam = file))
counted <- analyzeFeatures(sample, features = features, verbose = FALSE)
variants <- analyzeVariants(counted, min_denominator = 10)
about <- mcols(variants)
text <- function(x) vapply(as.list(x), paste, character(1), collapse = ",")
res <- data.frame(gene = text(about$geneName), event = about$eventID, variant = about$variantID, type = text(about$variantType),
                  from = about$from, to = about$to, share = round(as.vector(variantFreq(variants)), 4))
res <- res[!is.na(res$share), ]
write.table(res, args[3], sep = "\t", quote = FALSE, row.names = FALSE)
message(length(unique(res$event)), " splicing events measured, ", sum(tapply(res$share, res$event, max) < 0.9), " of them with a real mix of variants.")
`;

export const COVERAGEVIEW_SCRIPT = String.raw`# Usage: Rscript run_coverageview.R <signal.bw> <annotation.gtf> <figure.pdf|png|svg|profile.tsv>
# Averages a signal around the start of every gene, read in the direction of the gene.
suppressPackageStartupMessages({ library(CoverageView); library(rtracklayer) })
args <- commandArgs(trailingOnly = TRUE)

${OPEN_FIGURE}
${GENE_STARTS}
starts <- gene_starts(args[2], args[1], 1000)
places <- tempfile(fileext = ".bed")
write.table(data.frame(seqnames(starts), start(starts), start(starts) + 1L, names(starts), 0, strand(starts)), places,
            sep = "\t", quote = FALSE, row.names = FALSE, col.names = FALSE)
signal <- CoverageBigWigFile(args[1])
found <- cov.matrix(signal, coordfile = places, extend = 1000, bin_width = 10, num_cores = max(1L, parallel::detectCores()))
position <- seq(-1000, by = 10, length.out = nrow(found)) + 5
profile <- rowMeans(found, na.rm = TRUE)
if (tolower(tools::file_ext(args[3])) == "tsv") {
  write.table(data.frame(position = position, mean = profile), args[3], sep = "\t", quote = FALSE, row.names = FALSE)
} else {
  open_figure(args[3], height = 6)
  plot(position, profile, type = "l", lwd = 2, xlab = "Distance from the start of the gene (bases)", ylab = "Mean signal")
  abline(v = 0, lty = 2)
  invisible(dev.off())
}
message(ncol(found), " genes averaged.")
`;

export const ENRICHEDHEATMAP_SCRIPT = String.raw`# Usage: Rscript run_enrichedheatmap.R <signal.bw> <annotation.gtf> <figure.pdf|png|svg>
# One line per gene, from the strongest signal to the weakest, read in the direction of the gene.
suppressPackageStartupMessages({ library(EnrichedHeatmap); library(rtracklayer) })
args <- commandArgs(trailingOnly = TRUE)

${OPEN_FIGURE}
${GENE_STARTS}
starts <- gene_starts(args[2], args[1], 1000)
signal <- import(args[1], which = resize(starts, 2001, fix = "center"))
found <- normalizeToMatrix(signal, starts, value_column = "score", extend = 1000, w = 20, mean_mode = "w0", background = 0)
# A few very strong places would leave the rest of the figure blank.
top <- quantile(found, 0.99, na.rm = TRUE)
if (top <= 0) top <- max(found, na.rm = TRUE)
if (top <= 0) stop("There is no signal around the start of the genes.")
colours <- circlize::colorRamp2(c(0, top / 2, top), c("white", "#f0a35e", "#8c1d18"))
open_figure(args[3], width = 5, height = 8)
draw(EnrichedHeatmap(found, name = "signal", col = colours, axis_name = c("-1 kb", "start", "+1 kb"), column_title = "Start of the genes",
                     use_raster = TRUE, top_annotation = HeatmapAnnotation(mean = anno_enriched())))
invisible(dev.off())
message(nrow(found), " genes drawn.")
`;

export const COPYNUMBER_SCRIPT = String.raw`# Usage: Rscript run_copynumber.R <coverage.bedgraph> <segments.tsv|figure.pdf|png|svg> [window, 10000]
# Finds the stretches of the genome that are covered more, or less, than the rest.
suppressPackageStartupMessages(library(copynumber))
args <- commandArgs(trailingOnly = TRUE)
size <- function(x) {
  unit <- c(k = 1e3, m = 1e6, g = 1e9)[tolower(sub(".*[0-9]", "", x))]
  as.numeric(sub("[kmgKMG]$", "", x)) * if (is.na(unit)) 1 else unit
}
window <- if (length(args) > 2) size(args[3]) else 10000

${OPEN_FIGURE}
x <- read.delim(args[1], header = FALSE, comment.char = "#", col.names = c("chrom", "start", "end", "depth"), colClasses = c("character", "numeric", "numeric", "numeric"))
# Mean depth of each window. A line longer than a window is shared between the windows it covers.
first <- x$start %/% window
last <- (x$end - 1) %/% window
n <- last - first + 1
row <- rep(seq_len(nrow(x)), n)
index <- first[row] + sequence(n) - 1
bases <- pmin(x$end[row], (index + 1) * window) - pmax(x$start[row], index * window)
bins <- aggregate(cbind(bases = bases, total = bases * x$depth[row]), list(index = index, chrom = x$chrom[row]), sum)
bins <- bins[bins$bases >= window / 2, ]
bins$depth <- bins$total / bins$bases
# The package knows 24 chromosomes at most: the longest sequences are kept.
kept <- names(sort(table(bins$chrom), decreasing = TRUE))
kept <- head(kept[table(bins$chrom)[kept] >= 10], 24)
bins <- bins[bins$chrom %in% kept & bins$depth > 0, ]
if (nrow(bins) == 0) stop("No sequence holds ten windows of ", window, " bases: choose a smaller window.")
kept <- kept[order(suppressWarnings(as.numeric(sub("^chr", "", kept, ignore.case = TRUE))), kept)] # 1, 2, 10, then X and Y
bins$number <- match(bins$chrom, kept)
bins <- bins[order(bins$number, bins$index), ]
data <- data.frame(chrom = bins$number, pos = bins$index * window + window / 2, sample = log2(bins$depth / median(bins$depth)))
arms <- rep("p", nrow(data))
clean <- winsorize(data, arms = arms, verbose = FALSE)
found <- pcf(clean, gamma = 40, arms = arms, verbose = FALSE)
# The cleaning flattens the short segments, so their level is read again from the windows themselves.
found$mean <- vapply(seq_len(nrow(found)), function(i) {
  median(data$sample[data$chrom == found$chrom[i] & data$pos >= found$start.pos[i] & data$pos <= found$end.pos[i]])
}, numeric(1))
res <- data.frame(chrom = kept[as.integer(found$chrom)], start = as.integer(found$start.pos - window / 2 + 1), end = as.integer(found$end.pos + window / 2),
                  windows = found$n.probes, log2Ratio = found$mean,
                  state = ifelse(found$mean > 0.2, "gain", ifelse(found$mean < -0.2, "loss", "normal")))
if (tolower(tools::file_ext(args[2])) == "tsv") {
  write.table(res, args[2], sep = "\t", quote = FALSE, row.names = FALSE)
} else {
  open_figure(args[2], width = 12, height = 5)
  ends <- cumsum(tapply(data$pos, data$chrom, max))
  offset <- c(0, head(ends, -1))
  plot(data$pos + offset[data$chrom], pmax(-3, pmin(3, data$sample)), pch = 16, cex = 0.3, col = "grey60", xaxt = "n", xlab = "", ylab = "log2 of the relative depth")
  axis(1, at = (offset + ends) / 2, labels = kept, las = 2, tick = FALSE, cex.axis = 0.7)
  abline(v = ends, col = "grey85")
  shift <- offset[as.integer(found$chrom)]
  segments(res$start + shift, pmax(-3, pmin(3, res$log2Ratio)), res$end + shift, lwd = 3,
           col = c(gain = "#b2182b", loss = "#2166ac", normal = "black")[res$state])
  invisible(dev.off())
}
message(nrow(res), " segments, ", sum(res$state == "gain"), " gains and ", sum(res$state == "loss"), " losses.")
`;
