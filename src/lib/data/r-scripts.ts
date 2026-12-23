/** R scripts that an exported pipeline writes next to itself, then runs. */

export const RSUBREAD_SCRIPT = String.raw`# Usage: Rscript run_rsubread.R <alignments.bam> <annotation.gtf> <counts.tsv> [strand]
# Counts the reads of one sample per gene, with the Rsubread package.
# strand: 0 = not stranded, 1 = read 1 follows the gene, 2 = read 1 is opposite to the gene.
suppressPackageStartupMessages(library(Rsubread))
args <- commandArgs(trailingOnly = TRUE)
threads <- as.integer(Sys.getenv("THREADS", "1"))
# Paired reads are counted as one fragment; the flag of the first read says which it is.
first <- suppressWarnings(system2("samtools", c("view", "-c", "-f", "1", args[1]), stdout = TRUE, stderr = FALSE))
paired <- length(first) == 1 && !is.na(suppressWarnings(as.numeric(first))) && as.numeric(first) > 0
counts <- featureCounts(files = args[1], annot.ext = args[2], isGTFAnnotationFile = TRUE,
                        GTF.featureType = "exon", GTF.attrType = "gene_id",
                        strandSpecific = if (length(args) > 3) as.integer(args[4]) else 0L,
                        nthreads = threads, isPairedEnd = paired, countReadPairs = paired)
table <- data.frame(Geneid = rownames(counts$counts), count = as.integer(counts$counts[, 1]))
write.table(table, args[3], sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(table$count), " reads counted over ", nrow(table), " genes.")
`;

export const MSA_SCRIPT = String.raw`# Usage: Rscript run_msa.R <sequences.fasta> <alignment.fasta>
# Aligns the sequences with Clustal Omega, through the msa package.
suppressPackageStartupMessages({ library(msa); library(Biostrings) })
args <- commandArgs(trailingOnly = TRUE)
letters_in <- readLines(args[1], n = 400)
letters_in <- paste(letters_in[!startsWith(letters_in, ">")], collapse = "")
nucleotide <- nchar(gsub("[^ACGTUNacgtun-]", "", letters_in)) > 0.9 * nchar(letters_in)
seqs <- if (nucleotide) readDNAStringSet(args[1]) else readAAStringSet(args[1])
aln <- msa(seqs, method = "ClustalOmega")
writeXStringSet(as(unmasked(aln), if (nucleotide) "DNAStringSet" else "AAStringSet"), args[2])
message(length(seqs), " sequences aligned over ", width(unmasked(aln))[1], " columns.")
`;

export const GREYLIST_SCRIPT = String.raw`# Usage: Rscript run_greylistchip.R <alignments.bam> <greylist.bed>
# Lists the regions where reads pile up in a control sample, which a peak caller should ignore.
suppressPackageStartupMessages({ library(GreyListChIP); library(Rsamtools); library(rtracklayer) })
args <- commandArgs(trailingOnly = TRUE)
targets <- scanBamHeader(args[1])[[1]]$targets
# Seqinfo moved out of GenomeInfoDb in recent Bioconductor releases.
seqinfo_of <- if ("Seqinfo" %in% rownames(installed.packages())) Seqinfo::Seqinfo else GenomeInfoDb::Seqinfo
karyotype <- seqinfo_of(names(targets), as.integer(targets))
grey <- new("GreyList", karyotype = karyotype)
grey <- countReads(grey, args[1])
grey <- calcThreshold(grey, reps = 10, sampleSize = 5000)
grey <- makeGreyList(grey)
export(grey, con = args[2], type = "bed")
`;

export const RBOWTIE_SCRIPT = String.raw`# Usage: Rscript run_rbowtie.R <reads.fastq> <reference.fasta> <alignments.sam>
# Builds the index of the reference, then aligns the reads with bowtie, inside R.
suppressPackageStartupMessages(library(Rbowtie))
args <- commandArgs(trailingOnly = TRUE)
threads <- as.integer(Sys.getenv("THREADS", "1"))
bowtie_build(args[2], outdir = "rbowtie_index", prefix = "index", force = TRUE)
bowtie(sequences = args[1], index = "rbowtie_index/index", outfile = args[3],
       sam = TRUE, force = TRUE, threads = threads, type = "single")
`;

export const GGTREE_SCRIPT = String.raw`# Usage: Rscript run_ggtree.R <tree.newick> <figure.pdf|png|svg>
# Draws a phylogenetic tree; the extension of the second argument chooses the kind of file.
suppressPackageStartupMessages({ library(ggtree); library(ggplot2); library(ape) })
args <- commandArgs(trailingOnly = TRUE)
tree <- read.tree(args[1])
leaves <- length(tree$tip.label)
depth <- max(node.depth.edgelength(tree))
figure <- ggtree(tree) + geom_tiplab(size = 3) + theme_tree2() +
  ggtitle(paste(leaves, "sequences")) + xlim(0, depth * 1.6)
ggsave(args[2], figure, width = 8, height = max(3, 0.25 * leaves), limitsize = FALSE)
message("Tree of ", leaves, " sequences written to ", args[2], ".")
`;

