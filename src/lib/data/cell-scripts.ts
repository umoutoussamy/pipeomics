/** Python scripts of the single-cell tools. They read and write the cells × genes table of AnnData (.h5ad). */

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
