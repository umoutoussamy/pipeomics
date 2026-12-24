/** R scripts that ask what the changed genes do, and one for the species of a community. */
import { OPEN_FIGURE, READ_RESULTS } from "./expression-scripts";

const RESULTS = String.raw`# results.tsv is the table that DESeq2, edgeR, limma or another test of differential expression wrote.
`;

const ORGANISM = String.raw`organisms <- c(human = "org.Hs.eg.db", mouse = "org.Mm.eg.db", yeast = "org.Sc.sgd.db")
organism <- if (length(args) > 2) args[3] else "human"
if (!organism %in% names(organisms)) stop("The organism must be one of: ", paste(names(organisms), collapse = ", "), ".")
suppressPackageStartupMessages(library(organisms[organism], character.only = TRUE))
annotation <- get(organisms[organism])
# Entrez number of each gene, whatever kind of name the table uses.
to_entrez <- function(genes) {
  bare <- sub("[.][0-9]+$", "", genes) # ENSG00000141510.17 is the version 17 of ENSG00000141510
  types <- intersect(c("SYMBOL", "GENENAME", "ENSEMBL", "ORF", "ENTREZID"), keytypes(annotation))
  if (organism != "yeast") types <- setdiff(types, "GENENAME") # elsewhere, this is a long description
  known <- vapply(types, function(type) sum(bare %in% keys(annotation, type)), numeric(1))
  if (max(known) < max(10, 0.1 * length(genes))) {
    stop("Only ", max(known), " of ", length(genes), " gene names are known for ", organism, ". Is it the right organism?")
  }
  type <- types[which.max(known)]
  message(max(known), " of ", length(genes), " genes known, read as ", type, ".")
  found <- rep(NA_character_, length(genes))
  ok <- bare %in% keys(annotation, type)
  found[ok] <- if (type == "ENTREZID") bare[ok] else suppressMessages(mapIds(annotation, bare[ok], "ENTREZID", type, multiVals = "first"))
  found
}
`;

const CHANGED = String.raw`res <- read_results(args[1])
res$entrez <- to_entrez(res$gene)
res <- res[!is.na(res$entrez), ]
changed <- unique(res$entrez[!is.na(res$padj) & res$padj < 0.05])
if (length(changed) == 0) stop("No known gene has an adjusted p-value under 0.05: there is no list of genes to look into.")
`;

const WRITE_ENRICHMENT = (what: string) => String.raw`table <- if (is.null(found)) data.frame() else as.data.frame(found)
if (nrow(table) == 0) stop("None of the ${what} holds enough of the changed genes to be tested.")
if (tolower(tools::file_ext(args[2])) == "tsv") {
  write.table(table, args[2], sep = "\t", quote = FALSE, row.names = FALSE)
} else {
  open_figure(args[2], width = 11, height = 8)
  print(enrichplot::dotplot(found, showCategory = 20, label_format = 60, font.size = 10, title = "Over-represented among the changed genes"))
  invisible(dev.off())
}
message(sum(table$p.adjust < 0.05), " of ", nrow(table), " ${what} hold more of the ", length(changed), " changed genes than expected (adjusted p < 0.05).")
`;

export const REACTOMEPA_SCRIPT = String.raw`# Usage: Rscript run_reactomepa.R <results.tsv> <pathways.tsv|figure.pdf|png|svg> [human|mouse|yeast]
${RESULTS}suppressPackageStartupMessages(library(ReactomePA))
args <- commandArgs(trailingOnly = TRUE)

${READ_RESULTS}${OPEN_FIGURE}${ORGANISM}
${CHANGED}# The genes that were tested are the background: a gene that was never seen cannot be in the list.
found <- enrichPathway(changed, organism = organism, universe = unique(res$entrez), pvalueCutoff = 1, qvalueCutoff = 1, readable = organism != "yeast")
${WRITE_ENRICHMENT("pathways")}`;

export const DOSE_SCRIPT = String.raw`# Usage: Rscript run_dose.R <results.tsv> <diseases.tsv|figure.pdf|png|svg>
${RESULTS}# The links between genes and diseases are those of the Human Disease Ontology: human genes only.
suppressPackageStartupMessages(library(DOSE))
args <- commandArgs(trailingOnly = TRUE)

${READ_RESULTS}${OPEN_FIGURE}${ORGANISM}
${CHANGED}# The genes that were tested are the background: a gene that was never seen cannot be in the list.
found <- enrichDO(changed, universe = unique(res$entrez), pvalueCutoff = 1, qvalueCutoff = 1, readable = TRUE)
${WRITE_ENRICHMENT("diseases")}`;

