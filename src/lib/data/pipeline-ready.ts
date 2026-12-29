/**
 * Tools that earned the "Pipeline-ready" badge: we ran them ourselves, in the builder's pipeline,
 * and checked the result. Add an id only after a successful run, with its date.
 */
export const PIPELINE_READY: Record<string, { testedOn: string; version: string }> = {
  // "Bacterial genome assembly and annotation" on E. coli K-12 reads (DRR171216), compared with NC_000913.3.
  fastp: { testedOn: "2026-12-23", version: "1.4.0" },
  spades: { testedOn: "2026-12-23", version: "4.3.0" },
  prokka: { testedOn: "2026-12-23", version: "1.15.6" },
  // "Germline variant calling" on the same reads, against a genome where 400 known mutations were planted: all found.
  "bwa-mem2": { testedOn: "2026-12-23", version: "2.3" },
  samtools: { testedOn: "2026-12-23", version: "1.25" },
  "picard-markdup": { testedOn: "2026-12-23", version: "3.5.0" },
  "gatk-hc": { testedOn: "2026-12-23", version: "4.6.2.0" },
  snpeff: { testedOn: "2026-12-23", version: "5.4.0c" },
  // "Bulk RNA-seq differential expression" on yeast, 3 normal samples and 3 without the SFP1 gene (PRJNA488590).
  star: { testedOn: "2026-12-23", version: "2.7.10b" },
  featurecounts: { testedOn: "2026-12-23", version: "2.1.1" },
  deseq2: { testedOn: "2026-12-23", version: "1.50.2" },
  // DNA variants on the same reads and planted mutations, with two other tool chains: 397 to 400 of the 400 found.
  trimmomatic: { testedOn: "2026-12-23", version: "0.42" },
  bowtie2: { testedOn: "2026-12-23", version: "2.5.5" },
  minimap2: { testedOn: "2026-12-23", version: "2.31" },
  "bcftools-call": { testedOn: "2026-12-23", version: "1.25" },
  freebayes: { testedOn: "2026-12-23", version: "1.3.10" },
  bedtools: { testedOn: "2026-12-23", version: "2.31.1" },
  // Second assembly of the same reads: 98.6 % of the E. coli genome recovered.
  fastqc: { testedOn: "2026-12-23", version: "0.13.0" },
  megahit: { testedOn: "2026-12-23", version: "1.2.10" },
  seqkit: { testedOn: "2026-12-23", version: "2.14.0" },
  quast: { testedOn: "2026-12-23", version: "5.3.0" },
  multiqc: { testedOn: "2026-12-23", version: "1.35" },
  // Yeast RNA-seq without the GIR2 gene: both methods put GIR2 first.
  hisat2: { testedOn: "2026-12-23", version: "2.2.3" },
  salmon: { testedOn: "2026-12-23", version: "2.14.0" },
  // Yeast ChIP-seq of Reb1 (SRR26071359): the signal rises on the known Reb1 motif.
  bamcoverage: { testedOn: "2026-12-23", version: "4.1.0" },
  // Proteins: known E. coli / S. aureus counterparts, known Pfam families, vertebrate tree.
  blast: { testedOn: "2026-12-23", version: "2.17.0" },
  hmmer: { testedOn: "2026-12-23", version: "3.4" },
  clustalo: { testedOn: "2026-12-23", version: "1.2.4" },
  mafft: { testedOn: "2026-12-23", version: "7.526" },
  iqtree: { testedOn: "2026-12-23", version: "3.1.4" },
  // Mix of two bacteria in known proportions, with a small database made for the test.
  kraken2: { testedOn: "2026-12-23", version: "2.17.2" },
  // Nanopore reads of E. coli (SRR26661812), against a genome where 60 large differences were planted: all found.
  sniffles: { testedOn: "2026-12-23", version: "2.8.1" },
  ngmlr: { testedOn: "2026-12-23", version: "0.2.7" },
  // Same reads, assembled into a genome.
  chopper: { testedOn: "2026-12-23", version: "0.15.0" },
  flye: { testedOn: "2026-12-23", version: "2.9.7" },
  dnaapler: { testedOn: "2026-12-23", version: "1.4.0" },
  "cd-hit": { testedOn: "2026-12-23", version: "4.8.1" },
  // Reb1 ChIP-seq again (SRR26071359): the strongest peaks sit on the known motif.
  cutadapt: { testedOn: "2026-12-23", version: "5.2" },
  bwa: { testedOn: "2026-12-23", version: "0.7.19" },
  bowtie: { testedOn: "2026-12-23", version: "1.3.1" },
  macs: { testedOn: "2026-12-23", version: "2.2.9.1" },
  covtobed: { testedOn: "2026-12-23", version: "1.4.0" },
  // Same vertebrate tree as with MAFFT.
  muscle: { testedOn: "2026-12-23", version: "5.3" },
  // E. coli reads again (DRR171216): quality, planted variants, assemblies checked with QUAST, proteins and known genes.
  sequali: { testedOn: "2026-12-23", version: "1.0.2" },
  rastqc: { testedOn: "2026-12-23", version: "0.2.1" },
  "vardict-java": { testedOn: "2026-12-23", version: "1.8.4" },
  delly2: { testedOn: "2026-12-23", version: "2.8.5" },
  abyss: { testedOn: "2026-12-23", version: "2.3.7" },
  minia: { testedOn: "2026-12-23", version: "3.2.6" },
  plass: { testedOn: "2026-12-23", version: "5.cf8933" },
  fraggenescan: { testedOn: "2026-12-23", version: "1.32" },
  kma: { testedOn: "2026-12-23", version: "1.7.2" },
  // Yeast chromosome II, with the proteins of Candida glabrata.
  metaeuk: { testedOn: "2026-12-23", version: "7.bba0d80" },
  // Plasmid R388, whose integron is described.
  integron_finder: { testedOn: "2026-12-23", version: "2.0.6" },
  // Yeast RNA-seq: the gene counts match HISAT2 (r = 0.9998 over 6027 genes).
  gsnap: { testedOn: "2026-12-23", version: "2025.07.31" },
  // Simulated bisulfite reads: 198 726 of 200 000 placed within 2 bp.
  "bwa-meth": { testedOn: "2026-12-23", version: "0.2.10" },
  // E. coli with 400 planted variants: all 400 found, 15 extra.
  vardictrust: { testedOn: "2026-12-23", version: "1.3.0" },
  // HG002 chromosome 22: 124 of 124 repeats the same size as the GIAB truth.
  hipstr: { testedOn: "2026-12-23", version: "0.7" },
  // HG002 chromosome 22 HiFi reads: 185 of 195 repeats matching the truth.
  longtr: { testedOn: "2026-12-23", version: "1.2" },
  // E. coli with 60 planted rearrangements: a breakend for 57 of them.
  gridss: { testedOn: "2026-12-23", version: "2.13.2" },
  // E. coli reads: wrong bases down from 0.634 % to 0.001 %, pairs kept.
  khmer: { testedOn: "2026-12-23", version: "3.0.0a3" },
  // Yeast transcripts: every read that minimap2 maps to the genes was kept.
  shark: { testedOn: "2026-12-23", version: "1.2.0" },
  // Mixture of three bacteria: 90.6 % of the reads given to the right species.
  kaiju: { testedOn: "2026-12-23", version: "1.10.1" },
  // E. coli reads: 92.5 % of the profile given to E. coli strains.
  focus: { testedOn: "2026-12-23", version: "2.0.0" },
  // Two broken E. coli assemblies merged into one contig of the exact length.
  quickmerge: { testedOn: "2026-12-23", version: "0.3" },
  // 12 tRNAs aligned with their structure.
  locarna: { testedOn: "2026-12-23", version: "1.9.2" },
  // E. coli sRNAs: the known micC-ompC pair comes out strongest.
  intarna: { testedOn: "2026-12-23", version: "2.3.1" },
  clustalw_biolib: { testedOn: "2026-12-23", version: "2.1" },
  // Simulated protein family: the ancestors are reconstructed.
  ancseq: { testedOn: "2026-12-23", version: "1.5.0" },
  // E. coli K-12 reads: 149 of 150 true markers, none of 150 decoys.
  pathotypr: { testedOn: "2026-12-23", version: "1.0.3" },
  // Salmonella LT2 proteins: 15 systems found, T3SS and flagellum included.
  macsyfinder: { testedOn: "2026-12-23", version: "2.1.6" },
  bioprofilekit: { testedOn: "2026-12-23", version: "1.0.3" },
  // E. coli Nanopore reads: 4 contigs, 99.7 % of the genome, N50 3.88 Mb.
  wtdbg2: { testedOn: "2026-12-23", version: "2.5" },
  // Same assembly polished: wrong bases down from 5.94 to 0.52 per 100 kb.
  racon: { testedOn: "2026-12-23", version: "1.5.0" },
  // HIV mixture: all 30 mutations present at 10 % found, 1 extra.
  shorah: { testedOn: "2026-12-23", version: "1.99.2" },
  // E. coli Nanopore reads: 4 contigs, 99.93 % of the genome, N50 4.64 Mb.
  shasta: { testedOn: "2026-12-23", version: "0.14.0" },
  // A planted variant shows in the reads at its place.
  breseq_bam2aln: { testedOn: "2026-12-23", version: "0.40.4" },
  // E. coli, R10 reads: the chromosome in one piece, 3 wrong bases and 32 indels against Illumina reads.
  nextdenovo: { testedOn: "2026-12-23", version: "2.5.2" },
  // An assembly with a planted 300 kb second copy: only that copy removed.
  purge_dups: { testedOn: "2026-12-23", version: "1.2.6" },
  // Same assembly: the second copy removed, the four real contigs kept.
  redundans: { testedOn: "2026-12-23", version: "2.01" },
  // Mixture of E. coli and a yeast chromosome: 99 % of both assembled.
  metaplatanus: { testedOn: "2026-12-23", version: "1.3.1" },
  // Four species: 2 827 groups shared by the two bacteria, 36 by all four.
  proteinortho: { testedOn: "2026-12-23", version: "6.3.9" },
  // Four genomes: the two E. coli together, yeast and HIV far apart.
  mashtree: { testedOn: "2026-12-23", version: "1.4.6" },
  // Planted deletion, inversion, substitution and triplication all present.
  visor: { testedOn: "2026-12-23", version: "1.1.2.1" },
  // Yeast RNA-seq: same counts as featureCounts for 5 567 of 6 027 genes.
  rsubread: { testedOn: "2026-12-23", version: "2.24.0" },
  // Simulated protein family: all 48 000 aligned residue pairs of the truth.
  msa: { testedOn: "2026-12-23", version: "1.44.1" },
  // A pile of reads planted in one region: that region flagged, 6 in all.
  greylistchip: { testedOn: "2026-12-23", version: "1.42.0" },
  // Mixture of a bacterium and a yeast: the yeast chromosome pulled out whole.
  remag: { testedOn: "2026-12-23", version: "0.6.2" },
  // E. coli alignment: mean coverage 49.0, as samtools depth gives.
  breseq_bam2cov: { testedOn: "2026-12-23", version: "0.40.4" },
  // E. coli reads: 89.6 % aligned, without gaps.
  rbowtie: { testedOn: "2026-12-23", version: "1.46.0" },
  // Mixture of a bacterium and a yeast: 76.92 % and 23.08 %, the exact shares.
  centrifuger: { testedOn: "2026-12-23", version: "1.2.1" },
  // Four genomes: 0.986 between the two E. coli, 0 between the others.
  sourmash: { testedOn: "2026-12-23", version: "4.9.4" },
  // Tree of four genomes: a PDF holding the four names and the scale.
  ggtree: { testedOn: "2026-12-23", version: "4.0.5" },
  // 300 genes planted as different out of 4 000: 213 found, 8 extra.
  edger: { testedOn: "2026-12-23", version: "4.10.7" },
  // Same data: 188 of the 300 found, 4 extra.
  limma: { testedOn: "2026-12-23", version: "3.68.5" },
  // Same data: 47 of the 50 genes drawn are among the 300.
  pheatmap: { testedOn: "2026-12-23", version: "1.0.13" },
  // Salmon counts of a yeast sample: gene counts follow Rsubread, r = 0.98.
  tximport: { testedOn: "2026-12-23", version: "1.38.2" },
  // Six simulated samples, 300 of 4 000 genes changed: 208 found, 9 extra, all in the right direction.
  rots: { testedOn: "2026-12-23", version: "2.2.0" },
  // Same data: 219 found, 32 extra.
  ebseq: { testedOn: "2026-12-23", version: "2.8.0" },
  // Same data: 178 found, 10 extra; the package's own log2FC had the wrong sign, so the step computes it.
  noiseq: { testedOn: "2026-12-23", version: "2.54.0" },
  // Same data: 61 found, none extra.
  aldex2: { testedOn: "2026-12-23", version: "1.42.0" },
  // Twelve samples with a hidden batch: 292 of 300 found with 12 extra, against 253 and 5 without the correction.
  sva: { testedOn: "2026-12-23", version: "3.58.0" },
  // Same twelve samples: the two groups are exactly the two batches; on the first data, the two conditions.
  consensusclusterplus: { testedOn: "2026-12-23", version: "1.74.0" },
  // 49 of the 50 genes drawn are among the 300 changed.
  complexheatmap: { testedOn: "2026-12-23", version: "2.26.1" },
  // The first axis separates the two conditions.
  "bioconductor-pcatools": { testedOn: "2026-12-23", version: "2.22.4" },
  // Figure checked by eye, from the tables of DESeq2 and edgeR.
  "bioconductor-enhancedvolcano": { testedOn: "2026-12-23", version: "1.28.2" },
  // 100 gene sets, 6 of them planted: 5 found after DESeq2, 6 after limma, none of the random ones.
  fgsea: { testedOn: "2026-12-23", version: "1.36.2" },
  // 16 proteins of known alignment: 48 000 of 48 000 aligned pairs.
  decipher: { testedOn: "2026-12-23", version: "3.6.0" },
  // Simulated signal 100 bases after each start: the profile peaks at +100, on both strands.
  genomation: { testedOn: "2026-12-23", version: "1.42.0" },
  // 100 gene sets, 6 of them planted: all 6 found after edgeR, none of the random ones.
  clusterprofiler: { testedOn: "2026-12-23", version: "4.18.4" },
  // 500 random peaks: nearest gene, distance and promoter right for all of them.
  chipseeker: { testedOn: "2026-12-23", version: "1.46.1" },
  // Real yeast ChIP-seq, Reb1 against Abf1: 551 of 882 regions differ, and each side carries the motif of its own protein.
  csaw: { testedOn: "2026-12-24", version: "1.44.0" },
  // 60 simulated exon switches: 58 found at the right exon and in the right direction, 7 other genes called.
  dexseq: { testedOn: "2026-12-24", version: "1.56.0" },
  // Same 60 switches: 44 measured, the drop is seen in 42 of them.
  sgseq: { testedOn: "2026-12-24", version: "1.44.0" },
  // Same 60 genes: 58 found without the annotation, 26 of 524 regions elsewhere.
  derfinder: { testedOn: "2026-12-24", version: "1.44.0" },
  // Simulated signal 100 bases after each start: the peak comes out at +95 to +105.
  coverageview: { testedOn: "2026-12-24", version: "1.48.0" },
  // Same simulated signal, and real Reb1 reads: the signal is drawn where it is, just before the genes for Reb1.
  enrichedheatmap: { testedOn: "2026-12-24", version: "1.40.1" },
  // 6 simulated gains and losses: all found with the right limits, no false one.
  copynumber: { testedOn: "2026-12-24", version: "1.38.0" },
  // 12 species changed out of 120: 8 found with 6 samples per group, 4 with 3, no false one.
  metagenomeseq: { testedOn: "2026-12-24", version: "1.52.0" },
  // Planted functions found in human, mouse and yeast; none in a random list.
  topgo: { testedOn: "2026-12-24", version: "2.62.0" },
  // Planted pathways found in human, mouse and yeast; none in a random list.
  reactomepa: { testedOn: "2026-12-24", version: "1.54.0" },
  // Genes planted in the same functions are grouped together.
  gosemsim: { testedOn: "2026-12-24", version: "2.36.0" },
  // 4 planted gene sets: exactly those 4 found, where a plain test adds 5 sets of long genes.
  goseq: { testedOn: "2026-12-24", version: "1.62.0" },
  // 3 planted diseases of 906: ranked first, second and third; none in a random list.
  dose: { testedOn: "2026-12-24", version: "3.28.1" },
  // Simulated mixture of 6 viruses: every species found, with shares close to the planted ones.
  bracken: { testedOn: "2026-12-24", version: "3.0.1" },
  // Chart drawn from the same report: every organism of the mixture is in it.
  krona: { testedOn: "2026-12-24", version: "2.8.1" },
  // Simulated mixture of 6 bacteria and archaea: all 6 found, in the right order of abundance.
  sylph: { testedOn: "2026-12-24", version: "1.1.0" },
  // 200 yeast proteins searched in Swiss-Prot: each one found, its own protein first.
  diamond: { testedOn: "2026-12-24", version: "2.2.9" },
  // 40,000 pairs of reads, a quarter of them ribosomal: every rRNA read set aside, 0.6 % of the others wrongly taken.
  sortmerna: { testedOn: "2026-12-24", version: "4.3.7" },
  // Klebsiella pneumoniae HS11286 and Staphylococcus aureus N315: the resistance genes of their published descriptions, KPC-2 and mecA included.
  abricate: { testedOn: "2026-12-24", version: "1.4.0" },
  // Five genomes with a published sequence type, E. coli K-12, Sakai, Salmonella LT2, K. pneumoniae HS11286 and S. aureus N315: the five right types.
  mlst: { testedOn: "2026-12-24", version: "2.35.0" },
  // E. coli Sakai: O157:H7, EHEC-STEC. E. coli K-12: O16:H48, no pathotype. Both as published.
  ectyper: { testedOn: "2026-12-24", version: "2.0.0" },
  // K. pneumoniae HS11286: ST11, KPC-2, CTX-M-14, capsule KL103, as published.
  kleborate: { testedOn: "2026-12-24", version: "3.2.0" },
  // Salmonella LT2, which carries no acquired resistance: reported susceptible, no gene found.
  staramr: { testedOn: "2026-12-24", version: "0.12.3" },
  // Wuhan-Hu-1 given clade 19A, lineage B, with no mutation; an Omicron BA.1 genome given clade 21K, BA.1.19.
  nextclade: { testedOn: "2026-12-24", version: "3.30.0" },
  // Human blood, 10x v3 and v2: 1,216 of the 1,222 cells of Cell Ranger found on v3, and all 996 on v2.
  simpleaf: { testedOn: "2026-12-24", version: "0.34.0" },
  // Doublets planted in real blood cells: 199 of 242 removed, with 33 of 7,728 real cells.
  scrublet: { testedOn: "2026-12-24", version: "0.2.3" },
  // The same blood samples: monocytes, B, T, NK cells and platelets in separate groups, with their known markers.
  scanpy: { testedOn: "2026-12-24", version: "1.13.1" },
  // The same samples: 11 groups on v3 and 8 on v2, close to those of Scanpy, but the rarest types are not set apart.
  seurat: { testedOn: "2026-12-24", version: "5.5.1" },
  // The same samples with three models: 98% of the cells with clear marker genes get the matching name.
  celltypist: { testedOn: "2026-12-24", version: "1.7.1" },
  // Known mixtures of human, yeast and E. coli proteins (PXD028735, Orbitrap), three against three.
  thermorawfileparser: { testedOn: "2026-12-24", version: "2.0.0.dev" },
  "sage-proteomics": { testedOn: "2026-12-24", version: "0.14.7" },
  // Yeast at -0.97 (-1 planted) and E. coli at 2.33 (2 planted), but human proteins drift by 0.14.
  msstats: { testedOn: "2026-12-24", version: "4.18.1" },
  deqms: { testedOn: "2026-12-24", version: "1.28.0" },
  // The same six runs: 13% more spectra after Percolator, then 6,253 proteins measured by FlashLFQ.
  comet: { testedOn: "2026-12-24", version: "2026.01.1" },
  percolator: { testedOn: "2026-12-24", version: "4.0.3" },
  flashlfq: { testedOn: "2026-12-24", version: "2.1.4" },
  // 28% more spectra than Comet alone, 14% more than Percolator.
  ms2rescore: { testedOn: "2026-12-24", version: "4.0.2" },
  // It works, but finds fewer of the planted changes than FlashLFQ: it does not look for a peptide where it was not identified.
  openms: { testedOn: "2026-12-24", version: "3.6.0" },
  // DIA: a library from DDA peptides, then OpenSWATH, PyProphet and the statistics, on two known mixtures.
  // AlphaDIA was tried with 8,816 proteins: 30,884 did not fit in 16 GB of memory.
  alphadia: { testedOn: "2026-12-24", version: "2.8.0" },
  alphapeptdeep: { testedOn: "2026-12-24", version: "1.5.1" },
  openswath: { testedOn: "2026-12-24", version: "3.6.0" },
  pyprophet: { testedOn: "2026-12-24", version: "3.0.15" },
  iq: { testedOn: "2026-12-24", version: "2.3.0" },
  limpa: { testedOn: "2026-12-24", version: "1.2.5" },
  // Eleven TMT channels of yeast in human at three known levels.
  "bioconductor-msstatstmt": { testedOn: "2026-12-24", version: "2.18.0" },
  // Phosphorylation: positions checked on synthetic peptides, changes on yeast sites at 1 against 4.
  pyonsite: { testedOn: "2026-12-24", version: "0.0.6" },
  "bioconductor-msstatsptm": { testedOn: "2026-12-24", version: "2.12.0" },
  "bioconductor-phosr": { testedOn: "2026-12-24", version: "1.20.0" },
  // Reports of MaxQuant, DIA-NN and FragPipe on known mixtures, with DEqMS after.
  "bioconductor-msstatsconvert": { testedOn: "2026-12-24", version: "1.20.0" },
  // First lot of the complete records of the catalog: alignments, trees, genes, repeats, k-mers, on data with a known answer.
  fasttree: { testedOn: "2026-12-24", version: "2.2.0" },
  rapidnj: { testedOn: "2026-12-24", version: "2.3.3" },
  fastme: { testedOn: "2026-12-24", version: "2.1.6.3" },
  astral: { testedOn: "2026-12-24", version: "5.7.8" },
  "modeltest-ng": { testedOn: "2026-12-24", version: "0.1.7" },
  phyx: { testedOn: "2026-12-24", version: "1.1" },
  tqdist: { testedOn: "2026-12-24", version: "1.0.0" },
  trimal: { testedOn: "2026-12-24", version: "1.5.1" },
  amas: { testedOn: "2026-12-24", version: "1.0" },
  tcoffee: { testedOn: "2026-12-24", version: "12.00.7fb08c2" },
  fsa: { testedOn: "2026-12-24", version: "1.15.9" },
  famsa: { testedOn: "2026-12-24", version: "2.4.1" },
  weblogo_3: { testedOn: "2026-12-24", version: "3.7.12" },
  viennarna: { testedOn: "2026-12-24", version: "2.8.0" },
  "trnascan-se": { testedOn: "2026-12-24", version: "2.0.13" },
  aragorn: { testedOn: "2026-12-24", version: "1.2.41" },
  pilercr: { testedOn: "2026-12-24", version: "1.06" },
  glimmer: { testedOn: "2026-12-24", version: "3.02" },
  augustus: { testedOn: "2026-12-24", version: "3.6.0" },
  isescan: { testedOn: "2026-12-24", version: "1.7.3" },
  trf: { testedOn: "2026-12-24", version: "4.10.0rc2" },
  repeatscout: { testedOn: "2026-12-24", version: "1.0.7" },
  gff3sort: { testedOn: "2026-12-24", version: "0.1.a1a2bc9" },
  emboss: { testedOn: "2026-12-24", version: "6.6.0" },
  mash: { testedOn: "2026-12-24", version: "2.3" },
  pyani: { testedOn: "2026-12-24", version: "0.2.13.1" },
  mummer: { testedOn: "2026-12-24", version: "4.0.1" },
  last: { testedOn: "2026-12-24", version: "1655" },
  mmseqs2: { testedOn: "2026-12-24", version: "20.ae60e" },
  sibelia: { testedOn: "2026-12-24", version: "3.0.7" },
  jellyfish: { testedOn: "2026-12-24", version: "2.3.1" },
  meryl: { testedOn: "2026-12-24", version: "1.4.2" },
  ntcard: { testedOn: "2026-12-24", version: "1.2.2" },
  swarm: { testedOn: "2026-12-24", version: "3.2.0" },
  // Second lot of the complete records: sequencing reads and variants, on data with a known answer.
  flash: { testedOn: "2026-12-24", version: "2.2.00" },
  pandaseq: { testedOn: "2026-12-24", version: "2.11" },
  leehom: { testedOn: "2026-12-24", version: "1.3.1" },
  flexbar: { testedOn: "2026-12-24", version: "3.5.0" },
  prinseq: { testedOn: "2026-12-24", version: "0.20.4" },
  "fastx-toolkit": { testedOn: "2026-12-24", version: "0.0.14" },
  lighter: { testedOn: "2026-12-24", version: "1.1.3" },
  afterqc: { testedOn: "2026-12-24", version: "0.9.7" },
  fastplong: { testedOn: "2026-12-24", version: "0.7.1" },
  nanoplot: { testedOn: "2026-12-24", version: "1.48.0" },
  art: { testedOn: "2026-12-24", version: "2016.06.05" },
  pbsim2: { testedOn: "2026-12-24", version: "2.0.1" },
  smalt: { testedOn: "2026-12-24", version: "0.7.6" },
  subread: { testedOn: "2026-12-24", version: "2.1.1" },
  gem3: { testedOn: "2026-12-24", version: "3.6.1" },
  winnowmap: { testedOn: "2026-12-24", version: "2.03" },
  biobambam: { testedOn: "2026-12-24", version: "2.0.185" },
  alfred: { testedOn: "2026-12-24", version: "0.6.2" },
  mosdepth: { testedOn: "2026-12-24", version: "0.3.14" },
  bamtocov: { testedOn: "2026-12-24", version: "2.11.0" },
  bedops: { testedOn: "2026-12-24", version: "2.4.42" },
  crossmap: { testedOn: "2026-12-24", version: "0.7.4" },
  lofreq: { testedOn: "2026-12-24", version: "2.1.5" },
  octopus_hap: { testedOn: "2026-12-24", version: "0.7.4" },
  longshot: { testedOn: "2026-12-24", version: "1.0.0" },
  discosnp: { testedOn: "2026-12-24", version: "2.6.2" },
  lumpy: { testedOn: "2026-12-24", version: "0.3.1" },
  svtyper: { testedOn: "2026-12-24", version: "0.7.1" },
  pindel: { testedOn: "2026-12-24", version: "0.2.5b9" },
  cnvnator: { testedOn: "2026-12-24", version: "0.4.1" },
  vcftools: { testedOn: "2026-12-24", version: "0.1.17" },
  vcfanno: { testedOn: "2026-12-24", version: "0.3.10" },
  plink: { testedOn: "2026-12-24", version: "1.90" },
  // Third lot of the complete records: bacterial genomes and metagenomes, on data with a known answer.
  unicycler: { testedOn: "2026-12-24", version: "0.5.1" },
  pilon: { testedOn: "2026-12-24", version: "1.24" },
  ragtag: { testedOn: "2026-12-24", version: "2.1.1" },
  bandage: { testedOn: "2026-12-24", version: "0.9.0" },
  breseq: { testedOn: "2026-12-24", version: "0.40.4" },
  drep: { testedOn: "2026-12-24", version: "4.0.7" },
  checkm: { testedOn: "2026-12-24", version: "1.2.3" },
  maxbin: { testedOn: "2026-12-24", version: "2.2.7" },
  vamb: { testedOn: "2026-12-24", version: "5.0.4" },
  dastool: { testedOn: "2026-12-24", version: "1.1.7" },
  roary: { testedOn: "2026-12-24", version: "3.13.0" },
  gubbins: { testedOn: "2026-12-24", version: "3.7" },
  seqsero2: { testedOn: "2026-12-24", version: "1.3.2" },
  sistr: { testedOn: "2026-12-24", version: "1.1.3" },
  resfinder: { testedOn: "2026-12-24", version: "4.7.3" },
  plasmidfinder: { testedOn: "2026-12-24", version: "3.0.3" },
  "tb-profiler": { testedOn: "2026-12-24", version: "4.0.3" },
  // Fourth lot of the complete records: RNA, ChIP-seq, ATAC, methylation and small RNA, on data with a known answer.
  kallisto: { testedOn: "2026-12-24", version: "0.52.0" },
  cufflinks: { testedOn: "2026-12-24", version: "2.2.1" },
  tpmcalculator: { testedOn: "2026-12-24", version: "0.0.6" },
  tetranscripts: { testedOn: "2026-12-24", version: "2.2.4" },
  rapmap: { testedOn: "2026-12-24", version: "0.2.1" },
  soapsplice: { testedOn: "2026-12-24", version: "1.10" },
  "trans-abyss": { testedOn: "2026-12-24", version: "2.0.1" },
  oases: { testedOn: "2026-12-24", version: "0.2.09" },
  detonate: { testedOn: "2026-12-24", version: "1.11" },
  peakzilla: { testedOn: "2026-12-24", version: "1.0" },
  seacr: { testedOn: "2026-12-24", version: "1.3" },
  megadepth: { testedOn: "2026-12-24", version: "1.2.0" },
  ataqv: { testedOn: "2026-12-24", version: "1.5.0" },
  phantompeakqualtools: { testedOn: "2026-12-24", version: "1.2.2" },
  uropa: { testedOn: "2026-12-24", version: "4.0.3" },
  "bs-seeker2": { testedOn: "2026-12-24", version: "2.1.7" },
  umis: { testedOn: "2026-12-24", version: "1.0.9" },
  seqcluster: { testedOn: "2026-12-24", version: "1.2.9" },
  // Lot 5 of the complete records: proteins, structures, k-mers, assembly, taxonomy and populations, on data with a known answer.
  htseq: { testedOn: "2026-12-25", version: "2.1.2" },
  blat: { testedOn: "2026-12-25", version: "36" },
  meme_suite: { testedOn: "2026-12-25", version: "5.5.9" },
  igvtools: { testedOn: "2026-12-25", version: "2.17.3" },
  dssp: { testedOn: "2026-12-25", version: "4.6.1" },
  foldseek: { testedOn: "2026-12-25", version: "11.b853a93" },
  "us-align": { testedOn: "2026-12-25", version: "20241201" },
  mcl: { testedOn: "2026-12-25", version: "22.282" },
  dsk: { testedOn: "2026-12-25", version: "2.3.3" },
  kat: { testedOn: "2026-12-25", version: "2.3.1" },
  simka: { testedOn: "2026-12-25", version: "1.5.3" },
  soapdenovo2: { testedOn: "2026-12-25", version: "2.42" },
  masurca: { testedOn: "2026-12-25", version: "4.1.4" },
  paladin: { testedOn: "2026-12-25", version: "1.6.0" },
  "epa-ng": { testedOn: "2026-12-25", version: "0.3.8" },
  ezclermont: { testedOn: "2026-12-25", version: "1.0.0" },
  ganon: { testedOn: "2026-12-25", version: "2.7.0" },
  clark: { testedOn: "2026-12-25", version: "1.3.0.0" },
  pftools: { testedOn: "2026-12-25", version: "3.2.13" },
  angsd: { testedOn: "2026-12-25", version: "0.944" },
  tracy: { testedOn: "2026-12-25", version: "0.9.1" },
  psmc: { testedOn: "2026-12-25", version: "0.6.5" },
  xtandem: { testedOn: "2026-12-25", version: "15.12.15.2" },
  // Lot 6 of the complete records: reads, assembly, annotation, populations and communities
  pear: { testedOn: "2026-12-28", version: "0.9.11" },
  fasta: { testedOn: "2026-12-28", version: "36.3.8" },
  gmap: { testedOn: "2026-12-28", version: "2025.07.31" },
  primer3: { testedOn: "2026-12-28", version: "2.6.1" },
  admixture: { testedOn: "2026-12-28", version: "1.3.0" },
  kraken: { testedOn: "2026-12-28", version: "1.1.1" },
  infernal: { testedOn: "2026-12-28", version: "1.1.5" },
  "hh-suite": { testedOn: "2026-12-28", version: "3.3.0" },
  psipred: { testedOn: "2026-12-28", version: "4.0" },
  hifiasm: { testedOn: "2026-12-28", version: "0.25.0" },
  canu: { testedOn: "2026-12-28", version: "2.3" },
  vep: { testedOn: "2026-12-28", version: "116.3" },
  mitos: { testedOn: "2026-12-28", version: "2.1.9" },
  circos: { testedOn: "2026-12-28", version: "0.69.9" },
  picrust2: { testedOn: "2026-12-28", version: "2.5.2" },
  // Lot 7 of the complete records, tried on 2026-12-28.
  centrifuge: { testedOn: "2026-12-28", version: "1.0.4.2" },
  qualimap: { testedOn: "2026-12-28", version: "2.3" },
  ncoils: { testedOn: "2026-12-28", version: "2.2.1" },
  cafe5: { testedOn: "2026-12-28", version: "5.1.0" },
  msconvert: { testedOn: "2026-12-28", version: "3.0.25292" },
  crispresso2: { testedOn: "2026-12-28", version: "2.3.4" },
  vardict: { testedOn: "2026-12-28", version: "1.8.4" },
  peptideprophet: { testedOn: "2026-12-28", version: "5.0.0" },
  proteinprophet: { testedOn: "2026-12-28", version: "5.0.0" },
  ltr_retriever: { testedOn: "2026-12-28", version: "3.0.8" },
  faststructure: { testedOn: "2026-12-28", version: "1.0" },
  "umi-tools": { testedOn: "2026-12-28", version: "1.1.6" },
  idba: { testedOn: "2026-12-28", version: "1.1.3" },
  "andersen-lab_ivar": { testedOn: "2026-12-28", version: "1.4.4" },
  assemblytics: { testedOn: "2026-12-28", version: "2.0.1" },
  // Lot 8 of the complete records, tried on 2026-12-28.
  snmf: { testedOn: "2026-12-28", version: "1.2" },
  metaquast: { testedOn: "2026-12-28", version: "5.3.0" },
  mstmap: { testedOn: "2026-12-28", version: "1.0" },
  revbayes: { testedOn: "2026-12-28", version: "1.4.2" },
  graphlan: { testedOn: "2026-12-28", version: "1.1.3" },
  gerp: { testedOn: "2026-12-28", version: "2.1" },
  searchgui: { testedOn: "2026-12-28", version: "4.3.15" },
  carveme: { testedOn: "2026-12-28", version: "1.6.6" },
  // Lot 9 of the complete records, tried on 2026-12-28.
  dsrc: { testedOn: "2026-12-28", version: "2015.06.04" },
  quip: { testedOn: "2026-12-28", version: "1.1.8" },
  genomethreader: { testedOn: "2026-12-28", version: "1.7.1" },
  eukrep: { testedOn: "2026-12-28", version: "0.6.7" },
  moods: { testedOn: "2026-12-28", version: "1.9.4.2" },
  nonpareil: { testedOn: "2026-12-28", version: "3.5.5" },
  deml: { testedOn: "2026-12-28", version: "1.2.1" },
  pastml: { testedOn: "2026-12-28", version: "1.9.53" },
  kwip: { testedOn: "2026-12-28", version: "0.2.0" },
  scoary: { testedOn: "2026-12-28", version: "1.6.16" },
  blockbuster: { testedOn: "2026-12-28", version: "0.0.1.1" },
  indexcov: { testedOn: "2026-12-28", version: "0.2.6" },
  // Lot 10 of the complete records, tried on 2026-12-28.
  expansionhunter: { testedOn: "2026-12-28", version: "5.0.0" },
  glimpse2: { testedOn: "2026-12-28", version: "2.1.0" },
  smcpp: { testedOn: "2026-12-28", version: "1.15.4" },
  links: { testedOn: "2026-12-28", version: "2.0.1" },
  arcs: { testedOn: "2026-12-28", version: "1.2.6" },
  binsanity: { testedOn: "2026-12-28", version: "0.5.4" },
  lrgapcloser: { testedOn: "2026-12-28", version: "1.0" },
  tassel: { testedOn: "2026-12-28", version: "5.2.89" },
  mmvec: { testedOn: "2026-12-28", version: "1.0.3" },
  platon: { testedOn: "2026-12-28", version: "1.7" },
  // Lot 11 of the complete records, tried on 2026-12-28.
  ray: { testedOn: "2026-12-28", version: "2.3.1" },
  ssake: { testedOn: "2026-12-28", version: "4.0" },
  hapog: { testedOn: "2026-12-28", version: "1.3.8" },
  nextpolish: { testedOn: "2026-12-28", version: "1.4.1" },
  salsa: { testedOn: "2026-12-28", version: "2.3" },
  spotyping: { testedOn: "2026-12-28", version: "2.1" },
  strainge: { testedOn: "2026-12-28", version: "1.3.9" },
  spacepharer: { testedOn: "2026-12-28", version: "5.c2e680a" },
  hifiadapterfilt: { testedOn: "2026-12-28", version: "3.0.0" },
  tagdust2: { testedOn: "2026-12-28", version: "2.33.1" },
  deploid: { testedOn: "2026-12-28", version: "0.5" },
  gassst: { testedOn: "2026-12-28", version: "1.28" },
  chewbbaca: { testedOn: "2026-12-28", version: "3.5.4" },
  dinosaur: { testedOn: "2026-12-28", version: "1.2.0" },
  srst2: { testedOn: "2026-12-28", version: "0.2.0" },
  // Lot 12 of the complete records, tried on 2026-12-28.
  minimod: { testedOn: "2026-12-28", version: "0.5.0" },
  isafe: { testedOn: "2026-12-28", version: "1.1.1" },
  authentict: { testedOn: "2026-12-28", version: "1.0.1" },
  wally: { testedOn: "2026-12-28", version: "0.9.1" },
  quasirecomb: { testedOn: "2026-12-28", version: "1.2" },
  commet: { testedOn: "2026-12-28", version: "24.7.14" },
  takeabreak: { testedOn: "2026-12-28", version: "1.1.2" },
  illustrate: { testedOn: "2026-12-28", version: "2024.08.17" },
  suchtree: { testedOn: "2026-12-28", version: "1.3" },
  inmoose: { testedOn: "2026-12-28", version: "0.9.1" },
  "gene-tidy": { testedOn: "2026-12-28", version: "0.2.0" },
  // Lot 13 of the complete records: 2026-12-28
  ldsc: { testedOn: "2026-12-28", version: "1.0.1" },
  rappas: { testedOn: "2026-12-28", version: "1.22" },
  ngsep: { testedOn: "2026-12-28", version: "4.0.1" },
  sccaller: { testedOn: "2026-12-28", version: "2.0.0" },
  vadr: { testedOn: "2026-12-28", version: "1.6.4" },
  rnasamba: { testedOn: "2026-12-28", version: "0.2.0" },
  pybdei: { testedOn: "2026-12-28", version: "0.13" },
  mapdia: { testedOn: "2026-12-28", version: "3.1.0" },
  moff: { testedOn: "2026-12-28", version: "2.0.3" },
  comparems2: { testedOn: "2026-12-28", version: "1 (Bioconda package)" },
  nexcision: { testedOn: "2026-12-28", version: "0.3.0" },
  emblmygff3: { testedOn: "2026-12-28", version: "2.4" },
  gracer: { testedOn: "2026-12-28", version: "1.5.0" },
  // Lot 14 of the complete records: 2026-12-28
  deeplc: { testedOn: "2026-12-28", version: "3.1.13" },
  polystest: { testedOn: "2026-12-28", version: "1.3.4" },
  vsclust: { testedOn: "2026-12-28", version: "1.12.0" },
  spec2vec: { testedOn: "2026-12-28", version: "0.10.0" },
  riborex: { testedOn: "2026-12-28", version: "2.4.0" },
  pypints: { testedOn: "2026-12-28", version: "1.3.0" },
  ipyrad: { testedOn: "2026-12-28", version: "0.9.108" },
  finestructure: { testedOn: "2026-12-28", version: "4.1.1" },
  plotsr: { testedOn: "2026-12-28", version: "1.2.0" },
  jass: { testedOn: "2026-12-28", version: "2.2" },
  meneco: { testedOn: "2026-12-28", version: "1.5.2" },
  bakta: { testedOn: "2026-12-28", version: "1.11.0" },
  // Lot 15 of the complete records: 2026-12-28
  variancepartition: { testedOn: "2026-12-28", version: "1.40.2" },
  mixomics: { testedOn: "2026-12-28", version: "6.34.0" },
  microbiomemarker: { testedOn: "2026-12-28", version: "1.8.0" },
  mutational: { testedOn: "2026-12-28", version: "3.20.1" },
  dmrcaller: { testedOn: "2026-12-28", version: "1.42.0" },
  epialleler: { testedOn: "2026-12-28", version: "1.10.0" },
  aneufinder: { testedOn: "2026-12-28", version: "1.30.0" },
  bamsignals: { testedOn: "2026-12-28", version: "1.42.0" },
  ccrepe: { testedOn: "2026-12-28", version: "1.46.0" },
  rgreat: { testedOn: "2026-12-28", version: "2.12.2" },
  immunedeconv: { testedOn: "2026-12-28", version: "2.1.0" },
  pwmenrich: { testedOn: "2026-12-28", version: "4.46.0" },
  // Lot 16 of the complete records (2026-12-28)
  podkat: { testedOn: "2026-12-28", version: "1.40.0" },
  pics: { testedOn: "2026-12-28", version: "2.52.0" },
  diffhic: { testedOn: "2026-12-28", version: "1.40.0" },
  traser: { testedOn: "2026-12-28", version: "1.38.0" },
  motifstack: { testedOn: "2026-12-28", version: "1.52.0" },
  destiny: { testedOn: "2026-12-28", version: "3.22.0" },
  baynorm: { testedOn: "2026-12-28", version: "1.26.0" },
  switchbox: { testedOn: "2026-12-28", version: "1.24.0" },
  bbcanalyzer: { testedOn: "2026-12-28", version: "1.38.0" },
  genomicinteractions: { testedOn: "2026-12-28", version: "1.42.0" },
  metacoder: { testedOn: "2026-12-28", version: "0.3.9" },
  // Lot 17 of the complete records (2026-12-28)
  basics: { testedOn: "2026-12-28", version: "2.18.0" },
  fateid: { testedOn: "2026-12-28", version: "0.2.2" },
  sartools: { testedOn: "2026-12-28", version: "1.8.2" },
  erccdashboard: { testedOn: "2026-12-28", version: "1.40.0" },
  dnashaper: { testedOn: "2026-12-28", version: "1.18.0" },
  hicrep: { testedOn: "2026-12-28", version: "1.11.0" },
  customprodb: { testedOn: "2026-12-28", version: "1.46.0" },
  globalancova: { testedOn: "2026-12-28", version: "4.24.0" },
  rtn: { testedOn: "2026-12-28", version: "2.34.1" },
  readqpcr: { testedOn: "2026-12-28", version: "1.56.0" },
  opossom: { testedOn: "2026-12-28", version: "2.6.0" },
  // Lot 18 of the complete records: reads, methylation, pathways, peaks and mapping
  quasr: { testedOn: "2026-12-28", version: "1.50.0" },
  bumphunter: { testedOn: "2026-12-28", version: "1.52.0" },
  epidish: { testedOn: "2026-12-28", version: "2.26.0" },
  aucell: { testedOn: "2026-12-28", version: "1.32.0" },
  progeny: { testedOn: "2026-12-28", version: "1.28.0" },
  decoupler: { testedOn: "2026-12-28", version: "2.16.0" },
  spp: { testedOn: "2026-12-28", version: "1.16.0" },
  exomepeak: { testedOn: "2026-12-28", version: "2.17.0" },
  copywriter: { testedOn: "2026-12-28", version: "2.16.0" },
  saigegds: { testedOn: "2026-12-28", version: "2.10.1" },
  "r-qtl": { testedOn: "2026-12-28", version: "1.74" },
  bitseq: { testedOn: "2026-12-28", version: "1.38.0" },
  // Lot 19 of the trials of the complete records, 2026-12-28
  sleuth: { testedOn: "2026-12-28", version: "0.30.2" },
  "harmony-r": { testedOn: "2026-12-28", version: "2.0.5" },
  stdeconvolve: { testedOn: "2026-12-28", version: "1.2.0" },
  cohcap: { testedOn: "2026-12-28", version: "1.44.0" },
  arrmnormalization: { testedOn: "2026-12-28", version: "1.50.0" },
  clipper: { testedOn: "2026-12-28", version: "1.50.0" },
  htsanalyzer: { testedOn: "2026-12-28", version: "2.38.0" },
  rjmcmcnucleosomes: { testedOn: "2026-12-28", version: "1.10.0" },
  metagene: { testedOn: "2026-12-28", version: "2.31.0" },
  chipcomp: { testedOn: "2026-12-28", version: "1.30.0" },
  alpine: { testedOn: "2026-12-28", version: "1.26.0" },
  msmstests: { testedOn: "2026-12-28", version: "1.38.0" },
  // Lot 20 of the trials of the complete records, 2026-12-29
  gsea: { testedOn: "2026-12-29", version: "4.3.2" },
  pathfindr: { testedOn: "2026-12-29", version: "3.0.2" },
  ptxqc: { testedOn: "2026-12-29", version: "1.1.6" },
  scbio: { testedOn: "2026-12-29", version: "0.1.4" },
  spicyr: { testedOn: "2026-12-29", version: "1.22.0" },
  metaseqr: { testedOn: "2026-12-29", version: "1.28.0" },
  beclear: { testedOn: "2026-12-29", version: "2.26.0" },
  undo: { testedOn: "2026-12-29", version: "1.52.0" },
  celltree: { testedOn: "2026-12-29", version: "1.27.0" },
  roleswitch: { testedOn: "2026-12-29", version: "1.25.0" },
  psea: { testedOn: "2026-12-29", version: "1.36.0" },
  fourcseq: { testedOn: "2026-12-29", version: "1.24.0" },
  // Lot 21 of the complete records, tested on 2026-12-29
  scenic: { testedOn: "2026-12-29", version: "0.12.1" },
  profia: { testedOn: "2026-12-29", version: "1.23.0" },
  kmerfinder: { testedOn: "2026-12-29", version: "3.0.2" },
  demuxlet: { testedOn: "2026-12-29", version: "1.0" },
  ngsutils: { testedOn: "2026-12-29", version: "0.5.9" },
  mhcflurry: { testedOn: "2026-12-29", version: "2.5.45" },
  revoluzer: { testedOn: "2026-12-29", version: "0.1.8" },
  graphprot: { testedOn: "2026-12-29", version: "1.1.7" },
  clonotyper: { testedOn: "2026-12-29", version: "1.32.1" },
  ribotaper: { testedOn: "2026-12-29", version: "1.3.1" },
  junctionseq: { testedOn: "2026-12-29", version: "1.17.0" },
  "dia-umpire": { testedOn: "2026-12-29", version: "2.1.6" },
  // lot 22: statistics of populations and phenotypes, proteomics, methylation, isoforms, antibodies
  lea: { testedOn: "2026-12-29", version: "3.22.0" },
  mogsa: { testedOn: "2026-12-29", version: "1.44.0" },
  phenstat: { testedOn: "2026-12-29", version: "2.42.0" },
  msqrob: { testedOn: "2026-12-29", version: "0.7.7" },
  "peptide-shaker": { testedOn: "2026-12-29", version: "3.0.11" },
  proteoqc: { testedOn: "2026-12-29", version: "1.21.0" },
  pga: { testedOn: "2026-12-29", version: "1.12.1" },
  methylextract: { testedOn: "2026-12-29", version: "1.9.1" },
  flipflop: { testedOn: "2026-12-29", version: "1.18.0" },
  seqplots: { testedOn: "2026-12-29", version: "1.27.0" },
  immunebuilder: { testedOn: "2026-12-29", version: "1.2" },
  mirtop: { testedOn: "2026-12-29", version: "0.4.30" },
  // Lot 23 of the complete records: chromatin, peaks, Hi-C, splicing, methylation, miRNA, QTL
  segway: { testedOn: "2026-12-29", version: "3.0.4" },
  "f-seq": { testedOn: "2026-12-29", version: "1.84" },
  gtrellis: { testedOn: "2026-12-29", version: "1.42.1" },
  sictools: { testedOn: "2026-12-29", version: "1.30.0" },
  ramr: { testedOn: "2026-12-29", version: "1.18.0" },
  selex: { testedOn: "2026-12-29", version: "1.42.0" },
  tadbit: { testedOn: "2026-12-29", version: "1.0.1" },
  splicesites: { testedOn: "2026-12-29", version: "1.31.0" },
  wiggleplotr: { testedOn: "2026-12-29", version: "1.34.1" },
  rcas: { testedOn: "2026-12-29", version: "1.36.0" },
  doqtl: { testedOn: "2026-12-29", version: "1.19.0" },
  rmir: { testedOn: "2026-12-29", version: "1.49.0" },
  // lot 24: annotation, assembly, visualisation, expression, splicing, mass spectrometry and methylation
  dfast: { testedOn: "2026-12-29", version: "1.5.3" },
  quartet: { testedOn: "2026-12-29", version: "1.3.2" },
  omiccircos: { testedOn: "2026-12-29", version: "1.48.0" },
  gprege: { testedOn: "2026-12-29", version: "1.38.0" },
  moonlightr: { testedOn: "2026-12-29", version: "1.32.0" },
  splicinggraphs: { testedOn: "2026-12-29", version: "1.50.1" },
  similarpeak: { testedOn: "2026-12-29", version: "1.42.0" },
  msquality: { testedOn: "2026-12-29", version: "1.10.0" },
  probamr: { testedOn: "2026-12-29", version: "1.44.0" },
  inpas: { testedOn: "2026-12-29", version: "2.18.1" },
  regionreport: { testedOn: "2026-12-29", version: "1.44.0" },
  dmrforpairs: { testedOn: "2026-12-29", version: "1.30.0" },
  // Lot 25 of the complete records, tried on 2026-12-29
  macaron: { testedOn: "2026-12-29", version: "1.0" },
  hdtd: { testedOn: "2026-12-29", version: "1.24.0" },
  rnaseqmap: { testedOn: "2026-12-29", version: "2.46.0" },
  snphood: { testedOn: "2026-12-29", version: "1.40.0" },
  emdomics: { testedOn: "2026-12-29", version: "2.40.0" },
  messina: { testedOn: "2026-12-29", version: "1.38.0" },
  ebseqhmm: { testedOn: "2026-12-29", version: "1.35.0" },
  seq2pathway: { testedOn: "2026-12-29", version: "1.34.0" },
  cnvrd2: { testedOn: "2026-12-29", version: "1.40.0" },
  prize: { testedOn: "2026-12-29", version: "1.17.0" },
  massir: { testedOn: "2026-12-29", version: "1.46.0" },
  te_finder: { testedOn: "2026-12-29", version: "2.32" },
  // Lot 26 of the complete catalogue records, tested on 2026-12-29
  pirs: { testedOn: "2026-12-29", version: "2.0.0" },
  "brew3r.r": { testedOn: "2026-12-29", version: "1.6.0" },
  hilbertcurve: { testedOn: "2026-12-29", version: "2.4.2" },
  mdgsa: { testedOn: "2026-12-29", version: "1.22.0" },
  ebcoexpress: { testedOn: "2026-12-29", version: "1.54.0" },
  networkbma: { testedOn: "2026-12-29", version: "2.34.0" },
  ibbig: { testedOn: "2026-12-29", version: "1.54.0" },
  pint: { testedOn: "2026-12-29", version: "1.36.0" },
  preda: { testedOn: "2026-12-29", version: "1.56.0" },
  multimed: { testedOn: "2026-12-29", version: "2.32.0" },
  matchbox: { testedOn: "2026-12-29", version: "1.52.0" },
  genebreak: { testedOn: "2026-12-29", version: "1.40.0" },
  // Lot 27 of the complete catalogue records, tested on 2026-12-29
  bcftools: { testedOn: "2026-12-29", version: "1.22" },
  subjunc: { testedOn: "2026-12-29", version: "2.1.1" },
  rdisop: { testedOn: "2026-12-29", version: "1.70.0" },
  grenits: { testedOn: "2026-12-29", version: "1.62.0" },
  cfassay: { testedOn: "2026-12-29", version: "1.44.0" },
  peca: { testedOn: "2026-12-29", version: "1.46.0" },
  xbseq: { testedOn: "2026-12-29", version: "1.30.0" },
  rcgh: { testedOn: "2026-12-29", version: "1.40.0" },
  semdist: { testedOn: "2026-12-29", version: "1.44.0" },
  calibracurve: { testedOn: "2026-12-29", version: "1.0.0" },
  gcmap: { testedOn: "2026-12-29", version: "1.48.0" },
  topaseq: { testedOn: "2026-12-29", version: "1.20.0" },
  // lot 28 of the complete catalogue records, tried on 2026-12-29
  category: { testedOn: "2026-12-29", version: "2.72.0" },
  gosim: { testedOn: "2026-12-29", version: "1.40.0" },
  rgsepd: { testedOn: "2026-12-29", version: "1.38.0" },
  assign: { testedOn: "2026-12-29", version: "1.42.0" },
  sigar: { testedOn: "2026-12-29", version: "1.35.0" },
  asset: { testedOn: "2026-12-29", version: "2.24.0" },
  fastliquidassociation: { testedOn: "2026-12-29", version: "1.42.0" },
  cssp: { testedOn: "2026-12-29", version: "1.37.0" },
  methtargetedngs: { testedOn: "2026-12-29", version: "1.42.0" },
  bubbletree: { testedOn: "2026-12-29", version: "2.36.0" },
  ivas: { testedOn: "2026-12-29", version: "2.30.0" },
  meal: { testedOn: "2026-12-29", version: "1.28.0" },
  // Lot 29: twelve complete records tried on known answers, 2026-12-29
  metaarray: { testedOn: "2026-12-29", version: "1.66.0" },
  bader: { testedOn: "2026-12-29", version: "1.48.0" },
  mimosa: { testedOn: "2026-12-29", version: "1.37.0" },
  cnpbayes: { testedOn: "2026-12-29", version: "1.13.5" },
  goexpress: { testedOn: "2026-12-29", version: "1.44.0" },
  geecc: { testedOn: "2026-12-29", version: "1.21.0" },
  panr: { testedOn: "2026-12-29", version: "1.56.0" },
  stategra: { testedOn: "2026-12-29", version: "1.46.0" },
  aims: { testedOn: "2026-12-29", version: "1.42.0" },
  bags: { testedOn: "2026-12-29", version: "2.50.0" },
  "bioconductor-pathmed": { testedOn: "2026-12-29", version: "1.2.0" },
  raiss: { testedOn: "2026-12-29", version: "4.0" },
};

export function isPipelineReady(id: string): boolean {
  return Object.hasOwn(PIPELINE_READY, id);
}
