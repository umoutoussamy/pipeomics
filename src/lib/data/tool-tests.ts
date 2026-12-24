/**
 * What we ran to give each "Pipeline-ready" badge: the data and what came out.
 * The version and the date stay in pipeline-ready.ts, which alone decides who has the badge.
 * An entry for a tool without the badge is ignored; a badge without an entry shows its version and date only.
 * Write only what was really measured, bad figures included.
 */
export type ToolTest = {
  /** The data the tool was run on. */
  data: string;
  /** What came out, compared with the known answer when there is one. */
  result: string;
  /** What the test does not cover, or what to watch out for. */
  note?: string;
};

const ECOLI = "Real E. coli K-12 Illumina reads (DRR171216)";
const ECOLI_ASSEMBLY = `${ECOLI}, compared with the known genome (NC_000913.3)`;
const ECOLI_VARIANTS = `${ECOLI}, against a genome where we planted 400 known mutations`;
const ECOLI_NANOPORE = "Real E. coli Nanopore reads (SRR26661812), compared with the known genome";
const ECOLI_60 = "Real E. coli Nanopore reads (SRR26661812), against a genome where we planted 60 large differences";
const YEAST_SFP1 = "Real yeast RNA-seq (PRJNA488590): 3 normal samples and 3 without the SFP1 gene";
const YEAST_GIR2 = "Real yeast RNA-seq: normal samples and samples without the GIR2 gene";
const REB1 = "Real yeast ChIP-seq of the Reb1 protein (SRR26071359)";
const VERTEBRATES = "Mitochondrial proteins of 9 vertebrates";
const COUNTS = "6 simulated samples in two conditions, where 300 of 4,000 genes really change";
const BATCH = "12 simulated samples with a hidden batch, where 300 genes really change";
const SETS = "Simulated expression data with 100 gene sets, 6 of them planted as changed";
const SWITCHES = "Simulated RNA-seq reads with 60 planted exon switches";
const COPY = "An E. coli assembly in which we planted a 300 kb second copy";
const MIXTURE = "E. coli reads mixed with reads of a yeast chromosome";
const FOUR_GENOMES = "Four genomes: two E. coli, a yeast and HIV";

const GATK_CHAIN = "Step of a pipeline ending with GATK and SnpEff that found all 400 mutations, plus 7 others.";
const BOWTIE2_CHAIN = "Step of a pipeline ending with bcftools that found 397 of the 400 mutations, plus 14 others.";
const SFP1_CHAIN = "Step of a pipeline ending with DESeq2: SFP1 came out as switched off, and 122 of the 132 ribosomal protein genes went down, as expected.";