export const TOPGO_SCRIPT = String.raw`# Usage: Rscript run_topgo.R <results.tsv> <terms.tsv> [human|mouse|yeast] [BP|MF|CC]
${RESULTS}suppressPackageStartupMessages(library(topGO))
args <- commandArgs(trailingOnly = TRUE)

${READ_RESULTS}${ORGANISM}ontology <- if (length(args) > 3) args[4] else "BP"
${CHANGED}tested <- unique(res$entrez)
selected <- setNames(factor(as.integer(tested %in% changed), levels = 0:1), tested)
links <- suppressMessages(AnnotationDbi::select(annotation, tested, c("GO", "ONTOLOGY"), "ENTREZID"))
links <- unique(links[!is.na(links$GO) & links$ONTOLOGY == ontology, c("ENTREZID", "GO")])
data <- suppressMessages(new("topGOdata", ontology = ontology, allGenes = selected, nodeSize = 10,
                             annot = annFUN.gene2GO, gene2GO = split(links$GO, links$ENTREZID)))
# weight01 gives the genes to the most precise term that explains them, so that its broader terms do not all come out.
test <- suppressMessages(runTest(data, algorithm = "weight01", statistic = "fisher"))
p <- score(test)
counted <- termStat(data, names(p))
names_of <- suppressMessages(AnnotationDbi::select(GO.db::GO.db, names(p), "TERM", "GOID"))
table <- data.frame(term = names(p), name = names_of$TERM[match(names(p), names_of$GOID)], genes = counted$Annotated,
                    changed = counted$Significant, expected = counted$Expected, pvalue = p, padj = p.adjust(p, "BH"))
write.table(table[order(table$pvalue), ], args[2], sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(table$padj < 0.05), " of ", nrow(table), " terms hold more of the ", length(changed), " changed genes than expected (adjusted p < 0.05).")
`;

export const GOSEMSIM_SCRIPT = String.raw`# Usage: Rscript run_gosemsim.R <results.tsv> <similarity.tsv|figure.pdf|png|svg> [human|mouse|yeast] [BP|MF|CC]
${RESULTS}# Compares the functions of the 60 most significant genes: 1 for the same functions, 0 for nothing in common.
suppressPackageStartupMessages(library(GOSemSim))
args <- commandArgs(trailingOnly = TRUE)

${READ_RESULTS}${OPEN_FIGURE}${ORGANISM}ontology <- if (length(args) > 3) args[4] else "BP"
${CHANGED}best <- res[res$entrez %in% changed, ]
best <- best[order(best$pvalue), ]
best <- head(best[!duplicated(best$entrez), ], 60)
data <- suppressMessages(godata(annoDb = organisms[[organism]], ont = ontology, computeIC = FALSE))
found <- mgeneSim(best$entrez, semData = data, measure = "Wang", combine = "BMA", verbose = FALSE)
if (!is.matrix(found) || nrow(found) < 3) stop("Fewer than three of the changed genes have a known function: there is nothing to compare.")
rownames(found) <- colnames(found) <- best$gene[match(rownames(found), best$entrez)]
order <- hclust(as.dist(1 - found), method = "average")$order
found <- found[order, order]
if (tolower(tools::file_ext(args[2])) == "tsv") {
  write.table(cbind(gene = rownames(found), as.data.frame(found, check.names = FALSE)), args[2], sep = "\t", quote = FALSE, row.names = FALSE)
} else {
  open_figure(args[2], width = 9, height = 9)
  par(cex.main = 0.9, oma = c(0, 0, 1, 0))
  heatmap(found, scale = "none", symm = TRUE, distfun = function(x) as.dist(1 - x), hclustfun = function(x) hclust(x, "average"),
          col = hcl.colors(50, "Teal", rev = TRUE), margins = c(7, 7), main = "Genes with similar functions")
  invisible(dev.off())
}
message(nrow(found), " genes compared, ", sum(found[upper.tri(found)] > 0.7), " pairs with close functions (over 0.7).")
`;