export const DECIPHER_SCRIPT = String.raw`# Usage: Rscript run_decipher.R <sequences.fasta> <alignment.fasta>
# Aligns the sequences with DECIPHER, which takes the predicted structure of the proteins into account.
suppressPackageStartupMessages({ library(DECIPHER); library(Biostrings) })
args <- commandArgs(trailingOnly = TRUE)
threads <- as.integer(Sys.getenv("THREADS", "1"))
letters_in <- readLines(args[1], n = 400)
letters_in <- paste(letters_in[!startsWith(letters_in, ">")], collapse = "")
nucleotide <- nchar(gsub("[^ACGTUNacgtun-]", "", letters_in)) > 0.9 * nchar(letters_in)
seqs <- if (nucleotide) readDNAStringSet(args[1]) else readAAStringSet(args[1])
aln <- AlignSeqs(RemoveGaps(seqs), processors = threads, verbose = FALSE)
writeXStringSet(aln, args[2])
message(length(aln), " sequences aligned over ", width(aln)[1], " columns.")
`;

export const GENOMATION_SCRIPT = String.raw`# Usage: Rscript run_genomation.R <signal.bw> <annotation.gtf> <figure.pdf|png|svg|profile.tsv>
# Averages a signal around the start of every gene, read in the direction of the gene.
suppressPackageStartupMessages({ library(genomation); library(rtracklayer) })
args <- commandArgs(trailingOnly = TRUE)
genes <- import(args[2], format = "gtf")
genes <- unlist(range(split(genes, genes$gene_id)))
known <- seqlengths(BigWigFile(args[1]))
genes <- genes[as.character(seqnames(genes)) %in% names(known)]
if (length(genes) == 0) stop("The signal and the annotation do not name the chromosomes alike.")
around <- promoters(genes, upstream = 1000, downstream = 1000)
around <- around[start(around) > 0 & end(around) <= known[as.character(seqnames(around))]]
scores <- ScoreMatrix(target = args[1], windows = around, type = "bigWig", strand.aware = TRUE)
position <- seq(-1000, 999)
extension <- tolower(tools::file_ext(args[3]))
if (extension == "tsv") {
  write.table(data.frame(position = position, mean = colMeans(scores, na.rm = TRUE)), args[3],
              sep = "\t", quote = FALSE, row.names = FALSE)
} else {
  switch(extension, pdf = pdf(args[3], 8, 6), svg = svg(args[3], 8, 6), png = png(args[3], 8, 6, units = "in", res = 200),
         stop("The figure must be a .pdf, .png or .svg file: ", args[3]))
  plotMeta(scores, xcoords = position, xlab = "Distance from the start of the gene (bases)", ylab = "Mean signal")
  invisible(dev.off())
}
message(nrow(scores), " genes averaged.")
`;

export const CHIPSEEKER_SCRIPT = String.raw`# Usage: Rscript run_chipseeker.R <peaks.bed> <annotation.gtf> <annotated_peaks.tsv|figure.pdf|png|svg>
# Says for each peak which gene is the nearest, and whether the peak is in a promoter, an exon, an intron or between genes.
suppressPackageStartupMessages({ library(ChIPseeker); library(txdbmaker) })
args <- commandArgs(trailingOnly = TRUE)
peaks <- readPeakFile(args[1])
genes <- suppressWarnings(makeTxDbFromGFF(args[2], format = "gtf"))
known <- as.character(seqnames(peaks)) %in% seqlevels(genes)
if (!any(known)) stop("The peaks and the annotation do not name the chromosomes alike.")
# A promoter is taken as the 3 000 bases on each side of the start of a gene; 1 000 suits small genomes better.
reach <- as.integer(Sys.getenv("PROMOTER_SIZE", "3000"))
found <- annotatePeak(peaks[known], tssRegion = c(-reach, reach), TxDb = genes, verbose = FALSE)
extension <- tolower(tools::file_ext(args[3]))
if (extension == "tsv") {
  write.table(as.data.frame(found), args[3], sep = "\t", quote = FALSE, row.names = FALSE)
} else {
  switch(extension, pdf = pdf(args[3], 9, 4), svg = svg(args[3], 9, 4), png = png(args[3], 9, 4, units = "in", res = 200),
         stop("The figure must be a .pdf, .png or .svg file: ", args[3]))
  print(plotAnnoBar(found, title = "Where the peaks fall"))
  invisible(dev.off())
}
promoter <- startsWith(as.data.frame(found)$annotation, "Promoter")
message(length(promoter), " of ", length(peaks), " peaks annotated, ", round(100 * mean(promoter)), " % of them in a promoter.")
`;
