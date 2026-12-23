/** R scripts that an exported pipeline writes next to itself, then runs. */

export const RSUBREAD_SCRIPT = String.raw`# Usage: Rscript run_rsubread.R <alignments.bam> <annotation.gtf> <counts.tsv>
# Counts the reads of one sample per gene, with the Rsubread package.
suppressPackageStartupMessages(library(Rsubread))
args <- commandArgs(trailingOnly = TRUE)
threads <- as.integer(Sys.getenv("THREADS", "1"))
# Paired reads are counted as one fragment; the flag of the first read says which it is.
first <- suppressWarnings(system2("samtools", c("view", "-c", "-f", "1", args[1]), stdout = TRUE, stderr = FALSE))
paired <- length(first) == 1 && !is.na(suppressWarnings(as.numeric(first))) && as.numeric(first) > 0
counts <- featureCounts(files = args[1], annot.ext = args[2], isGTFAnnotationFile = TRUE,
                        GTF.featureType = "exon", GTF.attrType = "gene_id",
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
