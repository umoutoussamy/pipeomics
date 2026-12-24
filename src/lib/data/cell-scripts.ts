/** Scripts of the single-cell tools. They read the cells × genes table of AnnData (.h5ad), and those in Python write it too. */

export const SCRUBLET_SCRIPT = String.raw`# Usage: python run_scrublet.py <counts.h5ad> <counts_without_doublets.h5ad>
# Finds the droplets that held two cells: Scrublet adds pairs of cells of the sample, then looks for cells that resemble them.
import sys
import anndata as ad
import numpy as np
import scrublet as scr
from scipy import sparse

data = ad.read_h5ad(sys.argv[1])
if data.n_obs < 100:
    sys.exit(f"Only {data.n_obs} cells: Scrublet needs at least 100.")
counts = sparse.csc_matrix(data.X)
scrub = scr.Scrublet(counts, expected_doublet_rate=0.06, random_state=0)
scores, doublets = scrub.scrub_doublets(min_counts=2, min_cells=3, min_gene_variability_pctl=85, n_prin_comps=30, verbose=False)
if doublets is None:
    print("No clear limit between single cells and doublets: every cell is kept, with its score in doublet_score.", file=sys.stderr)
    doublets = np.zeros(data.n_obs, dtype=bool)
data.obs["doublet_score"] = scores
data[~doublets].copy().write_h5ad(sys.argv[2], compression="gzip")
print(f"{int(doublets.sum())} doublets removed, {int((~doublets).sum())} cells kept.", file=sys.stderr)
`;

export const SCANPY_SCRIPT = String.raw`# Usage: python run_scanpy.py <counts.h5ad> <min genes per cell> <max % of mitochondrial counts> <resolution>
# Leaves out poor cells, groups the others by the genes they use, and finds the genes that mark each group.
# Writes scanpy_out/markers.tsv, scanpy_out/cells.h5ad and scanpy_out/groups.pdf, .png and .svg.
import os
import sys
import warnings

import matplotlib
matplotlib.use("Agg")
import anndata as ad
import scanpy as sc

warnings.filterwarnings("ignore")
min_genes, max_mito, resolution = int(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4])
os.makedirs("scanpy_out", exist_ok=True)
data = ad.read_h5ad(sys.argv[1])
before = data.n_obs
# simpleaf names the genes by their identifier in the annotation, and keeps their symbol aside.
if "gene_names" in data.var:
    data.var_names = data.var["gene_names"].astype(str).tolist()
data.var_names_make_unique()
# The mitochondrial genes are named MT- in human and mt- in mouse. A cell that has mostly those was dying.
data.var["mito"] = data.var_names.str.upper().str.startswith("MT-")
if not data.var["mito"].any():
    print("No gene named MT-... in the annotation: the mitochondrial limit is not applied.", file=sys.stderr)
sc.pp.calculate_qc_metrics(data, qc_vars=["mito"], percent_top=None, inplace=True)
data = data[(data.obs["n_genes_by_counts"] >= min_genes) & (data.obs["pct_counts_mito"] <= max_mito)].copy()
sc.pp.filter_genes(data, min_cells=3)
print(f"{data.n_obs} of {before} cells kept, {data.n_vars} genes.", file=sys.stderr)
if data.n_obs < 100:
    sys.exit("Fewer than 100 cells are left: there is too little to form groups. Check the limits.")

data.layers["counts"] = data.X.copy()
sc.pp.normalize_total(data, target_sum=1e4)
sc.pp.log1p(data)
sc.pp.highly_variable_genes(data, n_top_genes=2000)
sc.pp.pca(data, n_comps=30, mask_var="highly_variable", random_state=0)
sc.pp.neighbors(data, n_neighbors=15, random_state=0)
sc.tl.umap(data, random_state=0)
sc.tl.leiden(data, resolution=resolution, flavor="igraph", n_iterations=2, directed=False, random_state=0, key_added="group")
groups = data.obs["group"].cat.categories
print(f"{len(groups)} groups: " + ", ".join(f"{g} ({(data.obs['group'] == g).sum()} cells)" for g in groups), file=sys.stderr)

if len(groups) > 1:
    sc.tl.rank_genes_groups(data, "group", method="wilcoxon", pts=True)
    markers = sc.get.rank_genes_groups_df(data, group=None, pval_cutoff=0.05, log2fc_min=1)
    markers = markers[markers["pct_nz_group"] >= 0.25].rename(columns={
        "names": "gene", "scores": "score", "logfoldchanges": "log2FoldChange", "pvals": "pvalue", "pvals_adj": "padj",
        "pct_nz_group": "share_of_cells_in_group", "pct_nz_reference": "share_of_other_cells"})
    markers.to_csv("scanpy_out/markers.tsv", sep="\t", index=False)
else:
    sys.exit("All the cells fall in one group: raise the resolution.")
data.write_h5ad("scanpy_out/cells.h5ad", compression="gzip")
figure = sc.pl.umap(data, color="group", legend_loc="on data", title=f"{data.n_obs} cells in {len(groups)} groups", show=False).figure
for kind in ("pdf", "png", "svg"):
    figure.savefig(f"scanpy_out/groups.{kind}", dpi=200, bbox_inches="tight")
`;