export const GOSEQ_SCRIPT = String.raw`# Usage: Rscript run_goseq.R <results.tsv> <annotation.gtf> <gene_sets.gmt> <sets.tsv>
${RESULTS}# gene_sets.gmt has one set per line: its name, a description, then its genes, all separated by tabs.
suppressPackageStartupMessages({ library(goseq); library(rtracklayer) })
args <- commandArgs(trailingOnly = TRUE)

${READ_RESULTS}res <- read_results(args[1])
res <- res[!duplicated(res$gene), ]
exons <- import(args[2], format = "gtf", feature.type = "exon")
# The table may name the genes by their identifier or by their name.
by <- if (!is.null(exons$gene_name) && sum(res$gene %in% exons$gene_name) > sum(res$gene %in% exons$gene_id)) exons$gene_name else exons$gene_id
exons <- exons[by %in% res$gene]
if (length(exons) == 0) stop("No gene of the table is in the annotation: do both use the same kind of gene names?")
lengths <- sum(width(reduce(split(exons, by[by %in% res$gene]))))
res <- res[res$gene %in% names(lengths), ]
lines <- strsplit(readLines(args[3]), "\t")
sets <- data.frame(gene = unlist(lapply(lines, function(x) x[-(1:2)])), set = rep(vapply(lines, "[", character(1), 1), pmax(lengths(lines) - 2, 0)))
sets <- unique(sets[sets$gene %in% res$gene, ])
if (nrow(sets) == 0) stop("No gene of the sets is in the table: do both use the same kind of gene names?")
changed <- setNames(as.integer(!is.na(res$padj) & res$padj < 0.05), res$gene)
if (sum(changed) == 0) stop("No gene has an adjusted p-value under 0.05: there is no list of genes to look into.")
# Long genes give more reads, so they are called different more often. This curve measures by how much.
curve <- nullp(changed, bias.data = as.numeric(lengths[res$gene]), plot.fit = FALSE)
found <- suppressMessages(goseq(curve, gene2cat = sets, use_genes_without_cat = TRUE))
table <- data.frame(set = found$category, genes = found$numInCat, changed = found$numDEInCat, pvalue = found$over_represented_pvalue,
                    padj = p.adjust(found$over_represented_pvalue, "BH"))
write.table(table[order(table$pvalue), ], args[4], sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(table$padj < 0.05), " of ", nrow(table), " gene sets hold more of the ", sum(changed), " changed genes than expected from their length (adjusted p < 0.05).")
`;

export const METAGENOMESEQ_SCRIPT = String.raw`# Usage: Rscript run_metagenomeseq.R <samples.tsv> <species.tsv>
# samples.tsv has one line per sample and the columns: sample, condition, file (its Kraken report).
# The condition of the first sample is the reference: a positive log2FoldChange means "higher than in the reference".
suppressPackageStartupMessages(library(metagenomeSeq))
args <- commandArgs(trailingOnly = TRUE)
samples <- read.delim(args[1], colClasses = "character")
condition <- factor(samples$condition, levels = unique(samples$condition))
read_species <- function(file) {
  x <- read.delim(file, header = FALSE, quote = "", col.names = c("share", "reads", "own", "rank", "taxid", "name"), strip.white = TRUE)
  x <- x[x$rank == "S", ]
  setNames(x$reads, x$name)
}
reports <- lapply(samples$file, read_species)
species <- unique(unlist(lapply(reports, names)))
counts <- vapply(reports, function(x) { x <- x[species]; x[is.na(x)] <- 0; as.numeric(x) }, numeric(length(species)))
dimnames(counts) <- list(species, samples$sample)
# A species has to be seen in enough samples to be compared.
counts <- counts[rowSums(counts > 0) >= max(2, min(table(condition))), , drop = FALSE]
# With very few species, one that grows makes the others look smaller, and they come out as changed.
if (nrow(counts) < 10) stop("Fewer than 10 species are seen in enough samples: there is too little to compare.")
data <- newMRexperiment(counts)
# The species that grow a lot must not make the others look smaller: only the lower part of each sample sets its scale.
data <- cumNorm(data, p = suppressMessages(cumNormStatFast(data)))
fit <- fitFeatureModel(data, model.matrix(~condition))
found <- MRfulltable(fit, number = nrow(counts), group = 3)
res <- data.frame(species = rownames(found), log2FoldChange = found$logFC, pvalue = found$pvalues, padj = found$adjPvalues)
write.table(res[order(res$pvalue), ], args[2], sep = "\t", quote = FALSE, row.names = FALSE)
message(sum(res$padj < 0.05, na.rm = TRUE), " of ", nrow(res), " species differ between ", paste(rev(levels(condition)), collapse = " and "), " (adjusted p < 0.05).")
`;