export const TOOL_TESTS: Record<string, ToolTest> = {
  // Genome assembly and DNA variants
  fastp: { data: ECOLI_ASSEMBLY, result: "First step of a pipeline whose SPAdes assembly covers 98.6% of the genome." },
  spades: { data: ECOLI_ASSEMBLY, result: "The assembly covers 98.6% of the genome." },
  prokka: { data: "Our own assembly of real E. coli K-12 reads (DRR171216)", result: "4,265 protein-coding genes and 85 tRNAs annotated.", note: "The annotation was not compared gene by gene with the reference." },
  "bwa-mem2": { data: ECOLI_VARIANTS, result: GATK_CHAIN },
  samtools: { data: ECOLI_VARIANTS, result: GATK_CHAIN },
  "picard-markdup": { data: ECOLI_VARIANTS, result: GATK_CHAIN, note: "Its input must be sorted first, for example with SAMtools." },
  "gatk-hc": { data: ECOLI_VARIANTS, result: "All 400 mutations found, plus 7 others. 5 of those 7 also appear in a separate assembly of the same reads." },
  snpeff: { data: ECOLI_VARIANTS, result: "All 407 variants of the pipeline were annotated, with a database built from the genome and its GTF annotation.", note: "The predicted effects were not compared with a reference." },
  trimmomatic: { data: ECOLI_VARIANTS, result: BOWTIE2_CHAIN },
  bowtie2: { data: ECOLI_VARIANTS, result: BOWTIE2_CHAIN, note: "Followed by bcftools, it misses 3 mutations in repeated regions." },
  minimap2: { data: ECOLI_VARIANTS, result: "Followed by FreeBayes, all 400 mutations found, plus 6 others." },
  "bcftools-call": { data: ECOLI_VARIANTS, result: "397 of the 400 mutations found, plus 14 others." },
  freebayes: { data: ECOLI_VARIANTS, result: "All 400 mutations found, plus 6 others, keeping calls of quality 20 or more." },
  bedtools: { data: ECOLI_VARIANTS, result: "Last step of two variant pipelines, which found 400 and 397 of the 400 mutations." },
  fastqc: { data: ECOLI, result: "Quality report written, and gathered by MultiQC." },
  megahit: { data: ECOLI_ASSEMBLY, result: "The assembly covers 98.6% of the genome, with 7 misassemblies." },
  seqkit: { data: "Our own MEGAHIT assembly of real E. coli reads (DRR171216)", result: "Step of an assembly pipeline that covers 98.6% of the genome." },
  quast: { data: "Our own MEGAHIT assembly of real E. coli reads (DRR171216), compared with the known genome", result: "Reported 98.6% of the genome covered and 7 misassemblies." },
  multiqc: { data: "The reports of an E. coli assembly pipeline and of a yeast RNA-seq pipeline", result: "Reports gathered into one page." },
  sequali: { data: "522,802 real E. coli read pairs", result: "Report written, and read by MultiQC." },
  rastqc: { data: "Real E. coli reads", result: "Same measures as FastQC.", note: "Some pass or fail verdicts differ from FastQC, and MultiQC cannot read its report." },
  "vardict-java": { data: ECOLI_VARIANTS, result: "All 400 mutations found, plus 15 others." },
  vardictrust: { data: ECOLI_VARIANTS, result: "All 400 mutations found, plus 15 others." },
  delly2: { data: "Real E. coli Illumina reads, against a genome with 60 planted large differences", result: "30 of 30 deletions found, and the 5 insertions under 300 bases.", note: "None of the 25 longer insertions was found: this is a limit of short reads." },
  abyss: { data: "Real E. coli Illumina reads, compared with the known genome", result: "The assembly covers 99.1% of the genome, with an N50 of 176 kb." },
  minia: { data: "Real E. coli Illumina reads, compared with the known genome", result: "The assembly covers 97.8% of the genome, with an N50 of 64 kb." },
  plass: { data: "Real E. coli reads, checked on a sample of 540 known proteins", result: "83% of the proteins recovered at full length or nearly." },
  fraggenescan: { data: "E. coli, compared with its known genes", result: "95.6% of the known genes end at the right place." },
  kma: { data: "Real E. coli reads, against the genes of E. coli and of S. aureus", result: "4,252 of the 4,318 E. coli genes found, against 24 of the 2,767 S. aureus genes.", note: "Tested with ordinary bacterial genes, not with a resistance database." },
  metaeuk: { data: "Yeast chromosome II, using the proteins of another yeast, Candida glabrata", result: "279 of the 416 proteins of the chromosome found. 289 have a clear relative in the other species." },
  integron_finder: { data: "Plasmid R388, whose integron is already described", result: "The integrase and both attC sites found." },
  "bwa-meth": { data: "200,000 simulated bisulfite reads", result: "198,726 reads placed within 2 bases of their true position, 1,274 misplaced." },
  hipstr: { data: "Human chromosome 22 of the reference sample HG002, compared with the GIAB truth", result: "124 of 124 repeats show the same size change as the truth." },
  longtr: { data: "PacBio HiFi reads of human chromosome 22 (sample HG002), compared with the GIAB truth", result: "185 of 195 repeats match the truth. The other 10 are absent from it." },
  gridss: { data: "E. coli reads, against a genome with 60 planted rearrangements", result: "A breakend found for 57 of the 60, plus 14 breakends elsewhere.", note: "It writes breakends, not deletions and insertions." },
  shorah: { data: "A mixture of HIV genomes with 30 mutations present at 10%", result: "All 30 mutations found, plus 1 other." },
  khmer: { data: "Real E. coli Illumina reads", result: "Wrong bases went down from 0.634% to 0.001%, and read pairs were kept.", note: "17% of the bases were trimmed on the way." },
  quickmerge: { data: "Two broken assemblies of E. coli", result: "Merged into one contig of 4,641,652 bases, the exact length of the genome." },
  pathotypr: { data: "Real E. coli K-12 reads, with 150 true markers and 150 decoys", result: "149 of the 150 true markers found, and none of the decoys." },
  breseq_bam2cov: { data: "An alignment of real E. coli reads", result: "Mean coverage of 49.0, where SAMtools gives 48.3." },
  breseq_bam2aln: { data: "An alignment of E. coli reads with planted variants", result: "The planted variant shows in the reads, at its place." },
  rbowtie: { data: "Real E. coli reads", result: "89.6% of the reads aligned.", note: "It allows no gaps, so it loses more long reads than BWA." },
  visor: { data: "A planted deletion, inversion, substitution and triplication", result: "All four are present in the genome it wrote." },

  // Long reads
  sniffles: { data: ECOLI_60, result: "All 60 found, after minimap2 or NGMLR, plus 9 to 10 others that we did not verify." },
  ngmlr: { data: ECOLI_60, result: "Followed by Sniffles, all 60 found.", note: "Run on a quarter of the reads, because it is slow." },
  chopper: { data: ECOLI_NANOPORE, result: "First step of a pipeline whose Flye assembly covers 99.93% of the genome." },
  flye: { data: ECOLI_NANOPORE, result: "99.93% of the genome in one circular piece, plus a plasmid." },
  dnaapler: { data: "Our own Flye assembly of real E. coli Nanopore reads", result: "The chromosome starts at the dnaA gene and the plasmid at repA, as expected." },
  wtdbg2: { data: ECOLI_NANOPORE, result: "4 contigs covering 99.7% of the genome, with an N50 of 3.88 Mb." },
  racon: { data: "Our own wtdbg2 assembly of real E. coli Nanopore reads, compared with the known genome", result: "Wrong bases went down from 5.94 to 0.52 per 100 kb." },
  shasta: { data: ECOLI_NANOPORE, result: "4 contigs covering 99.93% of the genome, with an N50 of 4.64 Mb.", note: "Its settings must match the Nanopore chemistry: with the wrong ones, the assembly was empty." },
  nextdenovo: { data: "Real Nanopore R10 reads of an E. coli isolate, compared with Illumina reads of the same isolate", result: "One contig, with 35 errors: 3 wrong bases and 32 small insertions or deletions." },
  purge_dups: { data: COPY, result: "Exactly that copy removed, and the four real contigs kept." },
  redundans: { data: COPY, result: "The copy removed, the four real contigs kept, and the gaps between them closed." },

  // RNA-seq
  star: { data: YEAST_SFP1, result: SFP1_CHAIN },
  featurecounts: { data: YEAST_SFP1, result: SFP1_CHAIN },
  deseq2: { data: YEAST_SFP1, result: "SFP1 came out as switched off, and 122 of the 132 ribosomal protein genes went down, as expected." },
  hisat2: { data: YEAST_GIR2, result: "Followed by featureCounts and DESeq2, GIR2 comes first in the list of changed genes." },
  salmon: { data: YEAST_GIR2, result: "Followed by DESeq2, GIR2 comes first in the list of changed genes. The changes agree with those of HISAT2 (r = 0.97).", note: "Its default index refuses reads shorter than 31 bases." },
  gsnap: { data: "Real yeast RNA-seq reads", result: "The gene counts match those of HISAT2 (r = 0.9998 over 6,027 genes)." },
  shark: { data: "Real yeast reads and 3 chosen transcripts", result: "Every read that minimap2 maps to these genes was kept, plus 52 others." },
  rsubread: { data: "Real yeast RNA-seq reads", result: "Same counts as featureCounts for 5,567 of 6,027 genes (r = 0.98).", note: "It counts more fragments than featureCounts, because of pairs in which only one read is aligned." },
  tximport: { data: "The Salmon counts of a real yeast sample", result: "The gene counts follow those of Rsubread (r = 0.98 over 5,994 genes)." },
  edger: { data: COUNTS, result: "213 of the 300 genes found, plus 8 false ones." },
  limma: { data: COUNTS, result: "188 of the 300 genes found, plus 4 false ones." },
  rots: { data: COUNTS, result: "208 of the 300 genes found, plus 9 false ones." },
  ebseq: { data: COUNTS, result: "219 of the 300 genes found, plus 32 false ones." },
  noiseq: { data: COUNTS, result: "178 of the 300 genes found, plus 10 false ones.", note: "The package gave the direction of change the wrong way round, so our step computes it from the means." },
  aldex2: { data: COUNTS, result: "61 of the 300 genes found, and no false one.", note: "It is cautious by design and misses many real changes." },
  pheatmap: { data: COUNTS, result: "47 of the 50 genes drawn are among the 300." },
  complexheatmap: { data: COUNTS, result: "49 of the 50 genes drawn are among the 300." },
  "bioconductor-pcatools": { data: COUNTS, result: "The first axis separates the two conditions." },
  "bioconductor-enhancedvolcano": { data: `${COUNTS}, tested with DESeq2 and edgeR`, result: "The figure was checked by eye." },
  sva: { data: BATCH, result: "292 of the 300 genes found, plus 12 false ones. Without the correction: 253, plus 5 false ones." },
  consensusclusterplus: { data: BATCH, result: "The two groups it finds are exactly the two batches.", note: "It needs at least 5 samples." },
  dexseq: { data: SWITCHES, result: "58 of the 60 found at the right exon and in the right direction, plus 7 other genes." },
  sgseq: { data: SWITCHES, result: "44 of the 60 switches were measured, and the expected drop is seen in 42 of them." },
  derfinder: { data: SWITCHES, result: "58 of the 60 genes found without using the annotation. 26 of the 524 regions it reports are elsewhere." },

  // Pathways and gene functions
  fgsea: { data: SETS, result: "5 of the 6 sets found after DESeq2 and all 6 after limma, with no false one." },
  clusterprofiler: { data: SETS, result: "All 6 sets found after edgeR, with no false one." },
  topgo: { data: "Lists of human, mouse and yeast genes with planted functions", result: "The planted functions were found, and nothing on a random list." },
  reactomepa: { data: "Lists of human, mouse and yeast genes with planted pathways", result: "The planted pathways were found, and nothing on a random list." },
  gosemsim: { data: "Genes planted in the same functions", result: "Genes with the same function were grouped together." },
  goseq: { data: "Simulated data with 4 planted gene sets", result: "Exactly those 4 sets found. A plain test adds 5 sets of long genes." },
  dose: { data: "A list of human genes with 3 planted diseases out of 906", result: "The 3 diseases were ranked first, second and third, and nothing came out of a random list.", note: "We tested an older version on purpose: newer ones download data from a site our test machine cannot reach." },

  // ChIP-seq and signal along the genome
  bamcoverage: { data: REB1, result: "The signal on the known Reb1 motif is 5.9 times the average, and 1.0 times on a motif with one letter changed." },
  cutadapt: { data: REB1, result: "Followed by BWA and MACS2, 57% of the 500 strongest peaks sit on the known motif (1.3% expected by chance)." },
  bwa: { data: REB1, result: "Followed by MACS2, 57% of the 500 strongest peaks sit on the known motif (1.3% expected by chance)." },
  macs: { data: REB1, result: "57% of the 500 strongest peaks sit on the known motif (1.3% expected by chance)." },
  bowtie: { data: REB1, result: "Followed by MACS2, 56% of the 500 strongest peaks sit on the known motif (1.3% expected by chance)." },
  covtobed: { data: `${REB1}, aligned with Bowtie`, result: "Same coverage as SAMtools on all 12,157,105 bases." },
  greylistchip: { data: "An alignment with a pile of reads planted in one region", result: "That region was flagged, among 6 in all covering 0.19% of the genome." },
  chipseeker: { data: "500 random peaks", result: "Nearest gene, distance and promoter right for all 500." },
  csaw: { data: "Real yeast ChIP-seq of two proteins, Reb1 against Abf1", result: "551 of 882 regions differ, and each side is rich in the motif of its own protein." },
  genomation: { data: "Simulated signal planted 100 bases after the start of each gene", result: "The profile peaks at +100 bases, on both strands." },
  coverageview: { data: "Simulated signal planted 100 bases after the start of each gene", result: "The profile peaks between +95 and +105 bases." },
  enrichedheatmap: { data: "Simulated signal planted 100 bases after the start of each gene, and real yeast Reb1 reads", result: "The signal is drawn where it is, just before the genes for Reb1." },
  copynumber: { data: "6 simulated gains and losses", result: "All 6 found with the right limits, and no false one." },

  // Tables
  bioprofilekit: { data: "A table of gene expression results, with 12,000 rows and 5 columns", result: "The table was read and its report written in one second.", note: "It writes a folder named after the input file; the step now copies the index.html out of it." },

  // Proteins, RNA structure and trees
  blast: { data: "E. coli proteins with known counterparts in S. aureus", result: "All the known counterparts were found." },
  hmmer: { data: "E. coli proteins with known Pfam families", result: "All the known families were found." },
  "cd-hit": { data: "4,920 proteins of an E. coli genome", result: "Sorted into 4,849 groups, all at least 90% identical." },
  clustalo: { data: VERTEBRATES, result: "In the tree IQ-TREE built from it, the known close pairs come out with 100% support." },
  mafft: { data: VERTEBRATES, result: "In the tree IQ-TREE built from it, the known close pairs come out with 100% support." },
  muscle: { data: VERTEBRATES, result: "IQ-TREE gives the same tree as with MAFFT." },
  iqtree: { data: VERTEBRATES, result: "The known close pairs come out with 100% support.", note: "The group of mammals is weakly supported (71 to 74%)." },
  msa: { data: "A simulated protein family whose alignment is known", result: "All 48,000 aligned pairs of the true alignment were found." },
  decipher: { data: "A simulated protein family whose alignment is known", result: "All 48,000 aligned pairs of the true alignment were found." },
  clustalw_biolib: { data: "A protein family", result: "The alignment was produced.", note: "It was not compared with a reference." },
  ancseq: { data: "A simulated protein family whose ancestors are known", result: "The known ancestors were reconstructed." },
  macsyfinder: { data: "The proteins of Salmonella LT2", result: "15 systems found, including its type 3 and type 6 secretion systems and its flagellum." },
  proteinortho: { data: "The proteins of four species, two bacteria and two fungi", result: "2,827 groups shared by the two bacteria, 228 by the two fungi and 36 by all four.", note: "The groups were not compared with a reference." },
  locarna: { data: "12 tRNAs", result: "Aligned together with their structure." },
  intarna: { data: "Small RNAs of E. coli and their targets", result: "The known pair micC and ompC comes out as the strongest." },
  mashtree: { data: FOUR_GENOMES, result: "The two E. coli come out together, with yeast and HIV far apart." },
  sourmash: { data: FOUR_GENOMES, result: "Similarity of 0.986 between the two E. coli, and 0 between all the others." },
  ggtree: { data: "The tree Mashtree built from four genomes", result: "A PDF with the four names, the branches and the scale." },

  // Metagenomics
  kraken2: { data: "A mixture of two bacteria, 70% and 30%, then 12 simulated samples against the 8 GB public database", result: "64.7% and 31.3% of the reads assigned to the two bacteria, and 4% unclassified. On the 12 samples, 93% of the reads were classified and the species planted at a higher level came out higher.", note: "The 8 GB database holds the human genome, and a few reads land on it." },
  kaiju: { data: "A mixture of three bacteria, mostly E. coli", result: "90.6% of the reads assigned to E. coli, and 0.43% and 0.13% to the two others." },
  focus: { data: "Real E. coli reads", result: "92.5% of the profile falls on E. coli strains." },
  centrifuger: { data: "500,000 E. coli read pairs mixed with 150,000 from a yeast chromosome", result: "76.92% and 23.08% of the reads, the exact shares, with 5 reads unclassified." },
  metaplatanus: { data: MIXTURE, result: "4,602 of the 4,642 kb of the bacterium assembled, and 810 of the 813 kb of the chromosome." },
  remag: { data: `The contigs assembled from ${MIXTURE}`, result: "One group of 811,694 bases, in which 6 of the 7 contigs come from the yeast." },
  metagenomeseq: { data: "Simulated samples where 12 of 120 species change", result: "8 of the 12 found with 6 samples per group, and no false one.", note: "With 3 samples per group, it found only 4 of the 12. On five simulated communities of 22 or 23 bacteria, read by Kraken2 then Bracken, it found 27 of the 40 planted changes and one species that was not there. Without Bracken: 15, and 8." },

  // Tools that download a database
  bracken: { data: "A simulated mixture of 6 viruses in known shares, with some E. coli reads, after Kraken2 with the viral database", result: "All six within one point of their true share of the viral reads: lambda 31%, HSV-1 25%, adenovirus 18%, EBV 14%, SARS-CoV-2 7%, phiX 4%.", note: "It must read the same database that Kraken2 used; the builder shares that setting. A species with fewer than 10 reads of its own is left out, even when it is there." },
  krona: { data: "The report Bracken wrote for the mixture of 6 viruses", result: "A 234 kB web page where the six viruses can be clicked through from the root.", note: "The figure was looked at, not compared with a reference." },
  sylph: { data: "A simulated mixture of 6 bacteria and archaea in known shares, with some yeast reads, against GTDB", result: "All six found, in the right order of abundance.", note: "E. coli came out at 40% where 25% was planted, because GTDB holds two representative genomes for it and both are counted." },
  diamond: { data: "200 yeast proteins against Swiss-Prot", result: "A hit for all 200, and 19 seconds against 355 for BLAST+ on the same data and the same cores.", note: "It reads the BLAST+ database as it is, so the install line asks for BLAST+ too." },
  sortmerna: { data: "10,000 ribosomal RNA read pairs mixed with 30,000 messenger RNA pairs", result: "All 10,000 ribosomal pairs set aside, and 179 of the 30,000 messenger pairs wrongly taken with them (0.6%)." },
  abricate: { data: "K. pneumoniae HS11286 and S. aureus N315, whose resistance genes are published", result: "KPC-2, CTX-M-14, SHV and FosA6 on HS11286, and mecA on N315.", note: "It reads an assembly, not raw reads. The CARD database also lists ordinary genes of the species, such as efflux pumps." },
  mlst: { data: "Five genomes with a published sequence type", result: "ST10, ST11, ST19, ST11 and ST5, the five published types." },
  ectyper: { data: "E. coli K-12 and the Sakai strain, both with a published serotype", result: "O16:H48 for K-12, and O157:H7 with the EHEC-STEC pathotype for Sakai." },
  kleborate: { data: "K. pneumoniae HS11286, whose type and genes are published", result: "ST11 with KPC-2, the KL103 capsule and the O2α antigen, as published." },
  staramr: { data: "Salmonella LT2, which carries no acquired resistance gene", result: "Reported as susceptible to every class, with no gene found." },
  nextclade: { data: "SARS-CoV-2 Wuhan-Hu-1 and an Omicron genome (OX315743)", result: "Clade 19A with no substitution for Wuhan-Hu-1, and clade 21K, lineage BA.1.19, for the Omicron genome." },

  // Single cell
  simpleaf: { data: "Human blood cells from 10x Genomics, 1,000 cells in chemistry v3 and 1,000 in v2, compared with the Cell Ranger tables that 10x publishes", result: "On v3, 1,259 cells, with 1,216 of the 1,222 that Cell Ranger found. On v2, 1,111 cells, with all 996 of Cell Ranger. The totals per gene agree: correlation of 0.97 and 0.96 on the log scale, counting mature RNA.", note: "The 115 extra cells on v2 are nearly empty droplets (a median of 202 molecules, against 4,885 for the others); 32 of them were still there after Scanpy's filter. The table also counts RNA that is not mature yet, so its totals are 1.4 to 1.6 times those of this Cell Ranger version. The whole pipeline took 9 minutes on 4 cores, with a peak of 8.6 GB of memory and about 22 GB of temporary disk space to index the human genome." },
  scrublet: { data: "Doublets made by adding up two real blood cells of different types, planted in 7 mixtures", result: "199 of the 242 doublets removed (82%), and 33 of the 7,728 real cells wrongly removed with them (0.4%).", note: "We set the expected share of doublets to 6%. With the lower share that 10x announces for so few cells, it missed most of them. Two cells of the same type stuck together cannot be seen." },
  scanpy: { data: "The same two samples of human blood cells, after simpleaf and Scrublet", result: "13 groups on v3 and 8 on v2. On both, CD14 and CD16 monocytes, B cells, T cells, NK cells and platelets come out in separate groups, with their known marker genes on top.", note: "The groups are not named: you read their marker genes to tell the type. The limit on mitochondrial genes needs an annotation that names them MT-; without them the script says so and skips the limit." },
  seurat: { data: "Two samples of 1,000 human blood cells from 10x Genomics, from the Cell Ranger tables, after Scrublet", result: "11 groups on the first and 8 on the second, close to those of Scanpy on the same cells (adjusted Rand index of 0.83 and 0.77, where 1 is the same groups). Monocytes, B cells, T cells and NK cells come out with their known marker genes.", note: "Types with fewer than about 20 cells are not set apart: on the first sample, 13 of the 17 platelets fell in a group of T cells, where Scanpy gave them their own. They stand apart on the map, so look at it as well as at the groups." },
  celltypist: { data: "The same two samples of human blood cells, after Scanpy, with the three models offered here", result: "Among the cells whose marker genes clearly point to B, T, NK cells, monocytes or platelets, 98% got the matching name on both samples. Rare types were named too, such as the 8 plasma cells and the 8 plasmacytoid dendritic cells of the first sample.", note: "Most of the others are T cells that carry genes of NK cells, a known overlap. The model of 32 broad types calls the NK cells ILC, the wider family they belong to. The models were tried on blood only." },

  // Proteomics
  thermorawfileparser: { data: "Six raw files of an Orbitrap (Q Exactive HF-X), 3.5 to 3.9 GB each", result: "All six converted without error, in about 4 minutes each. The mzML files take 1.3 GB, and Sage identified 57,000 to 61,000 spectra in each.", note: "It contains the reading library of Thermo, whose licence forbids commercial exploitation without their written consent. Only one model of instrument was tried." },
  "sage-proteomics": { data: "Six Orbitrap runs (PXD028735) of two known mixtures, A and B: as many human proteins in both, half as much yeast in B, and four times as much E. coli", result: "5,476 proteins measured from 26,114 peptides, with 57,210 to 61,042 spectra identified per run.", note: "Searching the six runs, testing the proteins and drawing the figure took 8 minutes on 4 cores, with a peak of 9 GB of memory. The tolerances we set suit an Orbitrap; other instruments need other values. Peptides shared by several proteins are left out." },
  msstats: { data: "Six Orbitrap runs (PXD028735) of two known mixtures, A and B: as many human proteins in both, half as much yeast in B, and four times as much E. coli", result: "Yeast at -0.97 where -1 is expected, and E. coli at 2.33 where 2 is expected (median change, log2 scale). Counting only changes of at least 1.5-fold, 1,157 of the 1,382 yeast proteins and 296 of the 339 E. coli proteins come out in the right direction, and 34 of the 3,749 human ones wrongly.", note: "Without a limit on the size of the change, 618 human proteins came out wrongly, nearly all for tiny changes. A third of the proteins change here, mostly downwards, which shifts the common scale by 0.14; most experiments change fewer. With only two samples per condition it is much weaker: 12 proteins found on one choice of four runs and 498 on another, against 2,108 with all six." },
  deqms: { data: "Six Orbitrap runs (PXD028735) of two known mixtures, A and B: as many human proteins in both, half as much yeast in B, and four times as much E. coli", result: "Yeast at -0.97 where -1 is expected, and E. coli at 2.34 where 2 is expected (median change, log2 scale). Counting only changes of at least 1.5-fold, 1,244 of the 1,383 yeast proteins and 314 of the 343 E. coli proteins come out in the right direction, and 50 of the 3,750 human ones wrongly.", note: "Without a limit on the size of the change, 747 human proteins came out wrongly, nearly all for tiny changes. We traced this to the common scale, which shifts by 0.14 because a third of the proteins change here: scaled on the human proteins alone, 93 remained." },
  comet: { data: "The same six Orbitrap runs of two known mixtures (PXD028735)", result: "275,047 spectra identified. It gives the same peptide as Sage for 99% of the 265,500 spectra that both identify.", note: "Alone, it identifies fewer spectra than Sage (357,526 on the same runs), because it scores with one measure only: follow it with Percolator or MS2Rescore. The search took about 4 minutes per run on 4 cores, with a peak of 4 GB of memory." },
  percolator: { data: "The spectra of the six runs identified by Comet", result: "310,819 spectra instead of 275,047 (13% more) for the same 1% of errors, in 20 seconds.", note: "It gives the same peptide as Sage for 99% of the 298,007 spectra that both identify. MS2Rescore finds more, but takes much longer." },
  flashlfq: { data: "The same six runs, after Comet and Percolator, with MSstats at the end", result: "6,253 proteins measured, against 5,476 with Sage. Yeast at -0.76 where -1 is expected, and E. coli at 1.86 where 2 is expected (median change, log2 scale). Counting only changes of at least 1.5-fold, 1,103 of the 1,629 yeast proteins and 337 of the 412 E. coli proteins come out in the right direction, and 15 of the 4,116 human ones wrongly.", note: "The changes come out smaller than they are, more than with Sage. Without a limit on the size of the change, 521 human proteins came out wrongly, for the same reason as with MSstats after Sage. The whole pipeline took 41 minutes on 4 cores, with a peak of 7.7 GB of memory." },
  ms2rescore: { data: "The spectra of the six runs identified by Comet", result: "353,424 spectra, against 275,047 with Comet alone (28% more) and 310,819 with Percolator (14% more), for the same 1% of errors. With FlashLFQ and DEqMS after it, 7,196 proteins measured, against 6,253 after Percolator.", note: "It gives the same peptide as Sage for 99% of the 323,235 spectra that both identify. It took 43 minutes for the six runs on 4 cores, where Percolator took 20 seconds, with a peak of about 11 GB of memory. Only the model for HCD spectra was tried." },
  openms: { data: "The same six runs, after Comet and MS2Rescore, with DEqMS at the end", result: "7,482 proteins measured, of which 5,368 in enough samples to be compared. Yeast at -0.65 where -1 is expected, and E. coli at 1.77 where 2 is expected (median change, log2 scale). Counting only changes of at least 1.5-fold, 681 of the 1,271 yeast proteins compared and 165 of the 189 E. coli proteins come out in the right direction, and 11 of the 3,908 human ones wrongly.", note: "It finds fewer of the changes than FlashLFQ, because the builder makes it measure a peptide only where it was identified. Its search for unidentified signals took more than 10 GB of memory on one run, and we stopped it after 7 minutes. Measuring the six runs took 33 minutes on 4 cores, with a peak of 8.5 GB." },
  alphapeptdeep: { data: "The peptides that Comet and MS2Rescore identified in six DDA runs of the same mixtures", result: "A library of 71,374 peptide ions from 9,099 proteins, in about one minute. OpenSWATH and PyProphet then found 59,478 of these ions in the DIA runs.", note: "Only the prediction for Orbitrap was tried." },
  openswath: { data: "Six DIA runs on an Orbitrap (PXD028735): two known mixtures of human, yeast and E. coli proteins, three against three, with the library made by AlphaPeptDeep", result: "All six runs scored, in 3 minutes 15 seconds each on 4 cores, with 2.8 GB of memory. The quantities are checked with PyProphet, the next step.", note: "It adapts to the memory left: with other programs running, the same runs took 8 to 12 minutes. Each run also needs about 2 GB of disk while it lasts." },
  pyprophet: { data: "The scores of OpenSWATH for six DIA runs of two known mixtures, three against three", result: "59,478 peptide ions of 7,061 proteins measured, with at most 1% of errors, in 3 minutes. Between one run of each mixture, the peptides change as they should: human by 0.01 where 0 is expected, yeast by -1.13 for -1, and E. coli by 1.98 for 2 (median change, log2 scale).", note: "It took 12 GB of memory for the six runs together, so a larger experiment needs a larger machine." },
  iq: { data: "The peptides of six DIA runs of two known mixtures, measured by OpenSWATH and PyProphet", result: "7,061 proteins measured in 3 seconds, and 6,879 compared. Yeast at -0.94 where -1 is expected, and E. coli at 2.06 where 2 is expected (median change, log2 scale). Counting only changes of at least 1.5-fold, 1,435 of the 1,830 yeast proteins and 431 of the 514 E. coli proteins come out in the right direction, and 224 of the 4,535 human ones wrongly.", note: "Many of these errors come from the samples: methionine is far more oxidised in the second mixture. Leaving out the peptides with methionine brings the 224 down to 122, for about the same number of real changes." },
  limpa: { data: "The peptides of six DIA runs of two known mixtures, measured by OpenSWATH and PyProphet", result: "All 7,061 proteins measured and compared, in 26 seconds. Yeast at -0.95 where -1 is expected, and E. coli at 1.68 where 2 is expected (median change, log2 scale). Counting only changes of at least 1.5-fold, 1,434 of the 1,885 yeast proteins and 464 of the 564 E. coli proteins come out in the right direction, and 614 of the 4,612 human ones wrongly.", note: "Methionine is far more oxidised in the second mixture, and limpa is more sensitive to it than iq. Leaving out the peptides with methionine brings the 614 down to 228." },
  alphadia: { data: "Six DIA runs on an Orbitrap (PXD028735): two known mixtures, three against three, searched with 8,816 proteins: all of E. coli, and one in six of human and yeast", result: "15,718 peptide ions of 2,039 proteins measured. With limpa, yeast at -1.13 where -1 is expected, and E. coli at 1.70 where 2 is expected (median change, log2 scale). Counting only changes of at least 1.5-fold, 362 of the 417 yeast proteins and 498 of the 617 E. coli proteins come out in the right direction, and 56 of the 1,005 human ones wrongly (14 without the peptides with methionine).", note: "With all 30,884 proteins of the three species, and one more change allowed per peptide, it ran out of memory on 16 GB. With 8,816 it needed about 10 GB. On 4 cores without a graphics card, the prediction took 9 minutes, then the six runs 32 minutes." },
  "bioconductor-msstatstmt": { data: "Four fractions of a TMT 11-plex mixture (PXD007683): yeast proteins at three known levels (10%, 5% and 3.3%) in human ones, read by Sage in MS3", result: "7,603 proteins compared between the channels at 10% and at 5%. The median change of yeast is -1.02 where -1 is expected (log2 scale). Counting only changes of at least 1.5-fold, 895 of the 1,025 yeast proteins come out in the right direction, and 19 of the 6,578 human ones wrongly. Between 10% and 3.3%, the median is -1.45 where -1.58 is expected, with 938 yeast proteins found and 23 human ones wrong.", note: "Without a limit on the size of the change, 2,215 and 4,086 human proteins came out wrongly, for changes of about 0.1: so many yeast proteins change here that the common scale shifts. We worked out which channel holds which level from the data, and it agrees with the number of channels in the publication. The fragments of these runs were measured in an ion trap, so we set their tolerance to 500 ppm: with the usual 20 ppm, only 860 proteins were measured. Sage took 7 minutes on 4 cores with a peak of 4.8 GB of memory, and MSstatsTMT 3 minutes with 2 GB. Only one mixture was tried, so putting several mixtures together is not tested." },
  "bioconductor-msstatsconvert": { data: "Reports made by others from mixtures of known content: MaxQuant 2.0.1 and DIA-NN 2.1 (as much human protein in both samples, half as much yeast, four times as much E. coli), and FragPipe (E. coli at 4.5% and 7.5% in human)", result: "All three were read, and compared with DEqMS after. Counting only changes of at least 1.5-fold: with MaxQuant, 1,027 of the 1,334 yeast proteins and 212 of the 259 E. coli ones come out in the right direction, and 44 of the 3,808 human ones wrongly; with DIA-NN, 1,320 of 1,995, 572 of 590, and 23 of 6,282; with FragPipe, 550 of the 664 E. coli ones, and 10 of 3,862.", note: "The changes come out smaller than they are for yeast: -0.82 with MaxQuant and -0.68 with DIA-NN, where -1 is expected. The largest report, from DIA-NN, took 35 seconds and 2.7 GB of memory. Older versions of these programs may name their columns differently." },
  pyonsite: { data: "Synthetic peptides whose phosphate sits at a known place (PXD000138, three libraries), searched with Comet and Percolator", result: "Before this step, the phosphate was at the wrong place in 27%, 21% and 6% of the spectra of the three libraries. Among those kept, 11%, 1.1% and 1.0% are wrong. It kept 2,434 of the 4,430 spectra.", note: "The score is not a guarantee: in the hardest library, 11% of the places were wrong where the method promises 1%. There, a loss of water from a fragment looks just like the loss of a phosphate. With 13 instead of 19, 2,690 spectra are kept and 2.3% are wrong, against 2.0%. A fourth library was tried, but its peptide was not found in the run. The other two methods of pyOnsite, PhosphoRS and LucXor, did no better here." },
  "bioconductor-phosr": { data: "Rat muscle cells treated with insulin, or with AICAR, a drug that turns on the kinase AMPK (data that come with PhosR)", result: "AICAR: AMPK comes first (adjusted p = 0.008). Insulin: the mTOR list comes out first (adjusted p = 0.018) and the Akt list goes up (adjusted p = 0.07), as known from the biology.", note: "These sites were read with the mouse list: with the rat one, only 10 kinases had enough known sites, and none came out. With few sites it tells little: on another dataset, mouse liver cells, only 2 kinases could be tested. The lists come from PhosphoSitePlus, which is free for non-commercial use only. On human phosphopeptides that should not change (PXD007145), it still named two kinases out of 37, because technical differences between the runs moved some kinds of sites together: check the sites behind each kinase." },
  "bioconductor-msstatsptm": { data: "Six phosphorylation runs (PXD007145): human phosphopeptides in the same amount everywhere, and four times as much yeast in the second mixture, three runs against three, through Comet, Percolator, pyOnsite and FlashLFQ", result: "7,043 sites measured, 6,582 of them compared. The median change of yeast is 2.10 where 2 is expected (log2 scale), and that of human sites 0.03 where 0 is expected. Counting only changes of at least 1.5-fold, 551 of the 828 yeast sites come out in the right direction, and 275 of the 5,754 human ones wrongly. 284 more yeast sites were seen in the second mixture only.", note: "These errors are more than the 5% asked for: a third of the sites found are wrong ones. With a limit of 2-fold, 203 remain, with 549 yeast sites. Part of them comes from the runs: one of the six measured the last peptides poorly. The usual scaling of MSstats gave 737 wrong human sites, so this step brings the samples to the same scale with the typical change of the peptides instead. The whole pipeline took about 30 minutes on 4 cores, with a peak of 8.6 GB of memory. Setting the protein changes apart was not tried." },

  // Alignments, trees, genes, repeats and k-mers (first lot of the complete records)
  fasttree: { data: "A simulated DNA alignment of 30 sequences whose tree is known, and one of 20 proteins", result: "The right tree in both cases: all 27 and all 17 inner branches." },
  rapidnj: { data: "A simulated DNA alignment of 30 sequences whose tree is known, and one of 20 proteins", result: "The right tree in both cases: all 27 and all 17 inner branches.", note: "These sequences are moderately distant. Neighbour joining is known to do worse than maximum likelihood on distant ones, which we did not test." },
  fastme: { data: "A simulated DNA alignment of 30 sequences whose tree is known, and one of 20 proteins", result: "The right tree in both cases: all 27 and all 17 inner branches." },
  astral: { data: "500 simulated gene trees that disagree because of chance, whose species tree is known, then 40 simulated genes from the sequences to the tree", result: "With 500 gene trees, all 9 inner branches of the species tree. With 40 genes, 8 of the 9.", note: "The branch missed with 40 genes is very short: count on hundreds of genes for such cases." },
  "modeltest-ng": { data: "Three alignments simulated with known models (HKY+G4 and GTR+G4 for DNA, LG+G4 for proteins)", result: "HKY+G4 and LG+G4 were found by all three criteria. For GTR+G4, it chose two slightly simpler models, TPM2uf+G4 and TVM+G4.", note: "The GTR data were simulated with several nearly equal rates, so a simpler model is a fair answer." },
  phyx: { data: "A simulated DNA alignment of 30 sequences whose tree is known", result: "The tree is rooted on the chosen sequence, and its branches did not change.", note: "Only the rooting program, pxrr, was tried." },
  tqdist: { data: "A tree of 20 sequences, compared with itself and with a random tree", result: "0 different quartets with itself, and 3,328 of 4,845 with the random tree, the same number as our own count." },
  trimal: { data: "A MAFFT alignment of a simulated family of 20 proteins", result: "The width went from 597 to 390 columns and the share of gaps from 31% to 3%. The tree built after it is still the right one.", note: "The tree was already right before trimming, so this test does not show a gain." },
  amas: { data: "40 simulated genes of 12 species, aligned with MAFFT and trimmed with trimAl", result: "The genes were joined, and the IQ-TREE tree of the whole is the known species tree (9 of 9 inner branches).", note: "Every species had every gene: missing ones were not tested." },
  tcoffee: { data: "A simulated family of 20 proteins, with insertions and deletions, whose alignment is known", result: "93.3% of the true aligned pairs were found, against 95.2% for MAFFT on the same data. It took 9 seconds." },
  fsa: { data: "A simulated family of 20 proteins, with insertions and deletions, whose alignment is known", result: "94.5% of the true aligned pairs were found, against 95.2% for MAFFT on the same data.", note: "It took 29 seconds for 20 short proteins, where the others take a second or a few." },
  famsa: { data: "A simulated family of 20 proteins, with insertions and deletions, whose alignment is known", result: "91.2% of the true aligned pairs were found, against 95.2% for MAFFT on the same data.", note: "It is made for families of thousands of sequences, which we did not test." },
  weblogo_3: { data: "The trimmed alignment of a simulated family of 20 proteins", result: "A logo of 390 positions, as a PNG and as a PDF.", note: "With the current version of Ghostscript (10), the figure came out with stray bars, and no PDF at all. The install command asks for version 9." },
  viennarna: { data: "The phenylalanine tRNA of yeast and a small hairpin", result: "The cloverleaf of the tRNA, at -22.4 kcal/mol, and the hairpin." },
  "trnascan-se": { data: "The E. coli K-12 genome, compared with its official annotation (NC_000913.3)", result: "All 86 known tRNAs were found, 85 of them with the exact ends, plus 3 other predictions.", note: "Only the models for bacteria were tried." },
  aragorn: { data: "The E. coli K-12 genome, compared with its official annotation (NC_000913.3)", result: "All 86 known tRNAs were found, 85 of them with the exact ends, plus 2 other predictions, and the known tmRNA gene (ssrA)." },
  pilercr: { data: "The E. coli K-12 genome", result: "The two known CRISPR arrays of this strain, with 10 and 7 copies of the repeat." },
  glimmer: { data: "The E. coli K-12 genome, compared with its official annotation (NC_000913.3), for its 4,203 proteins of at least 110 bases", result: "4,054 of the 4,203 genes were found, 3,063 of them with the exact start. It predicted 4,397 genes in all." },
  augustus: { data: "Chromosome IV of yeast, compared with its official annotation (NC_001136.10)", result: "707 genes predicted for 767 known proteins, 652 of them with exactly the right start and end.", note: "Yeast is an easy case: a trained model, few introns, small genes missed. No genome with long introns was tried. It took 53 seconds for 1.5 Mb." },
  isescan: { data: "The E. coli K-12 genome, compared with the 50 insertion sequences of its official annotation", result: "42 of the 50 were found, 19 of them with the exact ends. 16 other regions were reported, which may be old or partial copies.", note: "It took 8 and 15 minutes in two runs of one genome, the second on a busy machine." },
  trf: { data: "A random 2 Mb sequence in which we planted 5 repeat families (40 copies each, 5% different) and 60 tandem repeats", result: "All 60 tandem repeats were found with the right pattern length, plus one other.", note: "The ends move by a few bases in half of the cases." },
  repeatscout: { data: "A random 2 Mb sequence in which we planted 5 repeat families (40 copies each, 5% different) and 60 tandem repeats", result: "The 5 families were found, and nothing else. Four consensus sequences are exact, and the fifth is 95% the same.", note: "In a real genome, repeats are older and more broken than these." },
  gff3sort: { data: "The genes AUGUSTUS found on a yeast chromosome, in random order", result: "The file is sorted, each gene comes before its parts, and tabix can index it." },
  emboss: { data: "The 4,318 coding sequences of E. coli K-12, compared with its official proteins", result: "4,314 of the 4,318 proteins are the same after the first letter.", note: "The first letter differs when a gene starts with GTG or TTG: the cell makes a methionine, and transeq writes a valine or a leucine. Only transeq was tried, of the 200 programs of the suite." },
  mash: { data: "E. coli K-12 and three copies in which we changed 0.1%, 1% and 6% of the bases", result: "Distances of 0.0009, 0.0102 and 0.0608 to the original, where 0.001, 0.01 and 0.06 are expected.", note: "Reads were tried too, on simulated ones, without a known distance to compare with." },
  pyani: { data: "E. coli K-12 and three copies in which we changed 0.1%, 1% and 6% of the bases", result: "Identities of 99.90%, 99.00% and 94.01%, where 99.9%, 99% and 94% are expected.", note: "Four genomes took a little over a minute." },
  mummer: { data: "E. coli K-12 against a copy where we planted 400 single-base changes, a 200 kb inversion and a 100 kb deletion", result: "All 388 changes that lie outside the deletion were found, and nothing else. The inversion and the deletion show in the list of regions, with exact ends." },
  last: { data: "E. coli K-12 against a copy where we planted 400 single-base changes, a 200 kb inversion and a 100 kb deletion", result: "The four large regions came out, with the inversion and the deletion at the exact place.", note: "Two close genomes are an easy case. Distant species, for which LAST is made, were not tried." },
  mmseqs2: { data: "The proteins of S. aureus searched in those of E. coli, compared with BLAST+", result: "BLAST finds a match for 1,342 proteins and MMseqs2 for 1,309. When both find one (1,292), the best match is the same for 1,205.", note: "Only proteins against proteins were tried." },
  sibelia: { data: "E. coli K-12 against a copy where we planted 400 single-base changes, a 200 kb inversion and a 100 kb deletion", result: "The inversion comes out as one block with exact ends, in the opposite direction.", note: "The deleted region has no block of its own: it only shows as a longer block in the original genome." },
  jellyfish: { data: "The E. coli K-12 genome, and 400,000 simulated reads", result: "Counts identical to an exact count written for the test on the genome, and to Meryl on the reads." },
  meryl: { data: "The E. coli K-12 genome, and 400,000 simulated reads", result: "Counts identical to an exact count written for the test on the genome, and to Jellyfish on the reads." },
  ntcard: { data: "The E. coli K-12 genome, and 400,000 simulated reads", result: "4,526,192 k-mers seen once in the genome, where the exact count is 4,510,145. On the reads, 0.2% away from the exact count.", note: "The rare high counts are less precise." },
  swarm: { data: "10,125 simulated reads from 30 marker genes, with sequencing errors", result: "The 30 true sequences are the first 30 clusters, and hold 99.7% of the reads.", note: "31 more clusters of 1 to 4 reads are errors: leave out the smallest clusters. The 30 genes were very different from each other, so close species were not tested." },

  // Second lot of the complete records: sequencing reads and variants, on data with a known answer.
  flash: { data: "100,000 simulated read pairs of E. coli K-12, a quarter of which run into the adapters", result: "67,773 pairs were joined, and 67,610 have exactly the right length. 67,627 fragments were short enough to be joined." },
  pandaseq: { data: "35,079 simulated read pairs from fragments of 160 to 280 bases, so that every pair overlaps", result: "35,063 pairs were joined, 35,055 of them with exactly the right length.", note: "On ordinary genome reads, a third of the pairs it joined did not overlap at all: keep it for marker genes." },
  leehom: { data: "100,000 simulated read pairs of E. coli K-12, a quarter of which run into the adapters", result: "67,391 fragments were rebuilt, 67,291 with exactly the right length, for 67,627 that could be. On single reads, 25,967 of the 26,576 adapters were cut at the exact place.", note: "These are not real ancient DNA: its damage was not simulated." },
  flexbar: { data: "100,000 simulated read pairs of E. coli K-12, a quarter of which run into the adapters, then 40,000 simulated read pairs with known faults: poor reads, poor ends, unknown bases, reads too short", result: "23,902 of the 26,576 reads with an adapter were cut at the exact place, and 24,961 within two bases. All the planted faults were removed, and no good read.", note: "Part of the difference comes from the poor bases cut at the end of the read." },
  prinseq: { data: "40,000 simulated read pairs with known faults: poor reads, poor ends, unknown bases, reads too short", result: "All the poor, short and unknown reads were left out, all the poor ends were cut at the right place, and all the 17,254 good pairs were kept." },
  "fastx-toolkit": { data: "100,000 simulated reads of E. coli K-12, a quarter of which run into the adapter", result: "24,654 of the 26,576 reads with an adapter were cut at the exact place, and 25,289 within two bases.", note: "7.5% of the reads were left out, most of them without an adapter: more than with the other tools." },
  lighter: { data: "1.2 million simulated reads of E. coli K-12, of 150 bases", result: "The reads without any error went from 78% to 99.9%. With pairs, no correct read was damaged; with single reads, 77 of 482,144 were." },
  afterqc: { data: "10,000 real read pairs of E. coli K-12 (DRR171216, 300 bases)", result: "9,593 pairs were kept.", note: "It took 20 seconds for 10,000 pairs, which is slow for large files. We did not check each correction." },
  fastplong: { data: "4,000 real Nanopore reads of E. coli, to which we added an adapter, or which we cut short or gave a poor quality", result: "All the short and poor reads were left out. The adapter was removed from 1,022 reads of 1,023, and only 1 good read was cut without reason.", note: "It also split 4 reads that it took for two reads stuck together." },
  nanoplot: { data: "19,209 real Nanopore reads of E. coli K-12 (SRR26661812), as a FASTQ file and aligned as a BAM file", result: "A report for each. The number of reads and bases is the same as our own count (198,670,850 bases).", note: "The report of the BAM file weighs 9.5 MB." },
  art: { data: "The E. coli K-12 genome, for a coverage of 30", result: "928,320 reads of 150 bases, for a coverage of 30.0. 78% of them are free of errors." },
  pbsim2: { data: "The E. coli K-12 genome, for a coverage of 30", result: "15,449 reads of 9,013 bases on average, for a coverage of 30.0.", note: "Only the Nanopore R10.3 model was tried from the generated script." },
  smalt: { data: "100,000 simulated read pairs of E. coli K-12, a quarter of which run into the adapters", result: "197,594 of the 200,000 reads were put at the right place. Of those it says it is sure about (quality 20 or more), 80 are wrong." },
  subread: { data: "100,000 simulated read pairs of E. coli K-12, a quarter of which run into the adapters", result: "195,899 of the 200,000 reads were put at the right place, and 126 at a wrong one. The rest was left unaligned." },
  gem3: { data: "100,000 simulated read pairs of E. coli K-12, a quarter of which run into the adapters", result: "195,707 of the 200,000 reads were put at the right place. Of those it says it is sure about (quality 20 or more), 13 are wrong.", note: "With single reads, 257 of those it says it is sure about are wrong." },
  winnowmap: { data: "19,209 real Nanopore reads of E. coli K-12 (SRR26661812)", result: "95.8% of the reads were aligned, in 32 seconds. The variants found from them are in the test of Longshot.", note: "A bacterial genome holds few repeats, so this test does not show what Winnowmap brings." },
  biobambam: { data: "522,802 real read pairs of E. coli K-12 (DRR171216, 300 bases), aligned", result: "4,289 duplicates, exactly the same reads as samtools markdup." },
  alfred: { data: "522,802 real read pairs of E. coli K-12 (DRR171216, 300 bases), aligned", result: "The duplicates (4,289 reads) are the same as in the file, and the insert size (637) and the depth (59) agree with SAMtools (644 and 59.5 on average)." },
  mosdepth: { data: "522,802 real read pairs of E. coli K-12 (DRR171216, 300 bases), aligned", result: "A mean depth of 56.38, the same as samtools depth when the overlap of the two reads is counted once." },
  bamtocov: { data: "522,802 real read pairs of E. coli K-12 (DRR171216, 300 bases), aligned", result: "A mean depth of 59.53, the same as samtools depth." },
  bedops: { data: "20,000 random regions of the E. coli genome", result: "The 1,867 merged regions are identical to those of a merge written for the test." },
  crossmap: { data: "A region of a genome, and a copy of the genome with 100 bases added at the start", result: "The region moved by 100 bases, as expected.", note: "A simple case: no inversion and no lost region. We also tried VCF files: all 39 deletions were lost, so the step does not take them." },
  lofreq: { data: "522,802 real read pairs of E. coli K-12 (DRR171216, 300 bases), aligned to a copy where we planted 400 changes in the genome (320 single bases, 39 deletions, 41 insertions)", result: "399 of the 400 changes were found, with 10 other variants, half of them in under a quarter of the reads.", note: "No rare variant was planted, so its main strength was not measured." },
  octopus_hap: { data: "1.2 million simulated reads of E. coli K-12, of 150 bases, aligned to a copy where we planted 400 changes in the genome (320 single bases, 39 deletions, 41 insertions)", result: "399 of the 400 changes were found, with 1 other variant, in 27 seconds.", note: "With real reads of 300 bases, it had not finished after 9 minutes, and we stopped it." },
  longshot: { data: "19,209 real Nanopore reads of E. coli K-12 (SRR26661812), aligned to a copy where we planted 400 changes in the genome (320 single bases, 39 deletions, 41 insertions)", result: "All 320 single-base changes were found. 67 other variants were reported, 65 of them as present on one copy only.", note: "E. coli has a single copy of its genome and Longshot expects two, so those 65 are errors. The insertions and deletions are not looked for." },
  discosnp: { data: "Simulated reads of E. coli K-12 and of a copy where we planted 400 changes in the genome (320 single bases, 39 deletions, 41 insertions)", result: "390 of the 400 changes were found, and nothing else, without aligning the reads." },
  lumpy: { data: "522,802 real read pairs of E. coli K-12 (DRR171216, 300 bases), aligned to a genome where we planted 60 large changes of 50 bases or more (30 deletions, 30 insertions)", result: "All 30 deletions were found, with the right size. The 30 insertions were not, as expected. 12 other variants were reported." },
  svtyper: { data: "The 42 variants that LUMPY found in real reads of E. coli K-12", result: "All 30 planted deletions were kept. Of the 12 other variants, 3 were marked as absent." },
  pindel: { data: "1.2 million simulated reads of E. coli K-12, of 150 bases, aligned to a genome where we planted 60 large changes of 50 bases or more (30 deletions, 30 insertions)", result: "24 of the 30 deletions and 4 of the 30 insertions were found, all with the right size, and nothing else.", note: "With real reads of 300 bases, it had not finished after 9 minutes, and we stopped it." },
  cnvnator: { data: "Simulated reads of an E. coli genome with a 100 kb region copied twice and a 50 kb region removed", result: "Both regions were found with their exact ends, with a relative depth of 1.99 and 0, and nothing else." },
  vcftools: { data: "The 400 variants that Octopus found in simulated reads of E. coli", result: "The 399 variants of quality 20 or more were kept, the same ones as in our own count." },
  vcfanno: { data: "The 400 variants that Octopus found in simulated reads of E. coli, and one region of 1 Mb", result: "The 86 variants of the region got its name, and no other." },
  plink: { data: "A simulated study of 30 cases and 30 controls, with 200 variants of which one is linked to the disease", result: "The right variant came first, with p = 4e-13. The next one has p = 0.01.", note: "Only a case-control study was tried." },
};

/** Tools of the builder that do not have the badge, and why. Ignored once the tool has the badge. */
export const NOT_READY: Record<string, string> = {
  metaphlan: "Not run yet: it needs a large database.",
  alphafold: "Not run yet: it needs large databases and a graphics card.",
  effectivet3: "Run on 4,452 Salmonella proteins, but it recovered only 4 of the 18 known effectors.",
};