export const CELLTYPIST_SCRIPT = String.raw`# Usage: python run_celltypist.py <cells.h5ad> <folder that holds the model>
# Gives each cell the name of its type, by comparison with a model learnt on cells that experts have named.
# Writes celltypist_out/cell_types.tsv, celltypist_out/cells.h5ad and celltypist_out/cell_types.pdf, .png and .svg.
import glob
import os
import sys
import warnings

import matplotlib
matplotlib.use("Agg")
import anndata as ad
import celltypist
import scanpy as sc

warnings.filterwarnings("ignore")
os.makedirs("celltypist_out", exist_ok=True)
data = ad.read_h5ad(sys.argv[1])
found = sorted(glob.glob(os.path.join(sys.argv[2], "*.pkl")))
if len(found) != 1:
    sys.exit(f"{sys.argv[2]} must hold one model (.pkl), and it holds {len(found)}.")
model = os.path.abspath(found[0])

# The names of the genes must be their symbols: simpleaf keeps them aside.
if "gene_names" in data.var:
    data.var_names = data.var["gene_names"].astype(str).tolist()
data.var_names_make_unique()
# CellTypist wants 10,000 counts per cell, on a log scale. Scanpy keeps the raw counts aside.
cells = data.copy()
if "counts" in cells.layers:
    cells.X = cells.layers["counts"].copy()
sc.pp.filter_cells(cells, min_counts=1)
sc.pp.normalize_total(cells, target_sum=1e4)
sc.pp.log1p(cells)

# Neighbouring cells vote for one name, which corrects the odd cell.
result = celltypist.annotate(cells, model=model, majority_voting=True)
labels = result.predicted_labels
data = data[cells.obs_names].copy()
data.obs["cell_type"] = labels["majority_voting"].astype(str).astype("category")
data.obs["cell_type_alone"] = labels["predicted_labels"].astype(str).astype("category")
data.obs["confidence"] = result.probability_matrix.max(axis=1)
table = data.obs[(["group"] if "group" in data.obs else []) + ["cell_type", "cell_type_alone", "confidence"]]
table.to_csv("celltypist_out/cell_types.tsv", sep="\t", index_label="cell")
sizes = data.obs["cell_type"].value_counts()
print(f"{data.n_obs} cells, {len(sizes)} types: " + ", ".join(f"{t} ({n})" for t, n in sizes.items()), file=sys.stderr)

if "X_umap" not in data.obsm:
    sc.pp.highly_variable_genes(cells, n_top_genes=2000)
    sc.pp.pca(cells, n_comps=30, mask_var="highly_variable", random_state=0)
    sc.pp.neighbors(cells, n_neighbors=15, random_state=0)
    sc.tl.umap(cells, random_state=0)
    data.obsm["X_umap"] = cells.obsm["X_umap"]
data.write_h5ad("celltypist_out/cells.h5ad", compression="gzip")
figure = sc.pl.umap(data, color="cell_type", title=f"{data.n_obs} cells, {len(sizes)} types", show=False).figure
for kind in ("pdf", "png", "svg"):
    figure.savefig(f"celltypist_out/cell_types.{kind}", dpi=200, bbox_inches="tight")
`;

export const SEURAT_SCRIPT = String.raw`# Usage: Rscript run_seurat.R <counts.h5ad> <min genes per cell> <max % of mitochondrial counts> <resolution>
# Leaves out poor cells, groups the others by the genes they use, and finds the genes that mark each group.
# Writes seurat_out/markers.tsv, seurat_out/cells.tsv, seurat_out/cells.rds and seurat_out/groups.pdf, .png and .svg.
suppressPackageStartupMessages({
  library(Seurat)
  library(Matrix)
  library(hdf5r)
  library(ggplot2)
})
args <- commandArgs(trailingOnly = TRUE)
min_genes <- as.numeric(args[2])
max_mito <- as.numeric(args[3])
resolution <- as.numeric(args[4])
dir.create("seurat_out", showWarnings = FALSE)

# Reads the table of counts of an h5ad file: the raw counts when Scanpy kept them aside, the main table otherwise.
read_h5ad <- function(path) {
  file <- H5File$new(path, mode = "r")
  on.exit(file$close_all())
  column <- function(node) {
    if (inherits(node, "H5D")) return(as.character(node[]))
    if (node$exists("categories")) return(column(node[["categories"]])[as.integer(node[["codes"]][]) + 1L])
    column(node[["values"]])
  }
  index <- function(table) column(table[[h5attr(table, "_index")]])
  x <- if (file$exists("layers/counts")) file[["layers/counts"]] else file[["X"]]
  cells <- index(file[["obs"]])
  var <- file[["var"]]
  # simpleaf names the genes by their identifier in the annotation, and keeps their symbol aside.
  genes <- if (var$exists("gene_names")) column(var[["gene_names"]]) else index(var)
  if (inherits(x, "H5D")) {
    counts <- Matrix(x[, ], sparse = TRUE)
  } else {
    parts <- list(i = as.integer(x[["indices"]][]), p = as.integer(x[["indptr"]][]), x = as.numeric(x[["data"]][]))
    if (h5attr(x, "encoding-type") == "csr_matrix") {
      counts <- sparseMatrix(i = parts$i, p = parts$p, x = parts$x, dims = c(length(genes), length(cells)), index1 = FALSE)
    } else {
      counts <- t(sparseMatrix(i = parts$i, p = parts$p, x = parts$x, dims = c(length(cells), length(genes)), index1 = FALSE))
    }
  }
  # Seurat replaces underscores in the names of genes by dashes.
  dimnames(counts) <- list(make.unique(gsub("_", "-", genes)), cells)
  counts
}

counts <- read_h5ad(args[1])
if (any(head(counts@x, 10000) %% 1 != 0)) stop("This table holds normalised values, and Seurat starts from the raw counts.")
before <- ncol(counts)
cells <- CreateSeuratObject(counts, min.cells = 3)
# The mitochondrial genes are named MT- in human and mt- in mouse. A cell that has mostly those was dying.
mito <- grepl("^MT-", rownames(counts), ignore.case = TRUE)
if (!any(mito)) message("No gene named MT-... in the annotation: the mitochondrial limit is not applied.")
cells$percent.mt <- 100 * colSums(counts[mito, , drop = FALSE]) / pmax(colSums(counts), 1)
genes_per_cell <- colSums(counts > 0)
keep <- colnames(cells)[genes_per_cell >= min_genes & cells$percent.mt <= max_mito]
if (length(keep) < 100) stop("Fewer than 100 cells are left: there is too little to form groups. Check the limits.")
cells <- subset(cells, cells = keep)
message(ncol(cells), " of ", before, " cells kept, ", nrow(cells), " genes.")

cells <- NormalizeData(cells, verbose = FALSE)
cells <- FindVariableFeatures(cells, nfeatures = 2000, verbose = FALSE)
cells <- ScaleData(cells, verbose = FALSE)
cells <- RunPCA(cells, npcs = 30, verbose = FALSE)
cells <- FindNeighbors(cells, dims = 1:30, verbose = FALSE)
cells <- FindClusters(cells, resolution = resolution, random.seed = 0, verbose = FALSE)
cells <- suppressWarnings(RunUMAP(cells, dims = 1:30, seed.use = 0, verbose = FALSE))
cells$group <- Idents(cells)
sizes <- table(cells$group)
message(length(sizes), " groups: ", paste0(names(sizes), " (", sizes, " cells)", collapse = ", "))
if (length(sizes) < 2) stop("All the cells fall in one group: raise the resolution.")

markers <- FindAllMarkers(cells, only.pos = TRUE, min.pct = 0.25, logfc.threshold = 1, return.thresh = 1, verbose = FALSE)
markers <- markers[markers$p_val_adj < 0.05, ]
markers <- data.frame(group = markers$cluster, gene = markers$gene, log2FoldChange = markers$avg_log2FC,
  pvalue = markers$p_val, padj = markers$p_val_adj,
  share_of_cells_in_group = markers$pct.1, share_of_other_cells = markers$pct.2)
write.table(markers, "seurat_out/markers.tsv", sep = "\t", quote = FALSE, row.names = FALSE)
write.table(data.frame(cell = colnames(cells), group = cells$group), "seurat_out/cells.tsv", sep = "\t", quote = FALSE, row.names = FALSE)
saveRDS(cells, "seurat_out/cells.rds")
figure <- DimPlot(cells, reduction = "umap", label = TRUE) + NoLegend() +
  ggtitle(paste(ncol(cells), "cells in", length(sizes), "groups"))
ggsave("seurat_out/groups.pdf", figure, width = 7, height = 6)
ggsave("seurat_out/groups.png", figure, width = 7, height = 6, dpi = 200)
ggsave("seurat_out/groups.svg", figure, width = 7, height = 6, device = grDevices::svg)
`;
