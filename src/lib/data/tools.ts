import {
  ACTIVITY_METHOD,
  ADAPTER,
  AMPLICON,
  ANALYSED_REGION,
  ASCORE,
  ASSEMBLY_KMER,
  AUGUSTUS_SPECIES,
  BASE_MODIFICATION,
  BIN,
  BIN_PREFERENCE,
  BIN_RESOLUTION,
  BINDING_MODEL,
  BOOTSTRAPS,
  CAPTURE_EFFICIENCY,
  CELL_CHEMISTRY,
  CELL_REFERENCE,
  CELL_TYPE_COUNT,
  CLUSTER_IDENTITY,
  CNV_BIN,
  COMPONENTS,
  CONTACT_DISTANCE,
  CONTROL,
  CORE_SHARE,
  COUNT_TEST_ENGINE,
  COVERAGE,
  CROSS_TYPE,
  DECONV_ALGORITHM,
  DECONV_METHOD,
  DELTA_BETA,
  DISTANCE,
  EMBEDDING_DIMENSIONS,
  ENZYME,
  EPIALLELE_THRESHOLD,
  FEATURE,
  FEATURES_KEPT,
  FIRST_CUTTER,
  FOOTPRINT_LENGTHS,
  FRAGMENT_CORRELATION,
  FRAGMENT_LENGTH,
  FRAGMENT_TOLERANCE,
  FRAGMENTATION,
  FRAGMENTS_COUNTED,
  FULL_ADAPTER,
  GENE_EXTENSION,
  GENE_PAIRS,
  GENE_PROGRAMMES,
  GENETIC_CODE,
  GENOME_PACKAGE,
  GENOME_SIZE,
  GENOTYPE_FIELD,
  GO_BRANCH,
  HIC_CUT_SITE,
  INFLATION,
  ISOLATION_WINDOW,
  KINASE_ORGANISM,
  KMER,
  LONG_READ_MODEL,
  LONG_READ_PLATFORM,
  LONG_READS,
  MARKER_METHOD,
  MASS_SPECTROMETER,
  MASS_TOLERANCE_PPM,
  MAX_CLUSTERS,
  MAX_INDEX_MISMATCH,
  MAX_ISOFORMS,
  MAX_MITO,
  MAX_P,
  MCMC_GENERATIONS,
  MCMC_ITERATIONS,
  METHIONINE,
  METHYLATION_BIN,
  METHYLATION_CONTEXT,
  MIN_ALIGNMENT_SCORE,
  MIN_BLOCK,
  MIN_CLUSTER_HEIGHT,
  MIN_CONTIG,
  MIN_GENES,
  MIN_METH_DEPTH,
  minFold,
  minLength,
  minQuality,
  MISSED_CLEAVAGES,
  MISSED_CLEAVAGES_PREDICTED,
  MITO_CODE,
  MMVEC_EPOCHS,
  MOTIF_P_VALUE,
  MOTIF_WIDTH,
  MUTATION_RATE,
  NASCENT_ASSAY,
  NEIGHBOUR_RADIUS,
  NETWORK_METHOD,
  NORMALISATION,
  NUCLEOSOME_ITERATIONS,
  NUMBERING_SCHEME,
  OFF_TARGET_BIN,
  ORGANISM,
  OUTGROUP,
  PATHWAY_GENES,
  PATHWAY_TEST,
  PATTERN,
  PERMUTATIONS,
  PHENOTYPE_FRAMEWORK,
  PHOSPHORYLATION,
  PLOIDY,
  PLOIDY_1_OR_2,
  POPULATION_TYPE,
  POPULATIONS,
  PRECURSOR_TOLERANCE,
  PROFILE_BINS,
  PROFILE_WINDOW,
  PSITE_OFFSETS,
  QUANT_TOLERANCE,
  RARE_WINDOW,
  READ_LENGTH,
  READING_FRAMES,
  REARRANGEMENT_DISTANCE,
  REFERENCE_BUILD,
  REGION,
  REQUIRED_GENOME_SIZE,
  RESOLUTION,
  SAMPLE_SEX,
  SAMPLING_PROBABILITY,
  SECOND_CUTTER,
  SEED_COMPOUNDS,
  SEURAT_RESOLUTION,
  SOM_GRID,
  SPECTRAL_TEST,
  STAT_METHODS,
  STRAIN_COUNT,
  STRAND,
  SUBMISSION_PROJECT,
  SUBMITTED_SPECIES,
  SUBMITTED_STRAIN,
  TARGET_COMPOUNDS,
  TAXONOMIC_DIVISION,
  TMT_KIT,
  TRAINING_ROUNDS,
  TRAIT_TEST,
  TRNA_ORGANISM,
  VARIANT_FREQUENCY,
  VARIANT_QUALITY,
  VIEWPOINT_PRIMER,
  WINDOW,
} from "./settings";
import type { Tool } from "../types";
import {
  ABRICATE_DATABASE,
  CELLTYPIST_MODEL,
  KAIJU_DATABASE,
  KRAKEN_DATABASE,
  NEXTCLADE_DATASET,
  POINTFINDER_ORGANISM,
  PROTEIN_DATABASE,
  RRNA_DATABASE,
  RRNA_DATABASE_DOWNLOAD,
  SYLPH_DATABASE,
} from "./databases";
import {
  COPYNUMBER_SCRIPT,
  COVERAGEVIEW_SCRIPT,
  CSAW_SCRIPT,
  DERFINDER_SCRIPT,
  DEXSEQ_SCRIPT,
  ENRICHEDHEATMAP_SCRIPT,
  SGSEQ_SCRIPT,
} from "./signal-scripts";
import { DOSE_SCRIPT, GOSEMSIM_SCRIPT, GOSEQ_SCRIPT, METAGENOMESEQ_SCRIPT, REACTOMEPA_SCRIPT, TOPGO_SCRIPT } from "./function-scripts";
import { CELLTYPIST_SCRIPT, SCANPY_SCRIPT, SCRUBLET_SCRIPT, SEURAT_SCRIPT } from "./cell-scripts";
import { DESEQ2_SCRIPT } from "./deseq2-script";
import {
  ALPHADIA_SCRIPT,
  ALPHAPEPTDEEP_SCRIPT,
  COMET_SCRIPT,
  DEQMS_SCRIPT,
  FLASHLFQ_SCRIPT,
  IQ_SCRIPT,
  LIMPA_SCRIPT,
  MS2RESCORE_SCRIPT,
  MSSTATS_SCRIPT,
  MSSTATSCONVERT_SCRIPT,
  MSSTATSPTM_SCRIPT,
  MSSTATSTMT_SCRIPT,
  OPENMS_SCRIPT,
  OPENSWATH_SCRIPT,
  PERCOLATOR_SCRIPT,
  PHOSR_SCRIPT,
  PYONSITE_SCRIPT,
  PYPROPHET_SCRIPT,
  SAGE_SCRIPT,
  XTANDEM_SCRIPT,
} from "./protein-scripts";
import {
  ALDEX2_SCRIPT,
  CLUSTERPROFILER_SCRIPT,
  COMPLEXHEATMAP_SCRIPT,
  CONSENSUS_SCRIPT,
  EBSEQ_SCRIPT,
  EDGER_SCRIPT,
  FGSEA_SCRIPT,
  LIMMA_SCRIPT,
  NOISEQ_SCRIPT,
  PCATOOLS_SCRIPT,
  PHEATMAP_SCRIPT,
  ROTS_SCRIPT,
  SVA_SCRIPT,
  TXIMPORT_SCRIPT,
  VOLCANO_SCRIPT,
} from "./expression-scripts";
import { CHIPSEEKER_SCRIPT, DECIPHER_SCRIPT, GENOMATION_SCRIPT, GGTREE_SCRIPT, GREYLIST_SCRIPT, MSA_SCRIPT, RBOWTIE_SCRIPT, RSUBREAD_SCRIPT } from "./r-scripts";

const REF = { label: "Reference genome", formats: ["fasta"] };
const ANNOT = { label: "Gene annotation", formats: ["gtf", "gff3"] };

export const tools: Tool[] = [
  {
    id: "fastqc",
    name: "FastQC",
    dataTypes: ["DNA", "RNA"],
    category: "Quality control",
    summary: "Quality control report for raw sequencing reads.",
    description:
      "FastQC runs a set of checks on sequencing reads (per-base quality, GC content, adapter content, duplication, overrepresented sequences) and writes an HTML report with a pass, warn or fail flag for each module.",
    inputs: ["fastq", "bam", "sam"],
    outputs: ["html", "qc-logs"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda fastqc",
      docker: "docker pull quay.io/biocontainers/fastqc:<tag>",
      source: "https://www.bioinformatics.babraham.ac.uk/projects/fastqc/",
    },
    command: "fastqc -t {threads} {in} --outdir {outdir}",
    pairedCommand: "fastqc -t {threads} {in1} {in2} --outdir {outdir}",
    license: "GPL-3.0",
    language: "Java",
    homepage: "https://www.bioinformatics.babraham.ac.uk/projects/fastqc/",
    popularity: 98,
  },
  {
    id: "fastp",
    name: "fastp",
    dataTypes: ["DNA", "RNA", "Metagenomics"],
    category: "Read trimming",
    summary: "All-in-one read trimming, filtering and quality control.",
    description:
      "fastp removes adapters, trims low-quality bases, filters short or low-complexity reads and produces an HTML and JSON quality report before and after filtering, in a single fast pass.",
    inputs: ["fastq"],
    outputs: ["fastq", "html", "qc-logs"],
    install: {
      conda: "conda install -c conda-forge -c bioconda fastp",
      docker: "docker pull quay.io/biocontainers/fastp:<tag>",
      source: "https://github.com/OpenGene/fastp",
    },
    command: "fastp -w {threads} -q {set.minQuality} -l {set.minLength} -i {in} -o {out} -h fastp.html -j fastp.json",
    pairedCommand: "fastp -w {threads} -q {set.minQuality} -l {set.minLength} -i {in1} -I {in2} -o {out1} -O {out2} -h fastp.html -j fastp.json",
    settings: [
      { setting: minQuality("15", "A read is left out when more than 40 % of its bases are under this quality."), text: "{value}" },
      { setting: minLength("15"), text: "{value}" },
    ],
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/OpenGene/fastp",
    citation: "Chen S. et al. (2018) fastp: an ultra-fast all-in-one FASTQ preprocessor. Bioinformatics 34(17):i884-i890.",
    popularity: 92,
  },
  {
    id: "trimmomatic",
    name: "Trimmomatic",
    dataTypes: ["DNA", "RNA"],
    category: "Read trimming",
    summary: "Flexible adapter and quality trimming for Illumina reads.",
    description: "Trimmomatic applies a configurable series of trimming steps (adapter clipping, sliding-window quality trimming, minimum length) to single or paired-end Illumina reads.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda trimmomatic",
      docker: "docker pull quay.io/biocontainers/trimmomatic:<tag>",
      source: "https://github.com/usadellab/Trimmomatic",
    },
    command: "trimmomatic SE -threads {threads} {in} {out} SLIDINGWINDOW:4:{set.minQuality} MINLEN:{set.minLength}",
    pairedCommand: "trimmomatic PE -threads {threads} {in1} {in2} {out1} unpaired_1.fastq {out2} unpaired_2.fastq SLIDINGWINDOW:4:{set.minQuality} MINLEN:{set.minLength}",
    settings: [
      { setting: minQuality("20", "A read is cut where four bases in a row fall under this average quality."), text: "{value}" },
      { setting: minLength("36"), text: "{value}" },
    ],
    license: "GPL-3.0",
    language: "Java",
    homepage: "https://github.com/usadellab/Trimmomatic",
    citation: "Bolger A.M. et al. (2014) Trimmomatic: a flexible trimmer for Illumina sequence data. Bioinformatics 30(15):2114-2120.",
    popularity: 80,
  },
  {
    id: "bwa-mem2",
    name: "BWA-MEM2",
    dataTypes: ["DNA"],
    category: "Read alignment",
    summary: "Fast and accurate alignment of short DNA reads to a reference genome.",
    description:
      "BWA-MEM2 is the faster successor of BWA-MEM, with identical results. It aligns short reads (70 bp to a few hundred bp) to a reference genome and is the standard aligner of germline and somatic variant calling pipelines.",
    inputs: ["fastq", "fasta"],
    outputs: ["sam"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda bwa-mem2",
      docker: "docker pull quay.io/biocontainers/bwa-mem2:<tag>",
      source: "https://github.com/bwa-mem2/bwa-mem2",
    },
    prepare: "bwa-mem2 index {ref}",
    // -K fixes the size of the batches, so that the result does not depend on the number of cores.
    command: "bwa-mem2 mem -t {threads} -K 100000000 -R '@RG\\tID:{sample}\\tSM:{sample}\\tPL:ILLUMINA' {ref} {in} > {out}",
    pairedCommand: "bwa-mem2 mem -t {threads} -K 100000000 -R '@RG\\tID:{sample}\\tSM:{sample}\\tPL:ILLUMINA' {ref} {in1} {in2} > {out}",
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/bwa-mem2/bwa-mem2",
    citation: "Vasimuddin Md. et al. (2019) Efficient Architecture-Aware Acceleration of BWA-MEM for Multicore Systems. IEEE IPDPS.",
    popularity: 88,
  },
  {
    id: "bowtie2",
    name: "Bowtie2",
    dataTypes: ["DNA"],
    category: "Read alignment",
    summary: "Memory-efficient short read aligner.",
    description: "Bowtie2 aligns short reads to long reference sequences with gapped, local or end-to-end alignment. It is widely used for ChIP-seq, ATAC-seq and microbial genomics.",
    inputs: ["fastq", "fasta"],
    outputs: ["sam"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda bowtie2",
      docker: "docker pull quay.io/biocontainers/bowtie2:<tag>",
      source: "https://github.com/BenLangmead/bowtie2",
    },
    prepare: "bowtie2-build --threads {threads} {ref} ref_idx",
    command: "bowtie2 -p {threads} --rg-id {sample} --rg SM:{sample} --rg PL:ILLUMINA -x {shared}ref_idx -U {in} -S {out}",
    commandFrom: { fasta: "bowtie2 -p {threads} --rg-id {sample} --rg SM:{sample} --rg PL:ILLUMINA -x {shared}ref_idx -f -U {in} -S {out}" },
    // -X 1000: with its limit of 500 bases, Bowtie2 marks longer fragments as badly paired and variant callers skip them.
    pairedCommand: "bowtie2 -p {threads} -X 1000 --rg-id {sample} --rg SM:{sample} --rg PL:ILLUMINA -x {shared}ref_idx -1 {in1} -2 {in2} -S {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://bowtie-bio.sourceforge.net/bowtie2/",
    citation: "Langmead B. & Salzberg S. (2012) Fast gapped-read alignment with Bowtie 2. Nature Methods 9:357-359.",
    popularity: 85,
  },
  {
    id: "minimap2",
    name: "minimap2",
    dataTypes: ["DNA", "RNA"],
    category: "Read alignment",
    summary: "Versatile aligner for long reads and genome-to-genome alignment.",
    description: "minimap2 aligns long noisy reads (Oxford Nanopore, PacBio), short reads, spliced RNA reads and whole assemblies against a reference. It writes PAF by default and SAM with -a.",
    inputs: ["fastq", "fasta"],
    outputs: ["sam", "paf"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda minimap2",
      docker: "docker pull quay.io/biocontainers/minimap2:<tag>",
      source: "https://github.com/lh3/minimap2",
    },
    command: "minimap2 -t {threads} -x {set.longReads} {format}{ref} {in} > {out}",
    pairedCommand: "minimap2 -t {threads} -x sr {format}{ref} {in1} {in2} > {out}",
    formatOptions: { sam: "-a -R '@RG\\tID:{sample}\\tSM:{sample}' ", paf: "" },
    settings: [{ setting: LONG_READS, text: { "nanopore-r9": "map-ont", "nanopore-r10": "lr:hq", hifi: "map-hifi" } }],
    license: "MIT",
    language: "C",
    homepage: "https://github.com/lh3/minimap2",
    citation: "Li H. (2018) Minimap2: pairwise alignment for nucleotide sequences. Bioinformatics 34(18):3094-3100.",
    popularity: 87,
  },
  {
    id: "star",
    name: "STAR",
    dataTypes: ["RNA"],
    category: "Read alignment",
    summary: "Ultrafast spliced aligner for RNA-seq reads.",
    description: "STAR aligns RNA-seq reads to a genome while detecting splice junctions. It can write sorted BAM directly and count reads per gene when given an annotation.",
    inputs: ["fastq"],
    outputs: ["bam", "tsv", "qc-logs"],
    extraInputs: [REF, ANNOT],
    install: {
      conda: "conda install -c conda-forge -c bioconda star",
      docker: "docker pull quay.io/biocontainers/star:<tag>",
      source: "https://github.com/alexdobin/STAR",
    },
    prepare: "STAR --runThreadN {threads} --runMode genomeGenerate --genomeDir star_idx --genomeFastaFiles {ref} --sjdbGTFfile {annot}",
    command:
      "STAR --runThreadN {threads} --genomeDir {shared}star_idx --readFilesIn {in} --outSAMtype BAM SortedByCoordinate --quantMode GeneCounts{set.strand}",
    pairedCommand:
      "STAR --runThreadN {threads} --genomeDir {shared}star_idx --readFilesIn {in1} {in2} --outSAMtype BAM SortedByCoordinate --quantMode GeneCounts{set.strand}",
    outputFiles: { bam: "Aligned.sortedByCoord.out.bam", tsv: "ReadsPerGene.out.tab" },
    settings: [{ setting: STRAND, text: { none: "", forward: " && awk 'BEGIN { FS = OFS = \"\\t\" } { $2 = $3 } 1' ReadsPerGene.out.tab > star_strand.tab && mv star_strand.tab ReadsPerGene.out.tab", reverse: " && awk 'BEGIN { FS = OFS = \"\\t\" } { $2 = $4 } 1' ReadsPerGene.out.tab > star_strand.tab && mv star_strand.tab ReadsPerGene.out.tab" }, outputs: ["tsv"] }],
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/alexdobin/STAR",
    citation: "Dobin A. et al. (2013) STAR: ultrafast universal RNA-seq aligner. Bioinformatics 29(1):15-21.",
    popularity: 90,
  },
  {
    id: "hisat2",
    name: "HISAT2",
    dataTypes: ["RNA", "DNA"],
    category: "Read alignment",
    summary: "Low-memory spliced aligner for RNA-seq.",
    description: "HISAT2 uses a hierarchical graph index to align RNA-seq reads with low memory usage, detecting splice sites and optionally known SNPs.",
    inputs: ["fastq", "fasta"],
    outputs: ["sam"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda hisat2",
      docker: "docker pull quay.io/biocontainers/hisat2:<tag>",
      source: "https://github.com/DaehwanKimLab/hisat2",
    },
    prepare: "hisat2-build -p {threads} {ref} hisat_idx",
    command: "hisat2 -p {threads} --rg-id {sample} --rg SM:{sample} --rg PL:ILLUMINA -x {shared}hisat_idx -U {in} -S {out}",
    commandFrom: { fasta: "hisat2 -p {threads} --rg-id {sample} --rg SM:{sample} --rg PL:ILLUMINA -x {shared}hisat_idx -f -U {in} -S {out}" },
    pairedCommand: "hisat2 -p {threads} --rg-id {sample} --rg SM:{sample} --rg PL:ILLUMINA -x {shared}hisat_idx -1 {in1} -2 {in2} -S {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://daehwankimlab.github.io/hisat2/",
    citation: "Kim D. et al. (2019) Graph-based genome alignment and genotyping with HISAT2 and HISAT-genotype. Nature Biotechnology 37:907-915.",
    popularity: 78,
  },
  {
    id: "salmon",
    name: "Salmon",
    dataTypes: ["RNA"],
    category: "Quantification",
    summary: "Fast transcript-level quantification without full alignment.",
    description: "Salmon estimates transcript abundances directly from reads with selective alignment against a transcriptome, correcting for GC and sequence biases. It writes a quant.sf table of TPM and estimated counts.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Transcriptome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda salmon",
      docker: "docker pull quay.io/biocontainers/salmon:<tag>",
      source: "https://github.com/COMBINE-lab/salmon",
    },
    prepare: "salmon index -p {threads} -t {ref} -i salmon_idx",
    command: "salmon quant -p {threads} -i {shared}salmon_idx -l A -r {in} -o salmon_out",
    pairedCommand: "salmon quant -p {threads} -i {shared}salmon_idx -l A -1 {in1} -2 {in2} -o salmon_out",
    outputFiles: { tsv: "salmon_out/quant.sf" },
    license: "BSD-3-Clause",
    language: "C++",
    homepage: "https://github.com/COMBINE-lab/salmon",
    citation: "Patro R. et al. (2017) Salmon provides fast and bias-aware quantification of transcript expression. Nature Methods 14:417-419.",
    popularity: 84,
  },
  {
    id: "samtools",
    name: "SAMtools",
    dataTypes: ["DNA", "RNA"],
    category: "Alignment processing",
    summary: "Swiss-army knife for SAM, BAM and CRAM files: view, sort, index, stats.",
    description:
      "SAMtools reads, writes, sorts, indexes, filters and summarises alignment files. It also converts between SAM, BAM and CRAM, and extracts reads back to FASTQ. In pipelines it is mostly used to sort and index BAM files.",
    inputs: ["sam", "bam", "cram"],
    outputs: ["bam", "sam", "cram"],
    install: {
      conda: "conda install -c conda-forge -c bioconda samtools",
      docker: "docker pull quay.io/biocontainers/samtools:<tag>",
      source: "https://github.com/samtools/samtools",
    },
    command: "samtools sort -@ {threads} -o {out} {in}{format}",
    commandFrom: { cram: "samtools sort -@ {threads} --reference {ref} -o {out} {in}{format}" },
    formatOptions: { bam: " && samtools index {out}", sam: "", cram: " --reference {ref} && samtools index {out}" },
    license: "MIT",
    language: "C",
    homepage: "https://www.htslib.org/",
    citation: "Danecek P. et al. (2021) Twelve years of SAMtools and BCFtools. GigaScience 10(2):giab008.",
    popularity: 97,
  },
  {
    id: "picard-markdup",
    name: "Picard MarkDuplicates",
    dataTypes: ["DNA"],
    category: "Alignment processing",
    summary: "Flags PCR and optical duplicate reads in a BAM file.",
    description: "MarkDuplicates identifies reads that come from the same original DNA fragment and flags them, so variant callers do not count them several times. It writes a metrics file with the duplication rate.",
    inputs: ["bam", "sam"],
    outputs: ["bam", "qc-logs"],
    install: {
      conda: "conda install -c conda-forge -c bioconda picard",
      docker: "docker pull broadinstitute/picard",
      source: "https://github.com/broadinstitute/picard",
    },
    command: "picard MarkDuplicates I={in} O={out} M=dup_metrics.txt CREATE_INDEX=true",
    // Aligners write unsorted SAM, which MarkDuplicates refuses.
    commandFrom: {
      sam: "picard SortSam I={in} O=picard_sorted.bam SORT_ORDER=coordinate && picard MarkDuplicates I=picard_sorted.bam O={out} M=dup_metrics.txt CREATE_INDEX=true",
    },
    license: "MIT",
    language: "Java",
    homepage: "https://broadinstitute.github.io/picard/",
    popularity: 82,
  },
  {
    id: "gatk-hc",
    name: "GATK HaplotypeCaller",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Germline SNP and indel calling by local re-assembly of haplotypes.",
    description:
      "HaplotypeCaller calls germline SNPs and indels by re-assembling reads locally in active regions. It is the reference caller of the GATK Best Practices and can produce per-sample GVCFs for joint genotyping.",
    inputs: ["bam", "cram"],
    outputs: ["vcf"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda gatk4 samtools",
      docker: "docker pull broadinstitute/gatk",
      source: "https://github.com/broadinstitute/gatk",
    },
    prepare: "samtools faidx {ref} && [ -f {refbase}.dict ] || gatk CreateSequenceDictionary -R {ref}",
    command: "gatk HaplotypeCaller --native-pair-hmm-threads {threads} -ploidy {set.ploidy} -R {ref} -I {in} -O {out}",
    settings: [{ setting: PLOIDY, text: "{value}" }],
    license: "Apache-2.0",
    language: "Java",
    homepage: "https://gatk.broadinstitute.org/",
    citation: "Poplin R. et al. (2018) Scaling accurate genetic variant discovery to tens of thousands of samples. bioRxiv 201178.",
    popularity: 91,
  },
  {
    id: "bcftools-call",
    name: "bcftools",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Variant calling and manipulation of VCF/BCF files.",
    description: "bcftools calls variants from alignments (mpileup + call) and filters, merges, normalises, annotates and queries VCF and BCF files.",
    inputs: ["bam", "cram", "vcf", "bcf"],
    outputs: ["vcf", "bcf"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda bcftools",
      docker: "docker pull quay.io/biocontainers/bcftools:<tag>",
      source: "https://github.com/samtools/bcftools",
    },
    command: "bcftools mpileup -f {ref} {in} | bcftools call --ploidy {set.ploidy} -mv | bcftools view -i 'QUAL>={set.variantQuality}' {format} -o {out}",
    // Variants that are already called are only put in their standard form.
    commandFrom: { vcf: "bcftools norm -f {ref} {format} -o {out} {in}", bcf: "bcftools norm -f {ref} {format} -o {out} {in}" },
    formatOptions: { vcf: "-Ov", bcf: "-Ob" },
    settings: [
      { setting: PLOIDY_1_OR_2, text: "{value}" },
      { setting: VARIANT_QUALITY, text: "{value}" },
    ],
    license: "MIT or GPL-3.0 (dual)",
    language: "C",
    homepage: "https://samtools.github.io/bcftools/",
    citation: "Danecek P. et al. (2021) Twelve years of SAMtools and BCFtools. GigaScience 10(2):giab008.",
    popularity: 89,
  },
  {
    id: "freebayes",
    name: "FreeBayes",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Haplotype-based Bayesian variant detector.",
    description: "FreeBayes detects SNPs, indels and complex variants from short-read alignments, for any ploidy and for pooled samples.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda freebayes",
      docker: "docker pull quay.io/biocontainers/freebayes:<tag>",
      source: "https://github.com/freebayes/freebayes",
    },
    // Left alone, FreeBayes also writes every position where it finds no variant (quality near 0).
    command: "freebayes -p {set.ploidy} -F {set.variantFrequency} -f {ref} {in} | awk '/^#/ || $6 >= {set.variantQuality}' > {out}",
    settings: [
      { setting: PLOIDY, text: "{value}" },
      { setting: VARIANT_QUALITY, text: "{value}" },
      { setting: VARIANT_FREQUENCY, text: "{fraction}" },
    ],
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/freebayes/freebayes",
    citation: "Garrison E. & Marth G. (2012) Haplotype-based variant detection from short-read sequencing. arXiv:1207.3907.",
    popularity: 74,
  },
  {
    id: "snpeff",
    name: "SnpEff",
    dataTypes: ["DNA"],
    category: "Variant annotation",
    summary: "Predicts the effect of variants on genes and proteins.",
    description: "SnpEff annotates each variant of a VCF with its predicted effect (synonymous, missense, stop gained, splice site…) on the transcripts of a genome database, and adds an ANN field.",
    inputs: ["vcf"],
    outputs: ["vcf", "html"],
    extraInputs: [REF, { label: "Gene annotation", formats: ["gtf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda snpeff",
      docker: "docker pull quay.io/biocontainers/snpeff:<tag>",
      source: "https://github.com/pcingola/SnpEff",
    },
    // A database made from the user's own genome and annotation: nothing to download, and any species works.
    prepare:
      "mkdir -p snpeff_db/genome && cp {ref} snpeff_db/genome/sequences.fa && cp {annot} snpeff_db/genome/genes.gtf && printf 'data.dir = .\\ngenome.genome : genome\\n' > snpeff_db/snpEff.config && snpEff -Xmx8g build -gtf22 -noCheckCds -noCheckProtein -c snpeff_db/snpEff.config genome",
    command: "snpEff -Xmx8g -c {shared}snpeff_db/snpEff.config genome {in} > {out}",
    license: "MIT",
    language: "Java",
    homepage: "https://github.com/pcingola/SnpEff",
    citation: "Cingolani P. et al. (2012) A program for annotating and predicting the effects of single nucleotide polymorphisms, SnpEff. Fly 6(2):80-92.",
    popularity: 76,
  },
  {
    id: "featurecounts",
    name: "featureCounts",
    dataTypes: ["RNA"],
    category: "Quantification",
    summary: "Counts reads per gene from aligned RNA-seq data.",
    description: "featureCounts (Subread package) assigns aligned reads to genomic features such as genes or exons and writes a count matrix, the standard input of differential expression tools.",
    inputs: ["bam", "sam"],
    outputs: ["expression-matrix", "qc-logs"],
    extraInputs: [{ label: "Gene annotation", formats: ["gtf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda subread",
      docker: "docker pull quay.io/biocontainers/subread:<tag>",
      source: "https://subread.sourceforge.net/",
    },
    command: "featureCounts -T {threads} -s {set.strand} -a {annot} -o {out} {in}",
    pairedCommand: "featureCounts -T {threads} -s {set.strand} -p --countReadPairs -a {annot} -o {out} {in}",
    settings: [{ setting: STRAND, text: { none: "0", forward: "1", reverse: "2" } }],
    license: "GPL-3.0",
    language: "C",
    homepage: "https://subread.sourceforge.net/",
    citation: "Liao Y. et al. (2014) featureCounts: an efficient general purpose program for assigning sequence reads to genomic features. Bioinformatics 30(7):923-930.",
    popularity: 86,
  },
  {
    id: "deseq2",
    name: "DESeq2",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Differential gene expression from count tables (R/Bioconductor).",
    description: "DESeq2 tests for differential expression between conditions using negative binomial models with shrinkage of fold changes. It takes a raw count matrix and a sample table.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["tsv"],
    lists: "genes",
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-deseq2",
      source: "https://bioconductor.org/packages/DESeq2/",
    },
    command: "Rscript run_deseq2.R {in} {out}",
    comparesSamples: true,
    script: { name: "run_deseq2.R", code: DESEQ2_SCRIPT },
    license: "LGPL-3.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/DESeq2/",
    citation: "Love M.I. et al. (2014) Moderated estimation of fold change and dispersion for RNA-seq data with DESeq2. Genome Biology 15:550.",
    popularity: 90,
  },
  {
    id: "multiqc",
    name: "MultiQC",
    dataTypes: ["DNA", "RNA", "Metagenomics"],
    category: "Quality control",
    summary: "Aggregates the logs of many tools into one report.",
    description: "MultiQC scans a folder for the output of more than a hundred supported tools (FastQC, fastp, STAR, featureCounts, Picard, QUAST…) and builds a single interactive HTML report across all samples.",
    inputs: ["qc-logs"],
    outputs: ["html"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda multiqc",
      docker: "docker pull multiqc/multiqc",
      source: "https://github.com/MultiQC/MultiQC",
    },
    command: "multiqc {logs} -o multiqc_report",
    outputFiles: { html: "multiqc_report/multiqc_report.html" },
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://seqera.io/multiqc/",
    citation: "Ewels P. et al. (2016) MultiQC: summarize analysis results for multiple tools and samples in a single report. Bioinformatics 32(19):3047-3048.",
    popularity: 93,
  },
  {
    id: "bedtools",
    name: "bedtools",
    dataTypes: ["DNA", "RNA"],
    category: "Genome arithmetic",
    summary: "Intersect, merge, count and compare genomic intervals.",
    description: "bedtools performs set operations on genomic intervals (intersect, merge, complement, closest, coverage) across BED, GFF, VCF and BAM files.",
    inputs: ["bed", "bam", "vcf", "gff3", "gtf"],
    outputs: ["bed"],
    extraInputs: [{ label: "Regions to keep (regions.bed)", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bedtools",
      docker: "docker pull quay.io/biocontainers/bedtools:<tag>",
      source: "https://github.com/arq5x/bedtools2",
    },
    command: "bedtools intersect -a {in} -b {shared}regions.bed > {out}",
    // bedtools answers in the format it reads: these commands turn the answer into BED.
    commandFrom: {
      bam: "bedtools intersect -bed -a {in} -b {shared}regions.bed > {out}",
      vcf: "bedtools intersect -a {in} -b {shared}regions.bed | awk 'BEGIN { OFS = \"\\t\" } { print $1, $2 - 1, $2 - 1 + length($4), $4 \">\" $5 }' > {out}",
      gff3: "bedtools intersect -a {in} -b {shared}regions.bed | awk 'BEGIN { OFS = \"\\t\" } { print $1, $4 - 1, $5, $3, \".\", $7 }' > {out}",
      gtf: "bedtools intersect -a {in} -b {shared}regions.bed | awk 'BEGIN { OFS = \"\\t\" } { print $1, $4 - 1, $5, $3, \".\", $7 }' > {out}",
    },
    license: "MIT",
    language: "C++",
    homepage: "https://bedtools.readthedocs.io/",
    citation: "Quinlan A.R. & Hall I.M. (2010) BEDTools: a flexible suite of utilities for comparing genomic features. Bioinformatics 26(6):841-842.",
    popularity: 88,
  },
  {
    id: "bamcoverage",
    name: "deepTools bamCoverage",
    dataTypes: ["DNA", "RNA"],
    category: "Visualisation",
    summary: "Turns a BAM file into a normalised coverage track.",
    description: "bamCoverage computes read coverage in bins along the genome, with optional normalisation (CPM, RPKM, BPM), and writes a bigWig or bedGraph track for genome browsers.",
    inputs: ["bam"],
    outputs: ["bigwig", "bedgraph"],
    install: {
      conda: "conda install -c conda-forge -c bioconda deeptools",
      docker: "docker pull quay.io/biocontainers/deeptools:<tag>",
      source: "https://github.com/deeptools/deepTools",
    },
    command: "bamCoverage -p {threads} -b {in} -o {out} --outFileFormat {format} --normalizeUsing CPM",
    formatOptions: { bigwig: "bigwig", bedgraph: "bedgraph" },
    license: "MIT",
    language: "Python",
    homepage: "https://deeptools.readthedocs.io/",
    citation: "Ramírez F. et al. (2016) deepTools2: a next generation web server for deep-sequencing data analysis. Nucleic Acids Research 44(W1):W160-W165.",
    popularity: 79,
  },
  {
    id: "spades",
    name: "SPAdes",
    dataTypes: ["DNA", "Metagenomics"],
    category: "Genome assembly",
    summary: "De novo assembler for bacterial genomes and small eukaryotes.",
    description: "SPAdes assembles genomes from short reads (optionally with long reads) using de Bruijn graphs. Variants exist for metagenomes (metaSPAdes), plasmids and RNA (rnaSPAdes).",
    inputs: ["fastq"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda spades",
      docker: "docker pull quay.io/biocontainers/spades:<tag>",
      source: "https://github.com/ablab/spades",
    },
    command: "spades.py -t {threads} -s {in} -o spades_out && cp spades_out/contigs.fasta {out}",
    pairedCommand: "spades.py -t {threads} -1 {in1} -2 {in2} -o spades_out && cp spades_out/contigs.fasta {out}",
    license: "GPL-2.0",
    language: "C++",
    homepage: "https://github.com/ablab/spades",
    citation: "Prjibelski A. et al. (2020) Using SPAdes De Novo Assembler. Current Protocols in Bioinformatics 70(1):e102.",
    popularity: 85,
  },
  {
    id: "megahit",
    name: "MEGAHIT",
    dataTypes: ["Metagenomics", "DNA"],
    category: "Genome assembly",
    summary: "Memory-efficient assembler for large metagenomes.",
    description: "MEGAHIT assembles large and complex metagenomes using succinct de Bruijn graphs, with much lower memory needs than other assemblers.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda megahit",
      docker: "docker pull quay.io/biocontainers/megahit:<tag>",
      source: "https://github.com/voutcn/megahit",
    },
    command: "rm -rf megahit_out && megahit -t {threads} -r {in} -o megahit_out && cp megahit_out/final.contigs.fa {out}",
    pairedCommand: "rm -rf megahit_out && megahit -t {threads} -1 {in1} -2 {in2} -o megahit_out && cp megahit_out/final.contigs.fa {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/voutcn/megahit",
    citation: "Li D. et al. (2015) MEGAHIT: an ultra-fast single-node solution for large and complex metagenomics assembly. Bioinformatics 31(10):1674-1676.",
    popularity: 75,
  },
  {
    id: "quast",
    name: "QUAST",
    dataTypes: ["DNA", "Metagenomics"],
    category: "Quality control",
    summary: "Quality assessment of genome assemblies.",
    description: "QUAST computes assembly metrics (N50, number of contigs, total length, misassemblies when a reference is given) and writes HTML, TSV and text reports.",
    inputs: ["fasta"],
    outputs: ["html", "tsv", "qc-logs"],
    reportOnly: true,
    install: {
      // Without these versions, conda picks a QUAST that does not start.
      conda: 'conda install -c conda-forge -c bioconda "quast>=5.3" "setuptools<81"',
      docker: "docker pull quay.io/biocontainers/quast:<tag>",
      source: "https://github.com/ablab/quast",
    },
    command: "quast.py -t {threads} {in} -o quast_out",
    outputFiles: { html: "quast_out/report.html", tsv: "quast_out/report.tsv", "qc-logs": "quast_out/quast.log" },
    license: "GPL-2.0",
    language: "Python",
    homepage: "https://github.com/ablab/quast",
    citation: "Gurevich A. et al. (2013) QUAST: quality assessment tool for genome assemblies. Bioinformatics 29(8):1072-1075.",
    popularity: 77,
  },
  {
    id: "prokka",
    name: "Prokka",
    dataTypes: ["DNA"],
    category: "Genome annotation",
    summary: "Rapid annotation of bacterial, archaeal and viral genomes.",
    description: "Prokka finds genes, rRNAs, tRNAs and CRISPRs in an assembled prokaryotic genome and assigns product names, writing GFF3, GenBank, protein FASTA and submission files.",
    inputs: ["fasta"],
    outputs: ["gff3", "genbank", "fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda prokka",
      docker: "docker pull staphb/prokka",
      source: "https://github.com/tseemann/prokka",
    },
    command: "prokka --cpus {threads} {in} --outdir prokka_out --prefix sample --force",
    outputFiles: { gff3: "prokka_out/sample.gff", genbank: "prokka_out/sample.gbk", fasta: "prokka_out/sample.faa" },
    license: "GPL-3.0",
    language: "Perl",
    homepage: "https://github.com/tseemann/prokka",
    citation: "Seemann T. (2014) Prokka: rapid prokaryotic genome annotation. Bioinformatics 30(14):2068-2069.",
    popularity: 78,
  },
  {
    id: "blast",
    name: "BLAST+",
    dataTypes: ["DNA", "Proteins"],
    category: "Similarity search",
    summary: "Finds similar sequences in a database (nucleotide or protein).",
    description: "BLAST+ compares query sequences against a database with heuristic local alignment (blastn, blastp, blastx, tblastn) and reports hits with e-values. Tabular output (-outfmt 6) is the easiest to process.",
    inputs: ["fasta"],
    outputs: ["blast-tab"],
    extraInputs: [{ label: "Database sequences, for a database of your own", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda blast",
      docker: "docker pull ncbi/blast",
      source: "https://ftp.ncbi.nlm.nih.gov/blast/executables/blast+/LATEST/",
    },
    settings: [PROTEIN_DATABASE],
    prepare: "{set.proteinDatabase}",
    command: 'blastp -num_threads {threads} -query {in} -db "{shared}protein_db/$(cat {shared}protein_db/name.txt)" -outfmt 6 > {out}',
    license: "Public domain",
    language: "C++",
    homepage: "https://blast.ncbi.nlm.nih.gov/",
    citation: "Camacho C. et al. (2009) BLAST+: architecture and applications. BMC Bioinformatics 10:421.",
    popularity: 96,
  },
  {
    id: "hmmer",
    name: "HMMER",
    dataTypes: ["Proteins"],
    category: "Similarity search",
    summary: "Searches protein domains with profile hidden Markov models.",
    description: "HMMER searches sequences against profile HMMs such as Pfam (hmmscan, hmmsearch) and detects remote homologues that BLAST misses.",
    inputs: ["fasta", "msa"],
    outputs: ["hmmer-tbl"],
    extraInputs: [{ label: "Profile HMM database (e.g. Pfam-A.hmm)", formats: [] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda hmmer",
      docker: "docker pull quay.io/biocontainers/hmmer:<tag>",
      source: "https://github.com/EddyRivasLab/hmmer",
    },
    prepare: "own_database Pfam-A.hmm && hmmpress -f Pfam-A.hmm",
    command: "hmmscan --cpu {threads} --tblout {out} {shared}Pfam-A.hmm {in}",
    license: "BSD-3-Clause",
    language: "C",
    homepage: "http://hmmer.org/",
    citation: "Eddy S.R. (2011) Accelerated Profile HMM Searches. PLoS Computational Biology 7(10):e1002195.",
    popularity: 80,
  },
  {
    id: "clustalo",
    name: "Clustal Omega",
    dataTypes: ["Proteins", "DNA"],
    category: "Multiple alignment",
    summary: "Multiple sequence alignment for thousands of sequences.",
    description: "Clustal Omega aligns many protein or DNA sequences using guide trees and HMM profile-profile alignment, and scales to very large sets.",
    inputs: ["fasta"],
    outputs: ["msa"],
    install: {
      conda: "conda install -c conda-forge -c bioconda clustalo",
      docker: "docker pull quay.io/biocontainers/clustalo:<tag>",
      source: "http://www.clustal.org/omega/",
    },
    command: "clustalo --threads {threads} --force -i {in} -o {out}",
    license: "GPL-2.0",
    language: "C",
    homepage: "http://www.clustal.org/omega/",
    citation: "Sievers F. et al. (2011) Fast, scalable generation of high-quality protein multiple sequence alignments using Clustal Omega. Molecular Systems Biology 7:539.",
    popularity: 81,
  },
  {
    id: "mafft",
    name: "MAFFT",
    dataTypes: ["Proteins", "DNA"],
    category: "Multiple alignment",
    summary: "Fast and accurate multiple sequence alignment.",
    description: "MAFFT offers a range of alignment strategies, from fast progressive methods for large datasets to accurate iterative refinement (L-INS-i) for difficult alignments.",
    inputs: ["fasta"],
    outputs: ["msa"],
    install: {
      conda: "conda install -c conda-forge mafft",
      source: "https://mafft.cbrc.jp/alignment/software/",
    },
    command: "mafft --thread {threads} --auto {in} > {out}",
    license: "BSD-3-Clause",
    language: "C",
    homepage: "https://mafft.cbrc.jp/alignment/software/",
    citation: "Katoh K. & Standley D.M. (2013) MAFFT Multiple Sequence Alignment Software Version 7. Molecular Biology and Evolution 30(4):772-780.",
    popularity: 84,
  },
  {
    id: "iqtree",
    name: "IQ-TREE",
    dataTypes: ["Proteins", "DNA"],
    category: "Phylogenetics",
    summary: "Maximum-likelihood phylogenetic trees with model selection.",
    description: "IQ-TREE infers maximum-likelihood trees from alignments, selects the best substitution model automatically (ModelFinder) and computes branch supports with ultrafast bootstrap.",
    inputs: ["msa"],
    outputs: ["newick"],
    install: {
      conda: "conda install -c conda-forge -c bioconda iqtree",
      docker: "docker pull quay.io/biocontainers/iqtree:<tag>",
      source: "https://github.com/iqtree/iqtree3",
    },
    command: "iqtree3 -T {threads} -s {in} -m MFP -B 1000 --prefix iqtree_out -redo",
    outputFiles: { newick: "iqtree_out.treefile" },
    license: "GPL-2.0",
    language: "C++",
    homepage: "http://www.iqtree.org/",
    citation: "Wong T.K.F. et al. (2026) IQ-TREE 3: Phylogenomic Inference Software using Complex Evolutionary Models. Molecular Biology and Evolution, msag117.",
    popularity: 83,
  },
  {
    id: "kraken2",
    name: "Kraken2",
    dataTypes: ["Metagenomics"],
    category: "Taxonomic profiling",
    summary: "Assigns a taxon to each read with exact k-mer matches.",
    description: "Kraken2 classifies reads or contigs taxonomically by matching their k-mers to a database built from reference genomes, and writes a per-taxon report.",
    inputs: ["fastq", "fasta"],
    outputs: ["kraken-report"],
    install: {
      conda: "conda install -c conda-forge -c bioconda kraken2",
      docker: "docker pull quay.io/biocontainers/kraken2:<tag>",
      source: "https://github.com/DerrickWood/kraken2",
    },
    prepare: "{set.krakenDatabase}",
    settings: [KRAKEN_DATABASE],
    command: "kraken2 --threads {threads} --db {shared}kraken_db --report {out} {in} > kraken.out",
    pairedCommand: "kraken2 --threads {threads} --db {shared}kraken_db --paired --report {out} {in1} {in2} > kraken.out",
    license: "MIT",
    language: "C++",
    homepage: "https://ccb.jhu.edu/software/kraken2/",
    citation: "Wood D.E. et al. (2019) Improved metagenomic analysis with Kraken 2. Genome Biology 20:257.",
    popularity: 82,
  },
  {
    id: "metaphlan",
    name: "MetaPhlAn",
    dataTypes: ["Metagenomics"],
    category: "Taxonomic profiling",
    summary: "Species-level profiling with clade-specific marker genes.",
    description: "MetaPhlAn estimates the relative abundance of microbial species in shotgun metagenomes by mapping reads to unique marker genes.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda metaphlan",
      docker: "docker pull quay.io/biocontainers/metaphlan:<tag>",
      source: "https://github.com/biobakery/MetaPhlAn",
    },
    command: "metaphlan {in} --nproc {threads} --input_type fastq -o {out}",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/biobakery/MetaPhlAn",
    citation: "Blanco-Míguez A. et al. (2023) Extending and improving metagenomic taxonomic profiling with uncharacterized species using MetaPhlAn 4. Nature Biotechnology 41:1633-1644.",
    popularity: 76,
  },
  {
    id: "alphafold",
    name: "AlphaFold",
    dataTypes: ["Structure", "Proteins"],
    category: "Structure prediction",
    summary: "Predicts 3D protein structure from sequence.",
    description: "AlphaFold predicts protein structures from amino-acid sequence with near-experimental accuracy, using multiple sequence alignments and a deep learning model. It reports per-residue confidence (pLDDT).",
    inputs: ["fasta"],
    outputs: ["pdb", "mmcif"],
    install: {
      docker: "See the repository for the Docker build",
      source: "https://github.com/google-deepmind/alphafold",
    },
    command: "python run_alphafold.py --fasta_paths={in} --output_dir=af_out",
    outputFiles: { pdb: "af_out/*/ranked_0.pdb" },
    license: "Apache-2.0 (code), CC BY 4.0 (weights, see terms)",
    language: "Python",
    homepage: "https://github.com/google-deepmind/alphafold",
    citation: "Jumper J. et al. (2021) Highly accurate protein structure prediction with AlphaFold. Nature 596:583-589.",
    popularity: 95,
  },
  {
    id: "seqkit",
    name: "SeqKit",
    dataTypes: ["DNA", "RNA", "Proteins"],
    category: "Sequence processing",
    summary: "Fast toolkit to inspect, filter and convert FASTA/FASTQ.",
    description: "SeqKit offers dozens of subcommands to compute statistics, filter, sample, deduplicate, split and convert FASTA and FASTQ files.",
    inputs: ["fasta", "fastq"],
    outputs: ["fasta", "fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda seqkit",
      docker: "docker pull quay.io/biocontainers/seqkit:<tag>",
      source: "https://github.com/shenwei356/seqkit",
    },
    command: "seqkit seq -m 50 {in} -o {out}",
    commandFrom: { fastq: "seqkit seq -m 50 {in}{format} > {out}" },
    formatOptions: { fasta: " | seqkit fq2fa", fastq: "" },
    license: "MIT",
    language: "Go",
    homepage: "https://bioinf.shenwei.me/seqkit/",
    citation: "Shen W. et al. (2016) SeqKit: A Cross-Platform and Ultrafast Toolkit for FASTA/Q File Manipulation. PLoS ONE 11(10):e0163962.",
    popularity: 80,
  },
  {
    id: "cutadapt",
    name: "Cutadapt",
    dataTypes: ["DNA", "RNA"],
    category: "Read trimming",
    summary: "Removes adapters, primers and poor-quality ends from reads.",
    description:
      "Cutadapt searches each read for adapter, primer or poly-A sequences, allowing sequencing errors, and cuts them off. It can also trim low-quality ends and drop reads that become too short. It removes the standard Illumina adapter unless you give another one.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda cutadapt",
      docker: "docker pull quay.io/biocontainers/cutadapt:<tag>",
      source: "https://github.com/marcelm/cutadapt",
    },
    command: "cutadapt -j {threads} -a {set.adapter} -q {set.minQuality} -m {set.minLength} -o {out} {in}",
    pairedCommand: "cutadapt -j {threads} -a {set.adapter} -A {set.adapter} -q {set.minQuality} -m {set.minLength} -o {out1} -p {out2} {in1} {in2}",
    settings: [
      { setting: ADAPTER, text: "{value}" },
      { setting: minQuality("20", "The end of a read is cut while its bases are under this quality."), text: "{value}" },
      { setting: minLength("20"), text: "{value}" },
    ],
    license: "MIT",
    language: "Python",
    homepage: "https://cutadapt.readthedocs.io/",
    citation: "Martin M. (2011) Cutadapt removes adapter sequences from high-throughput sequencing reads. EMBnet.journal 17(1):10-12.",
    popularity: 90,
  },
  {
    id: "chopper",
    name: "Chopper",
    dataTypes: ["DNA", "RNA"],
    category: "Read trimming",
    summary: "Filters long reads by quality and length.",
    description:
      "Chopper keeps the Oxford Nanopore or PacBio reads that are long enough and good enough. It replaces NanoFilt and NanoLyse. Unless you change it, it keeps reads of at least 1 000 bases with a mean quality of 10 or more.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda chopper",
      docker: "docker pull quay.io/biocontainers/chopper:<tag>",
      source: "https://github.com/wdecoster/chopper",
    },
    command: "chopper -t {threads} -q {set.minQuality} -l {set.minLength} -i {in} > {out}",
    settings: [
      { setting: minQuality("10", "A read is left out when its average quality is lower."), text: "{value}" },
      { setting: minLength("1000"), text: "{value}" },
    ],
    license: "MIT",
    language: "Rust",
    homepage: "https://github.com/wdecoster/chopper",
    citation: "De Coster W. & Rademakers R. (2023) NanoPack2: population-scale evaluation of long-read sequencing data. Bioinformatics 39(5):btad311.",
    popularity: 60,
  },
  {
    id: "bwa",
    name: "BWA",
    dataTypes: ["DNA"],
    category: "Read alignment",
    summary: "Classic aligner of short DNA reads to a reference genome.",
    description:
      "BWA-MEM aligns reads of 70 bases or more to a reference genome. BWA-MEM2 gives the same alignments faster, but BWA needs much less memory, which helps with large genomes.",
    inputs: ["fastq", "fasta"],
    outputs: ["sam"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda bwa",
      docker: "docker pull quay.io/biocontainers/bwa:<tag>",
      source: "https://github.com/lh3/bwa",
    },
    prepare: "bwa index {ref}",
    // -K fixes the size of the batches, so that the result does not depend on the number of cores.
    command: "bwa mem -t {threads} -K 100000000 -R '@RG\\tID:{sample}\\tSM:{sample}\\tPL:ILLUMINA' {ref} {in} > {out}",
    pairedCommand: "bwa mem -t {threads} -K 100000000 -R '@RG\\tID:{sample}\\tSM:{sample}\\tPL:ILLUMINA' {ref} {in1} {in2} > {out}",
    license: "GPL-3.0",
    language: "C",
    homepage: "https://github.com/lh3/bwa",
    citation: "Li H. & Durbin R. (2009) Fast and accurate short read alignment with Burrows-Wheeler transform. Bioinformatics 25(14):1754-1760.",
    popularity: 93,
  },
  {
    id: "bowtie",
    name: "Bowtie",
    dataTypes: ["DNA", "RNA"],
    category: "Read alignment",
    summary: "Very fast aligner for reads of up to about 50 bases.",
    description:
      "Bowtie aligns very short reads without gaps, with at most a few mismatches. It suits small RNA and older ChIP-seq data. For longer reads, or to allow insertions and deletions, use Bowtie2.",
    inputs: ["fastq", "fasta"],
    outputs: ["sam"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda bowtie",
      docker: "docker pull quay.io/biocontainers/bowtie:<tag>",
      source: "https://github.com/BenLangmead/bowtie",
    },
    prepare: "bowtie-build --threads {threads} {ref} bowtie1_idx",
    command: "bowtie -p {threads} --best -S --sam-RG ID:{sample} --sam-RG SM:{sample} --sam-RG PL:ILLUMINA -x {shared}bowtie1_idx -q {in} {out}",
    commandFrom: { fasta: "bowtie -p {threads} --best -S --sam-RG ID:{sample} --sam-RG SM:{sample} --sam-RG PL:ILLUMINA -x {shared}bowtie1_idx -f {in} {out}" },
    pairedCommand: "bowtie -p {threads} --best -S --sam-RG ID:{sample} --sam-RG SM:{sample} --sam-RG PL:ILLUMINA -X 1000 -x {shared}bowtie1_idx -1 {in1} -2 {in2} {out}",
    license: "Artistic-2.0",
    language: "C++",
    homepage: "https://bowtie-bio.sourceforge.net/",
    citation: "Langmead B. et al. (2009) Ultrafast and memory-efficient alignment of short DNA sequences to the human genome. Genome Biology 10:R25.",
    popularity: 75,
  },
  {
    id: "ngmlr",
    name: "NGMLR",
    dataTypes: ["DNA"],
    category: "Read alignment",
    summary: "Long-read aligner made for structural variants.",
    description:
      "NGMLR aligns Oxford Nanopore or PacBio reads and splits them carefully where the genome differs a lot from the reference, so that large deletions, insertions and inversions show clearly. It is slower than minimap2.",
    inputs: ["fastq", "fasta"],
    outputs: ["sam"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda ngmlr",
      docker: "docker pull quay.io/biocontainers/ngmlr:<tag>",
      source: "https://github.com/philres/ngmlr",
    },
    command: "ngmlr -t {threads} -x {set.longReads} --bam-fix --rg-id {sample} --rg-sm {sample} -r {ref} -q {in} -o {out}",
    settings: [{ setting: LONG_READS, text: { "nanopore-r9": "ont", "nanopore-r10": "ont", hifi: "pacbio" } }],
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/philres/ngmlr",
    citation: "Sedlazeck F.J. et al. (2018) Accurate detection of complex structural variations using single-molecule sequencing. Nature Methods 15:461-468.",
    popularity: 50,
  },
  {
    id: "sniffles",
    name: "Sniffles",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Finds large variants (50 bases or more) in long reads.",
    description:
      "Sniffles2 detects structural variants from Oxford Nanopore or PacBio alignments: deletions, insertions, duplications, inversions and translocations. It needs a sorted and indexed BAM file.",
    inputs: ["bam", "cram"],
    outputs: ["vcf"],
    extraInputs: [REF],
    install: {
      conda: 'conda install -c conda-forge -c bioconda "sniffles>=2.8"',
      docker: "docker pull quay.io/biocontainers/sniffles:<tag>",
      source: "https://github.com/fritzsedlazeck/Sniffles",
    },
    command: "sniffles --threads {threads} --input {in} --reference {ref} --vcf {out} --allow-overwrite",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/fritzsedlazeck/Sniffles",
    citation: "Smolka M. et al. (2024) Detection of mosaic and population-level structural variants with Sniffles2. Nature Biotechnology 42:1571-1580.",
    popularity: 65,
  },
  {
    id: "macs",
    name: "MACS2",
    dataTypes: ["DNA"],
    category: "Peak calling",
    summary: "Finds the regions enriched in ChIP-seq or ATAC-seq reads.",
    description:
      "MACS2 finds the places in the genome where a protein was bound, or where the DNA is open, from the pile-up of aligned reads. It writes the peaks in BED form (narrowPeak). Give it a control sample when you have one: some regions pile up reads whatever the protein, and without a control they pass for peaks.",
    inputs: ["bam"],
    outputs: ["bed"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda macs2",
      docker: "docker pull quay.io/biocontainers/macs2:<tag>",
      source: "https://github.com/macs3-project/MACS",
    },
    command: "macs2 callpeak -t {in}{set.control} -f BAM -g $(grep -v '>' {ref} | tr -d 'Nn\\n' | wc -c) --fix-bimodal -n {sample} --outdir macs2_out",
    pairedCommand: "macs2 callpeak -t {in}{set.control} -f BAMPE -g $(grep -v '>' {ref} | tr -d 'Nn\\n' | wc -c) -n {sample} --outdir macs2_out",
    outputFiles: { bed: "macs2_out/*_peaks.narrowPeak" },
    settings: [{ setting: CONTROL, text: " -c {control}" }],
    license: "BSD-3-Clause",
    language: "Python",
    homepage: "https://github.com/macs3-project/MACS",
    citation: "Zhang Y. et al. (2008) Model-based Analysis of ChIP-Seq (MACS). Genome Biology 9:R137.",
    popularity: 88,
  },
  {
    id: "covtobed",
    name: "covtobed",
    dataTypes: ["DNA", "RNA"],
    category: "Genome arithmetic",
    summary: "Writes the coverage of a BAM file as BED intervals.",
    description: "covtobed reads a sorted BAM file and writes one BED line per stretch of the genome with the same coverage. The fourth column holds the number of reads.",
    inputs: ["bam"],
    outputs: ["bed"],
    install: {
      conda: "conda install -c conda-forge -c bioconda covtobed",
      docker: "docker pull quay.io/biocontainers/covtobed:<tag>",
      source: "https://github.com/telatin/covtobed",
    },
    command: "covtobed {in} > {out}",
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/telatin/covtobed",
    citation: "Birolo G. & Telatin A. (2020) covtobed: a simple and fast tool to extract coverage tracks from BAM files. Journal of Open Source Software 5(47):2119.",
    popularity: 40,
  },
  {
    id: "flye",
    name: "Flye",
    dataTypes: ["DNA", "Metagenomics"],
    category: "Genome assembly",
    summary: "Assembles genomes from long reads.",
    description:
      "Flye builds genomes de novo from Oxford Nanopore or PacBio reads, from bacteria to mammals. With enough reads, a bacterial chromosome often comes out in one circular piece.",
    inputs: ["fastq", "fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda flye",
      docker: "docker pull quay.io/biocontainers/flye:<tag>",
      source: "https://github.com/mikolmogorov/Flye",
    },
    command: "flye {set.longReads} {in} --out-dir flye_out --threads {threads}",
    outputFiles: { fasta: "flye_out/assembly.fasta" },
    settings: [{ setting: LONG_READS, text: { "nanopore-r9": "--nano-raw", "nanopore-r10": "--nano-hq", hifi: "--pacbio-hifi" } }],
    license: "BSD-3-Clause",
    language: "C++",
    homepage: "https://github.com/mikolmogorov/Flye",
    citation: "Kolmogorov M. et al. (2019) Assembly of long, error-prone reads using repeat graphs. Nature Biotechnology 37:540-546.",
    popularity: 82,
  },
  {
    id: "nextdenovo",
    name: "NextDenovo",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Corrects long reads, then assembles the genome.",
    description:
      "NextDenovo first corrects the longest reads with the others, then joins them. PacBio HiFi reads are accurate enough to skip the correction. It has to know the size of the genome to choose which reads to keep, so give it in the settings of the step. It suits one genome with at least 30 times its length in reads, not a mix of species.",
    inputs: ["fastq", "fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda nextdenovo",
      docker: "docker pull quay.io/biocontainers/nextdenovo:<tag>",
      source: "https://github.com/Nextomics/NextDenovo",
    },
    command:
      "realpath {in} > nextdenovo.fofn && printf '%s\\n' '[General]' 'job_type = local' 'job_prefix = nextDenovo' 'task = all' 'rewrite = yes' 'deltmp = yes' 'parallel_jobs = 1' 'input_type = raw' 'read_type = {set.longReads}' 'input_fofn = nextdenovo.fofn' 'workdir = nextdenovo_out' '[correct_option]' 'read_cutoff = 1k' 'genome_size = {set.genomeSize}' 'pa_correction = 1' 'sort_options = -m 4g -t '{threads} 'minimap2_options_raw = -t '{threads} 'correction_options = -p '{threads} '[assemble_option]' 'minimap2_options_cns = -t '{threads} 'nextgraph_options = -a 1' > nextdenovo.cfg && nextDenovo nextdenovo.cfg",
    outputFiles: { fasta: "nextdenovo_out/03.ctg_graph/nd.asm.fasta" },
    settings: [
      { setting: REQUIRED_GENOME_SIZE, text: "{value}" },
      { setting: LONG_READS, text: { "nanopore-r9": "ont", "nanopore-r10": "ont", hifi: "hifi" } },
    ],
    license: "GPL-3.0-or-later",
    language: "C, Python",
    homepage: "https://github.com/Nextomics/NextDenovo",
    citation: "Hu J. et al. (2024) NextDenovo: an efficient error correction and accurate assembly tool for noisy long reads. Genome Biology 25:107.",
    popularity: 50,
  },
  {
    id: "dnaapler",
    name: "Dnaapler",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Makes circular bacterial genomes start at the usual gene.",
    description:
      "Dnaapler rotates complete circular sequences so that chromosomes start at dnaA, plasmids at repA and phages at terL. Genomes assembled separately can then be compared from the same starting point.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda dnaapler",
      docker: "docker pull quay.io/biocontainers/dnaapler:<tag>",
      source: "https://github.com/gbouras13/dnaapler",
    },
    command: "dnaapler all -t {threads} -i {in} -o dnaapler_out -p dnaapler -f",
    outputFiles: { fasta: "dnaapler_out/dnaapler_reoriented.fasta" },
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/gbouras13/dnaapler",
    citation: "Bouras G. et al. (2024) Dnaapler: a tool to reorient circular microbial genomes. Journal of Open Source Software 9(93):5968.",
    popularity: 45,
  },
  {
    id: "cd-hit",
    name: "CD-HIT",
    dataTypes: ["Proteins"],
    category: "Sequence processing",
    summary: "Groups similar proteins and keeps one of each group.",
    description:
      "CD-HIT clusters protein sequences by identity and writes one representative per cluster, which removes redundancy before a search or an alignment. The command here groups proteins that are at least 90 % identical. Its companion cd-hit-est does the same for DNA.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda cd-hit",
      docker: "docker pull quay.io/biocontainers/cd-hit:<tag>",
      source: "https://github.com/weizhongli/cdhit",
    },
    command: "cd-hit -i {in} -o {out} -c 0.9 -M 0 -T {threads}",
    license: "GPL-2.0",
    language: "C++",
    homepage: "https://github.com/weizhongli/cdhit",
    citation: "Fu L. et al. (2012) CD-HIT: accelerated for clustering the next-generation sequencing data. Bioinformatics 28(23):3150-3152.",
    popularity: 76,
  },
  {
    id: "muscle",
    name: "MUSCLE",
    dataTypes: ["Proteins", "DNA"],
    category: "Multiple alignment",
    summary: "Accurate multiple alignment for up to about 1 000 sequences.",
    description: "MUSCLE 5 aligns protein or nucleotide sequences with high accuracy. For larger sets, its -super5 mode is faster.",
    inputs: ["fasta"],
    outputs: ["msa"],
    install: {
      conda: 'conda install -c conda-forge -c bioconda "muscle>=5"',
      docker: "docker pull quay.io/biocontainers/muscle:<tag>",
      source: "https://github.com/rcedgar/muscle",
    },
    command: "muscle -threads {threads} -align {in} -output {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://drive5.com/muscle5/",
    citation: "Edgar R.C. (2022) Muscle5: High-accuracy alignment ensembles enable unbiased assessments of sequence homology and phylogeny. Nature Communications 13:6968.",
    popularity: 83,
  },
  {
    id: "sequali",
    name: "Sequali",
    dataTypes: ["DNA", "RNA"],
    category: "Quality control",
    summary: "Fast quality report for short and long reads.",
    description:
      "Sequali checks the quality, length, adapters, duplication and overrepresented sequences of Illumina or Nanopore reads. It writes an HTML report and a JSON file that MultiQC can read.",
    inputs: ["fastq"],
    outputs: ["html", "qc-logs"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda sequali",
      docker: "docker pull quay.io/biocontainers/sequali:<tag>",
      source: "https://github.com/rhpvorderman/sequali",
    },
    command: "sequali -t {threads} --outdir {outdir} {in}",
    pairedCommand: "sequali -t {threads} --outdir {outdir} {in1} {in2}",
    license: "AGPL-3.0",
    language: "Python",
    homepage: "https://github.com/rhpvorderman/sequali",
    citation: "Vorderman R.H.P. (2025) Sequali: efficient and comprehensive quality control of short- and long-read sequencing data. Bioinformatics Advances 5(1):vbaf010.",
    popularity: 45,
  },
  {
    id: "rastqc",
    name: "RastQC",
    dataTypes: ["DNA", "RNA"],
    category: "Quality control",
    summary: "The checks of FastQC, rewritten to run faster.",
    description:
      "RastQC gives the same kind of report as FastQC for reads or alignments, without needing Java. Some of its pass and warning limits differ from those of FastQC, and MultiQC does not read its results yet: choose FastQC if you need a MultiQC summary.",
    inputs: ["fastq", "bam", "sam"],
    outputs: ["html"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda rastqc",
      docker: "docker pull quay.io/biocontainers/rastqc:<tag>",
      source: "https://github.com/Huang-lab/RastQC",
    },
    command: "rastqc -t {threads} -o {outdir} {in}",
    pairedCommand: "rastqc -t {threads} -o {outdir} {in1} {in2}",
    license: "MIT",
    language: "Rust",
    homepage: "https://github.com/Huang-lab/RastQC",
    popularity: 30,
  },
  {
    id: "vardict-java",
    name: "VarDict",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Sensitive caller for small variants, including rare ones.",
    description:
      "VarDict finds SNPs, insertions and deletions, down to variants carried by a small share of the reads, which suits tumour or mixed samples. The command here reads the whole genome in windows and keeps variants carried by at least four reads, and by 5 % of the reads unless you change it. Plan 8 GB of memory.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda vardict-java samtools",
      docker: "docker pull quay.io/biocontainers/vardict-java:<tag>",
      source: "https://github.com/AstraZeneca-NGS/VarDictJava",
    },
    // Windows of 50 000 bases that overlap by 150, so that no variant is lost at an edge.
    prepare: "samtools faidx {ref} && awk -v OFS='\\t' '{ for (s = 0; s < $2; s += 50000) print $1, s, (s + 50150 < $2 ? s + 50150 : $2) }' {ref}.fai > vardict_windows.bed",
    command:
      "vardict-java -th {threads} -G {ref} -f {set.variantFrequency} -r 4 -N {sample} -b {in} -c 1 -S 2 -E 3 {shared}vardict_windows.bed | teststrandbias.R | var2vcf_valid.pl -N {sample} -E -f {set.variantFrequency} | awk '/^#/ || !seen[$1, $2, $4, $5]++' > {out}",
    settings: [
      { setting: VARIANT_FREQUENCY, text: "{fraction}" },
    ],
    license: "MIT",
    language: "Java",
    homepage: "https://github.com/AstraZeneca-NGS/VarDictJava",
    citation: "Lai Z. et al. (2016) VarDict: a novel and versatile variant caller for next-generation sequencing in cancer research. Nucleic Acids Research 44(11):e108.",
    popularity: 62,
  },
  {
    id: "delly2",
    name: "Delly",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Finds large variants in short paired reads.",
    description:
      "Delly detects deletions, insertions, duplications, inversions and translocations from paired-end short reads, by combining badly paired reads and reads split in two. Insertions longer than a read are usually missed: long reads with Sniffles find them.",
    inputs: ["bam"],
    outputs: ["bcf"],
    extraInputs: [REF],
    install: {
      conda: 'conda install -c conda-forge -c bioconda "delly>=2" samtools',
      docker: "docker pull quay.io/biocontainers/delly:<tag>",
      source: "https://github.com/dellytools/delly",
    },
    prepare: "samtools faidx {ref}",
    command: "delly sr -h {threads} -g {ref} -o {out} {in}",
    license: "BSD-3-Clause",
    language: "C++",
    homepage: "https://github.com/dellytools/delly",
    citation: "Rausch T. et al. (2012) DELLY: structural variant discovery by integrated paired-end and split-read analysis. Bioinformatics 28(18):i333-i339.",
    popularity: 68,
  },
  {
    id: "abyss",
    name: "ABySS",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Assembles genomes of any size from short paired reads.",
    description:
      "ABySS builds genomes de novo from short reads, from bacteria to mammals, with a memory use that you set. The command here uses pieces of 96 bases (k = 96), so the reads should be longer than that.",
    inputs: ["fastq", "fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda abyss",
      docker: "docker pull quay.io/biocontainers/abyss:<tag>",
      source: "https://github.com/bcgsc/abyss",
    },
    command: "abyss-pe np=1 j={threads} k=96 kc=3 B=2G name=abyss_out se={in} unitigs && cp abyss_out-unitigs.fa {out}",
    pairedCommand: "abyss-pe np=1 j={threads} k=96 kc=3 B=2G name=abyss_out in={in1}' '{in2} && cp abyss_out-scaffolds.fa {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/bcgsc/abyss",
    citation: "Jackman S.D. et al. (2017) ABySS 2.0: resource-efficient assembly of large genomes using a Bloom filter. Genome Research 27(5):768-777.",
    popularity: 66,
  },
  {
    id: "minia",
    name: "Minia",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Assembles short reads with very little memory.",
    description:
      "Minia builds contigs from short reads on an ordinary computer, even for large genomes. It does not use read pairs, so its contigs are shorter than those of SPAdes.",
    inputs: ["fastq", "fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda minia",
      docker: "docker pull quay.io/biocontainers/minia:<tag>",
      source: "https://github.com/GATB/minia",
    },
    command: "minia -nb-cores {threads} -in {in} -kmer-size 61 -abundance-min 3 -out minia_out",
    pairedCommand: "minia -nb-cores {threads} -in {in1},{in2} -kmer-size 61 -abundance-min 3 -out minia_out",
    outputFiles: { fasta: "minia_out.contigs.fa" },
    license: "AGPL-3.0",
    language: "C++",
    homepage: "https://github.com/GATB/minia",
    citation: "Chikhi R. & Rizk G. (2013) Space-efficient and exact de Bruijn graph representation based on a Bloom filter. Algorithms for Molecular Biology 8:22.",
    popularity: 48,
  },
  {
    id: "plass",
    name: "Plass",
    dataTypes: ["Metagenomics", "Proteins"],
    category: "Genome assembly",
    summary: "Assembles proteins directly from short reads.",
    description:
      "Plass translates the reads and joins them at the protein level, which recovers proteins from mixed samples that a DNA assembly would miss. Its output is a protein FASTA file with many near-identical sequences: CD-HIT can group them.",
    inputs: ["fastq", "fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda plass",
      docker: "docker pull quay.io/biocontainers/plass:<tag>",
      source: "https://github.com/soedinglab/plass",
    },
    // Plass marks the ends of complete proteins with *, and CD-HIT rejects a protein that starts with one.
    command: "plass assemble {in} plass_out.fasta plass_tmp --threads {threads} && sed '/^>/!s/[*]//g' plass_out.fasta > {out}",
    pairedCommand: "plass assemble {in1} {in2} plass_out.fasta plass_tmp --threads {threads} && sed '/^>/!s/[*]//g' plass_out.fasta > {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/soedinglab/plass",
    citation: "Steinegger M. et al. (2019) Protein-level assembly increases protein sequence recovery from metagenomic samples manyfold. Nature Methods 16:603-606.",
    popularity: 46,
  },
  {
    id: "fraggenescan",
    name: "FragGeneScan",
    dataTypes: ["DNA", "Metagenomics"],
    category: "Genome annotation",
    summary: "Finds genes in contigs or short reads, even incomplete ones.",
    description:
      "FragGeneScan predicts bacterial genes and tolerates sequencing errors and genes cut at the end of a fragment, which suits metagenomes. It writes the proteins or the gene sequences. The command here is set for assembled contigs.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda fraggenescan",
      docker: "docker pull quay.io/biocontainers/fraggenescan:<tag>",
      source: "https://sourceforge.net/projects/fraggenescan/",
    },
    command: "run_FragGeneScan.pl -genome={in} -out=fgs_out -complete=1 -train=complete -thread={threads}",
    outputFiles: { fasta: "fgs_out.faa" },
    license: "BSD",
    language: "C",
    homepage: "https://sourceforge.net/projects/fraggenescan/",
    citation: "Rho M. et al. (2010) FragGeneScan: predicting genes in short and error-prone reads. Nucleic Acids Research 38(20):e191.",
    popularity: 52,
  },
  {
    id: "metaeuk",
    name: "MetaEuk",
    dataTypes: ["DNA", "Metagenomics"],
    category: "Genome annotation",
    summary: "Finds the genes of fungi, plants, animals and protists in contigs.",
    description:
      "MetaEuk finds protein-coding genes, with their introns, in eukaryotic contigs by comparing them with known proteins that you provide. It writes the predicted proteins.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    extraInputs: [{ label: "Known proteins", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda metaeuk",
      docker: "docker pull quay.io/biocontainers/metaeuk:<tag>",
      source: "https://github.com/soedinglab/metaeuk",
    },
    command: "metaeuk easy-predict {in} {ref} metaeuk_out metaeuk_tmp --threads {threads}",
    outputFiles: { fasta: "metaeuk_out.fas" },
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/soedinglab/metaeuk",
    citation: "Levy Karin E. et al. (2020) MetaEuk: sensitive, high-throughput gene discovery, and annotation for large-scale eukaryotic metagenomics. Microbiome 8:48.",
    popularity: 50,
  },
  {
    id: "integron_finder",
    name: "Integron Finder",
    dataTypes: ["DNA"],
    category: "Genome annotation",
    summary: "Finds integrons, which carry many resistance genes.",
    description:
      "Integron Finder looks in bacterial genomes or plasmids for integrons: the integrase gene, the attC sites and the gene cassettes between them. It writes a table with every element found.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda integron_finder",
      docker: "docker pull quay.io/biocontainers/integron_finder:<tag>",
      source: "https://github.com/gem-pasteur/Integron_Finder",
    },
    command: "rm -rf integron_out && integron_finder --local-max --cpu {threads} --outdir integron_out {in}",
    outputFiles: { tsv: "integron_out/Results_Integron_Finder_*/*.integrons" },
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://github.com/gem-pasteur/Integron_Finder",
    citation: "Néron B. et al. (2022) IntegronFinder 2.0: identification and analysis of integrons across bacteria, with a focus on antibiotic resistance in Klebsiella. Microorganisms 10(4):700.",
    popularity: 47,
  },
  {
    id: "kma",
    name: "KMA",
    dataTypes: ["DNA", "Metagenomics"],
    category: "Similarity search",
    summary: "Finds which reference genes are present in raw reads.",
    description:
      "KMA compares reads directly with a set of known sequences, such as antibiotic resistance genes, and tells which ones are there, even when many of them look alike. It writes a table with the coverage and identity of each match, and the consensus sequences.",
    inputs: ["fastq", "fasta"],
    outputs: ["tsv", "fasta"],
    extraInputs: [{ label: "Reference sequences to look for", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda kma",
      docker: "docker pull quay.io/biocontainers/kma:<tag>",
      source: "https://bitbucket.org/genomicepidemiology/kma",
    },
    prepare: "kma index -i {ref} -o kma_db",
    command: "kma -t {threads} -i {in} -o kma_out -t_db {shared}kma_db",
    pairedCommand: "kma -t {threads} -ipe {in1} {in2} -o kma_out -t_db {shared}kma_db",
    outputFiles: { tsv: "kma_out.res", fasta: "kma_out.fsa" },
    license: "Apache-2.0",
    language: "C",
    homepage: "https://bitbucket.org/genomicepidemiology/kma",
    citation: "Clausen P.T.L.C. et al. (2018) Rapid and precise alignment of raw reads against redundant databases with KMA. BMC Bioinformatics 19:307.",
    popularity: 54,
  },
  {
    id: "gsnap",
    name: "GSNAP",
    dataTypes: ["RNA", "DNA"],
    category: "Read alignment",
    summary: "Aligns reads across splice sites and variants.",
    description:
      "GSNAP aligns short or long reads to a genome and tolerates introns, insertions, deletions and many differences. The command here looks for new splice sites, which suits RNA-seq.",
    inputs: ["fastq", "fasta"],
    outputs: ["sam"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda gmap",
      docker: "docker pull quay.io/biocontainers/gmap:<tag>",
      source: "http://research-pub.gene.com/gmap/",
    },
    prepare: "mkdir -p gsnap_db && gmap_build -D gsnap_db -d genome {ref}",
    command: "gsnap -t {threads} -D {shared}gsnap_db -d genome -N 1 -A sam --read-group-id={sample} --read-group-name={sample} {in} > {out}",
    pairedCommand: "gsnap -t {threads} -D {shared}gsnap_db -d genome -N 1 -A sam --read-group-id={sample} --read-group-name={sample} {in1} {in2} > {out}",
    license: "Apache-2.0",
    language: "C",
    homepage: "http://research-pub.gene.com/gmap/",
    citation: "Wu T.D. & Nacu S. (2010) Fast and SNP-tolerant detection of complex variants and splicing in short reads. Bioinformatics 26(7):873-881.",
    popularity: 55,
  },
  {
    id: "bwa-meth",
    name: "bwa-meth",
    dataTypes: ["DNA"],
    category: "Read alignment",
    summary: "Aligns bisulfite-treated reads to study DNA methylation.",
    description:
      "bwa-meth aligns reads from bisulfite sequencing, where unmethylated C are read as T, by converting the reads and the genome before calling BWA-MEM. The original bases are kept in the output, so that a methylation caller can read them.",
    inputs: ["fastq"],
    outputs: ["sam"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda bwameth",
      docker: "docker pull quay.io/biocontainers/bwameth:<tag>",
      source: "https://github.com/brentp/bwa-meth",
    },
    prepare: "bwameth.py index {ref}",
    command: "bwameth.py --threads {threads} --reference {ref} --read-group {sample} {in} > {out}",
    pairedCommand: "bwameth.py --threads {threads} --reference {ref} --read-group {sample} {in1} {in2} > {out}",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/brentp/bwa-meth",
    citation: "Pedersen B.S. et al. (2014) Fast and accurate alignment of long bisulfite-seq reads. arXiv:1401.1129.",
    popularity: 50,
  },
  {
    id: "vardictrust",
    name: "VarDictRust",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "VarDict in one program, without Java, R or Perl.",
    description:
      "VarDictRust joins the three programs of the VarDict pipeline in one. It finds SNPs, insertions and deletions, down to variants carried by a small share of the reads. The command here reads the whole genome in windows and keeps variants carried by at least four reads, and by 5 % of the reads unless you change it.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda vardictrust samtools",
      docker: "docker pull quay.io/biocontainers/vardictrust:<tag>",
      source: "https://github.com/palakpsheth/VarDictRust",
    },
    prepare: "samtools faidx {ref} && awk -v OFS='\\t' '{ for (s = 0; s < $2; s += 50000) print $1, s, (s + 50150 < $2 ? s + 50150 : $2) }' {ref}.fai > vardict_windows.bed",
    command: "vardictrust -G {ref} -f {set.variantFrequency} -r 4 -N {sample} -b {in} -c 1 -S 2 -E 3 {shared}vardict_windows.bed | awk '/^#/ || !seen[$1, $2, $4, $5]++' > {out}",
    settings: [
      { setting: VARIANT_FREQUENCY, text: "{fraction}" },
    ],
    license: "MIT AND GPL-2.0-or-later",
    language: "Rust",
    homepage: "https://github.com/palakpsheth/VarDictRust",
    citation: "Lai Z. et al. (2016) VarDict: a novel and versatile variant caller for next-generation sequencing in cancer research. Nucleic Acids Research 44(11):e108.",
    popularity: 45,
  },
  {
    id: "hipstr",
    name: "HipSTR",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Measures short repeated sequences (STRs) in short reads.",
    description:
      "HipSTR finds how many times short motifs such as CACACA are repeated in a sample, where ordinary variant callers make many errors. You provide the list of repeats: a BED file with the motif length and the number of copies in columns 4 and 5.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [REF, { label: "Repeats to measure", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda hipstr samtools",
      docker: "docker pull quay.io/biocontainers/hipstr:<tag>",
      source: "https://github.com/tfwillems/HipSTR",
    },
    prepare: "samtools faidx {ref}",
    command: "HipSTR --bams {in} --fasta {ref} --regions {annot} --bam-samps {sample} --bam-libs {sample} --min-reads 10 --def-stutter-model --str-vcf hipstr_out.vcf.gz && gunzip -c hipstr_out.vcf.gz > {out}",
    license: "GPL-2.0",
    language: "C++",
    homepage: "https://github.com/tfwillems/HipSTR",
    citation: "Willems T. et al. (2017) Genome-wide profiling of heritable and de novo STR variations. Nature Methods 14:590-592.",
    popularity: 52,
  },
  {
    id: "longtr",
    name: "LongTR",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Measures tandem repeats in long reads.",
    description:
      "LongTR reads the length and the sequence of tandem repeats in accurate long reads (PacBio HiFi), including repeats too long for short reads. You provide the list of repeats: a BED file with the motif length and the number of copies in columns 4 and 5.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [REF, { label: "Repeats to measure", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda longtr samtools",
      docker: "docker pull quay.io/biocontainers/longtr:<tag>",
      source: "https://github.com/gymrek-lab/LongTR",
    },
    prepare: "samtools faidx {ref}",
    command: "LongTR --bams {in} --fasta {ref} --regions {annot} --bam-samps {sample} --bam-libs {sample} --min-reads 4 --max-tr-len 10000 --tr-vcf longtr_out.vcf.gz && gunzip -c longtr_out.vcf.gz > {out}",
    license: "GPL-2.0",
    language: "C++",
    homepage: "https://github.com/gymrek-lab/LongTR",
    citation: "Ziaei Jam H. et al. (2024) LongTR: genome-wide profiling of genetic variation at tandem repeats from long reads. Genome Biology 25:176.",
    popularity: 40,
  },
  {
    id: "gridss",
    name: "GRIDSS",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Finds large rearrangements in short reads by local assembly.",
    description:
      "GRIDSS detects the breakpoints of large variants in short paired reads: it assembles the reads around each breakpoint, which gives its exact position. Each variant is written as two linked breakends, with no deletion or insertion type: read the pairs, or annotate them with the StructuralVariantAnnotation R package. The command here allows it 8 GB of memory; a human genome needs about 31 GB.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda gridss samtools",
      docker: "docker pull quay.io/biocontainers/gridss:<tag>",
      source: "https://github.com/PapenfussLab/gridss",
    },
    prepare: "samtools faidx {ref} && bwa index {ref}",
    command: "gridss --jvmheap 8g -t {threads} -r {ref} -a gridss_assembly.bam -w gridss_tmp -o {out} {in}",
    license: "GPL-3.0",
    language: "Java",
    homepage: "https://github.com/PapenfussLab/gridss",
    citation: "Cameron D.L. et al. (2017) GRIDSS: sensitive and specific genomic rearrangement detection using positional de Bruijn graph assembly. Genome Research 27(12):2050-2060.",
    popularity: 60,
  },
  {
    id: "shorah",
    name: "ShoRAH",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Finds rare variants in mixed populations such as viruses.",
    description:
      "ShoRAH separates real variants from sequencing errors in deep data from a mixed population, such as the viruses of one patient. It suits short genomes read many times, not a whole human or bacterial genome.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda shorah samtools python=3.10 biopython",
      docker: "docker pull quay.io/biocontainers/shorah:<tag>",
      source: "https://github.com/cbg-ethz/shorah",
    },
    prepare: "samtools faidx {ref}",
    command: "shorah shotgun -t {threads} -b {in} -f {ref} -a 0.1 -w 201 -of vcf",
    outputFiles: { vcf: "snv/SNVs_0.010000_final.vcf" },
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/cbg-ethz/shorah",
    citation: "Zagordi O. et al. (2011) ShoRAH: estimating the genetic diversity of a mixed sample from next-generation sequencing data. BMC Bioinformatics 12:119.",
    popularity: 44,
  },
  {
    id: "wtdbg2",
    name: "wtdbg2",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Very fast assembler for long reads.",
    description:
      "wtdbg2 (Redbean) assembles Nanopore or PacBio reads much faster than most assemblers, then builds the consensus. The command here suits genomes under 1 billion bases. Give the size of the genome when you have more than 50 times its length in reads: only the longest are then used.",
    inputs: ["fastq", "fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda wtdbg",
      docker: "docker pull quay.io/biocontainers/wtdbg:<tag>",
      source: "https://github.com/ruanjue/wtdbg2",
    },
    command: "wtdbg2 -t {threads} {set.genomeSize}{set.longReads} -i {in} -f -o wtdbg2_out && wtpoa-cns -t {threads} -i wtdbg2_out.ctg.lay.gz -f -o {out}",
    settings: [{ setting: LONG_READS, text: { "nanopore-r9": "-p 0 -k 15 -A -S 2 -s 0.05 -L 5000", "nanopore-r10": "-p 0 -k 15 -A -S 2 -s 0.05 -L 5000", hifi: "-x ccs" } }, { setting: GENOME_SIZE, text: "-g {value} " }],
    license: "GPL-3.0",
    language: "C",
    homepage: "https://github.com/ruanjue/wtdbg2",
    citation: "Ruan J. & Li H. (2020) Fast and accurate long-read assembly with wtdbg2. Nature Methods 17:155-158.",
    popularity: 56,
  },
  {
    id: "shasta",
    name: "Shasta",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Fast assembler for Nanopore reads.",
    description:
      "Shasta assembles Nanopore reads entirely in memory, which makes it quick. It ignores reads shorter than 10 000 bases. Its settings follow the kind of reads you choose: settings meant for another chemistry can give an empty assembly. Its result is already polished, so Racon after it changes little.",
    inputs: ["fastq", "fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda shasta",
      docker: "docker pull quay.io/biocontainers/shasta:<tag>",
      source: "https://github.com/paoloshasta/shasta",
    },
    command: "rm -rf shasta_out && shasta --threads {threads} --config {set.longReads} --input {in} --assemblyDirectory shasta_out",
    outputFiles: { fasta: "shasta_out/Assembly.fasta" },
    settings: [{ setting: LONG_READS, text: { "nanopore-r9": "Nanopore-Oct2021", "nanopore-r10": "Nanopore-R10-Fast-Nov2022", hifi: "HiFi-Oct2021" } }],
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/paoloshasta/shasta",
    citation: "Shafin K. et al. (2020) Nanopore sequencing and the Shasta toolkit enable efficient de novo assembly of eleven human genomes. Nature Biotechnology 38:1044-1053.",
    popularity: 52,
  },
  {
    id: "racon",
    name: "Racon",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Corrects a draft genome with the long reads.",
    description:
      "Racon corrects the errors of an assembly made from long reads, by aligning the reads on it and voting at each position. Place it after an assembler such as wtdbg2 or Shasta, and give the same reads as second file.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    extraInputs: [{ label: "Long reads", formats: ["fastq"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda racon minimap2",
      docker: "docker pull quay.io/biocontainers/racon:<tag>",
      source: "https://github.com/lbcb-sci/racon",
    },
    command: "minimap2 -t {threads} -x {set.longReads} {in} {ref} > racon_overlaps.paf && racon -t {threads} {ref} racon_overlaps.paf {in} > {out}",
    settings: [{ setting: LONG_READS, text: { "nanopore-r9": "map-ont", "nanopore-r10": "lr:hq", hifi: "map-hifi" } }],
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/lbcb-sci/racon",
    citation: "Vaser R. et al. (2017) Fast and accurate de novo genome assembly from long uncorrected reads. Genome Research 27(5):737-746.",
    popularity: 60,
  },
  {
    id: "quickmerge",
    name: "quickmerge",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Joins two assemblies of the same genome into a better one.",
    description:
      "quickmerge compares two assemblies of the same genome and uses the second one to join the pieces of the first one.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    extraInputs: [{ label: "Second assembly", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda quickmerge",
      docker: "docker pull quay.io/biocontainers/quickmerge:<tag>",
      source: "https://github.com/mahulchak/quickmerge",
    },
    command: "merge_wrapper.py -pre quickmerge_out {in} {ref}",
    outputFiles: { fasta: "merged_quickmerge_out.fasta" },
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/mahulchak/quickmerge",
    citation: "Chakraborty M. et al. (2016) Contiguous and accurate de novo assembly of metazoan genomes with modest long read coverage. Nucleic Acids Research 44(19):e147.",
    popularity: 42,
  },
  {
    id: "khmer",
    name: "khmer",
    dataTypes: ["DNA", "RNA", "Metagenomics"],
    category: "Read trimming",
    summary: "Removes sequencing errors by looking at rare k-mers.",
    description:
      "khmer cuts reads where they contain k-mers (short words of 20 bases) that are too rare to be real in a region read many times. This lowers the memory needed by an assembler. Regions with little coverage are left as they are. With two files, the names of the reads are cut at the first space, so that the pairs can be matched.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda khmer",
      docker: "docker pull quay.io/biocontainers/khmer:<tag>",
      source: "https://github.com/dib-lab/khmer",
    },
    command: "trim-low-abund.py -M 2e9 -k 20 -C 3 -Z 18 -V -o {out} {in}",
    pairedCommand: "awk 'NR % 4 == 1 { sub(/ .*/, \"\") } 1' {in1} > khmer_in_1.fastq && awk 'NR % 4 == 1 { sub(/ .*/, \"\") } 1' {in2} > khmer_in_2.fastq && interleave-reads.py --force -o khmer_mixed.fastq khmer_in_1.fastq khmer_in_2.fastq && trim-low-abund.py -M 2e9 -k 20 -C 3 -Z 18 -V -o khmer_trimmed.fastq khmer_mixed.fastq && split-paired-reads.py --force -0 khmer_orphans.fastq -1 {out1} -2 {out2} khmer_trimmed.fastq",
    license: "BSD-3-Clause",
    language: "Python",
    homepage: "https://github.com/dib-lab/khmer",
    citation: "Crusoe M.R. et al. (2015) The khmer software package: enabling efficient nucleotide sequence analysis. F1000Research 4:900.",
    popularity: 48,
  },
  {
    id: "shark",
    name: "Shark",
    dataTypes: ["RNA"],
    category: "Read trimming",
    summary: "Keeps only the RNA reads that come from chosen genes.",
    description:
      "Shark selects, without alignment, the reads that come from a list of genes. The next steps, such as an alignment or an assembly, are then much faster when only a few genes matter.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    extraInputs: [{ label: "Sequences of the genes", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda shark",
      docker: "docker pull quay.io/biocontainers/shark:<tag>",
      source: "https://github.com/AlgoLab/shark",
    },
    command: "shark -t {threads} -r {ref} -1 {in} -o {out} > shark_genes.tsv",
    pairedCommand: "shark -t {threads} -r {ref} -1 {in1} -2 {in2} -o {out1} -p {out2} > shark_genes.tsv",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/AlgoLab/shark",
    citation: "Denti L. et al. (2021) Shark: fishing relevant reads in an RNA-Seq sample. Bioinformatics 37(4):464-472.",
    popularity: 35,
  },
  {
    id: "kaiju",
    name: "Kaiju",
    dataTypes: ["Metagenomics"],
    category: "Taxonomic profiling",
    summary: "Assigns reads to species by comparing them as proteins.",
    description:
      "Kaiju translates the reads and compares them with known proteins, which finds distant relatives that a DNA comparison would miss. It writes the share of reads of each species. A database of your own is a folder with nodes.dmp, names.dmp and one .fmi file.",
    inputs: ["fastq", "fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda \\\"kaiju>=1.10\\\"",
      docker: "docker pull quay.io/biocontainers/kaiju:<tag>",
      source: "https://github.com/bioinformatics-centre/kaiju",
    },
    prepare: "{set.kaijuDatabase}",
    settings: [KAIJU_DATABASE],
    command: "kaiju -z {threads} -t {shared}kaiju_db/nodes.dmp -f {shared}kaiju_db/*.fmi -i {in} -o kaiju.out && kaiju2table -t {shared}kaiju_db/nodes.dmp -n {shared}kaiju_db/names.dmp -r species -o {out} kaiju.out",
    pairedCommand: "kaiju -z {threads} -t {shared}kaiju_db/nodes.dmp -f {shared}kaiju_db/*.fmi -i {in1} -j {in2} -o kaiju.out && kaiju2table -t {shared}kaiju_db/nodes.dmp -n {shared}kaiju_db/names.dmp -r species -o {out} kaiju.out",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/bioinformatics-centre/kaiju",
    citation: "Menzel P. et al. (2016) Fast and sensitive taxonomic classification for metagenomics with Kaiju. Nature Communications 7:11257.",
    popularity: 64,
  },
  {
    id: "focus",
    name: "FOCUS",
    dataTypes: ["Metagenomics"],
    category: "Taxonomic profiling",
    summary: "Quick overview of the organisms in a metagenome.",
    description:
      "FOCUS estimates which organisms make up a sample from the frequency of short words in all its reads, in seconds. It gives an overview, not an assignment of each read. Its database (db.zip) is downloaded separately and extracted in a folder named focus_db.",
    inputs: ["fastq", "fasta"],
    outputs: ["tsv"],
    extraInputs: [{ label: "FOCUS database", formats: [] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda focus \"jellyfish>=2\"",
      docker: "docker pull quay.io/biocontainers/focus:<tag>",
      source: "https://github.com/metageni/FOCUS",
    },
    command: "mkdir -p focus_in && cp {in} focus_in/ && focus -t {threads} -b {shared}focus_db -q focus_in -o focus_out && tr ',' '\\t' < focus_out/output_All_levels.csv > {out}",
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://github.com/metageni/FOCUS",
    citation: "Silva G.G.Z. et al. (2014) FOCUS: an alignment-free model to identify organisms in metagenomes using non-negative least squares. PeerJ 2:e425.",
    popularity: 38,
  },
  {
    id: "clustalw_biolib",
    name: "ClustalW",
    dataTypes: ["Proteins", "DNA"],
    category: "Multiple alignment",
    summary: "The classic multiple alignment program.",
    description:
      "ClustalW aligns protein or DNA sequences step by step, following a guide tree. It is kept for comparison with older studies: Clustal Omega and MAFFT are more accurate and faster on many sequences.",
    inputs: ["fasta"],
    outputs: ["msa"],
    install: {
      conda: "conda install -c conda-forge -c bioconda clustalw",
      docker: "docker pull quay.io/biocontainers/clustalw:<tag>",
      source: "http://www.clustal.org/clustal2/",
    },
    command: "clustalw2 -INFILE={in} -OUTPUT=FASTA -OUTFILE={out}",
    license: "LGPL-3.0",
    language: "C++",
    homepage: "http://www.clustal.org/clustal2/",
    citation: "Larkin M.A. et al. (2007) Clustal W and Clustal X version 2.0. Bioinformatics 23(21):2947-2948.",
    popularity: 60,
  },
  {
    id: "locarna",
    name: "LocARNA",
    dataTypes: ["RNA"],
    category: "Multiple alignment",
    summary: "Aligns RNA sequences by their folded structure.",
    description:
      "LocARNA aligns RNA sequences and predicts their shared folding at the same time. It suits families of small RNAs, such as tRNAs, whose structure is better preserved than their sequence.",
    inputs: ["fasta"],
    outputs: ["msa"],
    install: {
      conda: "conda install -c conda-forge -c bioconda \\\"locarna>=2\\\"",
      docker: "docker pull quay.io/biocontainers/locarna:<tag>",
      source: "https://github.com/s-will/LocARNA",
    },
    command: "mlocarna --threads {threads} --stockholm --tgtdir locarna_out {in} > locarna.log && awk '!/^#|^$|^\\/\\//{ if (!($1 in s)) n[++k] = $1; s[$1] = s[$1] $2 } END { for (i = 1; i <= k; i++) print \">\" n[i] \"\\n\" s[n[i]] }' locarna_out/results/result.stk > {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/s-will/LocARNA",
    citation: "Will S. et al. (2012) LocARNA-P: accurate boundary prediction and improved detection of structural RNAs. RNA 18(5):900-914.",
    popularity: 48,
  },
  {
    id: "intarna",
    name: "IntaRNA",
    dataTypes: ["RNA"],
    category: "RNA interactions",
    summary: "Predicts where a small RNA binds its target RNAs.",
    description:
      "IntaRNA predicts the interactions between two RNAs, for example a bacterial small RNA and the genes it controls, taking into account how each RNA folds. It writes a table with the best interaction of each pair, the lowest energies being the strongest.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Target RNAs", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda \\\"intarna>=3\\\"",
      docker: "docker pull quay.io/biocontainers/intarna:<tag>",
      source: "https://github.com/BackofenLab/IntaRNA",
    },
    command: "IntaRNA --threads {threads} -q {in} -t {ref} --outMode C --outSep '\\t' --outCsvCols id1,start1,end1,id2,start2,end2,subseqDP,hybridDP,E --outCsvSort E --out {out}",
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/BackofenLab/IntaRNA",
    citation: "Mann M. et al. (2017) IntaRNA 2.0: enhanced and customizable prediction of RNA-RNA interactions. Nucleic Acids Research 45(W1):W435-W439.",
    popularity: 50,
  },
  {
    id: "ancseq",
    name: "ancseq",
    dataTypes: ["Proteins"],
    category: "Phylogenetics",
    summary: "Rebuilds the sequences of the ancestors.",
    description:
      "ancseq builds a tree from aligned protein sequences with IQ-TREE, then estimates the sequence of each ancestor, including the insertions and deletions.",
    inputs: ["msa"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda ancseq",
      docker: "docker pull quay.io/biocontainers/ancseq:<tag>",
      source: "https://github.com/YuSugihara/ancseq",
    },
    command: "rm -rf ancseq_out && ancseq -t {threads} -m AA -s {in} -o ancseq_out",
    outputFiles: { fasta: "ancseq_out/30_result/ancestral_state_result.fasta" },
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://github.com/YuSugihara/ancseq",
    citation: "Sugihara Y. et al. (2025) Helper NLR immune protein NRC3 evolved to evade inhibition by a cyst nematode virulence effector. PLOS Genetics 21(4):e1011653.",
    popularity: 30,
  },
  {
    id: "pathotypr",
    name: "pathotypr",
    dataTypes: ["DNA"],
    category: "Genotyping",
    summary: "Tells the lineage of a pathogen from a list of known markers.",
    description:
      "pathotypr looks for known marker positions directly in the reads, without alignment, and tells which lineage they point to. You provide the genome and a table of markers: position, reference base, other base, then the lineage names.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    extraInputs: [REF, { label: "Table of markers", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda pathotypr",
      docker: "docker pull quay.io/biocontainers/pathotypr:<tag>",
      source: "https://github.com/PathoGenOmics-Lab/pathotypr",
    },
    command: "pathotypr split-fastq -t {threads} -r {ref} -m {annot} -i {in}",
    pairedCommand: "pathotypr split-fastq -t {threads} -r {ref} -m {annot} --paired -i {in1} -i {in2}",
    outputFiles: { tsv: "split_summary.tsv" },
    license: "AGPL-3.0",
    language: "Rust",
    homepage: "https://github.com/PathoGenOmics-Lab/pathotypr",
    citation: "Ruiz-Rodriguez P. et al. (2026) Pathotypr: harmonised MTBC lineage assignment and resistance-associated variant detection for genomic surveillance. Preprint, doi:10.64898/2026.03.24.714002.",
    popularity: 28,
  },
  {
    id: "macsyfinder",
    name: "MacSyFinder",
    dataTypes: ["Proteins"],
    category: "Genome annotation",
    summary: "Finds secretion systems and other protein machines.",
    description:
      "MacSyFinder looks for groups of genes that work together, such as the systems bacteria use to inject proteins into other cells. The command here uses the TXSScan models of secretion systems, and expects the proteins of a complete genome in the order of the genes.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda macsyfinder python=3.12",
      docker: "docker pull quay.io/biocontainers/macsyfinder:<tag>",
      source: "https://github.com/gem-pasteur/macsyfinder",
    },
    prepare: "msf_data install --target macsy_models TXSScan",
    command: "rm -rf macsyfinder_out && macsyfinder -w {threads} --db-type ordered_replicon --models-dir {shared}macsy_models --models TXSScan all --sequence-db {in} -o macsyfinder_out",
    outputFiles: { tsv: "macsyfinder_out/best_solution.tsv" },
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://github.com/gem-pasteur/macsyfinder",
    citation: "Néron B. et al. (2023) MacSyFinder v2: improved modelling and search engine to identify molecular systems in genomes. Peer Community Journal 3:e28.",
    popularity: 46,
  },
  {
    id: "effectivet3",
    name: "EffectiveT3",
    dataTypes: ["Proteins"],
    category: "Genome annotation",
    summary: "Predicts proteins that bacteria inject into host cells.",
    description:
      "EffectiveT3 recognises, from the start of each protein, those likely to leave a bacterium through a type III secretion system. It only makes sense for bacteria that have such a system. The name of each protein is cut at the first space, because the program stops at some characters. On the 4 452 proteins of Salmonella LT2 the selective mode only recovered 4 of 18 known effectors, so read its answer as a lead, not as proof.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda effectivet3 openjdk",
      docker: "docker pull quay.io/biocontainers/effectivet3:<tag>",
      source: "http://www.effectivedb.org/method/effectivet3",
    },
    // The program only reads its models from ./module, so the folder is linked next to the data.
    command: "ln -sfn $(dirname $(command -v effectivet3))/../share/effectivet3-*/module module && awk '{ print $1 }' {in} > effectivet3_in.fasta && effectivet3 -f effectivet3_in.fasta -m TTSS_STD-2.0.2.jar -t selective -o effectivet3_out.csv -q && tr ';' '\\t' < effectivet3_out.csv > {out}",
    license: "Apache-2.0",
    language: "Java",
    homepage: "http://www.effectivedb.org/method/effectivet3",
    citation: "Arnold R. et al. (2009) Sequence-based prediction of type III secreted proteins. PLoS Pathogens 5(4):e1000376.",
    popularity: 30,
  },
  {
    id: "bioprofilekit",
    name: "BioProfileKit",
    dataTypes: ["DNA", "RNA", "Proteins"],
    category: "Quality control",
    summary: "Checks a table before you analyse it.",
    description:
      "BioProfileKit reads a table of results and writes a report on each column: missing values, duplicates, distributions and correlations.",
    inputs: ["tsv"],
    outputs: ["html"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda bioprofilekit",
      docker: "docker pull quay.io/biocontainers/bioprofilekit:<tag>",
      source: "https://github.com/BioWarlock/BioProfileKit",
    },
    command: "bioprofilekit -i {in}",
    outputFiles: { html: "*_renders/index.html" },
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/BioWarlock/BioProfileKit",
    popularity: 25,
  },
  {
    id: "purge_dups",
    name: "purge_dups",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Removes the duplicated copies of a region from an assembly.",
    description:
      "An assembly of a heterozygous genome often keeps both copies of a region as two separate contigs. purge_dups maps the reads back to the assembly, reads the coverage, and removes the contigs whose coverage says they are a second copy. The command here runs the whole chain, from the coverage to the cleaned assembly.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    extraInputs: [{ label: "Long reads used for the assembly", formats: ["fastq", "fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda purge_dups minimap2",
      docker: "docker pull quay.io/biocontainers/purge_dups:<tag>",
      source: "https://github.com/dfguan/purge_dups",
    },
    command:
      "minimap2 -t {threads} -x {set.longReads} {in} {ref} > purge_dups_reads.paf && pbcstat purge_dups_reads.paf && calcuts PB.stat > purge_dups_cutoffs && split_fa {in} > purge_dups_split.fasta && minimap2 -t {threads} -xasm5 -DP purge_dups_split.fasta purge_dups_split.fasta > purge_dups_self.paf && purge_dups -2 -T purge_dups_cutoffs -c PB.base.cov purge_dups_self.paf > purge_dups_dups.bed && get_seqs -e -p purge_dups_out purge_dups_dups.bed {in}",
    outputFiles: { fasta: "purge_dups_out.purged.fa" },
    settings: [{ setting: LONG_READS, text: { "nanopore-r9": "map-ont", "nanopore-r10": "lr:hq", hifi: "map-hifi" } }],
    license: "MIT",
    language: "C",
    homepage: "https://github.com/dfguan/purge_dups",
    citation: "Guan D. et al. (2020) Identifying and removing haplotypic duplication in primary genome assemblies. Bioinformatics 36(9):2896-2898.",
    popularity: 70,
  },
  {
    id: "redundans",
    name: "Redundans",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Reduces, scaffolds and closes the gaps of an assembly with short reads.",
    description:
      "Redundans takes an assembly and the reads it came from, removes the contigs that are a second copy of another, joins the rest into scaffolds and closes the gaps between them. It was written for heterozygous genomes, where an assembler often keeps both copies.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    extraInputs: [{ label: "Reads used for the assembly", formats: ["fastq"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda redundans",
      docker: "docker pull quay.io/biocontainers/redundans:<tag>",
      source: "https://github.com/Gabaldonlab/redundans",
    },
    command: "rm -rf redundans_out && redundans.py -t {threads} -f {in} -i {ref} -o redundans_out",
    outputFiles: { fasta: "redundans_out/scaffolds.filled.fa" },
    license: "GPL-3.0-or-later",
    language: "Python",
    homepage: "https://github.com/Gabaldonlab/redundans",
    citation: "Pryszcz L.P. and Gabaldón T. (2016) Redundans: an assembly pipeline for highly heterozygous genomes. Nucleic Acids Research 44(12):e113.",
    popularity: 62,
  },
  {
    id: "metaplatanus",
    name: "MetaPlatanus",
    dataTypes: ["Metagenomics"],
    category: "Genome assembly",
    summary: "Assembles a metagenome and sorts the contigs by species.",
    description:
      "MetaPlatanus assembles short reads from a microbial community, then groups the contigs by their coverage and composition, which separates the species. Long reads can be given as well. The command here allows it 8 GB for counting k-mers; a rich community needs more. With a single sample it puts every contig in one group, because it separates species by comparing their coverage between samples.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda metaplatanus",
      docker: "docker pull quay.io/biocontainers/metaplatanus:<tag>",
      source: "https://github.com/rkajitani/MetaPlatanus",
    },
    command: "metaplatanus -t {threads} -m 8 -o metaplatanus_out -overwrite -IP1 {in}",
    pairedCommand: "metaplatanus -t {threads} -m 8 -o metaplatanus_out -overwrite -IP1 {in1} {in2}",
    outputFiles: { fasta: "metaplatanus_out_result/metaplatanus_out_final.fa" },
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/rkajitani/MetaPlatanus",
    citation: "Kajitani R. et al. (2021) MetaPlatanus: a metagenome assembler that combines long-range sequence links and species-specific features. Nucleic Acids Research 49(22):e130.",
    popularity: 55,
  },
  {
    id: "proteinortho",
    name: "Proteinortho",
    dataTypes: ["Proteins"],
    category: "Comparative genomics",
    summary: "Finds the genes shared by several species.",
    description:
      "Proteinortho compares the proteins of several species with each other and groups those that descend from the same ancestral gene. It reads the samples of the pipeline, one protein file per species, and writes one line per group with the protein of each species. The stop marks at the end of predicted proteins are removed first, because the program refuses any character that is not an amino acid.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda proteinortho",
      docker: "docker pull quay.io/biocontainers/proteinortho:<tag>",
      source: "https://gitlab.com/paulklemm_PHD/proteinortho",
    },
    command:
      "rm -rf proteinortho_in && mkdir proteinortho_in && for f in $(tail -n +2 {in} | cut -f3); do sed -E '/^>/! s/[^A-Za-z]//g' \"$f\" > \"proteinortho_in/$(basename \"$f\")\"; done && proteinortho -cpus={threads} -project=proteinortho_out proteinortho_in/* && cp proteinortho_out.proteinortho.tsv {out}",
    license: "GPL-3.0-only",
    language: "C++",
    homepage: "https://gitlab.com/paulklemm_PHD/proteinortho",
    citation: "Lechner M. et al. (2011) Proteinortho: detection of (co-)orthologs in large-scale analysis. BMC Bioinformatics 12:124.",
    popularity: 72,
  },
  {
    id: "mashtree",
    name: "Mashtree",
    dataTypes: ["DNA"],
    category: "Phylogenetics",
    summary: "Builds a tree from whole genomes, without aligning them.",
    description:
      "Mashtree sketches each genome with Mash, measures the distance between every pair of sketches and joins them into a tree. It reads the samples of the pipeline, one genome or one read set per sample. It is quick enough for hundreds of genomes, and meant for a first look rather than for a published phylogeny.",
    inputs: ["fasta", "fastq"],
    outputs: ["newick"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda mashtree",
      docker: "docker pull quay.io/biocontainers/mashtree:<tag>",
      source: "https://github.com/lskatz/mashtree",
    },
    command: "mashtree --numcpus {threads} $(tail -n +2 {in} | cut -f3) > {out}",
    license: "GPL-3.0-or-later",
    language: "Perl",
    homepage: "https://github.com/lskatz/mashtree",
    citation: "Katz L.S. et al. (2019) Mashtree: a rapid comparison of whole genome sequence files. Journal of Open Source Software 4(44):1762.",
    popularity: 60,
  },
  {
    id: "visor",
    name: "VISOR",
    dataTypes: ["DNA"],
    category: "Simulation",
    summary: "Plants known variants in a genome and simulates reads from it.",
    description:
      "VISOR writes a copy of a genome carrying the variants listed in a BED file, from a single base to a large rearrangement, and can then simulate short or long reads from that copy. It is the usual way to make a data set whose right answer is known, to measure what a variant caller finds.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    extraInputs: [{ label: "Variants to plant (BED: start, end, type, info, share)", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda visor",
      docker: "docker pull quay.io/biocontainers/visor:<tag>",
      source: "https://github.com/davidebolo1993/VISOR",
    },
    command: "rm -rf visor_out && VISOR HACk -g {in} -b {annot} -o visor_out",
    outputFiles: { fasta: "visor_out/h1.fa" },
    license: "LGPL-3.0",
    language: "Python",
    homepage: "https://github.com/davidebolo1993/VISOR",
    citation: "Bolognini D. et al. (2020) VISOR: a versatile haplotype-aware structural variant simulator for short- and long-read sequencing. Bioinformatics 36(4):1267-1269.",
    popularity: 48,
  },
  {
    id: "rsubread",
    name: "Rsubread",
    dataTypes: ["RNA"],
    category: "Quantification",
    summary: "Counts the reads of each gene, inside R.",
    description:
      "Rsubread holds the aligner and the counter of the Subread suite as an R package. The step here counts, for one sample, how many reads fall on each gene of the annotation, as featureCounts does on the command line. It is the usual way to stay inside R for the whole analysis, up to DESeq2.",
    inputs: ["bam"],
    outputs: ["expression-matrix"],
    extraInputs: [{ label: "Annotation of the genes", formats: ["gtf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-rsubread samtools",
      source: "https://bioconductor.org/packages/Rsubread/",
    },
    command: "Rscript run_rsubread.R {in} {annot} {out} {set.strand}",
    script: { name: "run_rsubread.R", code: RSUBREAD_SCRIPT },
    settings: [{ setting: STRAND, text: { none: "0", forward: "1", reverse: "2" } }],
    license: "GPL-3.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/Rsubread/",
    citation: "Liao Y. et al. (2019) The R package Rsubread is easier, faster, cheaper and better for alignment and quantification of RNA sequencing reads. Nucleic Acids Research 47(8):e47.",
    popularity: 80,
  },
  {
    id: "msa",
    name: "msa",
    dataTypes: ["Proteins", "DNA"],
    category: "Multiple alignment",
    summary: "Aligns sequences inside R, with Clustal Omega.",
    description:
      "The msa package carries ClustalW, Clustal Omega and MUSCLE as an R package, so that an alignment can be built without leaving R. The step here uses Clustal Omega, and writes the alignment as a FASTA file whose sequences all have the same length.",
    inputs: ["fasta"],
    outputs: ["msa"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-msa",
      source: "https://bioconductor.org/packages/msa/",
    },
    command: "Rscript run_msa.R {in} {out}",
    script: { name: "run_msa.R", code: MSA_SCRIPT },
    license: "GPL-2.0-or-later",
    language: "R",
    homepage: "https://bioconductor.org/packages/msa/",
    citation: "Bodenhofer U. et al. (2015) msa: an R package for multiple sequence alignment. Bioinformatics 31(24):3997-3999.",
    popularity: 66,
  },
  {
    id: "greylistchip",
    name: "GreyListChIP",
    dataTypes: ["DNA"],
    category: "Peak calling",
    summary: "Lists the regions where reads pile up in a control sample.",
    description:
      "In a ChIP experiment, some regions gather reads whatever the antibody, and a peak caller reports them as peaks. GreyListChIP reads a control sample, fits the usual number of reads per window and keeps the windows far above it. The result is a BED file of regions to leave out of the peaks.",
    inputs: ["bam"],
    outputs: ["bed"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-greylistchip bioconductor-rtracklayer",
      source: "https://bioconductor.org/packages/GreyListChIP/",
    },
    command: "Rscript run_greylistchip.R {in} {out}",
    script: { name: "run_greylistchip.R", code: GREYLIST_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/GreyListChIP/",
    citation: "Brown G.D. (2015) GreyListChIP: grey lists — mask artefact regions based on ChIP inputs. Bioconductor package.",
    popularity: 58,
  },
  {
    id: "remag",
    name: "REMAG",
    dataTypes: ["Metagenomics"],
    category: "Taxonomic profiling",
    summary: "Separates the eukaryotic genomes of a metagenome from the bacterial ones.",
    description:
      "Most binning tools were written for bacteria and leave the eukaryotes of a sample mixed with them. REMAG learns, from the composition of the contigs and from their coverage, which ones belong to a eukaryote, and groups them into genomes. It takes the contigs and the reads mapped back onto them.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reads mapped on the contigs", formats: ["bam"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda remag",
      docker: "docker pull quay.io/biocontainers/remag:<tag>",
      source: "https://github.com/danielzmbp/remag",
    },
    command: "rm -rf remag_out && remag {in} -c {ref} -o remag_out --threads {threads} && cp remag_out/bins.csv {out}",
    outputFiles: { tsv: "remag_out/bins.csv" },
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/danielzmbp/remag",
    citation: "Gómez-Pérez D. (2025) REMAG: recovery of eukaryotic metagenome-assembled genomes with contrastive learning. Software, https://github.com/danielzmbp/remag.",
    popularity: 40,
  },
  {
    id: "breseq_bam2aln",
    name: "breseq bam2aln",
    dataTypes: ["DNA"],
    category: "Alignment processing",
    summary: "Shows the reads aligned on a region, base by base.",
    description:
      "bam2aln, from the breseq suite, draws the reads that cover a region of the genome, one under the other, in a web page. It is the way to check a variant with your own eyes: a real one is carried by many reads, on both strands and at different places of the reads. Give the region in the settings of the step. The page shows up to 100 reads.",
    inputs: ["bam"],
    outputs: ["html"],
    extraInputs: [REF],
    install: {
      conda: "conda install -c conda-forge -c bioconda breseq",
      docker: "docker pull quay.io/biocontainers/breseq:<tag>",
      source: "https://github.com/barricklab/breseq",
    },
    command: "samtools index {in} && samtools faidx {ref} && breseq bam2aln -b {in} -f {ref} -r '{set.region}' -o {out}",
    reportOnly: true,
    settings: [{ setting: REGION, text: "{value}" }],
    license: "GPL-2.0-or-later",
    language: "C++",
    homepage: "https://barricklab.org/breseq",
    citation: "Deatherage D.E., Barrick J.E. (2014) Identification of mutations in laboratory-evolved microbes from next-generation sequencing data using breseq. Methods in Molecular Biology 1151:165-188.",
    popularity: 30,
  },
  {
    id: "breseq_bam2cov",
    name: "breseq bam2cov",
    dataTypes: ["DNA"],
    category: "Alignment processing",
    summary: "Writes the depth of coverage along a genome.",
    description:
      "bam2cov, from the breseq suite, reads an alignment and writes how many reads cover each position of the reference, as a table. It is the quick way to see whether a region is missing from a sample or present in several copies. The table holds one line every few thousand bases, with the name of the sequence in the first column.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda breseq",
      docker: "docker pull quay.io/biocontainers/breseq:<tag>",
      source: "https://github.com/barricklab/breseq",
    },
    command: "rm -rf breseq_cov && mkdir breseq_cov && breseq bam2cov -b {in} -f {ref} -t -o breseq_cov && awk 'FNR == 1 { name = FILENAME; sub(/.*\\//, \"\", name); sub(/[.]tab$/, \"\", name); if (NR == 1) print \"sequence\\t\" $0; next } { print name \"\\t\" $0 }' breseq_cov/*.tab > {out}",
    license: "GPL-2.0-or-later",
    language: "C++",
    homepage: "https://barricklab.org/breseq",
    citation: "Deatherage D.E. and Barrick J.E. (2014) Identification of mutations in laboratory-evolved microbes from next-generation sequencing data using breseq. Methods in Molecular Biology 1151:165-188.",
    popularity: 54,
  },
  {
    id: "rbowtie",
    name: "Rbowtie",
    dataTypes: ["DNA"],
    category: "Read alignment",
    summary: "The bowtie aligner as an R package.",
    description:
      "Rbowtie carries bowtie, and the SpliceMap aligner, inside an R package, so that reads can be aligned without leaving R. bowtie places a read only where it matches end to end, without gaps, which suits short reads; for reads of two hundred bases or more, an aligner that allows gaps finds more.",
    inputs: ["fastq"],
    outputs: ["sam"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-rbowtie",
      source: "https://bioconductor.org/packages/Rbowtie/",
    },
    command: "Rscript run_rbowtie.R {in} {ref} {out}",
    script: { name: "run_rbowtie.R", code: RBOWTIE_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/Rbowtie/",
    citation: "Langmead B. et al. (2009) Ultrafast and memory-efficient alignment of short DNA sequences to the human genome. Genome Biology 10:R25.",
    popularity: 57,
  },
  {
    id: "centrifuger",
    name: "Centrifuger",
    dataTypes: ["Metagenomics", "DNA"],
    category: "Taxonomic profiling",
    summary: "Names the species of every read, from a compressed index of genomes.",
    description:
      "Centrifuger gives each read the species whose genome it matches, as Centrifuge did, with an index that holds whole genomes in little memory. It needs that index beside the data, in a folder named centrifuger_index: either one built from a set of genomes and a taxonomy with centrifuger-build, or one of the ready-made indexes of the project. The step writes the summary table of the report, with one line per taxon.",
    inputs: ["fastq", "fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda centrifuger",
      docker: "docker pull quay.io/biocontainers/centrifuger:<tag>",
      source: "https://github.com/mourisl/centrifuger",
    },
    command:
      "centrifuger -x {shared}centrifuger_index -t {threads} -u {in} > centrifuger.tsv && centrifuger-kreport -x {shared}centrifuger_index centrifuger.tsv > {out}",
    pairedCommand:
      "centrifuger -x {shared}centrifuger_index -t {threads} -1 {in1} -2 {in2} > centrifuger.tsv && centrifuger-kreport -x {shared}centrifuger_index centrifuger.tsv > {out}",
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/mourisl/centrifuger",
    citation: "Song L. and Langmead B. (2024) Centrifuger: lossless compression of microbial genomes for efficient and accurate metagenomic sequence classification. Genome Biology 25:106.",
    popularity: 64,
  },
  {
    id: "sourmash",
    name: "sourmash",
    dataTypes: ["DNA", "Metagenomics"],
    category: "Comparative genomics",
    summary: "Compares genomes or read sets by a sketch of their k-mers.",
    description:
      "sourmash keeps a small sample of the k-mers of a sequence set, its sketch, and compares sketches instead of sequences. Two genomes that share most of their k-mers come out close, whatever their size, and the comparison takes seconds. The step sketches every sample of the pipeline and writes the table of similarities between them, which can then be read as a distance matrix.",
    inputs: ["fasta", "fastq"],
    outputs: ["csv"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda sourmash",
      docker: "docker pull quay.io/biocontainers/sourmash:<tag>",
      source: "https://github.com/sourmash-bio/sourmash",
    },
    command:
      "rm -rf sourmash_sigs && mkdir sourmash_sigs && while IFS=$'\\t' read -r name condition file; do sourmash sketch dna -p k=31,scaled=1000 --name \"$name\" -o \"sourmash_sigs/$name.sig\" \"$file\"; done < <(tail -n +2 {in}) && sourmash compare sourmash_sigs/*.sig --csv {out}",
    license: "BSD-3-Clause",
    language: "Python",
    homepage: "https://sourmash.readthedocs.io/",
    citation: "Brown C.T. and Irber L. (2016) sourmash: a library for MinHash sketching of DNA. Journal of Open Source Software 1(5):27.",
    popularity: 78,
  },
  {
    id: "ggtree",
    name: "ggtree",
    dataTypes: ["DNA", "Proteins"],
    category: "Visualisation",
    summary: "Draws a phylogenetic tree as a figure.",
    description:
      "ggtree draws the tree that a phylogeny program wrote, with the name of each sequence at the end of its branch and a scale under it. It is the usual last step after IQ-TREE, FastTree or Mashtree, and the figure can be written as a PDF or an SVG for an article, or as a PNG for a report. Nothing reads the figure back, so the pipeline ends there.",
    inputs: ["newick"],
    outputs: ["pdf", "png", "svg"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-ggtree r-ape",
      source: "https://bioconductor.org/packages/ggtree/",
    },
    command: "Rscript run_ggtree.R {in} {out}",
    script: { name: "run_ggtree.R", code: GGTREE_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/ggtree/",
    citation: "Yu G. et al. (2017) ggtree: an R package for visualization and annotation of phylogenetic trees with their covariates and other associated data. Methods in Ecology and Evolution 8(1):28-36.",
    popularity: 82,
  },
  {
    id: "edger",
    name: "edgeR",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Finds the genes whose expression differs between conditions.",
    description:
      "edgeR tests, gene by gene, whether the counts of one condition differ from another, with a negative binomial model and a dispersion shared between genes, which is what makes an experiment of three samples per condition usable. It answers the same question as DESeq2, with a different way of handling the spread between replicates; running both and keeping what they agree on is common practice.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["tsv"],
    lists: "genes",
    comparesSamples: true,
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-edger",
      source: "https://bioconductor.org/packages/edgeR/",
    },
    command: "Rscript run_edger.R {in} {out}",
    script: { name: "run_edger.R", code: EDGER_SCRIPT },
    license: "GPL-2.0-or-later",
    language: "R",
    homepage: "https://bioconductor.org/packages/edgeR/",
    citation: "Robinson M.D. et al. (2010) edgeR: a Bioconductor package for differential expression analysis of digital gene expression data. Bioinformatics 26(1):139-140.",
    popularity: 92,
  },
  {
    id: "limma",
    name: "limma",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Fits a linear model per gene, with voom for read counts.",
    description:
      "limma was written for microarrays and fits, for each gene, a linear model of its level against the design of the experiment, borrowing strength between genes to judge what is real. With voom, which turns counts into values with a weight saying how precise each one is, the same machinery serves RNA-seq. It is the fastest of the three on a large experiment, and the one that takes the most complicated designs.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["tsv"],
    lists: "genes",
    comparesSamples: true,
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-limma bioconductor-edger",
      source: "https://bioconductor.org/packages/limma/",
    },
    command: "Rscript run_limma.R {in} {out}",
    script: { name: "run_limma.R", code: LIMMA_SCRIPT },
    license: "GPL-2.0-or-later",
    language: "R",
    homepage: "https://bioconductor.org/packages/limma/",
    citation: "Ritchie M.E. et al. (2015) limma powers differential expression analyses for RNA-sequencing and microarray studies. Nucleic Acids Research 43(7):e47.",
    popularity: 95,
  },
  {
    id: "pheatmap",
    name: "pheatmap",
    dataTypes: ["RNA"],
    category: "Visualisation",
    summary: "Draws the genes that vary the most as a heat map.",
    description:
      "pheatmap draws a table of numbers as a grid of colours, with the samples clustered by how alike they are. On gene expression it shows at a glance whether the samples of one condition group together, which is the first thing to check before reading any list of genes. The step takes the samples of the pipeline, keeps the fifty genes that vary the most, and centres each one on its own mean so that weakly and strongly expressed genes are drawn on the same scale.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["pdf", "png", "svg"],
    comparesSamples: true,
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge r-pheatmap",
      source: "https://cran.r-project.org/package=pheatmap",
    },
    command: "Rscript run_pheatmap.R {in} {out}",
    script: { name: "run_pheatmap.R", code: PHEATMAP_SCRIPT },
    license: "GPL-2.0",
    language: "R",
    homepage: "https://cran.r-project.org/package=pheatmap",
    citation: "Kolde R. (2019) pheatmap: pretty heatmaps. R package.",
    popularity: 85,
  },
  {
    id: "tximport",
    name: "tximport",
    dataTypes: ["RNA"],
    category: "Quantification",
    summary: "Adds up the transcripts of each gene, from Salmon or kallisto.",
    description:
      "Salmon and kallisto count transcripts, while most analyses are about genes. tximport adds up the transcripts of each gene and corrects for their length, which a plain sum does not do: a gene whose short transcript was used gets a different count from the same gene read through a long one. It needs a table saying which gene each transcript belongs to.",
    inputs: ["tsv"],
    outputs: ["expression-matrix"],
    extraInputs: [{ label: "Transcript to gene table (two columns, no header)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-tximport",
      source: "https://bioconductor.org/packages/tximport/",
    },
    command: "Rscript run_tximport.R {in} {annot} {out}",
    script: { name: "run_tximport.R", code: TXIMPORT_SCRIPT },
    license: "LGPL-2.1-or-later",
    language: "R",
    homepage: "https://bioconductor.org/packages/tximport/",
    citation: "Soneson C. et al. (2015) Differential analyses for RNA-seq: transcript-level estimates improve gene-level inferences. F1000Research 4:1521.",
    popularity: 88,
  },
  {
    id: "rots",
    name: "ROTS",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Finds the genes that change, with a test tuned on the data itself.",
    description:
      "ROTS redraws the samples many times and keeps the form of the test whose best genes come back most often. No setting has to be chosen, and the method makes few assumptions about the data, which is why it is also used on proteomics tables. The step here reads the counts of each sample, brings them to the same depth and compares the two conditions.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["tsv"],
    lists: "genes",
    comparesSamples: true,
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-rots bioconductor-edger",
      source: "https://bioconductor.org/packages/ROTS/",
    },
    command: "Rscript run_rots.R {in} {out}",
    script: { name: "run_rots.R", code: ROTS_SCRIPT },
    license: "GPL-2.0-or-later",
    language: "R",
    homepage: "https://bioconductor.org/packages/ROTS/",
    citation: "Suomi T. et al. (2017) ROTS: An R package for reproducibility-optimized statistical testing. PLoS Computational Biology 13(5):e1005562.",
    popularity: 62,
  },
  {
    id: "ebseq",
    name: "EBSeq",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Gives each gene the probability that its expression differs.",
    description:
      "EBSeq answers with a probability instead of a p-value: for each gene, how likely it is that the two conditions differ, given all the other genes. It was written for the counts of transcripts, whose uncertainty varies with the number of transcripts of the gene, and is the usual companion of RSEM. On simulated data it called more genes than DESeq2 or edgeR, with more false ones among them. In the result, padj is the probability that the gene does not change.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["tsv"],
    lists: "genes",
    comparesSamples: true,
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-ebseq",
      source: "https://bioconductor.org/packages/EBSeq/",
    },
    command: "Rscript run_ebseq.R {in} {out}",
    script: { name: "run_ebseq.R", code: EBSEQ_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/EBSeq/",
    citation: "Leng N. et al. (2013) EBSeq: an empirical Bayes hierarchical model for inference in RNA-seq experiments. Bioinformatics 29(8):1035-1043.",
    popularity: 70,
  },
  {
    id: "noiseq",
    name: "NOISeq",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Compares the change of each gene with the noise between replicates.",
    description:
      "NOISeq does not assume that the counts follow a given distribution: it measures how much genes vary between samples of the same condition, and keeps those whose change stands out from that noise. It is a useful second opinion when DESeq2 and edgeR disagree. In the result, padj is one minus the probability given by NOISeq.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["tsv"],
    lists: "genes",
    comparesSamples: true,
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-noiseq",
      source: "https://bioconductor.org/packages/NOISeq/",
    },
    command: "Rscript run_noiseq.R {in} {out}",
    script: { name: "run_noiseq.R", code: NOISEQ_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/NOISeq/",
    citation: "Tarazona S. et al. (2015) Data quality aware analysis of differential expression in RNA-seq with NOISeq R/Bioc package. Nucleic Acids Research 43(21):e140.",
    popularity: 68,
  },
  {
    id: "aldex2",
    name: "ALDEx2",
    dataTypes: ["RNA", "DNA"],
    category: "Differential expression",
    summary: "Compares counts that are shares of a whole, with very few false calls.",
    description:
      "A sequencing run gives a fixed number of reads, so when one gene or species goes up, the others seem to go down. ALDEx2 works on ratios to avoid that trap, and redraws the counts to include the noise of the counting itself. It is much used on microbiome tables. It is cautious: with three samples per condition it misses many real changes, but what it reports can be trusted.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["tsv"],
    lists: "genes",
    comparesSamples: true,
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-aldex2",
      source: "https://bioconductor.org/packages/ALDEx2/",
    },
    command: "Rscript run_aldex2.R {in} {out}",
    script: { name: "run_aldex2.R", code: ALDEX2_SCRIPT },
    license: "GPL-3.0-or-later",
    language: "R",
    homepage: "https://bioconductor.org/packages/ALDEx2/",
    citation: "Fernandes A.D. et al. (2014) Unifying the analysis of high-throughput sequencing datasets. Microbiome 2:15.",
    popularity: 72,
  },
  {
    id: "sva",
    name: "sva",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Finds hidden differences between samples, and corrects the test for them.",
    description:
      "Samples prepared on different days or by different people often differ for reasons that have nothing to do with the question. sva looks for such patterns without being told about them. The step here finds them, then tests the genes with edgeR while taking them into account. It needs enough samples to tell a hidden pattern from chance: four per condition is a minimum, and with fewer it usually changes nothing.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["tsv"],
    lists: "genes",
    comparesSamples: true,
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: 'conda install -c conda-forge -c bioconda "bioconductor-sva>=3.50" bioconductor-edger',
      source: "https://bioconductor.org/packages/sva/",
    },
    command: "Rscript run_sva.R {in} {out}",
    script: { name: "run_sva.R", code: SVA_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/sva/",
    citation: "Leek J.T. et al. (2012) The sva package for removing batch effects and other unwanted variation in high-throughput experiments. Bioinformatics 28(6):882-883.",
    popularity: 84,
  },
  {
    id: "consensusclusterplus",
    name: "ConsensusClusterPlus",
    dataTypes: ["RNA"],
    category: "Clustering",
    summary: "Groups the samples by expression, without looking at their condition.",
    description:
      "ConsensusClusterPlus groups the samples hundreds of times, each time on a part of them, and keeps the groups that come back. It was made to find subtypes in cohorts of tumours, and also shows whether the samples really split by condition, or by something else such as the day of the experiment. The table gives the group of each sample; the PDF shows how stable the groups are for each number of groups. It needs at least five samples in all.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["tsv", "pdf"],
    comparesSamples: true,
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-consensusclusterplus bioconductor-edger",
      source: "https://bioconductor.org/packages/ConsensusClusterPlus/",
    },
    command: "Rscript run_consensusclusterplus.R {in} {out}",
    script: { name: "run_consensusclusterplus.R", code: CONSENSUS_SCRIPT },
    license: "GPL-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/ConsensusClusterPlus/",
    citation: "Wilkerson M.D. and Hayes D.N. (2010) ConsensusClusterPlus: a class discovery tool with confidence assessments and item tracking. Bioinformatics 26(12):1572-1573.",
    popularity: 74,
  },
  {
    id: "complexheatmap",
    name: "ComplexHeatmap",
    dataTypes: ["RNA"],
    category: "Visualisation",
    summary: "Draws an annotated heat map, with the conditions side by side.",
    description:
      "ComplexHeatmap draws tables of numbers as grids of colours, with bands of annotation around them. The step here takes the fifty genes that vary the most between the samples, splits the samples by condition and groups those that look alike inside each one. The script is written next to the pipeline, so that other annotations can be added to it.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["pdf", "png", "svg"],
    comparesSamples: true,
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-complexheatmap bioconductor-edger",
      source: "https://bioconductor.org/packages/ComplexHeatmap/",
    },
    command: "Rscript run_complexheatmap.R {in} {out}",
    script: { name: "run_complexheatmap.R", code: COMPLEXHEATMAP_SCRIPT },
    license: "MIT",
    language: "R",
    homepage: "https://bioconductor.org/packages/ComplexHeatmap/",
    citation: "Gu Z. et al. (2016) Complex heatmaps reveal patterns and correlations in multidimensional genomic data. Bioinformatics 32(18):2847-2849.",
    popularity: 90,
  },
  {
    id: "bioconductor-pcatools",
    name: "PCAtools",
    dataTypes: ["RNA"],
    category: "Visualisation",
    summary: "Places the samples on a map where similar samples are close.",
    description:
      "A principal component analysis sums up thousands of genes in a few axes. Drawn on the first two, the samples of one condition should sit together; a sample far from its group, or groups that follow the day of the experiment, are problems to look at before testing any gene. The step draws the map, or writes the position of each sample on every axis as a table.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["pdf", "png", "svg", "tsv"],
    comparesSamples: true,
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-pcatools bioconductor-edger",
      source: "https://bioconductor.org/packages/PCAtools/",
    },
    command: "Rscript run_pcatools.R {in} {out}",
    script: { name: "run_pcatools.R", code: PCATOOLS_SCRIPT },
    license: "GPL-3.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/PCAtools/",
    citation: "Blighe K. and Lun A. (2019) PCAtools: everything Principal Components Analysis. Bioconductor package.",
    popularity: 80,
  },
  {
    id: "bioconductor-enhancedvolcano",
    name: "EnhancedVolcano",
    dataTypes: ["RNA"],
    category: "Visualisation",
    summary: "Draws the result of a differential expression test as a volcano plot.",
    description:
      "A volcano plot shows every gene of a comparison at once: how much it changes from left to right, how sure the test is from bottom to top. EnhancedVolcano colours the genes that pass both limits (an adjusted p-value under 0.05 and a change of at least two-fold, unless you set others) and names the ones it has room for. It reads the table written by DESeq2, edgeR, limma or the other tests of the catalog.",
    inputs: ["tsv"],
    outputs: ["pdf", "png", "svg"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-enhancedvolcano",
      source: "https://bioconductor.org/packages/EnhancedVolcano/",
    },
    command: "Rscript run_enhancedvolcano.R {in} {out} {set.maxP} {set.minFold}",
    script: { name: "run_enhancedvolcano.R", code: VOLCANO_SCRIPT },
    settings: [
      { setting: MAX_P, text: "{value}" },
      { setting: minFold("2", ""), text: "{value}" },
    ],
    license: "GPL-3.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/EnhancedVolcano/",
    citation: "Blighe K. et al. (2018) EnhancedVolcano: publication-ready volcano plots with enhanced colouring and labeling. Bioconductor package.",
    popularity: 86,
  },
  {
    id: "fgsea",
    name: "fgsea",
    dataTypes: ["RNA"],
    category: "Pathway analysis",
    summary: "Finds the pathways whose genes move together.",
    description:
      "A list of hundreds of genes is hard to read. fgsea ranks all the genes of a comparison, from the most clearly higher to the most clearly lower, and finds the sets of genes that gather at one end, even when no single gene of the set stands out. It reads the table written by DESeq2, edgeR or another test, and a file of gene sets in GMT format, which MSigDB, Reactome and WikiPathways offer for download. Both must use the same kind of gene names.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Gene sets", formats: ["gmt"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-fgsea",
      source: "https://bioconductor.org/packages/fgsea/",
    },
    command: "Rscript run_fgsea.R {in} {sets} {out}",
    script: { name: "run_fgsea.R", code: FGSEA_SCRIPT },
    license: "MIT",
    language: "R",
    homepage: "https://bioconductor.org/packages/fgsea/",
    citation: "Korotkevich G. et al. (2021) Fast gene set enrichment analysis. bioRxiv 060012.",
    popularity: 88,
  },
  {
    id: "clusterprofiler",
    name: "clusterProfiler",
    dataTypes: ["RNA"],
    category: "Pathway analysis",
    summary: "Finds the pathways that hold more changed genes than chance would give.",
    description:
      "clusterProfiler takes the genes that a test called different, and asks for each set of genes whether it holds more of them than expected, compared with all the genes that were tested. This is the over-representation test found in most articles. It needs a clear list of changed genes; when few genes pass the limit but many lean the same way, fgsea sees more. It reads the table written by DESeq2, edgeR or another test, and a file of gene sets in GMT format that uses the same kind of gene names.",
    inputs: ["tsv"],
    outputs: ["tsv", "pdf", "png", "svg"],
    extraInputs: [{ label: "Gene sets", formats: ["gmt"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-clusterprofiler",
      source: "https://bioconductor.org/packages/clusterProfiler/",
    },
    command: "Rscript run_clusterprofiler.R {in} {sets} {out} {set.maxP} {set.minFold}",
    script: { name: "run_clusterprofiler.R", code: CLUSTERPROFILER_SCRIPT },
    settings: [
      { setting: MAX_P, text: "{value}" },
      { setting: minFold("1", "1 keeps every gene that passes the p-value."), text: "{value}" },
    ],
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/clusterProfiler/",
    citation: "Yu G. et al. (2012) clusterProfiler: an R package for comparing biological themes among gene clusters. OMICS 16(5):284-287.",
    popularity: 94,
  },
  {
    id: "chipseeker",
    name: "ChIPseeker",
    dataTypes: ["DNA"],
    category: "Peak annotation",
    summary: "Says which gene each peak is near, and what part of the genome it falls in.",
    description:
      "A peak is only a position. ChIPseeker finds the nearest gene and its distance, and says whether the peak falls in a promoter, an exon, an intron or between genes. The table has one line per peak; the figure sums up where the peaks fall. A promoter is taken as the 3 000 bases on each side of the start of a gene, which suits large genomes: set PROMOTER_SIZE to 1000 or less for yeast or bacteria, whose genes are close together.",
    inputs: ["bed"],
    outputs: ["tsv", "pdf", "png", "svg"],
    extraInputs: [{ label: "Annotation of the genes", formats: ["gtf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-chipseeker bioconductor-txdbmaker",
      source: "https://bioconductor.org/packages/ChIPseeker/",
    },
    command: "Rscript run_chipseeker.R {in} {annot} {out}",
    script: { name: "run_chipseeker.R", code: CHIPSEEKER_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/ChIPseeker/",
    citation: "Yu G. et al. (2015) ChIPseeker: an R/Bioconductor package for ChIP peak annotation, comparison and visualization. Bioinformatics 31(14):2382-2383.",
    popularity: 86,
  },
  {
    id: "decipher",
    name: "DECIPHER",
    dataTypes: ["DNA", "RNA", "Proteins"],
    category: "Multiple alignment",
    summary: "Aligns many sequences inside R, using the likely shape of the proteins.",
    description:
      "DECIPHER aligns sequences by first guessing which parts of a protein form helices or sheets, which keeps gaps out of them, and is built to stay accurate on sets of thousands of sequences. The package also designs primers and classifies sequences; the step here writes the alignment as a FASTA file whose sequences all have the same length.",
    inputs: ["fasta"],
    outputs: ["msa"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-decipher",
      source: "https://bioconductor.org/packages/DECIPHER/",
    },
    command: "Rscript run_decipher.R {in} {out}",
    script: { name: "run_decipher.R", code: DECIPHER_SCRIPT },
    license: "GPL-3.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/DECIPHER/",
    citation: "Wright E.S. (2016) Using DECIPHER v2.0 to analyze big biological sequence data in R. The R Journal 8(1):352-359.",
    popularity: 72,
  },
  {
    id: "genomation",
    name: "genomation",
    dataTypes: ["DNA"],
    category: "Visualisation",
    summary: "Averages a signal around the start of the genes.",
    description:
      "A ChIP-seq signal often gathers at a fixed distance from the start of the genes. genomation cuts the signal in windows of one kilobase on each side of every start, turns them in the direction of the gene and averages them. The step draws the mean profile, or writes it as a table with one line per base.",
    inputs: ["bigwig"],
    outputs: ["pdf", "png", "svg", "tsv"],
    extraInputs: [{ label: "Annotation of the genes", formats: ["gtf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-genomation bioconductor-rtracklayer",
      source: "https://bioconductor.org/packages/genomation/",
    },
    command: "Rscript run_genomation.R {in} {annot} {out}",
    script: { name: "run_genomation.R", code: GENOMATION_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/genomation/",
    citation: "Akalin A. et al. (2015) genomation: a toolkit to summarize, annotate and visualize genomic intervals. Bioinformatics 31(7):1127-1129.",
    popularity: 64,
  },
  {
    id: "csaw",
    name: "csaw",
    dataTypes: ["DNA"],
    category: "Peak calling",
    summary: "Finds the regions bound more in one condition than in the other.",
    description:
      "Peak callers say where a protein binds; csaw says where it binds more, or less, between two conditions. It slides a window along the genome, keeps the windows that stand at least three times above the background, and tests them with the statistics of edgeR. No list of peaks is needed. The BED file holds the regions that differ; the table holds all those that were tested.",
    inputs: ["bam"],
    outputs: ["bed", "tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-csaw bioconductor-edger bioconductor-rsamtools r-statmod",
      source: "https://bioconductor.org/packages/csaw/",
    },
    command: "Rscript run_csaw.R {in} {out}",
    script: { name: "run_csaw.R", code: CSAW_SCRIPT },
    comparesSamples: true,
    license: "GPL-3.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/csaw/",
    citation: "Lun A.T.L., Smyth G.K. (2016) csaw: a Bioconductor package for differential binding analysis of ChIP-seq data using sliding windows. Nucleic Acids Research 44(5):e45.",
    popularity: 70,
  },
  {
    id: "dexseq",
    name: "DEXSeq",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Finds the exons that are used differently between two conditions.",
    description:
      "A gene can keep the same level and still change the RNA it makes, by keeping or skipping an exon. DEXSeq counts the reads on each exon and looks for those whose share of the gene changes between two conditions. The table has one line per exon part; its change is that of the exon compared with the rest of its gene.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Annotation of the genes", formats: ["gtf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-dexseq bioconductor-txdbmaker",
      source: "https://bioconductor.org/packages/DEXSeq/",
    },
    command: "Rscript run_dexseq.R {in} {annot} {out}",
    script: { name: "run_dexseq.R", code: DEXSEQ_SCRIPT },
    comparesSamples: true,
    license: "GPL-3.0-or-later",
    language: "R",
    homepage: "https://bioconductor.org/packages/DEXSeq/",
    citation: "Anders S., Reyes A., Huber W. (2012) Detecting differential usage of exons from RNA-seq data. Genome Research 22(10):2008-2017.",
    popularity: 76,
  },
  {
    id: "sgseq",
    name: "SGSeq",
    dataTypes: ["RNA"],
    category: "Quantification",
    summary: "Measures how each gene of a sample is spliced.",
    description:
      "SGSeq looks at each place of a gene where the RNA can be put together in several ways, such as an exon that is kept or skipped, and measures the share of each way in one sample. It reads the alignments of HISAT2 as they are; those of STAR need the option --outSAMstrandField intronMotif. To compare two conditions, use DEXSeq.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Annotation of the genes", formats: ["gtf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-sgseq bioconductor-txdbmaker",
      source: "https://bioconductor.org/packages/SGSeq/",
    },
    command: "Rscript run_sgseq.R {in} {annot} {out}",
    script: { name: "run_sgseq.R", code: SGSEQ_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/SGSeq/",
    citation: "Goldstein L.D. et al. (2016) Prediction and quantification of splice events from RNA-seq data. PLoS ONE 11(5):e0156132.",
    popularity: 55,
  },
  {
    id: "derfinder",
    name: "derfinder",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Finds the regions expressed differently, without an annotation.",
    description:
      "Counting reads per gene misses what the annotation does not know. derfinder cuts the genome into the regions that are covered by reads, whatever they are, and tests each of them between two conditions, here with edgeR. It suits genomes whose genes are poorly known, and the search for new exons or RNAs.",
    inputs: ["bam"],
    outputs: ["bed", "tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-derfinder bioconductor-edger r-statmod",
      source: "https://bioconductor.org/packages/derfinder/",
    },
    command: "Rscript run_derfinder.R {in} {out}",
    script: { name: "run_derfinder.R", code: DERFINDER_SCRIPT },
    comparesSamples: true,
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/derfinder/",
    citation: "Collado-Torres L. et al. (2017) Flexible expressed region analysis for RNA-seq with derfinder. Nucleic Acids Research 45(2):e9.",
    popularity: 58,
  },
  {
    id: "coverageview",
    name: "CoverageView",
    dataTypes: ["DNA"],
    category: "Visualisation",
    summary: "Averages a signal around the start of the genes.",
    description:
      "CoverageView reads a coverage track and averages it around the start of every gene, read in the direction of the gene. The step draws the mean profile, or writes it as a table with one line every ten bases. It reads the genes one by one: count about two minutes for 6,000 genes on four cores. genomation gives the same profile faster.",
    inputs: ["bigwig"],
    outputs: ["pdf", "png", "svg", "tsv"],
    extraInputs: [{ label: "Annotation of the genes", formats: ["gtf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-coverageview bioconductor-rtracklayer",
      source: "https://bioconductor.org/packages/CoverageView/",
    },
    command: "Rscript run_coverageview.R {in} {annot} {out}",
    script: { name: "run_coverageview.R", code: COVERAGEVIEW_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/CoverageView/",
    citation: "Lowy E. (2014) CoverageView: coverage visualization package for R. Bioconductor.",
    popularity: 40,
  },
  {
    id: "enrichedheatmap",
    name: "EnrichedHeatmap",
    dataTypes: ["DNA"],
    category: "Visualisation",
    summary: "Draws a signal around the start of each gene, one line per gene.",
    description:
      "A mean profile hides whether all the genes carry the signal or only a few. EnrichedHeatmap draws one line per gene, from the strongest signal to the weakest, over the 1,000 bases on each side of its start, with the mean profile on top.",
    inputs: ["bigwig"],
    outputs: ["pdf", "png", "svg"],
    extraInputs: [{ label: "Annotation of the genes", formats: ["gtf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-enrichedheatmap bioconductor-rtracklayer",
      source: "https://bioconductor.org/packages/EnrichedHeatmap/",
    },
    command: "Rscript run_enrichedheatmap.R {in} {annot} {out}",
    script: { name: "run_enrichedheatmap.R", code: ENRICHEDHEATMAP_SCRIPT },
    license: "MIT",
    language: "R",
    homepage: "https://bioconductor.org/packages/EnrichedHeatmap/",
    citation: "Gu Z. et al. (2018) EnrichedHeatmap: an R/Bioconductor package for comprehensive visualization of genomic signal associations. BMC Genomics 19:234.",
    popularity: 66,
  },
  {
    id: "copynumber",
    name: "copynumber",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Finds the stretches of the genome that were gained or lost.",
    description:
      "A region present in more copies gives more reads. copynumber averages the depth over windows, compares it with the rest of the genome, and cuts each chromosome into segments of constant level. Give it the coverage of whole-genome reads, as a bedGraph file from bamCoverage. It has no control sample, so repeats and regions that are hard to read can also stand out. It handles up to 24 chromosomes.",
    inputs: ["bedgraph"],
    outputs: ["tsv", "pdf", "png", "svg"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-copynumber",
      source: "https://bioconductor.org/packages/copynumber/",
    },
    command: "Rscript run_copynumber.R {in} {out} {set.window}",
    script: { name: "run_copynumber.R", code: COPYNUMBER_SCRIPT },
    settings: [{ setting: WINDOW, text: "{value}" }],
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/copynumber/",
    citation: "Nilsen G. et al. (2012) Copynumber: efficient algorithms for single- and multi-track copy number segmentation. BMC Genomics 13:591.",
    popularity: 60,
  },
  {
    id: "metagenomeseq",
    name: "metagenomeSeq",
    dataTypes: ["Metagenomics"],
    category: "Differential expression",
    summary: "Finds the species more abundant in one condition than in the other.",
    description:
      "Two microbial communities are hard to compare: many species are missing from many samples, and one species that grows makes the others look smaller. metagenomeSeq corrects for both, then tests each species between two conditions. It reads the reports of Kraken2, Bracken or Centrifuger, one per sample. After Kraken2, add Bracken and choose its Kraken report as output: more of the real changes are found, and fewer species that are not there. Plan at least six samples per condition: with three, it misses most of the changes.",
    inputs: ["kraken-report"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-metagenomeseq",
      source: "https://bioconductor.org/packages/metagenomeSeq/",
    },
    command: "Rscript run_metagenomeseq.R {in} {out}",
    script: { name: "run_metagenomeseq.R", code: METAGENOMESEQ_SCRIPT },
    comparesSamples: true,
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/metagenomeSeq/",
    citation: "Paulson J.N. et al. (2013) Differential abundance analysis for microbial marker-gene surveys. Nature Methods 10(12):1200-1202.",
    popularity: 62,
  },
  {
    id: "topgo",
    name: "topGO",
    dataTypes: ["RNA"],
    category: "Pathway analysis",
    summary: "Finds the functions shared by the changed genes, from precise to broad.",
    description:
      "The terms of the Gene Ontology fit into one another, so a usual test returns a precise term and all the broader ones above it. topGO takes that into account and gives the genes to the most precise term that explains them. It reads the table written by DESeq2, edgeR or another test. The functions of the genes come with the package of the organism.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-topgo bioconductor-org.hs.eg.db bioconductor-org.mm.eg.db bioconductor-org.sc.sgd.db",
      source: "https://bioconductor.org/packages/topGO/",
    },
    command: "Rscript run_topgo.R {in} {out} {set.organism} {set.goBranch}",
    script: { name: "run_topgo.R", code: TOPGO_SCRIPT },
    settings: [{ setting: ORGANISM, text: { human: "human", mouse: "mouse", yeast: "yeast" } }, { setting: GO_BRANCH, text: { BP: "BP", MF: "MF", CC: "CC" } }],
    license: "LGPL-3.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/topGO/",
    citation: "Alexa A., Rahnenführer J., Lengauer T. (2006) Improved scoring of functional groups from gene expression data by decorrelating GO graph structure. Bioinformatics 22(13):1600-1607.",
    popularity: 74,
  },
  {
    id: "reactomepa",
    name: "ReactomePA",
    dataTypes: ["RNA"],
    category: "Pathway analysis",
    summary: "Finds the Reactome pathways that hold many of the changed genes.",
    description:
      "Reactome describes the reactions of the cell, step by step. ReactomePA takes the genes that a test called different and asks which of these pathways hold more of them than expected. It reads the table written by DESeq2, edgeR or another test, and needs no file of gene sets: the pathways come with the package.",
    inputs: ["tsv"],
    outputs: ["tsv", "pdf", "png", "svg"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-reactomepa bioconductor-org.hs.eg.db bioconductor-org.mm.eg.db bioconductor-org.sc.sgd.db",
      source: "https://bioconductor.org/packages/ReactomePA/",
    },
    command: "Rscript run_reactomepa.R {in} {out} {set.organism}",
    script: { name: "run_reactomepa.R", code: REACTOMEPA_SCRIPT },
    settings: [{ setting: ORGANISM, text: { human: "human", mouse: "mouse", yeast: "yeast" } }],
    license: "GPL-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/ReactomePA/",
    citation: "Yu G., He Q.Y. (2016) ReactomePA: an R/Bioconductor package for reactome pathway analysis and visualization. Molecular BioSystems 12(2):477-479.",
    popularity: 73,
  },
  {
    id: "dose",
    name: "DOSE",
    dataTypes: ["RNA"],
    category: "Pathway analysis",
    summary: "Finds the human diseases linked to the changed genes.",
    description:
      "DOSE takes the genes that a test called different and asks which diseases of the Human Disease Ontology hold more of them than expected. It is a way to put a list of genes in context for research, not a diagnosis. It reads the table written by DESeq2, edgeR or another test, for human genes only. Version 3.28 holds its disease data; later versions download them on first use, which fails on a machine without internet access.",
    inputs: ["tsv"],
    outputs: ["tsv", "pdf", "png", "svg"],
    install: {
      conda: "conda install -c conda-forge -c bioconda r-base=4.3 bioconductor-dose=3.28 bioconductor-enrichplot=1.22 bioconductor-org.hs.eg.db",
      source: "https://bioconductor.org/packages/DOSE/",
    },
    command: "Rscript run_dose.R {in} {out}",
    script: { name: "run_dose.R", code: DOSE_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/DOSE/",
    citation: "Yu G. et al. (2015) DOSE: an R/Bioconductor package for disease ontology semantic and enrichment analysis. Bioinformatics 31(4):608-609.",
    popularity: 68,
  },
  {
    id: "gosemsim",
    name: "GOSemSim",
    dataTypes: ["RNA"],
    category: "Pathway analysis",
    summary: "Groups the changed genes by how close their functions are.",
    description:
      "Two genes with different names can do nearly the same work. GOSemSim compares the functions of the 60 most significant genes, two by two, and gives each pair a score from 0, nothing in common, to 1, the same functions. The figure puts close genes side by side.",
    inputs: ["tsv"],
    outputs: ["tsv", "pdf", "png", "svg"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-gosemsim bioconductor-org.hs.eg.db bioconductor-org.mm.eg.db bioconductor-org.sc.sgd.db",
      source: "https://bioconductor.org/packages/GOSemSim/",
    },
    command: "Rscript run_gosemsim.R {in} {out} {set.organism} {set.goBranch}",
    script: { name: "run_gosemsim.R", code: GOSEMSIM_SCRIPT },
    settings: [{ setting: ORGANISM, text: { human: "human", mouse: "mouse", yeast: "yeast" } }, { setting: GO_BRANCH, text: { BP: "BP", MF: "MF", CC: "CC" } }],
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/GOSemSim/",
    citation: "Yu G. et al. (2010) GOSemSim: an R package for measuring semantic similarity among GO terms and gene products. Bioinformatics 26(7):976-978.",
    popularity: 60,
  },
  {
    id: "goseq",
    name: "GOseq",
    dataTypes: ["RNA"],
    category: "Pathway analysis",
    summary: "Finds over-represented gene sets, whatever the length of the genes.",
    description:
      "Long genes give more reads, so they are called different more often, and the sets full of long genes come out for no good reason. GOseq measures this effect and corrects it. It reads the table written by DESeq2, edgeR or another test, the annotation that was used to count, for the lengths, and a file of gene sets in GMT format with the same gene names.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Annotation of the genes", formats: ["gtf"] }, { label: "Gene sets", formats: ["gmt"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-goseq bioconductor-rtracklayer",
      source: "https://bioconductor.org/packages/goseq/",
    },
    command: "Rscript run_goseq.R {in} {annot} {sets} {out}",
    script: { name: "run_goseq.R", code: GOSEQ_SCRIPT },
    license: "LGPL-2.0-or-later",
    language: "R",
    homepage: "https://bioconductor.org/packages/goseq/",
    citation: "Young M.D. et al. (2010) Gene ontology analysis for RNA-seq: accounting for selection bias. Genome Biology 11(2):R14.",
    popularity: 69,
  },
  {
    id: "bracken",
    name: "Bracken",
    dataTypes: ["Metagenomics"],
    category: "Taxonomic profiling",
    summary: "Turns the Kraken2 report into a real abundance per species.",
    description:
      "Kraken2 leaves at the genus, or higher, every read that several species share. Bracken takes its report and gives those reads back to the species, with the k-mers that each genome of the database holds. The result is the share of each species in the sample, which the raw report under-counts. It reads the database that Kraken2 used, so keep the same choice.",
    inputs: ["kraken-report"],
    outputs: ["tsv", "kraken-report"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bracken",
      docker: "docker pull quay.io/biocontainers/bracken:<tag>",
      source: "https://github.com/jenniferlu717/Bracken",
    },
    settings: [KRAKEN_DATABASE, { setting: READ_LENGTH, text: "-r {value}" }],
    prepare: "{set.krakenDatabase}",
    command: "bracken -d {shared}kraken_db -i {in} -o bracken.tsv -w bracken.kreport {set.readLength} -l S",
    outputFiles: { tsv: "bracken.tsv", "kraken-report": "bracken.kreport" },
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://ccb.jhu.edu/software/bracken/",
    citation: "Lu J. et al. (2017) Bracken: estimating species abundance in metagenomics data. PeerJ Computer Science 3:e104.",
    popularity: 72,
  },
  {
    id: "krona",
    name: "Krona",
    dataTypes: ["Metagenomics"],
    category: "Visualisation",
    summary: "Draws the organisms of a sample as a chart to click through.",
    description:
      "Krona turns a taxonomic report into a circle cut into slices, one per group of organisms, from the kingdom in the middle to the species outside. Clicking a slice opens it, so a sample can be read from its broad make-up down to one species. The step writes a single HTML file that opens in any browser, and nothing reads it back, so the pipeline ends there.",
    inputs: ["kraken-report"],
    outputs: ["html"],
    install: {
      conda: "conda install -c conda-forge -c bioconda krona krakentools",
      docker: "docker pull quay.io/biocontainers/krona:<tag>",
      source: "https://github.com/marbl/Krona",
    },
    command: "kreport2krona.py -r {in} -o krona.txt --no-intermediate-ranks && ktImportText krona.txt -o {out}",
    license: "BSD-3-Clause",
    language: "Perl",
    homepage: "https://github.com/marbl/Krona/wiki",
    citation: "Ondov B.D. et al. (2011) Interactive metagenomic visualization in a Web browser. BMC Bioinformatics 12:385.",
    popularity: 70,
  },
  {
    id: "sylph",
    name: "sylph",
    dataTypes: ["Metagenomics"],
    category: "Taxonomic profiling",
    summary: "Names the genomes present in a sample, and how much of each.",
    description:
      "sylph compares a sample with whole genomes through a small sample of their k-mers, which takes minutes and little memory even against all known bacteria. For every genome it finds, it gives the share of the sample, the share of DNA, the depth and how close the sample is to that genome, so a strain that differs from the reference is seen as such. It answers at the level of the genome, where Kraken2 answers read by read.",
    inputs: ["fastq", "fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda sylph",
      docker: "docker pull quay.io/biocontainers/sylph:<tag>",
      source: "https://github.com/bluenote-1577/sylph",
    },
    settings: [SYLPH_DATABASE],
    prepare: "{set.sylphDatabase}",
    command: "sylph profile {shared}sylph_db/*.syl*db -t {threads} -r {in} > {out}",
    pairedCommand: "sylph profile {shared}sylph_db/*.syl*db -t {threads} -1 {in1} -2 {in2} > {out}",
    license: "MIT",
    language: "Rust",
    homepage: "https://sylph-docs.github.io/",
    citation: "Shaw J. and Yu Y.W. (2024) Rapid species-level metagenome profiling and containment estimation with sylph. Nature Biotechnology 43(8):1348-1359.",
    popularity: 66,
  },
  {
    id: "diamond",
    name: "DIAMOND",
    dataTypes: ["Proteins", "DNA"],
    category: "Similarity search",
    summary: "Searches proteins like BLAST, but hundreds of times faster.",
    description:
      "DIAMOND answers the same question as blastp: which known proteins look like mine. It reaches a speed that makes whole genomes and metagenomes possible, with results close to BLAST for anything but the most distant matches. It reads the databases of the NCBI, so the step can take Swiss-Prot, nr, or a file of your own.",
    inputs: ["fasta"],
    outputs: ["blast-tab"],
    extraInputs: [{ label: "Database sequences, for a database of your own", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda diamond blast",
      docker: "docker pull quay.io/biocontainers/diamond:<tag>",
      source: "https://github.com/bbuchfink/diamond",
    },
    settings: [PROTEIN_DATABASE],
    // The database is downloaded, or built, by BLAST+: DIAMOND reads it as it is.
    prepare: "{set.proteinDatabase}",
    command: 'diamond blastp -p {threads} -q {in} -d "{shared}protein_db/$(cat {shared}protein_db/name.txt)" -f 6 -o {out}',
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/bbuchfink/diamond",
    citation: "Buchfink B. et al. (2021) Sensitive protein alignments at tree-of-life scale using DIAMOND. Nature Methods 18(4):366-368.",
    popularity: 88,
  },
  {
    id: "sortmerna",
    name: "SortMeRNA",
    dataTypes: ["RNA", "Metagenomics"],
    category: "Read processing",
    summary: "Sets aside the ribosomal RNA, and keeps the rest of the reads.",
    description:
      "In an RNA experiment, most reads often come from ribosomal RNA, which says nothing about the genes under study. SortMeRNA recognises them against reference rRNAs and writes the other reads, so the next steps work on what matters. On a metagenome it can do the opposite and keep the rRNA, which is what 16S studies read.",
    inputs: ["fastq", "fasta"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda sortmerna",
      docker: "docker pull quay.io/biocontainers/sortmerna:<tag>",
      source: "https://github.com/sortmerna/sortmerna",
    },
    settings: [RRNA_DATABASE],
    prepare: RRNA_DATABASE_DOWNLOAD,
    command:
      "rm -rf sortmerna_work && sortmerna --ref {shared}{set.rrnaDatabase} --reads {in} --workdir sortmerna_work --idx-dir {shared}sortmerna_index --fastx --other sortmerna_kept --aligned sortmerna_rrna --threads {threads} && mv sortmerna_kept.fq {out}",
    pairedCommand:
      "rm -rf sortmerna_work && sortmerna --ref {shared}{set.rrnaDatabase} --reads {in1} --reads {in2} --workdir sortmerna_work --idx-dir {shared}sortmerna_index --fastx --other sortmerna_kept --aligned sortmerna_rrna --paired_in --out2 --threads {threads} && mv sortmerna_kept_fwd.fq {out1} && mv sortmerna_kept_rev.fq {out2}",
    license: "LGPL-3.0",
    language: "C++",
    homepage: "https://sortmerna.readthedocs.io/",
    citation: "Kopylova E. et al. (2012) SortMeRNA: fast and accurate filtering of ribosomal RNAs in metatranscriptomic data. Bioinformatics 28(24):3211-3217.",
    popularity: 74,
  },
  {
    id: "abricate",
    name: "ABRicate",
    dataTypes: ["DNA"],
    category: "Gene finding",
    summary: "Finds the resistance or virulence genes of a bacterial genome.",
    description:
      "ABRicate compares an assembled genome with a set of known genes and lists those it finds, with the share of the gene that is there and how close the match is. It comes with the usual sets, resistance and virulence alike, so nothing is downloaded. It reads an assembly, not reads, and it says which genes are present, not whether the bacterium resists a given antibiotic.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda abricate",
      docker: "docker pull staphb/abricate",
      source: "https://github.com/tseemann/abricate",
    },
    settings: [ABRICATE_DATABASE],
    command: "abricate --threads {threads} {set.abricateDatabase} --quiet {in} > {out}",
    license: "GPL-2.0",
    language: "Perl",
    homepage: "https://github.com/tseemann/abricate",
    popularity: 80,
  },
  {
    id: "mlst",
    name: "mlst",
    dataTypes: ["DNA"],
    category: "Comparative genomics",
    summary: "Gives a bacterial genome its sequence type (MLST).",
    description:
      "Multi-locus sequence typing reads seven house-keeping genes and turns them into one number, the sequence type, which names the lineage of a strain in a way every laboratory shares. The step recognises the species on its own and uses the right scheme, from the schemes of PubMLST that come with the program.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda mlst",
      docker: "docker pull staphb/mlst",
      source: "https://github.com/tseemann/mlst",
    },
    command: "mlst --threads {threads} --quiet {in} > {out}",
    license: "GPL-2.0",
    language: "Perl",
    homepage: "https://github.com/tseemann/mlst",
    citation: "Jolley K.A. et al. (2018) Open-access bacterial population genomics: BIGSdb software, the PubMLST.org website and their applications. Wellcome Open Research 3:124.",
    popularity: 82,
  },
  {
    id: "ectyper",
    name: "ECTyper",
    dataTypes: ["DNA"],
    category: "Comparative genomics",
    summary: "Gives an E. coli genome its serotype and its pathotype.",
    description:
      "ECTyper reads the genes of the O and H antigens and writes the serotype of an Escherichia coli, such as O157:H7, the name that food and clinical laboratories use. It also says which pathotype the genome carries, EHEC or EPEC for instance, and which Shiga toxin. On its first run it downloads a reference sketch to tell E. coli from its neighbours.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda ectyper",
      docker: "docker pull staphb/ectyper",
      source: "https://github.com/phac-nml/ecoli_serotyping",
    },
    command: "rm -rf {outdir} && ectyper -i {in} -o {outdir} -c {threads} --pathotype && cp {outdir}/output.tsv {out}",
    license: "Apache-2.0",
    language: "Python",
    homepage: "https://github.com/phac-nml/ecoli_serotyping",
    citation: "Bessonov K. et al. (2021) ECTyper: in silico Escherichia coli serotype and species prediction from raw and assembled whole-genome sequence data. Microbial Genomics 7(12):000728.",
    popularity: 62,
  },
  {
    id: "kleborate",
    name: "Kleborate",
    dataTypes: ["DNA"],
    category: "Comparative genomics",
    summary: "Reads a Klebsiella genome: type, capsule, resistance, virulence.",
    description:
      "Kleborate takes an assembled genome of the Klebsiella pneumoniae complex and writes one line that holds the species, the sequence type, the capsule and O types, the resistance genes and the virulence loci, each with a score. It is the usual first look at a hospital strain, since the capsule type and the carbapenemases decide how it is followed.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda kleborate kaptive",
      docker: "docker pull staphb/kleborate",
      source: "https://github.com/klebgenomics/Kleborate",
    },
    command: "rm -rf {outdir} && kleborate -a {in} -p kpsc -o {outdir} && cp {outdir}/klebsiella_pneumo_complex_output.txt {out}",
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://kleborate.readthedocs.io/",
    citation: "Lam M.M.C. et al. (2021) A genomic surveillance framework and genotyping tool for Klebsiella pneumoniae and its related species complex. Nature Communications 12:4188.",
    popularity: 68,
  },
  {
    id: "staramr",
    name: "staramr",
    dataTypes: ["DNA"],
    category: "Gene finding",
    summary: "Lists the resistance genes and the antibiotics they affect.",
    description:
      "staramr searches an assembly with ResFinder, PointFinder and PlasmidFinder at once, then writes a summary: the genes found, the plasmids they sit on, the sequence type, and the antibiotics the strain is expected to resist. That last column is a prediction read from the genes, not a laboratory test.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda staramr",
      docker: "docker pull staphb/staramr",
      source: "https://github.com/phac-nml/staramr",
    },
    settings: [POINTFINDER_ORGANISM],
    command: "rm -rf {outdir} && staramr search -n {threads} {set.pointfinderOrganism} -o {outdir} {in} && cp {outdir}/summary.tsv {out}",
    license: "Apache-2.0",
    language: "Python",
    homepage: "https://github.com/phac-nml/staramr",
    citation: "Bharat A. et al. (2022) Correlation between Phenotypic and In Silico Detection of Antimicrobial Resistance in Salmonella enterica in Canada Using Staramr. Microorganisms 10(2):292.",
    popularity: 64,
  },
  {
    id: "nextclade",
    name: "Nextclade",
    dataTypes: ["DNA"],
    category: "Comparative genomics",
    summary: "Names the clade of a viral genome and checks its quality.",
    description:
      "Nextclade places a viral sequence among the known clades, lists its mutations against the reference, and says whether the sequence itself is sound: missing bases, stretches of N, private mutations that usually mean an error. It is what SARS-CoV-2, influenza, RSV and mpox surveillance runs on, and the dataset of each virus is downloaded once.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda nextclade",
      docker: "docker pull nextstrain/nextclade",
      source: "https://github.com/nextstrain/nextclade",
    },
    settings: [NEXTCLADE_DATASET],
    prepare: "{set.nextcladeDataset}",
    command: "nextclade run -D {shared}nextclade_db -j {threads} -t {out} {in}",
    license: "MIT",
    language: "Rust",
    homepage: "https://clades.nextstrain.org/",
    citation: "Aksamentov I. et al. (2021) Nextclade: clade assignment, mutation calling and quality control for viral genomes. Journal of Open Source Software 6(67):3773.",
    popularity: 85,
  },
  {
    id: "simpleaf",
    name: "simpleaf",
    dataTypes: ["RNA"],
    category: "Quantification",
    summary: "Counts the genes of each single cell, from 10x Genomics reads.",
    description:
      "simpleaf runs piscem and alevin-fry: it finds the gene of each read, corrects the errors in the barcodes of the cells, counts each molecule of RNA once, then tells the droplets that held a cell from the empty ones. The result is the table of cells and genes that every single-cell analysis starts from. It needs far less memory than an aligner such as STAR: about 9 GB for the human genome. Preparing that genome also takes about 25 GB of free disk space, given back afterwards.",
    inputs: ["cell-reads"],
    outputs: ["h5ad"],
    extraInputs: [REF, ANNOT],
    install: {
      conda: "conda install -c conda-forge -c bioconda simpleaf",
      docker: "docker pull quay.io/biocontainers/simpleaf:<tag>",
      source: "https://github.com/COMBINE-lab/simpleaf",
    },
    settings: [{ setting: CELL_CHEMISTRY, text: "{value}" }],
    prepare:
      'export ALEVIN_FRY_HOME="${ALEVIN_FRY_HOME:-$HOME/.alevin_fry}" && mkdir -p "$ALEVIN_FRY_HOME" && simpleaf set-paths && simpleaf index -t {threads} -f {ref} -g {annot} -r 91 -o simpleaf_index',
    command: "simpleaf quant -t {threads} -c {set.cellChemistry} -i {shared}simpleaf_index/index -1 {in1} -2 {in2} -r cr-like --unfiltered-pl --call-cells --anndata-out -o simpleaf_out",
    pairedCommand:
      "simpleaf quant -t {threads} -c {set.cellChemistry} -i {shared}simpleaf_index/index -1 {in1} -2 {in2} -r cr-like --unfiltered-pl --call-cells --anndata-out -o simpleaf_out",
    outputFiles: { h5ad: "simpleaf_out/af_call_cells/alevin/quants.h5ad" },
    license: "BSD-3-Clause",
    language: "Rust",
    homepage: "https://simpleaf.readthedocs.io/",
    citation: "He D., Patro R. (2023) simpleaf: a simple, flexible, and scalable framework for single-cell data processing using alevin-fry. Bioinformatics 39(10):btad614.",
    popularity: 60,
  },
  {
    id: "scrublet",
    name: "Scrublet",
    dataTypes: ["RNA"],
    category: "Quality control",
    summary: "Removes the droplets that held two cells instead of one.",
    description:
      "When two cells fall in the same droplet, they look like one cell that mixes two types, and can pass for a type of its own. Scrublet adds pairs of cells of the sample to imitate such doublets, then finds the cells that resemble them. It sees the doublets of two different types; those of two alike cells cannot be told apart. Run it on one sample at a time, before the samples are joined.",
    inputs: ["h5ad"],
    outputs: ["h5ad"],
    install: {
      conda: "conda install -c conda-forge -c bioconda scrublet anndata",
      source: "https://github.com/swolock/scrublet",
    },
    command: "python run_scrublet.py {in} {out}",
    script: { name: "run_scrublet.py", code: SCRUBLET_SCRIPT },
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/swolock/scrublet",
    citation: "Wolock S.L. et al. (2019) Scrublet: computational identification of cell doublets in single-cell transcriptomic data. Cell Systems 8(4):281-291.",
    popularity: 74,
  },
  {
    id: "scanpy",
    name: "SCANPY",
    dataTypes: ["RNA"],
    category: "Clustering",
    summary: "Groups the cells by the genes they use, and finds the genes that mark each group.",
    description:
      "Scanpy leaves out the poor cells, brings all of them to the same scale, then puts together those that use the same genes. For each group it lists the genes that stand out, which is how a biologist recognises a type of cell. Every run also writes a map of the cells, one dot per cell, and a table with all the cells for further work: they stay in the folder scanpy_out, whichever output you choose. The groups are numbered, not named: compare their genes with the known markers of your tissue.",
    inputs: ["h5ad"],
    outputs: ["tsv", "h5ad", "pdf", "png", "svg"],
    install: {
      conda: "conda install -c conda-forge -c bioconda scanpy leidenalg python-igraph",
      source: "https://github.com/scverse/scanpy",
    },
    settings: [
      { setting: MIN_GENES, text: "{value}" },
      { setting: MAX_MITO, text: "{value}" },
      { setting: RESOLUTION, text: "{value}" },
    ],
    command: "python run_scanpy.py {in} {set.minGenes} {set.maxMito} {set.resolution}",
    outputFiles: {
      tsv: "scanpy_out/markers.tsv",
      h5ad: "scanpy_out/cells.h5ad",
      pdf: "scanpy_out/groups.pdf",
      png: "scanpy_out/groups.png",
      svg: "scanpy_out/groups.svg",
    },
    script: { name: "run_scanpy.py", code: SCANPY_SCRIPT },
    license: "BSD-3-Clause",
    language: "Python",
    homepage: "https://scanpy.readthedocs.io/",
    citation: "Wolf F.A. et al. (2018) SCANPY: large-scale single-cell gene expression data analysis. Genome Biology 19:15.",
    popularity: 90,
  },
  {
    id: "seurat",
    name: "Seurat",
    dataTypes: ["RNA"],
    category: "Clustering",
    summary: "Groups the cells by the genes they use, in R, and finds the genes that mark each group.",
    description:
      "Seurat does in R the work that Scanpy does in Python: it leaves out the poor cells, brings the others to the same scale, groups those that use the same genes and lists the genes that mark each group. Choose it when your team works in R. Every run also writes a map of the cells and the Seurat object (cells.rds), ready to be opened in R for further work: they stay in the folder seurat_out, whichever output you choose. A type with fewer than about 20 cells can be lost in a larger group. The groups are numbered, not named: compare their genes with the known markers of your tissue.",
    inputs: ["h5ad"],
    outputs: ["tsv", "pdf", "png", "svg"],
    install: {
      conda: 'conda install -c conda-forge "r-seurat>=5" r-hdf5r',
      source: "https://github.com/satijalab/seurat",
    },
    settings: [
      { setting: MIN_GENES, text: "{value}" },
      { setting: MAX_MITO, text: "{value}" },
      { setting: SEURAT_RESOLUTION, text: "{value}" },
    ],
    command: "Rscript run_seurat.R {in} {set.minGenes} {set.maxMito} {set.seuratResolution}",
    outputFiles: {
      tsv: "seurat_out/markers.tsv",
      pdf: "seurat_out/groups.pdf",
      png: "seurat_out/groups.png",
      svg: "seurat_out/groups.svg",
    },
    script: { name: "run_seurat.R", code: SEURAT_SCRIPT },
    license: "MIT",
    language: "R",
    homepage: "https://satijalab.org/seurat/",
    citation: "Hao Y. et al. (2024) Dictionary learning for integrative, multimodal and scalable single-cell analysis. Nature Biotechnology 42:293-304.",
    popularity: 95,
  },
  {
    id: "celltypist",
    name: "CellTypist",
    dataTypes: ["RNA"],
    category: "Annotation",
    summary: "Gives each cell the name of its type.",
    description:
      "CellTypist compares each cell with a model learnt on cells that experts have named, then lets neighbouring cells vote for one name. It turns the numbered groups of Scanpy into names such as B cells or monocytes. The model decides which names are possible: a type that it never saw gets the name of the closest one it knows. Every run writes a table with one row per cell and a map coloured by type; they stay in the folder celltypist_out, whichever output you choose.",
    inputs: ["h5ad"],
    outputs: ["tsv", "h5ad", "pdf", "png", "svg"],
    install: {
      conda: "conda install -c conda-forge -c bioconda celltypist",
      docker: "docker pull quay.io/biocontainers/celltypist:<tag>",
      source: "https://github.com/Teichlab/celltypist",
    },
    settings: [CELLTYPIST_MODEL],
    prepare: "{set.celltypistModel}",
    command: "python run_celltypist.py {in} {shared}celltypist_model",
    outputFiles: {
      tsv: "celltypist_out/cell_types.tsv",
      h5ad: "celltypist_out/cells.h5ad",
      pdf: "celltypist_out/cell_types.pdf",
      png: "celltypist_out/cell_types.png",
      svg: "celltypist_out/cell_types.svg",
    },
    script: { name: "run_celltypist.py", code: CELLTYPIST_SCRIPT },
    license: "MIT",
    language: "Python",
    homepage: "https://www.celltypist.org/",
    citation: "Dominguez Conde C. et al. (2022) Cross-tissue immune cell analysis reveals tissue-specific features in humans. Science 376:eabl5197.",
    popularity: 78,
  },
  {
    id: "thermorawfileparser",
    name: "ThermoRawFileParser",
    dataTypes: ["Proteins"],
    category: "Format conversion",
    summary: "Converts Thermo .raw files into mzML.",
    description:
      "ThermoRawFileParser opens the files of Orbitrap and other Thermo instruments on Linux, macOS or Windows, and writes the spectra in mzML, the open format that search engines read. Each peak is reduced to one point on the way (centroiding), which is what they expect. The program is free, but it contains the reading library of Thermo, whose own licence forbids commercial exploitation without their written consent.",
    inputs: ["thermo-raw"],
    outputs: ["mzml"],
    install: {
      conda: "conda install -c conda-forge -c bioconda thermorawfileparser",
      docker: "docker pull quay.io/biocontainers/thermorawfileparser:<tag>",
      source: "https://github.com/compomics/ThermoRawFileParser",
    },
    command: "ThermoRawFileParser -i {in} -b {out}",
    license: "Apache-2.0",
    language: "C#",
    homepage: "https://github.com/compomics/ThermoRawFileParser",
    citation: "Hulstaert N. et al. (2020) ThermoRawFileParser: modular, scalable, and cross-platform RAW file conversion. Journal of Proteome Research 19(1):537-542.",
    popularity: 70,
  },
  {
    id: "sage-proteomics",
    name: "Sage",
    dataTypes: ["Proteins"],
    category: "Peptide identification",
    summary: "Finds the peptides behind the spectra, and measures them in every sample.",
    description:
      "Sage compares each spectrum with the peptides that trypsin would cut from the proteins of the species, and keeps at most 1% of errors on spectra, peptides and proteins, which it counts with false sequences it makes itself. It then measures each peptide in every sample, even where its spectrum was not taken. It is meant for data-dependent acquisition (DDA), without labels or with TMT: choose TMT table as the output for labelled samples, and the channels are read in MS3 when the files have it, in MS2 otherwise. Runs with MS3 often measure the peptide fragments in an ion trap: set the tolerance on the fragments to about 500 ppm for them, or most proteins are missed. Give it the proteins of the species as reference (FASTA from UniProt), with the usual contaminants such as keratins and trypsin added. The search allows oxidised methionine and an acetylated protein start, with cysteines blocked by iodoacetamide. Peptides shared by several proteins are left out.",
    inputs: ["mzml"],
    outputs: ["peptide-table", "tmt-table"],
    extraInputs: [
      { label: "Sample sheet (two conditions, at least two samples each; with TMT, the condition of each channel)", formats: ["tsv"] },
      { label: "Proteins of the species", formats: ["fasta"] },
    ],
    install: {
      conda: "conda install -c conda-forge -c bioconda sage-proteomics python",
      docker: "docker pull quay.io/biocontainers/sage-proteomics:<tag>",
      source: "https://github.com/lazear/sage",
    },
    settings: [
      { setting: PRECURSOR_TOLERANCE, text: "{value}" },
      { setting: FRAGMENT_TOLERANCE, text: "{value}" },
      { setting: MISSED_CLEAVAGES, text: "{value}" },
      { setting: TMT_KIT, text: "{value}", outputs: ["tmt-table"] },
    ],
    command: "python run_sage.py {in} {ref} {out} {set.precursorTolerance} {set.fragmentTolerance} {set.missedCleavages} {set.tmtKit}",
    comparesSamples: true,
    script: { name: "run_sage.py", code: SAGE_SCRIPT },
    license: "MIT",
    language: "Rust",
    homepage: "https://sage-docs.vercel.app/",
    citation: "Lazear M.R. (2023) Sage: an open-source tool for fast proteomics searching and quantification at scale. Journal of Proteome Research 22(11):3652-3659.",
    popularity: 72,
  },
  {
    id: "comet",
    name: "Comet",
    dataTypes: ["Proteins"],
    category: "Peptide identification",
    summary: "Finds the peptide behind each spectrum, with one of the most used search engines.",
    description:
      "Comet compares each spectrum with the peptides that trypsin would cut from the proteins of the species. It also searches the same proteins reversed, which are false: their share among the results tells how many errors there are. Its table is meant to be scored again by Percolator or MS2Rescore, which find more spectra for the same share of errors. Give it the proteins of the species in FASTA; carbamidomethylated cysteines, oxidised methionines and acetylated protein starts are taken into account, and phosphorylation when you ask for it. For phosphorylated samples, follow it with pyOnsite, which checks where the phosphates sit.",
    inputs: ["mzml"],
    outputs: ["identified-spectra"],
    extraInputs: [
      { label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] },
      { label: "Proteins of the species", formats: ["fasta"] },
    ],
    install: {
      conda: "conda install -c conda-forge -c bioconda comet-ms python",
      docker: "docker pull quay.io/biocontainers/comet-ms:<tag>",
      source: "https://github.com/UWPR/Comet",
    },
    settings: [
      { setting: PRECURSOR_TOLERANCE, text: "{value}" },
      { setting: FRAGMENT_TOLERANCE, text: "{value}" },
      { setting: MISSED_CLEAVAGES, text: "{value}" },
      { setting: ENZYME, text: "{value}" },
      { setting: PHOSPHORYLATION, text: "{value}" },
    ],
    command: "python run_comet.py {in} {ref} {out} {set.precursorTolerance} {set.fragmentTolerance} {set.missedCleavages} {set.enzyme} {set.phosphorylation}",
    comparesSamples: true,
    script: { name: "run_comet.py", code: COMET_SCRIPT },
    license: "Apache-2.0",
    language: "C++",
    homepage: "https://uwpr.github.io/Comet/",
    citation: "Eng J.K., Jahan T.A., Hoopmann M.R. (2013) Comet: an open-source MS/MS sequence database search tool. Proteomics 13(1):22-24.",
    popularity: 80,
  },
  {
    id: "percolator",
    name: "Percolator",
    dataTypes: ["Proteins"],
    category: "Peptide identification",
    summary: "Scores the identified spectra again, to keep more of them for the same share of errors.",
    description:
      "Percolator learns, from your own data, how the real matches differ from the false ones that the search engine added on purpose. It weighs all the measures of the engine together, where the engine used only one, and gives each spectrum a new score with its risk of error. It takes seconds, so there is little reason to skip it after Comet.",
    inputs: ["identified-spectra"],
    outputs: ["identified-spectra"],
    install: {
      conda: "conda install -c conda-forge -c bioconda percolator python",
      docker: "docker pull quay.io/biocontainers/percolator:<tag>",
      source: "https://github.com/percolator/percolator",
    },
    command: "python run_percolator.py {in} {out}",
    script: { name: "run_percolator.py", code: PERCOLATOR_SCRIPT },
    license: "Apache-2.0",
    language: "C++",
    homepage: "https://github.com/percolator/percolator",
    citation: "Käll L. et al. (2007) Semi-supervised learning for peptide identification from shotgun proteomics datasets. Nature Methods 4(11):923-925.",
    popularity: 82,
  },
  {
    id: "ms2rescore",
    name: "MS2Rescore",
    dataTypes: ["Proteins"],
    category: "Peptide identification",
    summary: "Scores the identified spectra again, by comparing them with predicted ones.",
    description:
      "MS2Rescore predicts what the spectrum of each peptide should look like, and when the peptide should leave the column. It then scores each spectrum again from how well the prediction agrees with what was measured. It uses more information than Percolator, and takes much longer. The first run downloads the prediction models, about 550 MB. Peptides longer than 30 amino acids are left out, because the models do not know them.",
    inputs: ["identified-spectra"],
    outputs: ["identified-spectra"],
    install: {
      conda: 'conda install -c conda-forge -c bioconda "ms2rescore>=4" python=3.11',
      docker: "docker pull quay.io/biocontainers/ms2rescore:<tag>",
      source: "https://github.com/compomics/ms2rescore",
    },
    settings: [{ setting: FRAGMENTATION, text: "{value}" }],
    command: "python run_ms2rescore.py {in} {out} {set.fragmentation}",
    script: { name: "run_ms2rescore.py", code: MS2RESCORE_SCRIPT },
    license: "Apache-2.0",
    language: "Python",
    homepage: "https://ms2rescore.readthedocs.io/",
    citation: "Buur L.M. et al. (2024) MS2Rescore 3.0 is a modular, flexible, and user-friendly platform to boost peptide identifications. Journal of Proteome Research 23(8):3200-3207.",
    popularity: 60,
  },
  {
    id: "flashlfq",
    name: "FlashLFQ",
    dataTypes: ["Proteins"],
    category: "Quantification",
    summary: "Measures the identified peptides in every sample, without labelling.",
    description:
      "FlashLFQ looks up the signal of each identified peptide in the spectra of its sample. When a peptide was identified in one sample and not in another, it looks for the same signal there too (match between runs), which leaves fewer holes in the table. At most 1% of errors is accepted on spectra, peptides and proteins, and the peptides that several proteins share are left out.",
    inputs: ["identified-spectra"],
    outputs: ["peptide-table"],
    install: {
      conda: "conda install -c conda-forge -c bioconda flashlfq python",
      docker: "docker pull quay.io/biocontainers/flashlfq:<tag>",
      source: "https://github.com/smith-chem-wisc/FlashLFQ",
    },
    settings: [{ setting: QUANT_TOLERANCE, text: "{value}" }],
    command: "python run_flashlfq.py {in} {out} {set.quantTolerance}",
    script: { name: "run_flashlfq.py", code: FLASHLFQ_SCRIPT },
    license: "LGPL-3.0",
    language: "C#",
    homepage: "https://github.com/smith-chem-wisc/FlashLFQ",
    citation: "Millikin R.J. et al. (2018) Ultrafast peptide label-free quantification with FlashLFQ. Journal of Proteome Research 17(1):386-391.",
    popularity: 65,
  },
  {
    id: "openms",
    name: "OpenMS",
    dataTypes: ["Proteins"],
    category: "Quantification",
    summary: "Measures the identified peptides in every sample, with the ProteomicsLFQ program of OpenMS.",
    description:
      "OpenMS is a large collection of programs for mass spectrometry. The builder uses ProteomicsLFQ: it draws the signal of each identified peptide over time, aligns the samples with one another, decides which proteins are there with at most 1% of errors, and writes the quantities in the layout of MSstats. A peptide is measured only in the samples where it was identified, which leaves more holes in the table than FlashLFQ does. Peptides that several proteins share are left out.",
    inputs: ["identified-spectra"],
    outputs: ["peptide-table"],
    extraInputs: [{ label: "Proteins of the species, the same as for the search", formats: ["fasta"] }],
    install: {
      conda: 'conda install -c conda-forge -c bioconda "openms>=3.6" python',
      docker: "docker pull quay.io/biocontainers/openms:<tag>",
      source: "https://github.com/OpenMS/OpenMS",
    },
    settings: [{ setting: QUANT_TOLERANCE, text: "{value}" }],
    command: "python run_openms.py {in} {ref} {out} {set.quantTolerance}",
    script: { name: "run_openms.py", code: OPENMS_SCRIPT },
    license: "BSD-3-Clause",
    language: "C++",
    homepage: "https://openms.de/",
    citation: "Pfeuffer J. et al. (2024) OpenMS 3 enables reproducible analysis of large-scale mass spectrometry data. Nature Methods 21:365-367.",
    popularity: 84,
  },
  {
    id: "msstats",
    name: "MSstats",
    dataTypes: ["Proteins"],
    category: "Differential expression",
    summary: "Finds the proteins whose quantity changes between two conditions, from their peptides.",
    description:
      "MSstats brings the samples to the same scale, sums up the peptides of each protein, then tests each protein with a linear model. It takes a peptide missing from a sample as too low to be seen, and estimates it. The result gives the change on a log2 scale, its p-value, and the proteins that were seen in one condition only. Give it at least three samples per condition: with two, it misses most changes. Putting the samples on the same scale supposes that most proteins do not change: when many change in one direction, look at the size of the change as well as the p-value. Every run also writes the quantity of each protein in each sample: it stays in the folder msstats_out.",
    inputs: ["peptide-table"],
    outputs: ["tsv"],
    lists: "proteins",
    install: {
      conda: 'conda install -c conda-forge -c bioconda "bioconductor-msstats>=4.18"',
      source: "https://github.com/Vitek-Lab/MSstats",
    },
    command: "Rscript run_msstats.R {in}",
    outputFiles: { tsv: "msstats_out/proteins_compared.tsv" },
    script: { name: "run_msstats.R", code: MSSTATS_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://msstats.org/",
    citation: "Kohler D. et al. (2023) MSstats version 4.0: statistical analyses of quantitative mass spectrometry-based proteomic experiments with chromatography-based quantification at scale. Journal of Proteome Research 22(5):1466-1482.",
    popularity: 85,
  },
  {
    id: "deqms",
    name: "DEqMS",
    dataTypes: ["Proteins"],
    category: "Differential expression",
    summary: "Finds the proteins that change, and trusts more those measured by many peptides.",
    description:
      "DEqMS builds on limma, the standard test for expression data, and adds what is particular to proteomics: a protein measured by twenty peptides is known better than one measured by a single peptide. Missing values are not filled in, so a protein needs at least two values in each condition to be compared. Putting the samples on the same scale supposes that most proteins do not change: when many change in one direction, look at the size of the change as well as the p-value. Every run also writes the quantity of each protein in each sample: it stays in the folder deqms_out.",
    inputs: ["peptide-table"],
    outputs: ["tsv"],
    lists: "proteins",
    install: {
      conda: 'conda install -c conda-forge -c bioconda "bioconductor-deqms>=1.28"',
      source: "https://github.com/yafeng/DEqMS",
    },
    command: "Rscript run_deqms.R {in}",
    outputFiles: { tsv: "deqms_out/proteins_compared.tsv" },
    script: { name: "run_deqms.R", code: DEQMS_SCRIPT },
    license: "LGPL-3.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/DEqMS/",
    citation: "Zhu Y. et al. (2020) DEqMS: a method for accurate variance estimation in differential protein expression analysis. Molecular & Cellular Proteomics 19(6):1047-1057.",
    popularity: 70,
  },
  {
    id: "bioconductor-msstatstmt",
    name: "MSstatsTMT",
    dataTypes: ["Proteins"],
    category: "Differential expression",
    summary: "Finds the proteins that change between the samples of a TMT mixture.",
    description:
      "MSstatsTMT sums up the peptides of each protein in each TMT channel, brings the channels to the same scale, then tests each protein with a linear model that knows which channels were mixed together. The channels can hold more than two conditions: each is compared with the first, and the second one is passed on to the next step. All the comparisons, and the quantity of each protein in each channel, stay in the folder msstatstmt_out. To compare several mixtures, keep one channel of each for a pool of all the samples. Putting the channels on the same scale supposes that most proteins do not change: look at the size of the change as well as the p-value.",
    inputs: ["tmt-table"],
    outputs: ["tsv"],
    lists: "proteins",
    install: {
      conda: 'conda install -c conda-forge -c bioconda "bioconductor-msstatstmt>=2.18"',
      source: "https://github.com/Vitek-Lab/MSstatsTMT",
    },
    command: "Rscript run_msstatstmt.R {in}",
    outputFiles: { tsv: "msstatstmt_out/proteins_compared.tsv" },
    script: { name: "run_msstatstmt.R", code: MSSTATSTMT_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://msstats.org/msstatstmt/",
    citation: "Huang T. et al. (2020) MSstatsTMT: statistical detection of differentially abundant proteins in experiments with isobaric labeling and multiple mixtures. Molecular & Cellular Proteomics 19(10):1706-1723.",
    popularity: 70,
  },
  {
    id: "pyonsite",
    name: "pyOnsite",
    dataTypes: ["Proteins"],
    category: "Peptide identification",
    summary: "Checks where the phosphates sit in each peptide, and keeps the sure ones.",
    description:
      "A search engine tells that a peptide bears a phosphate, but when several serines, threonines or tyrosines stand close together, it often guesses which one. pyOnsite looks at the few fragments that tell the places apart, and scores each place with the AScore method. The phosphorylated spectra are kept when pyOnsite puts every phosphate where the search did, with a high enough score; the peptides without phosphate go through unchanged. Use it after Comet and Percolator, with phosphorylation turned on in Comet.",
    inputs: ["identified-spectra"],
    outputs: ["identified-spectra"],
    install: {
      conda: "conda install -c conda-forge python=3.12 pip && pip install pyonsite",
      source: "https://github.com/bigbio/onsite",
    },
    settings: [
      { setting: FRAGMENT_TOLERANCE, text: "{value}" },
      { setting: ASCORE, text: "{value}" },
    ],
    command: "python run_onsite.py {in} {out} {set.fragmentTolerance} {set.ascore}",
    script: { name: "run_onsite.py", code: PYONSITE_SCRIPT },
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/bigbio/onsite",
    citation: "Beausoleil S.A. et al. (2006) A probability-based approach for high-throughput protein phosphorylation analysis and site localization. Nature Biotechnology 24(10):1285-1292.",
    popularity: 45,
  },
  {
    id: "bioconductor-msstatsptm",
    name: "MSstatsPTM",
    dataTypes: ["Proteins"],
    category: "Differential expression",
    summary: "Finds the phosphorylation sites that change between two conditions.",
    description:
      "MSstatsPTM works site by site, where MSstats works protein by protein: it brings the samples to the same scale, so that the typical peptide does not change, sums up the peptides that bear the same phosphates, then tests each site. The protein sequences give the position of each site in its protein, such as S83. A peptide with two phosphates makes a line of its own. A site can go up because its protein does: to tell the two apart, measure the proteins of the same samples without enrichment and compare both results. The quantity of each site in each sample stays in the folder msstatsptm_out.",
    inputs: ["peptide-table"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Proteins of the species, the file used for the search", formats: ["fasta"] }],
    install: {
      conda: 'conda install -c conda-forge -c bioconda "bioconductor-msstatsptm>=2.12"',
      source: "https://github.com/Vitek-Lab/MSstatsPTM",
    },
    command: "Rscript run_msstatsptm.R {in} {ref}",
    outputFiles: { tsv: "msstatsptm_out/sites_compared.tsv" },
    script: { name: "run_msstatsptm.R", code: MSSTATSPTM_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/MSstatsPTM/",
    citation: "Kohler D. et al. (2023) MSstatsPTM: statistical relative quantification of posttranslational modifications in bottom-up mass spectrometry-based proteomics. Molecular & Cellular Proteomics 22(1):100477.",
    popularity: 60,
  },
  {
    id: "bioconductor-phosr",
    name: "PhosR",
    dataTypes: ["Proteins"],
    category: "Functional analysis",
    summary: "Tells which kinases became more or less active, from the sites that change.",
    description:
      "A kinase is the enzyme that adds phosphates. When the sites that a kinase is known to phosphorylate go up together, the kinase is probably more active. PhosR holds lists of such sites, and this step ranks all the sites measured to see whether those of each kinase stand at the top or at the bottom. It reads the table of MSstatsPTM. Only kinases with more than three known sites in the table are tested, so a kinase that is missing was not measured, which is not the same as unchanged. Names that start with Yang are lists chosen by the authors of PhosR.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    install: {
      conda: 'conda install -c conda-forge -c bioconda "bioconductor-phosr>=1.20"',
      source: "https://github.com/PYangLab/PhosR",
    },
    settings: [{ setting: KINASE_ORGANISM, text: "{value}" }],
    command: "Rscript run_phosr.R {in} {out} {set.kinaseOrganism}",
    script: { name: "run_phosr.R", code: PHOSR_SCRIPT },
    license: "GPL-3.0",
    language: "R",
    homepage: "https://pyanglab.github.io/PhosR/",
    citation: "Kim H.J. et al. (2021) PhosR enables processing and functional analysis of phosphoproteomic data. Cell Reports 34(8):108771.",
    popularity: 55,
  },
  {
    id: "bioconductor-msstatsconvert",
    name: "MSstatsConvert",
    dataTypes: ["Proteins"],
    category: "Format conversion",
    summary: "Reads the report of MaxQuant, DIA-NN or FragPipe, so that the statistics can start from it.",
    description:
      "If your spectra were already searched with MaxQuant, DIA-NN or FragPipe, this step picks up their table and hands it to MSstats, DEqMS and the other statistics. It recognises the program from the columns, keeps at most 1% of errors, and leaves out the contaminants that the program marks as such and the peptides that several proteins share. In the sample sheet, the sample is the name of the run in the report, and the file can be the same on every line.",
    inputs: ["quant-report"],
    outputs: ["peptide-table"],
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: 'conda install -c conda-forge -c bioconda "bioconductor-msstatsconvert>=1.20" r-arrow',
      source: "https://github.com/Vitek-Lab/MSstatsConvert",
    },
    command: "Rscript run_convert.R {in} {out}",
    comparesSamples: true,
    script: { name: "run_convert.R", code: MSSTATSCONVERT_SCRIPT },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/MSstatsConvert/",
    citation: "Kohler D. et al. (2023) MSstats version 4.0: statistical analyses of quantitative mass spectrometry-based proteomic experiments with chromatography-based quantification at scale. Journal of Proteome Research 22(5):1466-1482.",
    popularity: 50,
  },
  {
    id: "alphadia",
    name: "AlphaDIA",
    dataTypes: ["Proteins"],
    category: "Peptide identification",
    summary: "Finds and measures the peptides of DIA runs, from the protein sequences alone.",
    description:
      "In data-independent acquisition (DIA), each spectrum mixes the fragments of many peptides. AlphaDIA predicts what every peptide of the species should look like, its fragments and its time, then looks for those signals in the runs, keeps at most 1% of errors on peptides and proteins, and measures them in every sample. No library is needed: give it the proteins of the species (FASTA from UniProt), with the usual contaminants added. Cysteines are taken as blocked by iodoacetamide, and no other change is searched, to spare the memory, which grows with the number of proteins. The prediction is the long part without a graphics card; it is done once, and kept for the next run. Peptides shared by several proteins are left out.",
    inputs: ["mzml"],
    outputs: ["peptide-table"],
    extraInputs: [
      { label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] },
      { label: "Proteins of the species", formats: ["fasta"] },
    ],
    install: {
      conda: 'conda install -c conda-forge python=3.11 "pytorch=2.6" pip && pip install "alphadia==2.8.0"',
      source: "https://github.com/MannLabs/alphadia",
    },
    settings: [
      { setting: MASS_SPECTROMETER, text: "{value}" },
      { setting: PRECURSOR_TOLERANCE, text: "{value}" },
      { setting: FRAGMENT_TOLERANCE, text: "{value}" },
      { setting: MISSED_CLEAVAGES_PREDICTED, text: "{value}" },
    ],
    command:
      "python run_alphadia.py {in} {ref} {out} {set.massSpectrometer} {set.precursorTolerance} {set.fragmentTolerance} {set.missedCleavages}",
    comparesSamples: true,
    script: { name: "run_alphadia.py", code: ALPHADIA_SCRIPT },
    license: "Apache-2.0",
    language: "Python",
    homepage: "https://alphadia.readthedocs.io/",
    citation: "Wallmann G. et al. (2025) AlphaDIA enables DIA transfer learning for feature-free proteomics. Nature Biotechnology 44(7):1168-1177.",
    popularity: 68,
  },
  {
    id: "alphapeptdeep",
    name: "AlphaPeptDeep",
    dataTypes: ["Proteins"],
    category: "Peptide identification",
    summary: "Turns the peptides found in DDA runs into a library to search DIA runs with.",
    description:
      "AlphaPeptDeep predicts, with neural networks, how a peptide breaks in a mass spectrometer. Here it takes the peptides that you already identified by data-dependent acquisition (DDA), on the same kind of sample, and writes a library for data-independent acquisition (DIA): the six strongest fragments of each peptide as predicted, and the time at which it was observed. Only peptides found with at most 1% of errors, and that belong to a single protein, go in. The DIA runs should use the same gradient as the DDA ones, or one close to it.",
    inputs: ["identified-spectra"],
    outputs: ["spectral-library"],
    install: {
      conda: 'conda install -c conda-forge python=3.11 "pytorch=2.6" pip && pip install "peptdeep==1.5.1"',
      source: "https://github.com/MannLabs/alphapeptdeep",
    },
    settings: [{ setting: MASS_SPECTROMETER, text: "{value}" }],
    command: "python run_peptdeep.py {in} {out} {set.massSpectrometer}",
    script: { name: "run_peptdeep.py", code: ALPHAPEPTDEEP_SCRIPT },
    license: "Apache-2.0",
    language: "Python",
    homepage: "https://github.com/MannLabs/alphapeptdeep",
    citation: "Zeng W.F. et al. (2022) AlphaPeptDeep: a modular deep learning framework to predict peptide properties for proteomics. Nature Communications 13:7238.",
    popularity: 66,
  },
  {
    id: "openswath",
    name: "OpenSWATH",
    dataTypes: ["Proteins"],
    category: "Peptide identification",
    summary: "Draws and scores the signal of each peptide of a library in a DIA run.",
    description:
      "OpenSWATH, part of OpenMS, follows each fragment of the library over time in a run of data-independent acquisition (DIA), and scores the places where the fragments of one peptide rise together. It adds false peptides, the real ones read backwards, which the next step, PyProphet, uses to count the errors. When the windows of masses overlap, each peptide is measured in the window where it lies closest to the middle. It only finds what is in the library: that can come from AlphaPeptDeep, or from another program that exports the layout of OpenSWATH.",
    inputs: ["mzml"],
    outputs: ["osw"],
    extraInputs: [{ label: "Library of peptides", formats: ["spectral-library"] }],
    install: {
      conda: 'conda install -c conda-forge -c bioconda "openms>=3.6" python',
      docker: "docker pull quay.io/biocontainers/openms:<tag>",
      source: "https://github.com/OpenMS/OpenMS",
    },
    settings: [{ setting: QUANT_TOLERANCE, text: "{value}" }],
    command: "python run_openswath.py {in} {ref} {out} {set.quantTolerance}",
    script: { name: "run_openswath.py", code: OPENSWATH_SCRIPT },
    license: "BSD-3-Clause",
    language: "C++",
    homepage: "https://openms.de/",
    citation: "Röst H.L. et al. (2014) OpenSWATH enables automated, targeted analysis of data-independent acquisition MS data. Nature Biotechnology 32(3):219-223.",
    popularity: 74,
  },
  {
    id: "pyprophet",
    name: "PyProphet",
    dataTypes: ["Proteins"],
    category: "Peptide identification",
    summary: "Tells the real signals of OpenSWATH from the false ones, over all the samples.",
    description:
      "PyProphet weighs some thirty measures of OpenSWATH together, and learns from the false peptides which signals to believe. It puts all the samples together, then keeps the peptides and the proteins that hold with at most 1% of errors over the whole experiment. A peptide accepted that way is measured in each sample where its signal has less than 5% of errors, which leaves fewer holes in the table. Peptides shared by several proteins are left out.",
    inputs: ["osw"],
    outputs: ["peptide-table"],
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }],
    install: {
      conda: 'conda install -c conda-forge -c bioconda "pyprophet>=3" "scipy<1.18"',
      docker: "docker pull quay.io/biocontainers/pyprophet:<tag>",
      source: "https://github.com/PyProphet/pyprophet",
    },
    command: "python run_pyprophet.py {in} {out}",
    comparesSamples: true,
    script: { name: "run_pyprophet.py", code: PYPROPHET_SCRIPT },
    license: "BSD-3-Clause",
    language: "Python",
    homepage: "https://github.com/PyProphet/pyprophet",
    citation: "Rosenberger G. et al. (2017) Statistical control of peptide and protein error rates in large-scale targeted data-independent acquisition analyses. Nature Methods 14(9):921-927.",
    popularity: 67,
  },
  {
    id: "iq",
    name: "iq",
    dataTypes: ["Proteins"],
    category: "Differential expression",
    summary: "Measures the proteins with MaxLFQ, then finds those that change.",
    description:
      "iq brings to R the MaxLFQ method of MaxQuant: the quantity of a protein comes from the ratios of its peptides between samples, two by two, so a peptide that flies better than another does not weigh more. It is very fast. The builder brings the samples to the same scale first, and compares the conditions with limma afterwards. Missing values are not filled in, so a protein needs at least two values in each condition to be compared. Putting the samples on the same scale supposes that most proteins do not change: when many change in one direction, look at the size of the change as well as the p-value. The quantity of each protein in each sample stays in the folder iq_out.",
    inputs: ["peptide-table"],
    outputs: ["tsv"],
    lists: "proteins",
    install: {
      conda: "conda install -c conda-forge -c bioconda r-iq bioconductor-limma",
      source: "https://github.com/tvpham/iq",
    },
    settings: [{ setting: METHIONINE, text: "{value}" }],
    command: "Rscript run_iq.R {in} {set.methionine}",
    outputFiles: { tsv: "iq_out/proteins_compared.tsv" },
    script: { name: "run_iq.R", code: IQ_SCRIPT },
    license: "BSD-3-Clause",
    language: "R",
    homepage: "https://github.com/tvpham/iq",
    citation: "Pham T.V. et al. (2020) iq: an R package to estimate relative protein abundances from ion quantification in DIA-MS-based proteomics. Bioinformatics 36(8):2611-2613.",
    popularity: 58,
  },
  {
    id: "limpa",
    name: "limpa",
    dataTypes: ["Proteins"],
    category: "Differential expression",
    summary: "Finds the proteins that change, and learns from the missing values instead of filling them.",
    description:
      "In proteomics a value is often missing because the peptide was too scarce to be seen. limpa learns from your data how the chance of missing a peptide grows as its quantity falls, and uses each hole as a piece of information on the protein, with the uncertainty that comes with it. Every protein gets a value in every sample, so none is left out of the comparison, which limma then makes. Putting the samples on the same scale supposes that most proteins do not change: when many change in one direction, look at the size of the change as well as the p-value. The quantities, and the curve that it learned, stay in the folder limpa_out.",
    inputs: ["peptide-table"],
    outputs: ["tsv"],
    lists: "proteins",
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-limpa",
      source: "https://github.com/SmythLab/limpa",
    },
    settings: [{ setting: METHIONINE, text: "{value}" }],
    command: "Rscript run_limpa.R {in} {set.methionine}",
    outputFiles: { tsv: "limpa_out/proteins_compared.tsv" },
    script: { name: "run_limpa.R", code: LIMPA_SCRIPT },
    license: "GPL-2.0-or-later",
    language: "R",
    homepage: "https://bioconductor.org/packages/limpa/",
    citation: "Li M. and Smyth G.K. (2023) Neither random nor censored: estimating intensity-dependent probabilities for missing values in label-free proteomics. Bioinformatics 39(5):btad200.",
    popularity: 55,
  },
  {
    id: "fasttree",
    name: "FastTree",
    dataTypes: ["DNA", "Proteins"],
    category: "Phylogenetics",
    summary: "Fast maximum-likelihood trees, for up to a million sequences.",
    description:
      "FastTree infers an approximate maximum-likelihood tree from an alignment, in a fraction of the time of IQ-TREE, and gives each branch a local support between 0 and 1. It takes the LG model for proteins and the GTR model for DNA. Use it for thousands of sequences or for a first look, and IQ-TREE for the final tree of an article.",
    inputs: ["msa"],
    outputs: ["newick"],
    install: {
      conda: "conda install -c conda-forge -c bioconda fasttree",
      docker: "docker pull quay.io/biocontainers/fasttree:<tag>",
      source: "https://github.com/morgannprice/fasttree",
    },
    command:
      "FastTree $(if grep -qi '^[^>]*[efilpq]' {in}; then echo '-lg'; else echo '-nt -gtr'; fi) -gamma {in} > {out}",
    license: "GPL-2.0-or-later",
    language: "C",
    homepage: "https://www.microbesonline.org/fasttree/",
    citation: "Price M.N. et al. (2010) FastTree 2: approximately maximum-likelihood trees for large alignments. PLoS ONE 5(3):e9490.",
    popularity: 82,
  },
  {
    id: "rapidnj",
    name: "RapidNJ",
    dataTypes: ["DNA", "Proteins"],
    category: "Phylogenetics",
    summary: "Neighbour-joining trees in seconds, with bootstrap.",
    description:
      "RapidNJ builds a neighbour-joining tree from the distances between aligned sequences, with 100 bootstrap replicates. It is very fast and light, but less accurate than maximum likelihood when the sequences are distant.",
    inputs: ["msa"],
    outputs: ["newick"],
    install: {
      conda: "conda install -c conda-forge -c bioconda rapidnj",
      docker: "docker pull quay.io/biocontainers/rapidnj:<tag>",
      source: "https://github.com/somme89/rapidNJ",
    },
    command:
      "awk '/^>/ { print $1; next } { print }' {in} > rapidnj_in.fa && rapidnj rapidnj_in.fa -i fa -t $(if grep -qi '^[^>]*[efilpq]' {in}; then echo 'p'; else echo 'd'; fi) -c {threads} -b 100 | tr -d \"'\" > {out}",
    license: "GPL-2.0-only",
    language: "C++",
    homepage: "http://birc.au.dk/software/rapidnj/",
    citation: "Simonsen M. et al. (2008) Rapid neighbour-joining. Algorithms in Bioinformatics (WABI), LNCS 5251:113-122.",
    popularity: 62,
  },
  {
    id: "fastme",
    name: "FastME",
    dataTypes: ["DNA", "Proteins"],
    category: "Phylogenetics",
    summary: "Distance-based trees, improved by rearranging branches.",
    description:
      "FastME computes the distances between aligned sequences, starts from a quick tree and improves it by moving branches until the tree is as short as possible (balanced minimum evolution). It takes the LG model for proteins and the F84 model for DNA. It is as quick as neighbour joining, and usually more accurate.",
    inputs: ["msa"],
    outputs: ["newick"],
    install: {
      conda: "conda install -c conda-forge -c bioconda fastme",
      docker: "docker pull quay.io/biocontainers/fastme:<tag>",
      source: "https://gite.lirmm.fr/atgc/FastME",
    },
    command:
      "awk '/^>/ { id[++n] = substr($1, 2); next } { s[n] = s[n] $1 } END { print n, length(s[1]); for (i = 1; i <= n; i++) print id[i], s[i] }' {in} > fastme_in.phy && fastme -i fastme_in.phy $(if grep -qi '^[^>]*[efilpq]' {in}; then echo '-pLG'; else echo '-dF84'; fi) -g -s -T {threads} -o fastme_out.nwk && cp fastme_out.nwk {out}",
    license: "GPL-3.0-only",
    language: "C",
    homepage: "http://www.atgc-montpellier.fr/fastme/",
    citation: "Lefort V. et al. (2015) FastME 2.0: a comprehensive, accurate, and fast distance-based phylogeny inference program. Molecular Biology and Evolution 32(10):2798-2800.",
    popularity: 66,
  },
  {
    id: "astral",
    name: "ASTRAL",
    dataTypes: ["DNA", "Proteins"],
    category: "Phylogenetics",
    summary: "Builds the tree of the species from the trees of many genes.",
    description:
      "Genes do not all tell the same story: their trees can differ from the tree of the species. ASTRAL reads one tree per gene, or files with many trees, and finds the species tree that agrees with most of them, with a support for each branch. In this step, each sample of the pipeline is a gene, and the sequences must have the same species names in every gene.",
    inputs: ["newick"],
    outputs: ["newick"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda astral-tree",
      docker: "docker pull quay.io/biocontainers/astral-tree:<tag>",
      source: "https://github.com/smirarab/ASTRAL",
    },
    command:
      "while IFS=$'\\t' read -r name condition file; do cat \"$file\"; echo; done < <(tail -n +2 {in}) | grep . > astral_genes.nwk && astral -i astral_genes.nwk -o {out}",
    license: "Apache-2.0",
    language: "Java",
    homepage: "https://github.com/smirarab/ASTRAL",
    citation: "Zhang C. et al. (2018) ASTRAL-III: polynomial time species tree reconstruction from partially resolved gene trees. BMC Bioinformatics 19(Suppl 6):153.",
    popularity: 74,
  },
  {
    id: "modeltest-ng",
    name: "ModelTest-NG",
    dataTypes: ["DNA", "Proteins"],
    category: "Phylogenetics",
    summary: "Finds the evolution model that fits an alignment best.",
    description:
      "ModelTest-NG fits many substitution models to an alignment and ranks them. The step writes the best model for each of the three usual criteria (BIC, AIC and AICc). Give that model to a tree program that does not choose one by itself.",
    inputs: ["msa"],
    outputs: ["tsv"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda modeltest-ng",
      docker: "docker pull quay.io/biocontainers/modeltest-ng:<tag>",
      source: "https://github.com/ddarriba/modeltest",
    },
    command:
      "modeltest-ng -i {in} -d $(if grep -qi '^[^>]*[efilpq]' {in}; then echo 'aa'; else echo 'nt'; fi) -p {threads} -o modeltest_out --force > modeltest.log && awk 'BEGIN { print \"criterion\\tmodel\" } /^Best model according to/ { c = $5 } /^Model:/ { print c \"\\t\" $2 }' modeltest_out.out > {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/ddarriba/modeltest",
    citation: "Darriba D. et al. (2020) ModelTest-NG: a new and scalable tool for the selection of DNA and protein evolutionary models. Molecular Biology and Evolution 37(1):291-294.",
    popularity: 68,
  },
  {
    id: "phyx",
    name: "Phyx",
    dataTypes: ["DNA", "Proteins"],
    category: "Phylogenetics",
    summary: "Roots a tree on the outgroup you name.",
    description:
      "Most tree programs write a tree without a root. Phyx is a set of small programs for trees and alignments; this step uses pxrr, which places the root on the branch of the outgroup, a sequence known to have split off before all the others.",
    inputs: ["newick"],
    outputs: ["newick"],
    install: {
      conda: "conda install -c conda-forge -c bioconda phyx",
      docker: "docker pull quay.io/biocontainers/phyx:<tag>",
      source: "https://github.com/FePhyFoFum/phyx",
    },
    settings: [{ setting: OUTGROUP, text: "{value}" }],
    command:
      "pxrr -t {in} -g {set.outgroup} -o {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/FePhyFoFum/phyx",
    citation: "Brown J.W. et al. (2017) Phyx: phylogenetic tools for unix. Bioinformatics 33(12):1886-1888.",
    popularity: 52,
  },
  {
    id: "tqdist",
    name: "tqDist",
    dataTypes: ["DNA", "Proteins"],
    category: "Phylogenetics",
    summary: "Measures how much two trees differ.",
    description:
      "tqDist takes every group of four species and counts those that the two trees connect in different ways. The quartet distance is 0 for the same tree, and about 0.67 for two random trees. Branch lengths and roots do not count. Both trees must hold the same names.",
    inputs: ["newick"],
    outputs: ["tsv"],
    reportOnly: true,
    extraInputs: [{ label: "Tree to compare with", formats: ["newick"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda tqdist",
      docker: "docker pull quay.io/biocontainers/tqdist:<tag>",
      source: "https://www.birc.au.dk/~cstorm/software/tqdist/",
    },
    command:
      "quartet_dist -v {in} {ref} > tqdist_out.txt && awk 'BEGIN { OFS = \"\\t\"; print \"leaves\", \"quartets\", \"different_quartets\", \"quartet_distance\" } { print $1, $2, $3, $4 }' tqdist_out.txt > {out}",
    license: "GPL",
    language: "C++",
    homepage: "http://users-cs.au.dk/cstorm/software/tqdist/",
    citation: "Sand A. et al. (2014) tqDist: a library for computing the quartet and triplet distances between binary or general trees. Bioinformatics 30(14):2079-2080.",
    popularity: 45,
  },
  {
    id: "trimal",
    name: "trimAl",
    dataTypes: ["DNA", "Proteins"],
    category: "Multiple alignment",
    summary: "Removes the unreliable columns of an alignment.",
    description:
      "Columns full of gaps or poorly aligned blur a tree. trimAl removes them, and picks its own thresholds from the alignment (automated1 mode, made for maximum-likelihood trees). It is the usual step between an aligner such as MAFFT and a tree program.",
    inputs: ["msa"],
    outputs: ["msa"],
    install: {
      conda: "conda install -c conda-forge -c bioconda trimal",
      docker: "docker pull quay.io/biocontainers/trimal:<tag>",
      source: "https://github.com/inab/trimal",
    },
    command:
      "trimal -in {in} -out {out} -fasta -automated1",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "https://trimal.readthedocs.io",
    citation: "Capella-Gutiérrez S. et al. (2009) trimAl: a tool for automated alignment trimming in large-scale phylogenetic analyses. Bioinformatics 25(15):1972-1973.",
    popularity: 80,
  },
  {
    id: "amas",
    name: "AMAS",
    dataTypes: ["DNA", "Proteins"],
    category: "Multiple alignment",
    summary: "Joins the alignments of several genes into one.",
    description:
      "AMAS puts the alignments of several genes end to end, matching the sequences by name, so that one tree can be built from all of them. A species missing from a gene is filled with question marks. In this step, each sample of the pipeline is a gene. The positions of the genes are written in amas_partitions.txt.",
    inputs: ["msa"],
    outputs: ["msa"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda amas",
      docker: "docker pull quay.io/biocontainers/amas:<tag>",
      source: "https://github.com/marekborowiec/AMAS",
    },
    command:
      "rm -rf amas_in && mkdir amas_in && while IFS=$'\\t' read -r name condition file; do cp \"$file\" \"amas_in/$name.fa\"; done < <(tail -n +2 {in}) && AMAS.py concat -i amas_in/*.fa -f fasta -d $(if grep -qi '^[^>]*[efilpq]' amas_in/*.fa; then echo aa; else echo dna; fi) -u fasta -p amas_partitions.txt -t amas_out.fa -e && cp amas_out.fa {out}",
    license: "GPL-3.0-or-later",
    language: "Python",
    homepage: "https://github.com/marekborowiec/AMAS",
    citation: "Borowiec M.L. (2016) AMAS: a fast tool for alignment manipulation and computing of summary statistics. PeerJ 4:e1660.",
    popularity: 56,
  },
  {
    id: "tcoffee",
    name: "T-Coffee",
    dataTypes: ["Proteins", "DNA", "RNA"],
    category: "Multiple alignment",
    summary: "Careful alignment of small sets of sequences.",
    description:
      "T-Coffee compares every pair of sequences first, and uses all these comparisons to build the alignment. It is slower than MAFFT or Clustal Omega: keep it for up to about a hundred sequences.",
    inputs: ["fasta"],
    outputs: ["msa"],
    install: {
      conda: "conda install -c conda-forge -c bioconda t-coffee",
      docker: "docker pull quay.io/biocontainers/t-coffee:<tag>",
      source: "https://github.com/cbcrg/tcoffee",
    },
    command:
      "t_coffee {in} -output fasta_aln -outfile tcoffee_out.fa -n_core {threads} -quiet && cp tcoffee_out.fa {out}",
    license: "GPL-2.0-only",
    language: "C",
    homepage: "http://www.tcoffee.org/Projects/tcoffee/",
    citation: "Notredame C. et al. (2000) T-Coffee: a novel method for fast and accurate multiple sequence alignment. Journal of Molecular Biology 302(1):205-217.",
    popularity: 72,
  },
  {
    id: "fsa",
    name: "FSA",
    dataTypes: ["Proteins", "DNA", "RNA"],
    category: "Multiple alignment",
    summary: "Alignment that leaves apart what cannot be aligned with confidence.",
    description:
      "FSA estimates how likely each pair of letters is to be aligned, and leaves unsure regions unaligned instead of forcing them together. It makes few false matches, but it is slow: keep it for some tens of sequences.",
    inputs: ["fasta"],
    outputs: ["msa"],
    install: {
      conda: "conda install -c conda-forge -c bioconda fsa",
      docker: "docker pull quay.io/biocontainers/fsa:<tag>",
      source: "https://fsa.sourceforge.net/",
    },
    command:
      "fsa {in} > {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "http://fsa.sourceforge.net/",
    citation: "Bradley R.K. et al. (2009) Fast statistical alignment. PLoS Computational Biology 5(5):e1000392.",
    popularity: 50,
  },
  {
    id: "famsa",
    name: "FAMSA",
    dataTypes: ["Proteins"],
    category: "Multiple alignment",
    summary: "Aligns very large protein families, up to millions of sequences.",
    description:
      "FAMSA aligns protein families of thousands to millions of sequences in minutes, with little memory. For a few tens of sequences, MAFFT is more accurate. It only reads proteins.",
    inputs: ["fasta"],
    outputs: ["msa"],
    install: {
      conda: "conda install -c conda-forge -c bioconda famsa",
      docker: "docker pull quay.io/biocontainers/famsa:<tag>",
      source: "https://github.com/refresh-bio/FAMSA",
    },
    command:
      "famsa -t {threads} {in} {out}",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "https://github.com/refresh-bio/FAMSA",
    citation: "Deorowicz S. et al. (2016) FAMSA: fast and accurate multiple sequence alignment of huge protein families. Scientific Reports 6:33964.",
    popularity: 58,
  },
  {
    id: "weblogo_3",
    name: "WebLogo",
    dataTypes: ["Proteins", "DNA", "RNA"],
    category: "Visualisation",
    summary: "Draws an alignment as a sequence logo.",
    description:
      "In a sequence logo, each position of the alignment is a stack of letters: the taller the stack, the more conserved the position, and the most frequent letter is on top. It suits a motif or a domain of up to a few hundred positions. Nothing reads the figure back, so the pipeline ends there.",
    inputs: ["msa"],
    outputs: ["png", "pdf"],
    install: {
      conda: "conda install -c conda-forge -c bioconda weblogo \"setuptools<81\" \"ghostscript<10\"",
      docker: "docker pull quay.io/biocontainers/weblogo:<tag>",
      source: "https://github.com/WebLogo/weblogo",
    },
    formatOptions: { png: "png", pdf: "pdf" },
    command:
      "weblogo -f {in} -D fasta -F {format} -o {out} -c auto -n 60 --scale-width no",
    license: "MIT",
    language: "Python",
    homepage: "http://weblogo.threeplusone.com",
    citation: "Crooks G.E. et al. (2004) WebLogo: a sequence logo generator. Genome Research 14(6):1188-1190.",
    popularity: 66,
  },
  {
    id: "viennarna",
    name: "ViennaRNA",
    dataTypes: ["RNA"],
    category: "Structure prediction",
    summary: "Predicts how RNA molecules fold.",
    description:
      "RNAfold, from the ViennaRNA package, finds the fold with the lowest free energy for each RNA. The step writes one line per sequence with its length, its energy in kcal/mol and its structure, where each pair of brackets is a base pair. It is reliable for short RNAs, much less beyond a few hundred bases.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda viennarna",
      docker: "docker pull quay.io/biocontainers/viennarna:<tag>",
      source: "https://github.com/ViennaRNA/ViennaRNA",
    },
    command:
      "RNAfold --noPS --jobs={threads} -i {in} > rnafold_out.txt && awk 'BEGIN { OFS = \"\\t\"; print \"name\", \"length\", \"energy\", \"structure\", \"sequence\" } /^>/ { n = substr($1, 2); next } /^[A-Za-z]/ { s = $1; next } { e = substr($0, length(s) + 1); gsub(/[() ]/, \"\", e); print n, length(s), e, substr($0, 1, length(s)), s }' rnafold_out.txt > {out}",
    license: "Free to use, including commercially; contact the authors to include it in a commercial product",
    language: "C",
    homepage: "https://www.tbi.univie.ac.at/RNA/",
    citation: "Lorenz R. et al. (2011) ViennaRNA Package 2.0. Algorithms for Molecular Biology 6:26.",
    popularity: 78,
  },
  {
    id: "trnascan-se",
    name: "tRNAscan-SE",
    dataTypes: ["DNA"],
    category: "Genome annotation",
    summary: "Finds the transfer RNA genes of a genome.",
    description:
      "tRNAscan-SE looks for transfer RNA genes with models of their sequence and their fold, and tells the amino acid each one carries. It is the reference tool for tRNAs. Choose the kind of organism: the models differ.",
    inputs: ["fasta"],
    outputs: ["gff3", "bed"],
    install: {
      conda: "conda install -c conda-forge -c bioconda trnascan-se",
      docker: "docker pull quay.io/biocontainers/trnascan-se:<tag>",
      source: "https://github.com/UCSC-LoweLab/tRNAscan-SE",
    },
    settings: [{ setting: TRNA_ORGANISM, text: { bacteria: "-B", archaea: "-A", eukaryote: "-E" } }],
    command:
      "rm -f trnascan.gff3 trnascan.bed trnascan.txt && tRNAscan-SE {set.trnaOrganism} --thread {threads} -Q -o trnascan.txt --gff trnascan.gff3 --bed trnascan.bed {in}",
    outputFiles: { gff3: "trnascan.gff3", bed: "trnascan.bed" },
    license: "GPL-3.0-or-later",
    language: "Perl",
    homepage: "http://trna.ucsc.edu/tRNAscan-SE/",
    citation: "Chan P.P. et al. (2021) tRNAscan-SE 2.0: improved detection and functional classification of transfer RNA genes. Nucleic Acids Research 49(16):9077-9096.",
    popularity: 76,
  },
  {
    id: "aragorn",
    name: "ARAGORN",
    dataTypes: ["DNA"],
    category: "Genome annotation",
    summary: "Finds tRNA and tmRNA genes in a second.",
    description:
      "ARAGORN finds transfer RNA genes and transfer-messenger RNA genes, which rescue stalled ribosomes in bacteria. It is much faster than tRNAscan-SE, and Prokka uses it. The step reads each sequence as a linear one, so a gene cut by the end of a contig is not joined.",
    inputs: ["fasta"],
    outputs: ["gff3"],
    install: {
      conda: "conda install -c conda-forge -c bioconda aragorn",
      docker: "docker pull quay.io/biocontainers/aragorn:<tag>",
      source: "http://www.ansikte.se/ARAGORN/",
    },
    command:
      "aragorn -t -m -l -w -o aragorn_out.txt {in} && awk 'BEGIN { OFS = \"\\t\"; print \"##gff-version 3\" } /^>/ { c = substr($1, 2); next } /\\[[0-9]+,[0-9]+\\]/ { p = $3; s = (p ~ /^c/) ? \"-\" : \"+\"; gsub(/[^0-9,]/, \"\", p); split(p, q, \",\"); print c, \"ARAGORN\", ($2 ~ /^tmRNA/ ? \"tmRNA\" : \"tRNA\"), q[1], q[2], \".\", s, \".\", \"ID=\" c \"_rna\" ++n \";Name=\" $2 }' aragorn_out.txt > {out}",
    license: "GPL-3.0",
    language: "C",
    homepage: "http://www.ansikte.se/ARAGORN/",
    citation: "Laslett D. and Canback B. (2004) ARAGORN, a program to detect tRNA genes and tmRNA genes in nucleotide sequences. Nucleic Acids Research 32(1):11-16.",
    popularity: 60,
  },
  {
    id: "pilercr",
    name: "PILER-CR",
    dataTypes: ["DNA"],
    category: "Genome annotation",
    summary: "Finds CRISPR arrays in bacterial and archaeal genomes.",
    description:
      "A CRISPR array is a row of identical short repeats, separated by pieces of past viruses. PILER-CR finds these arrays in a genome. The step writes one line per array, with the repeat it is made of as its name and the number of copies as its score.",
    inputs: ["fasta"],
    outputs: ["bed"],
    install: {
      conda: "conda install -c conda-forge -c bioconda piler-cr",
      docker: "docker pull quay.io/biocontainers/piler-cr:<tag>",
      source: "https://www.drive5.com/pilercr/",
    },
    command:
      "awk '/^>/ { print $1; next } { print }' {in} > pilercr_in.fa && pilercr -in pilercr_in.fa -out pilercr_out.txt -quiet && awk 'BEGIN { OFS = \"\\t\" } /^Array [0-9]+/ { a = $2; next } /^>/ && a { name[a] = substr($1, 2); a = 0; next } /^SUMMARY BY SIMILARITY/ { on = 1; next } /^SUMMARY BY POSITION/ { on = 0 } on && $1 ~ /^[0-9]+$/ { gsub(/-/, \"\", $NF); print name[$1], $3 - 1, $3 - 1 + $4, $NF, $5, \".\" }' pilercr_out.txt > {out}",
    license: "Public domain",
    language: "C++",
    homepage: "https://www.drive5.com/pilercr/",
    citation: "Edgar R.C. (2007) PILER-CR: fast and accurate identification of CRISPR repeats. BMC Bioinformatics 8:18.",
    popularity: 50,
  },
  {
    id: "glimmer",
    name: "Glimmer",
    dataTypes: ["DNA"],
    category: "Gene finding",
    summary: "Finds the genes of a bacterial genome.",
    description:
      "Glimmer learns what coding DNA looks like from the long open reading frames of the genome itself, then finds the genes. It suits bacteria, archaea and viruses, whose genes have no introns, and it needs enough DNA to learn from: a whole genome, not a single gene.",
    inputs: ["fasta"],
    outputs: ["gff3"],
    install: {
      conda: "conda install -c conda-forge -c bioconda glimmer",
      docker: "docker pull quay.io/biocontainers/glimmer:<tag>",
      source: "https://ccb.jhu.edu/software/glimmer/",
    },
    command:
      "awk '/^>/ { print $1; next } { print }' {in} > glimmer_in.fa && { echo '>all'; grep -v '>' glimmer_in.fa; } > glimmer_all.fa && long-orfs -n -t 1.15 -l glimmer_all.fa glimmer.longorfs && extract -t glimmer_all.fa glimmer.longorfs > glimmer.train && build-icm -r glimmer.icm < glimmer.train && glimmer3 -l -o50 -g110 -t30 glimmer_in.fa glimmer.icm glimmer && awk 'BEGIN { OFS = \"\\t\"; print \"##gff-version 3\" } /^>/ { c = substr($1, 2); next } { s = substr($4, 1, 1); a = $2; b = $3; if (s == \"-\") { a = $3; b = $2 } print c, \"Glimmer\", \"CDS\", a, b, $5, s, 0, \"ID=\" c \"_\" $1 }' glimmer.predict > {out}",
    license: "Artistic-1.0",
    language: "C++",
    homepage: "https://ccb.jhu.edu/software/glimmer/",
    citation: "Delcher A.L. et al. (2007) Identifying bacterial genes and endosymbiont DNA with Glimmer. Bioinformatics 23(6):673-679.",
    popularity: 60,
  },
  {
    id: "augustus",
    name: "AUGUSTUS",
    dataTypes: ["DNA"],
    category: "Gene finding",
    summary: "Finds the genes of a eukaryotic genome, with their introns.",
    description:
      "AUGUSTUS predicts the genes of plants, animals and fungi, with their exons and introns, from the DNA alone. It needs a model trained on a species close to yours: with a distant one, many genes come out wrong. Mask the repeats of a large genome first, in lower case.",
    inputs: ["fasta"],
    outputs: ["gff3"],
    install: {
      conda: "conda install -c conda-forge -c bioconda augustus",
      docker: "docker pull quay.io/biocontainers/augustus:<tag>",
      source: "https://github.com/Gaius-Augustus/Augustus",
    },
    settings: [{ setting: AUGUSTUS_SPECIES, text: "{value}" }],
    command:
      "augustus --species={set.augustusSpecies} --gff3=on {in} > {out}",
    license: "Artistic-1.0",
    language: "C++",
    homepage: "http://bioinf.uni-greifswald.de/augustus",
    citation: "Stanke M. et al. (2008) Using native and syntenically mapped cDNA alignments to improve de novo gene finding. Bioinformatics 24(5):637-644.",
    popularity: 76,
  },
  {
    id: "isescan",
    name: "ISEScan",
    dataTypes: ["DNA"],
    category: "Genome annotation",
    summary: "Finds insertion sequences, the jumping genes of bacteria.",
    description:
      "Insertion sequences are the smallest mobile elements of bacteria: they copy themselves around the genome, break genes and carry resistance. ISEScan recognises them by their transposase and their ends, and gives their family. Count about 10 minutes for a bacterial genome.",
    inputs: ["fasta"],
    outputs: ["tsv", "gff3"],
    install: {
      conda: "conda install -c conda-forge -c bioconda isescan",
      docker: "docker pull quay.io/biocontainers/isescan:<tag>",
      source: "https://github.com/xiezhq/ISEScan",
    },
    command:
      "rm -rf isescan_in isescan_out && mkdir isescan_in && cp {in} isescan_in/genome.fa && isescan.py --seqfile isescan_in/genome.fa --output isescan_out --nthread {threads}",
    outputFiles: { tsv: "isescan_out/isescan_in/genome.fa.tsv", gff3: "isescan_out/isescan_in/genome.fa.gff" },
    license: "Apache-2.0",
    language: "Python",
    homepage: "https://github.com/xiezhq/ISEScan",
    citation: "Xie Z. and Tang H. (2017) ISEScan: automated identification of insertion sequence elements in prokaryotic genomes. Bioinformatics 33(21):3340-3347.",
    popularity: 56,
  },
  {
    id: "trf",
    name: "Tandem Repeats Finder",
    dataTypes: ["DNA"],
    category: "Genome annotation",
    summary: "Finds short patterns repeated in a row.",
    description:
      "Tandem Repeats Finder finds patterns of 1 to 500 bases repeated side by side, such as microsatellites and minisatellites, even when the copies differ a little. The step writes one line per repeat, with its pattern and its number of copies.",
    inputs: ["fasta"],
    outputs: ["bed"],
    install: {
      conda: "conda install -c conda-forge -c bioconda trf",
      docker: "docker pull quay.io/biocontainers/trf:<tag>",
      source: "https://github.com/Benson-Genomics-Lab/TRF",
    },
    command:
      "trf {in} 2 7 7 80 10 50 500 -d -h -ngs > trf_out.txt && awk 'BEGIN { OFS = \"\\t\" } /^@/ { c = substr($1, 2); next } { print c, $1 - 1, $2, $14 \"_x\" $4, ($8 > 1000 ? 1000 : $8), \".\" }' trf_out.txt > {out}",
    license: "AGPL-3.0-or-later",
    language: "C",
    homepage: "http://tandem.bu.edu/trf/trf.html",
    citation: "Benson G. (1999) Tandem repeats finder: a program to analyze DNA sequences. Nucleic Acids Research 27(2):573-580.",
    popularity: 68,
  },
  {
    id: "repeatscout",
    name: "RepeatScout",
    dataTypes: ["DNA"],
    category: "Genome annotation",
    summary: "Finds the repeated families of a new genome.",
    description:
      "RepeatScout finds the sequences that come back many times in a genome, without knowing them beforehand, and writes the consensus of each family. The library can then be used to mask the repeats before looking for genes. It says nothing about what each family is.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda repeatscout",
      docker: "docker pull quay.io/biocontainers/repeatscout:<tag>",
      source: "https://github.com/Dfam-consortium/RepeatScout",
    },
    command:
      "build_lmer_table -sequence {in} -freq repeatscout.freq && RepeatScout -sequence {in} -output repeatscout_out.fa -freq repeatscout.freq && awk '/^>/ { print \">repeat_\" ++n; next } { print }' repeatscout_out.fa > {out}",
    license: "CC0-1.0",
    language: "C",
    homepage: "http://bix.ucsd.edu/repeatscout/",
    citation: "Price A.L. et al. (2005) De novo identification of repeat families in large genomes. Bioinformatics 21(Suppl 1):i351-i358.",
    popularity: 56,
  },
  {
    id: "gff3sort",
    name: "GFF3sort",
    dataTypes: ["DNA"],
    category: "Format conversion",
    summary: "Sorts a GFF3 file so that genome browsers can index it.",
    description:
      "Tools that index a GFF3 file, such as tabix and the genome browsers, need it sorted by position, with each gene before its transcripts and exons. An ordinary sort breaks that second rule; GFF3sort keeps it.",
    inputs: ["gff3"],
    outputs: ["gff3"],
    install: {
      conda: "conda install -c conda-forge -c bioconda gff3sort",
      docker: "docker pull quay.io/biocontainers/gff3sort:<tag>",
      source: "https://github.com/billzt/gff3sort",
    },
    command:
      "gff3sort.pl --precise --chr_order natural {in} > {out}",
    license: "GNU General Public License v3.0",
    language: "Perl",
    homepage: "https://github.com/tao-bioinfo/gff3sort",
    citation: "Zhu T. et al. (2017) GFF3sort: a novel tool to sort GFF3 files for tabix indexing. BMC Bioinformatics 18:482.",
    popularity: 48,
  },
  {
    id: "emboss",
    name: "EMBOSS",
    dataTypes: ["DNA", "Proteins"],
    category: "Sequence processing",
    summary: "Translates coding sequences into proteins.",
    description:
      "EMBOSS is a classic suite of more than 200 small programs for sequences. This step uses transeq, which translates each DNA sequence into a protein from its first base. Give it coding sequences, not whole genomes. A number is added to each name (_1, for the first reading frame).",
    inputs: ["fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda emboss",
      docker: "docker pull quay.io/biocontainers/emboss:<tag>",
      source: "https://emboss.sourceforge.net/",
    },
    settings: [{ setting: GENETIC_CODE, text: "{value}" }],
    command:
      "transeq -sequence {in} -outseq {out} -frame 1 -table {set.geneticCode} -trim",
    license: "GPL-2.0-only",
    language: "C",
    homepage: "http://emboss.bioinformatics.nl/",
    citation: "Rice P. et al. (2000) EMBOSS: the European Molecular Biology Open Software Suite. Trends in Genetics 16(6):276-277.",
    popularity: 70,
  },
  {
    id: "mash",
    name: "Mash",
    dataTypes: ["DNA", "Metagenomics"],
    category: "Comparative genomics",
    summary: "Distances between genomes or read sets, in seconds.",
    description:
      "Mash reduces each genome to a small sketch of its k-mers and estimates the distance between every pair: 0.01 means about 1% of different bases. Two genomes under 0.05 usually belong to the same species. The step compares all the samples of the pipeline and writes a table of distances. With reads, k-mers seen only once are taken for errors and ignored.",
    inputs: ["fasta", "fastq"],
    outputs: ["tsv"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda mash",
      docker: "docker pull quay.io/biocontainers/mash:<tag>",
      source: "https://github.com/marbl/Mash",
    },
    command:
      "rm -rf mash_sketches && mkdir mash_sketches && while IFS=$'\\t' read -r name condition file; do mash sketch -p {threads} -s 10000 -I \"$name\" -o \"mash_sketches/$name\" \"$file\"; done < <(tail -n +2 {in}) && rm -f mash_all.msh && mash paste mash_all mash_sketches/*.msh && mash dist -p {threads} -t mash_all.msh mash_all.msh | sed '1s/^#query/sample/' > {out}",
    commandFrom: {
      fastq: "rm -rf mash_sketches && mkdir mash_sketches && while IFS=$'\\t' read -r name condition file; do mash sketch -r -m 2 -p {threads} -s 10000 -I \"$name\" -o \"mash_sketches/$name\" \"$file\"; done < <(tail -n +2 {in}) && rm -f mash_all.msh && mash paste mash_all mash_sketches/*.msh && mash dist -p {threads} -t mash_all.msh mash_all.msh | sed '1s/^#query/sample/' > {out}",
    },
    license: "BSD-3-Clause",
    language: "C++",
    homepage: "https://github.com/marbl/mash",
    citation: "Ondov B.D. et al. (2016) Mash: fast genome and metagenome distance estimation using MinHash. Genome Biology 17:132.",
    popularity: 80,
  },
  {
    id: "pyani",
    name: "pyani",
    dataTypes: ["DNA"],
    category: "Comparative genomics",
    summary: "Average identity between genomes, the usual test of a species.",
    description:
      "pyani aligns every pair of genomes and gives the average identity of the parts they share (ANIm method, with MUMmer). Above about 95%, two bacteria are usually said to belong to the same species. It is exact but slow: the number of comparisons grows with the square of the number of genomes. For hundreds of genomes, use Mash.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda pyani",
      docker: "docker pull quay.io/biocontainers/pyani:<tag>",
      source: "https://github.com/widdowquinn/pyani",
    },
    command:
      "rm -rf pyani_in pyani_out && mkdir pyani_in && while IFS=$'\\t' read -r name condition file; do cp \"$file\" \"pyani_in/$name.fa\"; done < <(tail -n +2 {in}) && average_nucleotide_identity.py -i pyani_in -o pyani_out -m ANIm --workers {threads} && sed '1s/^/sample/' pyani_out/ANIm_percentage_identity.tab > {out}",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/widdowquinn/pyani",
    citation: "Pritchard L. et al. (2016) Genomics and taxonomy in diagnostics for food security: soft-rotting enterobacterial plant pathogens. Analytical Methods 8:12-24.",
    popularity: 62,
  },
  {
    id: "mummer",
    name: "MUMmer",
    dataTypes: ["DNA"],
    category: "Comparative genomics",
    summary: "Aligns two whole genomes and lists their differences.",
    description:
      "MUMmer aligns a genome or an assembly with a reference in seconds. The step writes the table of the single-base differences and small gaps between them, or, as a BED file, the regions of the reference that are covered, each with the matching place in your genome and its strand. A break in that list points to a deletion, an insertion or an inversion.",
    inputs: ["fasta"],
    outputs: ["tsv", "bed"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda mummer4",
      docker: "docker pull quay.io/biocontainers/mummer4:<tag>",
      source: "https://github.com/mummer4/mummer",
    },
    command:
      "nucmer -t {threads} -p mummer {ref} {in} && delta-filter -1 mummer.delta > mummer.filter && { printf 'ref_pos\\tref_base\\tbase\\tpos\\tref_strand\\tstrand\\tref_name\\tname\\n'; show-snps -THr mummer.filter | awk 'BEGIN { FS = OFS = \"\\t\" } { print $1, $2, $3, $4, $(NF - 3), $(NF - 2), $(NF - 1), $NF }'; } > mummer_differences.tsv && show-coords -THr mummer.filter | awk 'BEGIN { FS = OFS = \"\\t\" } { s = ($3 > $4) ? \"-\" : \"+\"; a = (s == \"-\") ? $4 : $3; b = (s == \"-\") ? $3 : $4; print $8, $1 - 1, $2, $9 \":\" a \"-\" b, int($7 * 10), s }' > mummer_regions.bed",
    outputFiles: { tsv: "mummer_differences.tsv", bed: "mummer_regions.bed" },
    license: "Artistic-2.0",
    language: "C++",
    homepage: "http://mummer.sourceforge.net/",
    citation: "Marçais G. et al. (2018) MUMmer4: a fast and versatile genome alignment system. PLoS Computational Biology 14(1):e1005944.",
    popularity: 78,
  },
  {
    id: "last",
    name: "LAST",
    dataTypes: ["DNA"],
    category: "Similarity search",
    summary: "Finds matching regions between distant genomes.",
    description:
      "LAST aligns two genomes after measuring how they differ, which suits distant species, genomes rich in A and T, and rearranged genomes. Each part of your genome is given to its single best place in the reference. The result has the usual columns of BLAST.",
    inputs: ["fasta"],
    outputs: ["blast-tab"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda last",
      docker: "docker pull quay.io/biocontainers/last:<tag>",
      source: "https://gitlab.com/mcfrith/last",
    },
    prepare: "lastdb -P{threads} -uNEAR last_db {ref}",
    command:
      "last-train -P{threads} --revsym {shared}last_db {in} > last.par && lastal -P{threads} -D1e6 -p last.par {shared}last_db {in} | last-split -r -m1e-5 > last_out.maf && maf-convert blasttab last_out.maf | grep -v '^#' > {out}",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "http://last.cbrc.jp/",
    citation: "Kiełbasa S.M. et al. (2011) Adaptive seeds tame genomic sequence comparison. Genome Research 21(3):487-493.",
    popularity: 60,
  },
  {
    id: "mmseqs2",
    name: "MMseqs2",
    dataTypes: ["Proteins", "DNA", "Metagenomics"],
    category: "Similarity search",
    summary: "Searches sequences against others, much faster than BLAST.",
    description:
      "MMseqs2 finds similar sequences like BLAST, many times faster on large sets. It compares proteins with proteins, DNA with DNA, or DNA translated into proteins, depending on what you give it. The result has the usual columns of BLAST, with matches of e-value 0.00001 or better.",
    inputs: ["fasta"],
    outputs: ["blast-tab"],
    extraInputs: [{ label: "Sequences to search in", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda mmseqs2",
      docker: "docker pull quay.io/biocontainers/mmseqs2:<tag>",
      source: "https://github.com/soedinglab/MMseqs2",
    },
    command:
      "mmseqs easy-search {in} {ref} {out} mmseqs_tmp -s 7.5 -e 1e-5 --threads {threads} --search-type $(if grep -qi '^[^>]*[efilpq]' {in} {ref}; then echo 0; else echo 3; fi) --format-output query,target,pident,alnlen,mismatch,gapopen,qstart,qend,tstart,tend,evalue,bits && rm -rf mmseqs_tmp",
    license: "MIT",
    language: "C++",
    homepage: "https://mmseqs.com",
    citation: "Steinegger M. and Söding J. (2017) MMseqs2 enables sensitive protein sequence searching for the analysis of massive data sets. Nature Biotechnology 35:1026-1028.",
    popularity: 84,
  },
  {
    id: "sibelia",
    name: "Sibelia",
    dataTypes: ["DNA"],
    category: "Comparative genomics",
    summary: "Finds the blocks that several bacterial genomes share.",
    description:
      "Sibelia cuts genomes of close bacteria into synteny blocks, the long stretches they have in common, and gives the place and the direction of each block in each genome. Inversions, moves, losses and copies show up at once. The step reads all the samples of the pipeline, and the block number is in the fourth column of the BED file.",
    inputs: ["fasta"],
    outputs: ["bed"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda sibelia",
      docker: "docker pull quay.io/biocontainers/sibelia:<tag>",
      source: "https://github.com/bioinf/Sibelia",
    },
    settings: [{ setting: MIN_BLOCK, text: "{value}" }],
    command:
      "rm -rf sibelia_in sibelia_out && mkdir sibelia_in && while IFS=$'\\t' read -r name condition file; do awk '/^>/ { print $1; next } { print }' \"$file\" > \"sibelia_in/$name.fa\"; done < <(tail -n +2 {in}) && Sibelia -s fine -m {set.minBlock} --gff -o sibelia_out sibelia_in/*.fa && awk 'BEGIN { FS = OFS = \"\\t\" } !/^#/ { print $1, $4 - 1, $5, \"block_\" $9, 0, $7 }' sibelia_out/blocks_coords.gff | sort -k1,1 -k2,2n > {out}",
    license: "GPL-2.0",
    language: "C++",
    homepage: "http://bioinf.spbau.ru/sibelia",
    citation: "Minkin I. et al. (2013) Sibelia: a scalable and comprehensive synteny block generation tool for closely related microbial genomes. Algorithms in Bioinformatics (WABI), LNCS 8126:215-229.",
    popularity: 46,
  },
  {
    id: "jellyfish",
    name: "Jellyfish",
    dataTypes: ["DNA"],
    category: "Sequence processing",
    summary: "Counts the k-mers of reads or of a genome.",
    description:
      "Jellyfish counts every word of k bases (k-mer) and writes how many of them are seen once, twice, three times and so on. With reads, the shape of this table gives the size of the genome, its repeats and its error rate before any assembly.",
    inputs: ["fastq", "fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda \"kmer-jellyfish>=2\"",
      docker: "docker pull quay.io/biocontainers/kmer-jellyfish:<tag>",
      source: "https://github.com/gmarcais/Jellyfish",
    },
    settings: [{ setting: KMER, text: "{value}" }],
    command:
      "jellyfish count -m {set.kmer} -s 200M -t {threads} -C -o jellyfish.jf <(gzip -cdf {in}) && { printf 'times_seen\\tkmers\\n'; jellyfish histo -t {threads} jellyfish.jf | tr ' ' '\\t'; } > {out}",
    pairedCommand:
      "jellyfish count -m {set.kmer} -s 200M -t {threads} -C -o jellyfish.jf <(gzip -cdf {in1} {in2}) && { printf 'times_seen\\tkmers\\n'; jellyfish histo -t {threads} jellyfish.jf | tr ' ' '\\t'; } > {out}",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "http://www.genome.umd.edu/jellyfish.html",
    citation: "Marçais G. and Kingsford C. (2011) A fast, lock-free approach for efficient parallel counting of occurrences of k-mers. Bioinformatics 27(6):764-770.",
    popularity: 74,
  },
  {
    id: "meryl",
    name: "Meryl",
    dataTypes: ["DNA"],
    category: "Sequence processing",
    summary: "Counts k-mers with a set amount of memory.",
    description:
      "Meryl counts the k-mers of reads or of a genome, like Jellyfish, and writes to the disk when the memory is full, so it also works on very large read sets. It comes from the Canu assembler, and Merqury uses it to check assemblies. The step writes how many k-mers are seen once, twice, and so on.",
    inputs: ["fastq", "fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda meryl",
      docker: "docker pull quay.io/biocontainers/meryl:<tag>",
      source: "https://github.com/marbl/meryl",
    },
    settings: [{ setting: KMER, text: "{value}" }],
    command:
      "rm -rf meryl_db && meryl count k={set.kmer} threads={threads} memory=8 {in} output meryl_db && { printf 'times_seen\\tkmers\\n'; meryl histogram meryl_db; } > {out}",
    pairedCommand:
      "rm -rf meryl_db && meryl count k={set.kmer} threads={threads} memory=8 {in1} {in2} output meryl_db && { printf 'times_seen\\tkmers\\n'; meryl histogram meryl_db; } > {out}",
    license: "GPL-2.0",
    language: "C++",
    homepage: "https://github.com/marbl/meryl",
    citation: "Rhie A. et al. (2020) Merqury: reference-free quality, completeness, and phasing assessment for genome assemblies. Genome Biology 21:245.",
    popularity: 54,
  },
  {
    id: "ntcard",
    name: "ntCard",
    dataTypes: ["DNA"],
    category: "Sequence processing",
    summary: "Estimates k-mer counts without storing them.",
    description:
      "ntCard estimates how many different k-mers a read set holds, and how many are seen once, twice, and so on, by looking at a sample of them. It needs almost no memory, even for a human genome. The numbers are estimates: use Jellyfish or Meryl for exact ones.",
    inputs: ["fastq", "fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda ntcard",
      docker: "docker pull quay.io/biocontainers/ntcard:<tag>",
      source: "https://github.com/bcgsc/ntCard",
    },
    settings: [{ setting: KMER, text: "{value}" }],
    command:
      "ntcard -t {threads} -k {set.kmer} -c 1000 -o ntcard_out.hist {in} && awk 'BEGIN { OFS = \"\\t\"; print \"times_seen\", \"kmers\" } $2 ~ /^[0-9]+$/ && $3 > 0 { print $2, $3 }' ntcard_out.hist > {out}",
    pairedCommand:
      "ntcard -t {threads} -k {set.kmer} -c 1000 -o ntcard_out.hist {in1} {in2} && awk 'BEGIN { OFS = \"\\t\"; print \"times_seen\", \"kmers\" } $2 ~ /^[0-9]+$/ && $3 > 0 { print $2, $3 }' ntcard_out.hist > {out}",
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/bcgsc/ntCard",
    citation: "Mohamadi H. et al. (2017) ntCard: a streaming algorithm for cardinality estimation in genomics data. Bioinformatics 33(9):1324-1330.",
    popularity: 48,
  },
  {
    id: "swarm",
    name: "Swarm",
    dataTypes: ["Metagenomics"],
    category: "Clustering",
    summary: "Groups marker-gene reads into species-like clusters.",
    description:
      "Swarm groups the reads of a marker gene, such as 16S or 18S, by linking sequences that differ by one letter, without a fixed similarity threshold. The step first counts identical reads, then writes the main sequence of each cluster, or the table of clusters with their number of reads. Give it reads already merged and trimmed, all from the same region. Reads with unknown bases are left out.",
    inputs: ["fasta"],
    outputs: ["fasta", "tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda swarm",
      docker: "docker pull quay.io/biocontainers/swarm:<tag>",
      source: "https://github.com/torognes/swarm",
    },
    command:
      "awk 'function add() { if (s != \"\" && s !~ /[^ACGT]/) n[s]++; s = \"\" } /^>/ { add(); next } { s = s toupper($1) } END { add(); for (q in n) print n[q] \"\\t\" q }' {in} | sort -k1,1nr -k2,2 | awk '{ print \">seq\" NR \"_\" $1; print $2 }' > swarm_in.fa && swarm -t {threads} -d 1 -f -w swarm_clusters.fa -s swarm_stats.txt -o swarm_members.txt swarm_in.fa && awk 'BEGIN { OFS = \"\\t\"; print \"cluster\", \"reads\", \"different_sequences\" } { print $3, $2, $1 }' swarm_stats.txt > swarm_clusters.tsv",
    outputFiles: { fasta: "swarm_clusters.fa", tsv: "swarm_clusters.tsv" },
    license: "AGPL-3.0-or-later",
    language: "C++",
    homepage: "https://github.com/torognes/swarm",
    citation: "Mahé F. et al. (2022) Swarm v3: towards tera-scale amplicon clustering. Bioinformatics 38(1):267-269.",
    popularity: 64,
  },
  {
    id: "flash",
    name: "FLASH",
    dataTypes: ["DNA", "RNA"],
    category: "Read processing",
    summary: "Joins the two reads of a pair when they overlap.",
    description:
      "When the DNA fragment is shorter than two reads, the two reads of a pair overlap in the middle. FLASH joins them into one longer read, which helps with marker genes such as 16S and with short fragments. The step writes the joined reads in one file; the pairs that do not overlap stay in flash_out.notCombined files. It uses FLASH2, the maintained version.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    pairsOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda flash2",
      docker: "docker pull quay.io/biocontainers/flash2:<tag>",
      source: "https://github.com/dstreett/FLASH2",
    },
    command:
      "flash2 -t {threads} -m 10 -M 150 -o flash_out {in1} {in2} > flash.log && cp flash_out.extendedFrags.fastq {out}",
    pairedCommand:
      "flash2 -t {threads} -m 10 -M 150 -o flash_out {in1} {in2} > flash.log && cp flash_out.extendedFrags.fastq {out}",
    license: "GPL-3.0-or-later",
    language: "C",
    homepage: "http://ccb.jhu.edu/software/FLASH/",
    citation: "Magoč T. and Salzberg S.L. (2011) FLASH: fast length adjustment of short reads to improve genome assemblies. Bioinformatics 27(21):2957-2963.",
    popularity: 78,
  },
  {
    id: "pandaseq",
    name: "PANDAseq",
    dataTypes: ["Metagenomics", "DNA"],
    category: "Read processing",
    summary: "Joins overlapping read pairs of a marker gene.",
    description:
      "PANDAseq joins the two reads of a pair and corrects their errors where they overlap. It was made for marker genes such as 16S, where every pair overlaps. Do not use it on ordinary genome reads: it also joins pairs that do not overlap. The reads get new names, a plain count, because PANDAseq only reads names in the Illumina style.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    pairsOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda pandaseq",
      docker: "docker pull quay.io/biocontainers/pandaseq:<tag>",
      source: "https://github.com/neufeld/pandaseq",
    },
    command:
      "awk 'NR % 4 == 1 { print \"@M1:1:FC:1:\" (NR + 3) / 4 \":1:1 1:N:0:1\"; next } NR % 4 == 3 { print \"+\"; next } { print }' <(gzip -cdf {in1}) > pandaseq_1.fq && awk 'NR % 4 == 1 { print \"@M1:1:FC:1:\" (NR + 3) / 4 \":1:1 2:N:0:1\"; next } NR % 4 == 3 { print \"+\"; next } { print }' <(gzip -cdf {in2}) > pandaseq_2.fq && pandaseq -f pandaseq_1.fq -r pandaseq_2.fq -B -F -T {threads} -g pandaseq.log -w {out}",
    pairedCommand:
      "awk 'NR % 4 == 1 { print \"@M1:1:FC:1:\" (NR + 3) / 4 \":1:1 1:N:0:1\"; next } NR % 4 == 3 { print \"+\"; next } { print }' <(gzip -cdf {in1}) > pandaseq_1.fq && awk 'NR % 4 == 1 { print \"@M1:1:FC:1:\" (NR + 3) / 4 \":1:1 2:N:0:1\"; next } NR % 4 == 3 { print \"+\"; next } { print }' <(gzip -cdf {in2}) > pandaseq_2.fq && pandaseq -f pandaseq_1.fq -r pandaseq_2.fq -B -F -T {threads} -g pandaseq.log -w {out}",
    license: "GPL-3.0",
    language: "C",
    homepage: "https://github.com/neufeld/pandaseq",
    citation: "Masella A.P. et al. (2012) PANDAseq: paired-end assembler for illumina sequences. BMC Bioinformatics 13:31.",
    popularity: 66,
  },
  {
    id: "leehom",
    name: "leeHom",
    dataTypes: ["DNA"],
    category: "Read trimming",
    summary: "Trims adapters and joins read pairs of ancient DNA.",
    description:
      "Ancient DNA is broken into fragments shorter than the reads, so the reads run into the adapters. leeHom removes the adapters and rebuilds the fragment from the two reads of a pair with a Bayesian model. With pairs, the step writes the rebuilt fragments; pairs that do not overlap stay in the leehom_out files. The adapters are those of Illumina TruSeq kits.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda leehom",
      docker: "docker pull quay.io/biocontainers/leehom:<tag>",
      source: "https://github.com/grenaud/leeHom",
    },
    command:
      "leeHom -t {threads} --ancientdna -f AGATCGGAAGAGCACACGTCTGAACTCCAGTCA -fq1 {in} -fqo leehom_out && gzip -cd leehom_out.fq.gz > {out}",
    pairedCommand:
      "leeHom -t {threads} --ancientdna -f AGATCGGAAGAGCACACGTCTGAACTCCAGTCA -s AGATCGGAAGAGCGTCGTGTAGGGAAAGAGTGT -fq1 {in1} -fq2 {in2} -fqo leehom_out && gzip -cd leehom_out.fq.gz > {out}",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "https://bioinf.eva.mpg.de/leehom/",
    citation: "Renaud G. et al. (2014) leeHom: adaptor trimming and merging for Illumina sequencing reads. Nucleic Acids Research 42(18):e141.",
    popularity: 52,
  },
  {
    id: "flexbar",
    name: "Flexbar",
    dataTypes: ["DNA", "RNA"],
    category: "Read trimming",
    summary: "Finds and cuts adapters, with help from the overlap of pairs.",
    description:
      "Flexbar cuts the adapter and the poor end of each read, and leaves out reads that become too short. With paired reads, it also uses the overlap of the two reads to find adapters of a few bases only.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda flexbar",
      docker: "docker pull quay.io/biocontainers/flexbar:<tag>",
      source: "https://github.com/seqan/flexbar",
    },
    settings: [{ setting: ADAPTER, text: "{value}" }, { setting: minQuality("20", "The end of a read is cut while its bases are under this quality."), text: "{value}" }, { setting: minLength("30"), text: "{value}" }],
    command:
      "flexbar -n {threads} -r {in} -as {set.adapter} -q TAIL -qt {set.minQuality} -qf i1.8 -m {set.minLength} -u 5 -t flexbar_out && cp flexbar_out.fastq {out}",
    pairedCommand:
      "flexbar -n {threads} -r {in1} -p {in2} -as {set.adapter} -ap ON -q TAIL -qt {set.minQuality} -qf i1.8 -m {set.minLength} -u 5 -t flexbar_out && cp flexbar_out_1.fastq {out1} && cp flexbar_out_2.fastq {out2}",
    license: "BSD-3-Clause",
    language: "C++",
    homepage: "https://github.com/seqan/flexbar",
    citation: "Roehr J.T. et al. (2017) Flexbar 3.0: SIMD and multicore parallelization. Bioinformatics 33(18):2941-2942.",
    popularity: 62,
  },
  {
    id: "prinseq",
    name: "PRINSEQ",
    dataTypes: ["DNA", "RNA", "Metagenomics"],
    category: "Read trimming",
    summary: "Filters reads by quality, length and unknown bases.",
    description:
      "PRINSEQ cuts the poor end of each read, then leaves out reads that are too short, too poor or that hold more than 5% of unknown bases (N). It does not look for adapters. It runs on one core and is slower than fastp on large files.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda prinseq",
      docker: "docker pull quay.io/biocontainers/prinseq:<tag>",
      source: "https://prinseq.sourceforge.net/",
    },
    settings: [{ setting: minQuality("20", "The end of a read is cut under this quality, and a read is left out when its average is lower."), text: "{value}" }, { setting: minLength("50"), text: "{value}" }],
    command:
      "prinseq-lite.pl -fastq {in} -out_good prinseq_out -out_bad null -trim_qual_right {set.minQuality} -min_qual_mean {set.minQuality} -min_len {set.minLength} -ns_max_p 5 && cp prinseq_out.fastq {out}",
    pairedCommand:
      "prinseq-lite.pl -fastq {in1} -fastq2 {in2} -out_good prinseq_out -out_bad null -trim_qual_right {set.minQuality} -min_qual_mean {set.minQuality} -min_len {set.minLength} -ns_max_p 5 && cp prinseq_out_1.fastq {out1} && cp prinseq_out_2.fastq {out2}",
    license: "GPL-3.0",
    language: "Perl",
    homepage: "http://edwards.sdsu.edu/prinseq",
    citation: "Schmieder R. and Edwards R. (2011) Quality control and preprocessing of metagenomic datasets. Bioinformatics 27(6):863-864.",
    popularity: 72,
  },
  {
    id: "fastx-toolkit",
    name: "FASTX-Toolkit",
    dataTypes: ["DNA", "RNA"],
    category: "Read trimming",
    summary: "Classic small tools for single reads: cut adapters and poor ends.",
    description:
      "The FASTX-Toolkit is a set of small programs for short reads. This step cuts the adapter with fastx_clipper, then the poor end with fastq_quality_trimmer. It only takes single reads: with pairs, the two files would no longer match. It has not changed since 2014, so prefer fastp or Cutadapt for new work.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda fastx_toolkit",
      docker: "docker pull quay.io/biocontainers/fastx_toolkit:<tag>",
      source: "https://github.com/agordon/fastx_toolkit",
    },
    settings: [{ setting: ADAPTER, text: "{value}" }, { setting: minQuality("20", "The end of a read is cut while its bases are under this quality."), text: "{value}" }, { setting: minLength("30"), text: "{value}" }],
    command:
      "gzip -cdf {in} | fastx_clipper -Q33 -n -a {set.adapter} -l {set.minLength} | fastq_quality_trimmer -Q33 -t {set.minQuality} -l {set.minLength} -o {out}",
    license: "AGPL-3.0-or-later",
    language: "C++",
    homepage: "http://hannonlab.cshl.edu/fastx_toolkit/",
    citation: "Hannon G.J. (2010) FASTX-Toolkit. http://hannonlab.cshl.edu/fastx_toolkit",
    popularity: 70,
  },
  {
    id: "lighter",
    name: "Lighter",
    dataTypes: ["DNA"],
    category: "Read processing",
    summary: "Corrects the errors of short reads, before an assembly.",
    description:
      "Lighter looks at a sample of the k-mers of all the reads to know which ones are real, then corrects the bases that make unlikely ones. It needs little memory. Use it before an assembly, not before a variant search: it can erase real rare variants. The genome should be covered at least 20 times.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda lighter",
      docker: "docker pull quay.io/biocontainers/lighter:<tag>",
      source: "https://github.com/mourisl/Lighter",
    },
    settings: [{ setting: REQUIRED_GENOME_SIZE, text: "{value}" }],
    command:
      "gzip -cdf {in} > lighter_in.fq && lighter -r lighter_in.fq -K 17 \"$(echo {set.genomeSize} | awk '{ x = tolower($1); u = 1; if (x ~ /k$/) u = 1e3; if (x ~ /m$/) u = 1e6; if (x ~ /g$/) u = 1e9; printf \"%.0f\", x * u }')\" -t {threads} && cp lighter_in.cor.fq {out}",
    pairedCommand:
      "gzip -cdf {in1} > lighter_1.fq && gzip -cdf {in2} > lighter_2.fq && lighter -r lighter_1.fq -r lighter_2.fq -K 17 \"$(echo {set.genomeSize} | awk '{ x = tolower($1); u = 1; if (x ~ /k$/) u = 1e3; if (x ~ /m$/) u = 1e6; if (x ~ /g$/) u = 1e9; printf \"%.0f\", x * u }')\" -t {threads} && cp lighter_1.cor.fq {out1} && cp lighter_2.cor.fq {out2}",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "https://github.com/mourisl/Lighter",
    citation: "Song L. et al. (2014) Lighter: fast and memory-efficient sequencing error correction without counting. Genome Biology 15(11):509.",
    popularity: 58,
  },
  {
    id: "afterqc",
    name: "AfterQC",
    dataTypes: ["DNA", "RNA"],
    category: "Read trimming",
    summary: "Filters and trims reads without any setting.",
    description:
      "AfterQC trims and filters reads, and corrects some errors where the two reads of a pair overlap. Its authors replaced it with fastp, which does the same and is far faster. Use it to repeat an old analysis.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda afterqc",
      docker: "docker pull quay.io/biocontainers/afterqc:<tag>",
      source: "https://github.com/OpenGene/AfterQC",
    },
    command:
      "rm -rf afterqc_out && mkdir afterqc_out && gzip -cdf {in} > afterqc_1.fq && after.py -1 afterqc_1.fq -g afterqc_out/good -b afterqc_out/bad -r afterqc_out/report && cp afterqc_out/good/afterqc_1.good.fq {out}",
    pairedCommand:
      "rm -rf afterqc_out && mkdir afterqc_out && gzip -cdf {in1} > afterqc_1.fq && gzip -cdf {in2} > afterqc_2.fq && after.py -1 afterqc_1.fq -2 afterqc_2.fq -g afterqc_out/good -b afterqc_out/bad -r afterqc_out/report && cp afterqc_out/good/afterqc_1.good.fq {out1} && cp afterqc_out/good/afterqc_2.good.fq {out2}",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/OpenGene/AfterQC",
    citation: "Chen S. et al. (2017) AfterQC: automatic filtering, trimming, error removing and quality control for fastq data. BMC Bioinformatics 18(Suppl 3):80.",
    popularity: 48,
  },
  {
    id: "fastplong",
    name: "fastplong",
    dataTypes: ["DNA", "RNA"],
    category: "Read trimming",
    summary: "The version of fastp for long reads.",
    description:
      "fastplong finds and cuts the adapters of Nanopore or PacBio reads, and leaves out reads that are too short or too poor, in one fast pass. It also writes a report, fastplong.html, with the quality before and after.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda fastplong",
      docker: "docker pull quay.io/biocontainers/fastplong:<tag>",
      source: "https://github.com/OpenGene/fastplong",
    },
    settings: [{ setting: minQuality("10", "A read is left out when more than 40% of its bases are under this quality."), text: "{value}" }, { setting: minLength("500"), text: "{value}" }],
    command:
      "fastplong -i {in} -o {out} -w {threads} -q {set.minQuality} -l {set.minLength} -h fastplong.html -j fastplong.json",
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/OpenGene/fastplong",
    citation: "Chen S. (2023) Ultrafast one-pass FASTQ data preprocessing, quality control, and deduplication using fastp. iMeta 2(2):e107.",
    popularity: 66,
  },
  {
    id: "nanoplot",
    name: "NanoPlot",
    dataTypes: ["DNA", "RNA"],
    category: "Quality control",
    summary: "Shows the length and the quality of long reads.",
    description:
      "NanoPlot draws the length and the quality of Nanopore or PacBio reads, and gives the usual numbers: how many reads, how many bases, N50, mean quality. It is the FastQC of long reads. It also reads a BAM file, and then adds how well the reads match the genome.",
    inputs: ["fastq", "bam"],
    outputs: ["html"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda nanoplot samtools",
      docker: "docker pull quay.io/biocontainers/nanoplot:<tag>",
      source: "https://github.com/wdecoster/NanoPlot",
    },
    command:
      "NanoPlot -t {threads} --fastq {in} -o nanoplot_out --no_static --tsv_stats && cp nanoplot_out/NanoPlot-report.html {out}",
    commandFrom: {
      bam: "samtools index {in} && NanoPlot -t {threads} --bam {in} -o nanoplot_out --no_static --tsv_stats && cp nanoplot_out/NanoPlot-report.html {out}",
    },
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/wdecoster/NanoPlot",
    citation: "De Coster W. and Rademakers R. (2023) NanoPack2: population-scale evaluation of long-read sequencing data. Bioinformatics 39(5):btad311.",
    popularity: 80,
  },
  {
    id: "art",
    name: "ART",
    dataTypes: ["DNA"],
    category: "Simulation",
    summary: "Simulates Illumina reads from a genome.",
    description:
      "ART cuts a genome into reads of 150 bases with the errors of an Illumina HiSeq 2500. The place of each read is known, so you can measure what an aligner or a variant caller finds. The step writes single reads, the same ones at each run.",
    inputs: ["fasta"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda art",
      docker: "docker pull quay.io/biocontainers/art:<tag>",
      source: "https://www.niehs.nih.gov/research/resources/software/biostatistics/art",
    },
    settings: [{ setting: COVERAGE, text: "{value}" }],
    command:
      "art_illumina -ss HS25 -i {in} -l 150 -f {set.coverage} -rs 1 -na -o art_out && cp art_out.fq {out}",
    license: "GPL-3.0-only",
    language: "C++",
    homepage: "https://www.niehs.nih.gov/research/resources/software/biostatistics/art/index.cfm",
    citation: "Huang W. et al. (2012) ART: a next-generation sequencing read simulator. Bioinformatics 28(4):593-594.",
    popularity: 70,
  },
  {
    id: "pbsim2",
    name: "PBSIM2",
    dataTypes: ["DNA"],
    category: "Simulation",
    summary: "Simulates Nanopore or PacBio reads from a genome.",
    description:
      "PBSIM2 cuts a genome into long reads with the errors of a chosen sequencer. The place of each read is written in a MAF file for each sequence of the genome (pbsim_out_0001.maf…). It is useful to try an assembler or an aligner on data whose answer is known.",
    inputs: ["fasta"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda pbsim2",
      docker: "docker pull quay.io/biocontainers/pbsim2:<tag>",
      source: "https://github.com/yukiteruono/pbsim2",
    },
    settings: [{ setting: LONG_READ_MODEL, text: { r103: "R103.model --difference-ratio 23:31:46 --accuracy-mean 0.95", r94: "R94.model --difference-ratio 23:31:46 --accuracy-mean 0.90", p6c4: "P6C4.model --difference-ratio 6:50:54 --accuracy-mean 0.85" } }, { setting: COVERAGE, text: "{value}" }],
    command:
      "rm -f pbsim_out_* && pbsim --hmm_model \"$(dirname \"$(command -v pbsim)\")\"/../data/{set.longReadModel} --depth {set.coverage} --length-mean 9000 --seed 1 --prefix pbsim_out {in} && cat pbsim_out_*.fastq > {out}",
    license: "GPL-2.0",
    language: "C++",
    homepage: "https://github.com/yukiteruono/pbsim2",
    citation: "Ono Y. et al. (2021) PBSIM2: a simulator for long-read sequencers with a novel generative model of quality scores. Bioinformatics 37(5):589-595.",
    popularity: 58,
  },
  {
    id: "smalt",
    name: "SMALT",
    dataTypes: ["DNA"],
    category: "Read alignment",
    summary: "Accurate aligner of short reads, often used for bacteria.",
    description:
      "SMALT aligns short reads with a table of words of the genome, then an exact alignment of the best places. It is an old and careful aligner, used in many studies of bacteria. For a human genome, prefer BWA-MEM2.",
    inputs: ["fastq"],
    outputs: ["sam"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda smalt samtools",
      docker: "docker pull quay.io/biocontainers/smalt:<tag>",
      source: "https://www.sanger.ac.uk/tool/smalt/",
    },
    prepare: "smalt index -k 13 -s 6 smalt_index {ref}",
    command:
      "smalt map -n {threads} -f sam {shared}smalt_index {in} | samtools addreplacerg -r '@RG\\tID:{sample}\\tSM:{sample}\\tPL:ILLUMINA' -O sam -o {out} -",
    pairedCommand:
      "smalt map -n {threads} -f sam -i 1000 {shared}smalt_index {in1} {in2} | samtools addreplacerg -r '@RG\\tID:{sample}\\tSM:{sample}\\tPL:ILLUMINA' -O sam -o {out} -",
    license: "GPL-3.0-or-later",
    language: "C",
    homepage: "http://www.sanger.ac.uk/science/tools/smalt-0",
    citation: "Ponstingl H. and Ning Z. (2010) SMALT: a new mapper for DNA sequencing reads. F1000Posters 1:313.",
    popularity: 58,
  },
  {
    id: "subread",
    name: "Subread",
    dataTypes: ["DNA", "RNA"],
    category: "Read alignment",
    summary: "Aligns DNA or RNA reads by a vote of small pieces.",
    description:
      "Subread cuts each read into small pieces, and gives the read to the place of the genome that most pieces vote for. It is fast and precise. featureCounts comes from the same package. The step aligns DNA reads; for RNA reads that cross introns, use STAR or HISAT2.",
    inputs: ["fastq"],
    outputs: ["sam"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda subread",
      docker: "docker pull quay.io/biocontainers/subread:<tag>",
      source: "https://subread.sourceforge.net/",
    },
    prepare: "subread-buildindex -o subread_index {ref}",
    command:
      "subread-align -t 1 -T {threads} -i {shared}subread_index -r {in} --SAMoutput --rg-id {sample} --rg SM:{sample} --rg PL:ILLUMINA -o {out}",
    pairedCommand:
      "subread-align -t 1 -T {threads} -i {shared}subread_index -r {in1} -R {in2} -D 1000 --SAMoutput --rg-id {sample} --rg SM:{sample} --rg PL:ILLUMINA -o {out}",
    license: "GPL-3.0-or-later",
    language: "C",
    homepage: "http://subread.sourceforge.net/",
    citation: "Liao Y. et al. (2013) The Subread aligner: fast, accurate and scalable read mapping by seed-and-vote. Nucleic Acids Research 41(10):e108.",
    popularity: 74,
  },
  {
    id: "gem3",
    name: "GEM3",
    dataTypes: ["DNA"],
    category: "Read alignment",
    summary: "Very fast aligner of short reads.",
    description:
      "GEM3 searches the genome with an index and filters the places before aligning, which makes it one of the fastest aligners on machines with many cores.",
    inputs: ["fastq"],
    outputs: ["sam"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda gem3-mapper",
      docker: "docker pull quay.io/biocontainers/gem3-mapper:<tag>",
      source: "https://github.com/smarco/gem3-mapper",
    },
    prepare: "gem-indexer -i {ref} -o gem_index",
    command:
      "gem-mapper -I {shared}gem_index.gem -i {in} -t {threads} -r '@RG\\tID:{sample}\\tSM:{sample}\\tPL:ILLUMINA' -o {out}",
    pairedCommand:
      "gem-mapper -I {shared}gem_index.gem -1 {in1} -2 {in2} -t {threads} -r '@RG\\tID:{sample}\\tSM:{sample}\\tPL:ILLUMINA' -o {out}",
    license: "GPL-3.0",
    language: "C",
    homepage: "https://github.com/smarco/gem3-mapper",
    citation: "Marco-Sola S. et al. (2012) The GEM mapper: fast, accurate and versatile alignment by filtration. Nature Methods 9(12):1185-1188.",
    popularity: 54,
  },
  {
    id: "winnowmap",
    name: "Winnowmap",
    dataTypes: ["DNA"],
    category: "Read alignment",
    summary: "Aligns long reads, with care for repeated regions.",
    description:
      "Winnowmap works like minimap2, but gives less weight to the words that repeat in the genome instead of ignoring them. Long reads land better in repeated regions, such as the centres of chromosomes.",
    inputs: ["fastq"],
    outputs: ["sam"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda winnowmap",
      docker: "docker pull quay.io/biocontainers/winnowmap:<tag>",
      source: "https://github.com/marbl/Winnowmap",
    },
    prepare: "rm -rf winnowmap_db && meryl count k=15 output winnowmap_db {ref} && meryl print greater-than distinct=0.9998 winnowmap_db > winnowmap_repeats.txt",
    settings: [{ setting: LONG_READS, text: { "nanopore-r9": "map-ont", "nanopore-r10": "map-ont", hifi: "map-pb" } }],
    command:
      "winnowmap -W {shared}winnowmap_repeats.txt -t {threads} -ax {set.longReads} -R '@RG\\tID:{sample}\\tSM:{sample}' {ref} {in} > {out}",
    license: "Public domain; third-party parts under MIT",
    language: "C",
    homepage: "https://github.com/marbl/Winnowmap",
    citation: "Jain C. et al. (2022) Long-read mapping to repetitive reference sequences using Winnowmap2. Nature Methods 19(6):705-710.",
    popularity: 60,
  },
  {
    id: "biobambam",
    name: "biobambam2",
    dataTypes: ["DNA", "RNA"],
    category: "Alignment processing",
    summary: "Marks duplicate reads, quickly and with little memory.",
    description:
      "biobambam2 is a set of small programs for BAM files. This step uses bammarkduplicates2, which marks the reads that are copies of the same DNA fragment, like Picard MarkDuplicates. The BAM file must be sorted by position. The counts are written in biobambam_metrics.txt.",
    inputs: ["bam"],
    outputs: ["bam"],
    install: {
      conda: "conda install -c conda-forge -c bioconda biobambam",
      docker: "docker pull quay.io/biocontainers/biobambam:<tag>",
      source: "https://gitlab.com/german.tischler/biobambam2",
    },
    command:
      "bammarkduplicates2 I={in} O={out} M=biobambam_metrics.txt markthreads={threads}",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "http://www.sanger.ac.uk/science/tools/biobambam",
    citation: "Tischler G. and Leonard S. (2014) biobambam: tools for read pair collation based algorithms on BAM files. Source Code for Biology and Medicine 9:13.",
    popularity: 56,
  },
  {
    id: "alfred",
    name: "Alfred",
    dataTypes: ["DNA", "RNA"],
    category: "Quality control",
    summary: "Checks an alignment: errors, coverage, insert size, duplicates.",
    description:
      "Alfred reads an aligned BAM file and measures more than 40 things: the share of reads aligned and duplicated, the error rate, the insert size, the coverage. The step writes them as a table with one line per measure.",
    inputs: ["bam"],
    outputs: ["tsv"],
    reportOnly: true,
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda alfred samtools",
      docker: "docker pull quay.io/biocontainers/alfred:<tag>",
      source: "https://github.com/tobiasrausch/alfred",
    },
    command:
      "samtools faidx {ref} && samtools index {in} && alfred qc -r {ref} -o alfred_out.tsv.gz -j alfred_out.json.gz {in} && gzip -cd alfred_out.tsv.gz | awk -F'\\t' '$1 == \"ME\" { if (!n) { n = NF; for (i = 2; i <= n; i++) name[i] = $i; print \"measure\\tvalue\" } else for (i = 2; i <= n; i++) print name[i] \"\\t\" $i }' > {out}",
    license: "BSD-3-Clause",
    language: "C++",
    homepage: "https://github.com/tobiasrausch/alfred",
    citation: "Rausch T. et al. (2019) Alfred: interactive multi-sample BAM alignment statistics, feature counting and feature annotation for long- and short-read sequencing. Bioinformatics 35(14):2489-2491.",
    popularity: 54,
  },
  {
    id: "mosdepth",
    name: "mosdepth",
    dataTypes: ["DNA"],
    category: "Quality control",
    summary: "Measures the sequencing depth along a genome, very fast.",
    description:
      "mosdepth measures how many times each part of the genome was read. It writes the mean depth of each window, which a genome browser can show, or a table with the mean, the lowest and the highest depth of each chromosome.",
    inputs: ["bam"],
    outputs: ["bedgraph", "tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda mosdepth samtools",
      docker: "docker pull quay.io/biocontainers/mosdepth:<tag>",
      source: "https://github.com/brentp/mosdepth",
    },
    settings: [{ setting: WINDOW, text: "{value}" }],
    command:
      "samtools index {in} && mosdepth -t {threads} -n --by \"$(echo {set.window} | awk '{ x = tolower($1); u = 1; if (x ~ /k$/) u = 1e3; if (x ~ /m$/) u = 1e6; printf \"%.0f\", x * u }')\" mosdepth_out {in} && gzip -cd mosdepth_out.regions.bed.gz > mosdepth_out.bedgraph",
    outputFiles: { bedgraph: "mosdepth_out.bedgraph", tsv: "mosdepth_out.mosdepth.summary.txt" },
    license: "MIT",
    language: "Nim",
    homepage: "https://github.com/brentp/mosdepth",
    citation: "Pedersen B.S. and Quinlan A.R. (2018) Mosdepth: quick coverage calculation for genomes and exomes. Bioinformatics 34(5):867-868.",
    popularity: 78,
  },
  {
    id: "bamtocov",
    name: "BamToCov",
    dataTypes: ["DNA"],
    category: "Quality control",
    summary: "Depth of each position, with very little memory.",
    description:
      "BamToCov reads a sorted BAM file once and writes the depth of every position, joining the positions that follow each other with the same depth. It uses almost no memory, even with a large genome.",
    inputs: ["bam"],
    outputs: ["bedgraph"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bamtocov",
      docker: "docker pull quay.io/biocontainers/bamtocov:<tag>",
      source: "https://github.com/telatin/bamtocov",
    },
    command:
      "bamtocov {in} > {out}",
    license: "MIT",
    language: "Nim",
    homepage: "https://telatin.github.io/bamtocov/",
    citation: "Birolo G. and Telatin A. (2022) BamToCov: an efficient toolkit for sequence coverage calculations. Bioinformatics 38(9):2617-2618.",
    popularity: 44,
  },
  {
    id: "bedops",
    name: "BEDOPS",
    dataTypes: ["DNA"],
    category: "Genome arithmetic",
    summary: "Merges overlapping regions, fast even on huge files.",
    description:
      "BEDOPS does set operations on genome regions: union, overlap, difference. This step sorts the regions and merges those that overlap or touch, as bedtools merge does. Names and scores are not kept.",
    inputs: ["bed"],
    outputs: ["bed"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bedops",
      docker: "docker pull quay.io/biocontainers/bedops:<tag>",
      source: "https://github.com/bedops/bedops",
    },
    command:
      "sort-bed {in} > bedops_sorted.bed && bedops --merge bedops_sorted.bed > {out}",
    license: "GPL-2.0-or-later",
    language: "C++",
    homepage: "https://bedops.readthedocs.io/en/latest/",
    citation: "Neph S. et al. (2012) BEDOPS: high-performance genomic feature operations. Bioinformatics 28(14):1919-1920.",
    popularity: 70,
  },
  {
    id: "crossmap",
    name: "CrossMap",
    dataTypes: ["DNA"],
    category: "Format conversion",
    summary: "Moves positions from one version of a genome to another.",
    description:
      "CrossMap changes the coordinates of regions from one version of a genome to another, such as from hg19 to hg38. It needs the chain file that links the two versions, which UCSC and Ensembl offer for the usual genomes. Regions that no longer exist are written in a separate .unmap file. This step takes regions. For variants, use another tool: the version of CrossMap we tried loses the deletions of a VCF file.",
    inputs: ["bed"],
    outputs: ["bed"],
    extraInputs: [{ label: "Chain file between the two versions", formats: ["chain"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda crossmap",
      docker: "docker pull quay.io/biocontainers/crossmap:<tag>",
      source: "https://github.com/liguowang/CrossMap",
    },
    command:
      "CrossMap bed {ref} {in} {out}",
    license: "GPL-3.0-or-later",
    language: "Python",
    homepage: "http://crossmap.sourceforge.net/",
    citation: "Zhao H. et al. (2014) CrossMap: a versatile tool for coordinate conversion between genome assemblies. Bioinformatics 30(7):1006-1007.",
    popularity: 76,
  },
  {
    id: "lofreq",
    name: "LoFreq",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Finds rare variants, carried by few of the reads.",
    description:
      "LoFreq uses the quality of each base to tell a rare variant from a sequencing error. It suits viruses, tumours and mixed samples, where a variant may be in a few reads out of a hundred. Give it reads aligned with BWA, sorted by position. It takes no account of the number of copies of the genome.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda lofreq samtools",
      docker: "docker pull quay.io/biocontainers/lofreq:<tag>",
      source: "https://github.com/CSB5/lofreq",
    },
    prepare: "samtools faidx {ref}",
    command:
      "lofreq indelqual --dindel -f {ref} -o lofreq_in.bam {in} && samtools index lofreq_in.bam && rm -f {out} && lofreq call-parallel --pp-threads {threads} --call-indels -f {ref} -o {out} lofreq_in.bam",
    license: "MIT",
    language: "C",
    homepage: "https://csb5.github.io/lofreq/",
    citation: "Wilm A. et al. (2012) LoFreq: a sequence-quality aware, ultra-sensitive variant caller for uncovering cell-population heterogeneity from high-throughput sequencing datasets. Nucleic Acids Research 40(22):11189-11201.",
    popularity: 72,
  },
  {
    id: "octopus_hap",
    name: "Octopus",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Finds variants by rebuilding the local sequences.",
    description:
      "Octopus tries the possible sequences of each small region and keeps those that explain the reads best. It finds single-base changes and small insertions and deletions, and tells which ones sit on the same copy of the chromosome. Give it reads of 100 to 150 bases: on our reads of 300 bases, it did not finish.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda octopus samtools",
      docker: "docker pull quay.io/biocontainers/octopus:<tag>",
      source: "https://github.com/luntergroup/octopus",
    },
    prepare: "samtools faidx {ref}",
    settings: [{ setting: PLOIDY, text: "{value}" }],
    command:
      "samtools index {in} && octopus -R {ref} -I {in} -o {out} --organism-ploidy {set.ploidy} --threads {threads}",
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/luntergroup/octopus",
    citation: "Cooke D.P. et al. (2021) A unified haplotype-based method for accurate and comprehensive variant calling. Nature Biotechnology 39(7):885-892.",
    popularity: 60,
  },
  {
    id: "longshot",
    name: "Longshot",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Finds single-base changes in long reads.",
    description:
      "Longshot finds single-base changes in Nanopore or PacBio reads, and uses the length of the reads to tell which ones sit on the same copy of the chromosome. It is made for genomes with two copies, and does not look for insertions and deletions.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda longshot samtools",
      docker: "docker pull quay.io/biocontainers/longshot:<tag>",
      source: "https://github.com/pjedge/longshot",
    },
    prepare: "samtools faidx {ref}",
    settings: [{ setting: { ...VARIANT_QUALITY, default: "100" }, text: "{value}" }],
    command:
      "samtools index {in} && longshot --bam {in} --ref {ref} --out longshot_out.vcf -F && awk -F'\\t' '/^#/ || $6 >= {set.variantQuality}' longshot_out.vcf > {out}",
    license: "MIT",
    language: "Rust",
    homepage: "https://github.com/pjedge/longshot",
    citation: "Edge P. and Bansal V. (2019) Longshot enables accurate variant calling in diploid genomes from single-molecule long read sequencing. Nature Communications 10:4660.",
    popularity: 56,
  },
  {
    id: "discosnp",
    name: "DiscoSnp",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Finds the variants between samples without aligning the reads.",
    description:
      "DiscoSnp compares the reads of several samples directly, through their k-mers, and finds the single-base changes and small insertions and deletions between them. The genome is only used at the end, to give each variant a place. The step keeps the variants that have a single place. Give one file of reads per sample; for pairs, join the two files first.",
    inputs: ["fastq"],
    outputs: ["vcf"],
    comparesSamples: true,
    ungrouped: true,
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda discosnp gatb",
      docker: "docker pull quay.io/biocontainers/discosnp:<tag>",
      source: "https://github.com/GATB/DiscoSnp",
    },
    command:
      "rm -rf discosnp_out && mkdir discosnp_out && while IFS=$'\\t' read -r name condition file; do ln -s \"$file\" \"discosnp_out/$name.fastq$(if gzip -t \"$file\" 2>/dev/null; then echo .gz; fi)\"; ls discosnp_out | grep \"^$name.fastq\" > \"discosnp_out/$name.txt\"; echo \"$name.txt\" >> discosnp_out/samples.txt; done < <(tail -n +2 {in}) && cp {ref} discosnp_out/genome.fa && ( cd discosnp_out; run_discoSnp++.sh -r samples.txt -k 31 -b 1 -D 100 -P 3 -G genome.fa -u {threads} -p disco ) && awk -F'\\t' -v OFS='\\t' 'FNR == NR { sub(/.txt$/, \"\"); name[FNR] = $1; next } /^##/ { print; next } /^#/ { for (i = 10; i <= NF; i++) $i = name[i - 9]; print; fflush(); next } $7 == \"PASS\" { for (i = 10; i <= NF; i++) if ($i ~ /^[01.][|\\/]1|^1/) { print | \"sort -k1,1 -k2,2n\"; next } }' discosnp_out/samples.txt discosnp_out/disco_*_coherent.vcf > {out}",
    license: "AGPL-3.0-or-later",
    language: "C++",
    homepage: "https://colibread.inria.fr/software/discosnp/",
    citation: "Peterlongo P. et al. (2017) DiscoSnp++: de novo detection of small variants from raw unassembled read set(s). bioRxiv 209965.",
    popularity: 54,
  },
  {
    id: "lumpy",
    name: "LUMPY",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Finds large variants from badly paired and split reads.",
    description:
      "LUMPY finds large deletions, duplications, inversions and moves by adding up two signs: pairs that lie too far apart, and reads cut in two. Give it paired reads aligned with BWA-MEM. It does not find inserted sequences. It does not tell how many copies carry each variant: SVTyper does it from its result.",
    inputs: ["bam"],
    outputs: ["vcf"],
    install: {
      conda: "conda install -c conda-forge -c bioconda lumpy-sv",
      docker: "docker pull quay.io/biocontainers/lumpy-sv:<tag>",
      source: "https://github.com/arq5x/lumpy-sv",
    },
    command:
      "rm -rf lumpy_tmp && lumpyexpress -B {in} -T lumpy_tmp -o {out}",
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/arq5x/lumpy-sv",
    citation: "Layer R.M. et al. (2014) LUMPY: a probabilistic framework for structural variant discovery. Genome Biology 15(6):R84.",
    popularity: 70,
  },
  {
    id: "svtyper",
    name: "SVTyper",
    dataTypes: ["DNA"],
    category: "Genotyping",
    summary: "Tells how many copies of the genome carry each large variant.",
    description:
      "SVTyper goes back to the reads around each large variant found by LUMPY, and writes its genotype: 0/0 absent, 0/1 on one copy, 1/1 on both. It also shows which variants the reads do not support. Give it the BAM file that LUMPY read.",
    inputs: ["vcf"],
    outputs: ["vcf"],
    extraInputs: [{ label: "Reads aligned to the genome", formats: ["bam"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda svtyper samtools",
      docker: "docker pull quay.io/biocontainers/svtyper:<tag>",
      source: "https://github.com/hall-lab/svtyper",
    },
    command:
      "ln -sf {annot} svtyper_in.bam && samtools index svtyper_in.bam && svtyper -i {in} -B svtyper_in.bam -o {out}",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/hall-lab/svtyper",
    citation: "Chiang C. et al. (2015) SpeedSeq: ultra-fast personal genome analysis and interpretation. Nature Methods 12(10):966-968.",
    popularity: 56,
  },
  {
    id: "pindel",
    name: "Pindel",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Finds the exact ends of deletions and short insertions.",
    description:
      "Pindel takes the pairs of which only one read is aligned, and cuts the other read to find where it belongs. It gives the exact ends of deletions, and finds insertions shorter than a read. The step keeps the variants of 50 bases or more, seen in at least 5 reads. It is made for reads of 100 to 150 bases, and it is slow on large genomes.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda pindel samtools",
      docker: "docker pull quay.io/biocontainers/pindel:<tag>",
      source: "https://github.com/genome/pindel",
    },
    prepare: "samtools faidx {ref}",
    command:
      "samtools index {in} && printf '%s\\t%s\\tsample\\n' {in} \"$(samtools stats {in} | awk -F'\\t' '$2 == \"insert size average:\" { printf \"%d\", $3 }')\" > pindel_in.txt && pindel -f {ref} -i pindel_in.txt -c ALL -T {threads} -o pindel_out && pindel2vcf -P pindel_out -r {ref} -R genome -d 20000101 -e 5 -is 50 -v {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "http://gmt.genome.wustl.edu/packages/pindel/",
    citation: "Ye K. et al. (2009) Pindel: a pattern growth approach to detect break points of large deletions and medium sized insertions from paired-end short reads. Bioinformatics 25(21):2865-2871.",
    popularity: 66,
  },
  {
    id: "cnvnator",
    name: "CNVnator",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Finds duplicated and lost regions from the depth of the reads.",
    description:
      "CNVnator cuts the genome into bins, counts the reads of each one, and finds the stretches that are read more or less than the rest. It suits long duplications and deletions, of several bins at least. The table gives the relative depth: 1 is normal, 0 lost, 2 twice as many copies.",
    inputs: ["bam"],
    outputs: ["tsv", "bed"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda cnvnator",
      docker: "docker pull quay.io/biocontainers/cnvnator:<tag>",
      source: "https://github.com/abyzovlab/CNVnator",
    },
    prepare: "rm -rf cnvnator_ref && mkdir cnvnator_ref && awk '/^>/ { if (f) close(f); f = \"cnvnator_ref/\" substr($1, 2) \".fa\"; print $1 > f; next } { print > f }' {ref}",
    settings: [{ setting: BIN, text: "{value}" }],
    command:
      "rm -f cnvnator.root && cnvnator -root cnvnator.root -tree {in} && cnvnator -root cnvnator.root -his {set.bin} -d {shared}cnvnator_ref && cnvnator -root cnvnator.root -stat {set.bin} && cnvnator -root cnvnator.root -partition {set.bin} && cnvnator -root cnvnator.root -call {set.bin} > cnvnator_out.txt && awk -v OFS='\\t' 'BEGIN { print \"type\", \"region\", \"size\", \"relative_depth\", \"p_value\" } $1 == \"deletion\" || $1 == \"duplication\" { print $1, $2, $3, $4, $5 }' cnvnator_out.txt > cnvnator_out.tsv && awk -v OFS='\\t' 'NR > 1 { n = split($2, p, /[:-]/); c = substr($2, 1, length($2) - length(p[n]) - length(p[n - 1]) - 2); print c, p[n - 1] - 1, p[n], $1 }' cnvnator_out.tsv > cnvnator_out.bed",
    outputFiles: { tsv: "cnvnator_out.tsv", bed: "cnvnator_out.bed" },
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/abyzovlab/CNVnator",
    citation: "Abyzov A. et al. (2011) CNVnator: an approach to discover, genotype, and characterize typical and atypical CNVs from family and population genome sequencing. Genome Research 21(6):974-984.",
    popularity: 68,
  },
  {
    id: "vcftools",
    name: "VCFtools",
    dataTypes: ["DNA"],
    category: "Variant filtering",
    summary: "Filters the variants of a VCF file.",
    description:
      "VCFtools filters and measures VCF files. This step leaves out the variants under a quality, and those that the variant caller itself marked as doubtful. The variants without a quality are left out too.",
    inputs: ["vcf"],
    outputs: ["vcf"],
    install: {
      conda: "conda install -c conda-forge -c bioconda vcftools",
      docker: "docker pull quay.io/biocontainers/vcftools:<tag>",
      source: "https://github.com/vcftools/vcftools",
    },
    settings: [{ setting: VARIANT_QUALITY, text: "{value}" }],
    command:
      "sed '1s/VCFv4[.][3-9]/VCFv4.2/' {in} | vcftools --vcf - --minQ {set.variantQuality} --remove-filtered-all --recode --recode-INFO-all --stdout > {out}",
    license: "LGPL-3.0-only",
    language: "C++",
    homepage: "https://vcftools.github.io/index.html",
    citation: "Danecek P. et al. (2011) The variant call format and VCFtools. Bioinformatics 27(15):2156-2158.",
    popularity: 84,
  },
  {
    id: "vcfanno",
    name: "vcfanno",
    dataTypes: ["DNA"],
    category: "Variant annotation",
    summary: "Adds the name of your regions to the variants inside them.",
    description:
      "vcfanno compares variants with one or many files of regions or known variants, and writes what it finds in the INFO column. This step uses one BED file, such as genes, repeats or capture targets: the variants inside a region get region=<its name>. The names of the chromosomes must be the same in both files.",
    inputs: ["vcf"],
    outputs: ["vcf"],
    extraInputs: [{ label: "Regions, with a name in column 4", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda vcfanno htslib",
      docker: "docker pull quay.io/biocontainers/vcfanno:<tag>",
      source: "https://github.com/brentp/vcfanno",
    },
    command:
      "awk -F'\\t' -v OFS='\\t' 'NF >= 3 && !/^(#|track|browser)/ { print $1, $2, $3, (NF > 3 && $4 != \"\" ? $4 : \"unnamed\") }' {annot} | sort -k1,1 -k2,2n | bgzip > vcfanno_regions.bed.gz && tabix -f -p bed vcfanno_regions.bed.gz && printf '[[annotation]]\\nfile=\"vcfanno_regions.bed.gz\"\\ncolumns=[4]\\nnames=[\"region\"]\\nops=[\"uniq\"]\\n' > vcfanno.toml && vcfanno -p {threads} vcfanno.toml {in} > {out}",
    license: "MIT",
    language: "Go",
    homepage: "https://github.com/brentp/vcfanno",
    citation: "Pedersen B.S. et al. (2016) Vcfanno: fast, flexible annotation of genetic variants. Genome Biology 17:118.",
    popularity: 62,
  },
  {
    id: "plink",
    name: "PLINK",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Looks for the variants linked to a trait (GWAS).",
    description:
      "PLINK tests, variant by variant, whether a trait goes with a genotype, across many people, animals or plants. The trait is a table with the name of each sample, as in the VCF file, and its value: 1 for a control and 2 for a case, or any number for a measure such as height. Variants missing in more than 10% of the samples, or with a rare allele under 1%, are left out. The test does not correct for family links or mixed origins.",
    inputs: ["vcf"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Trait of each sample (sample, value)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda plink",
      docker: "docker pull quay.io/biocontainers/plink:<tag>",
      source: "https://www.cog-genomics.org/plink/",
    },
    command:
      "awk 'NF >= 2 && $2 ~ /^-?[0-9.]+$/ { print $1, $1, $2 }' {annot} > plink_trait.txt && rm -f plink_out.* && plink --vcf {in} --double-id --allow-extra-chr --allow-no-sex --pheno plink_trait.txt --maf 0.01 --geno 0.1 --assoc --threads {threads} --out plink_out && awk -v OFS='\\t' '{ $1 = $1; print }' plink_out.*assoc > {out}",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "http://zzz.bwh.harvard.edu/plink/",
    citation: "Chang C.C. et al. (2015) Second-generation PLINK: rising to the challenge of larger and richer datasets. GigaScience 4:7.",
    popularity: 88,
  },
  {
    id: "unicycler",
    name: "Unicycler",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Assembles bacterial genomes, from short reads, long reads or both.",
    description:
      "Unicycler runs SPAdes several times with growing word lengths, then untangles the graph, and uses long reads, when you give them, to bridge the parts it cannot resolve. On short reads alone it gives a careful assembly in many pieces; with long reads it often closes the chromosome. It is made for bacteria, not for large genomes.",
    inputs: ["fastq"],
    outputs: ["fasta", "gfa"],
    install: {
      conda: "conda install -c conda-forge -c bioconda unicycler",
      docker: "docker pull quay.io/biocontainers/unicycler:<tag>",
      source: "https://github.com/rrwick/Unicycler",
    },
    command:
      "rm -rf unicycler_out && unicycler -s {in} -o unicycler_out -t {threads} --keep 0",
    pairedCommand:
      "rm -rf unicycler_out && unicycler -1 {in1} -2 {in2} -o unicycler_out -t {threads} --keep 0",
    outputFiles: { fasta: "unicycler_out/assembly.fasta", gfa: "unicycler_out/assembly.gfa" },
    license: "GPL-3.0-or-later",
    language: "Python",
    homepage: "https://github.com/rrwick/Unicycler",
    citation: "Wick R.R. et al. (2017) Unicycler: resolving bacterial genome assemblies from short and long sequencing reads. PLoS Computational Biology 13(6):e1005595.",
    popularity: 80,
  },
  {
    id: "pilon",
    name: "Pilon",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Corrects the errors left in an assembly, with short reads.",
    description:
      "Pilon goes back to the reads aligned against an assembly and corrects the single bases, the small insertions and the small deletions that the assembler got wrong. It is the usual last step after an assembly of long reads, with short reads to polish it. Give it the assembly and the reads aligned to that same assembly.",
    inputs: ["bam"],
    outputs: ["fasta"],
    extraInputs: [{ label: "Assembly to correct", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda pilon samtools",
      docker: "docker pull quay.io/biocontainers/pilon:<tag>",
      source: "https://github.com/broadinstitute/pilon",
    },
    command:
      "samtools index {in} && pilon --genome {ref} --frags {in} --output pilon_out --changes --threads {threads} && cp pilon_out.fasta {out}",
    license: "GPL-2.0",
    language: "Scala",
    homepage: "http://www.broadinstitute.org/software/pilon/",
    citation: "Walker B.J. et al. (2014) Pilon: an integrated tool for comprehensive microbial variant detection and genome assembly improvement. PLoS ONE 9(11):e112963.",
    popularity: 76,
  },
  {
    id: "ragtag",
    name: "RagTag",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Orders the pieces of an assembly along a close genome.",
    description:
      "RagTag aligns the pieces of your assembly to the genome of a close strain or species, and puts them in that order and direction, with gaps of N between them. The order comes from the reference, so a true difference in arrangement will be hidden. The file ragtag_out/ragtag.scaffold.agp says where each piece went.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda ragtag",
      docker: "docker pull quay.io/biocontainers/ragtag:<tag>",
      source: "https://github.com/malonge/RagTag",
    },
    command:
      "rm -rf ragtag_out && ragtag.py scaffold -t {threads} -o ragtag_out {ref} {in} && cp ragtag_out/ragtag.scaffold.fasta {out}",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/malonge/RagTag",
    citation: "Alonge M. et al. (2022) Automated assembly scaffolding using RagTag elevates a new tomato system for high-throughput genome editing. Genome Biology 23:258.",
    popularity: 66,
  },
  {
    id: "bandage",
    name: "Bandage",
    dataTypes: ["DNA"],
    category: "Visualisation",
    summary: "Draws the graph of an assembly.",
    description:
      "An assembler does not only write pieces of sequence: it writes a graph, where repeats and unresolved regions show as loops and forks. Bandage draws that graph as a picture, which tells at a glance whether an assembly is clean, and whether a plasmid came out as a circle. Nothing reads the picture back, so the pipeline ends there.",
    inputs: ["gfa"],
    outputs: ["png", "svg"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bandage",
      docker: "docker pull quay.io/biocontainers/bandage:<tag>",
      source: "https://github.com/rrwick/Bandage",
    },
    formatOptions: { png: "bandage.png", svg: "bandage.svg" },
    command:
      "QT_QPA_PLATFORM=offscreen Bandage image {in} {format} --height 1200 && cp {format} {out} && QT_QPA_PLATFORM=offscreen Bandage info {in} > bandage_info.txt",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "https://rrwick.github.io/Bandage/",
    citation: "Wick R.R. et al. (2015) Bandage: interactive visualization of de novo genome assemblies. Bioinformatics 31(20):3350-3352.",
    popularity: 74,
  },
  {
    id: "breseq",
    name: "breseq",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Finds every change between an evolved strain and its ancestor.",
    description:
      "breseq compares the reads of a bacterial strain with the genome of its ancestor and lists the changes: single bases, small insertions and deletions, lost regions and moved insertion sequences. It was made for evolution experiments. Give it an annotated genome (GenBank) to name the genes touched; with a plain FASTA, the positions come without names. The readable report is in breseq_out/output/index.html.",
    inputs: ["fastq"],
    outputs: ["vcf", "html"],
    extraInputs: [{ label: "Genome of the ancestor", formats: ["genbank", "fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda breseq",
      docker: "docker pull quay.io/biocontainers/breseq:<tag>",
      source: "https://github.com/barricklab/breseq",
    },
    command:
      "rm -rf breseq_out && breseq -j {threads} -r {ref} -o breseq_out {in}",
    pairedCommand:
      "rm -rf breseq_out && breseq -j {threads} -r {ref} -o breseq_out {in1} {in2}",
    outputFiles: { vcf: "breseq_out/output/output.vcf", html: "breseq_out/output/index.html" },
    license: "GPL-2.0-or-later",
    language: "C++",
    homepage: "http://barricklab.org/twiki/bin/view/Lab/ToolsBacterialGenomeResequencing",
    citation: "Deatherage D.E. and Barrick J.E. (2014) Identification of mutations in laboratory-evolved microbes from next-generation sequencing data using breseq. Methods in Molecular Biology 1151:165-188.",
    popularity: 74,
  },
  {
    id: "drep",
    name: "dRep",
    dataTypes: ["DNA", "Metagenomics"],
    category: "Comparative genomics",
    summary: "Groups genomes that are the same organism, and keeps the best of each.",
    description:
      "dRep compares genomes two by two, first roughly with Mash, then exactly on the parts they share, and groups those above 99% identity. It is the usual way to get one genome per organism out of many assemblies or bins. The step writes the groups; the genomes themselves stay where they are.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda drep",
      docker: "docker pull quay.io/biocontainers/drep:<tag>",
      source: "https://github.com/MrOlm/drep",
    },
    command:
      "rm -rf drep_in drep_out && mkdir drep_in && while IFS=$'\\t' read -r name condition file; do cp \"$file\" \"drep_in/$name.fna\"; done < <(tail -n +2 {in}) && dRep compare drep_out -g drep_in/*.fna -p {threads} --S_algorithm ANImf && awk -F, -v OFS='\\t' 'BEGIN { print \"genome\", \"group\" } NR > 1 { sub(/[.]fna$/, \"\", $1); print $1, $2 }' drep_out/data_tables/Cdb.csv > {out}",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/MrOlm/drep",
    citation: "Olm M.R. et al. (2017) dRep: a tool for fast and accurate genomic comparisons that enables improved genome recovery from metagenomes through de-replication. The ISME Journal 11(12):2864-2868.",
    popularity: 70,
  },
  {
    id: "checkm",
    name: "CheckM",
    dataTypes: ["DNA", "Metagenomics"],
    category: "Quality control",
    summary: "Measures how complete and how pure a genome or a bin is.",
    description:
      "CheckM looks for the genes that every bacterium carries in a single copy. Those missing tell how much of the genome is absent, and those present twice tell how much belongs to another organism. It is the usual check on a bin from a metagenome. The step uses the light mode, with the markers of all bacteria.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    reportOnly: true,
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda checkm-genome \"setuptools<81\"",
      docker: "docker pull quay.io/biocontainers/checkm-genome:<tag>",
      source: "https://github.com/Ecogenomics/CheckM",
    },
    prepare: "get_database checkm checkm_data download https://zenodo.org/records/7401545/files/checkm_data_2015_01_16.tar.gz",
    command:
      "rm -rf checkm_in checkm_out && mkdir checkm_in && while IFS=$'\\t' read -r name condition file; do cp \"$file\" \"checkm_in/$name.fa\"; done < <(tail -n +2 {in}) && CHECKM_DATA_PATH={shared}checkm_data checkm taxonomy_wf domain Bacteria -t {threads} -x fa --tab_table -f {out} checkm_in checkm_out",
    license: "GPL-3.0-or-later",
    language: "Python",
    homepage: "https://ecogenomics.github.io/CheckM",
    citation: "Parks D.H. et al. (2015) CheckM: assessing the quality of microbial genomes recovered from isolates, single cells, and metagenomes. Genome Research 25(7):1043-1055.",
    popularity: 86,
  },
  {
    id: "maxbin",
    name: "MaxBin 2",
    dataTypes: ["Metagenomics"],
    category: "Clustering",
    summary: "Sorts the contigs of a metagenome by organism.",
    description:
      "MaxBin 2 groups the contigs of a metagenome into bins, one per organism, from how often each word appears and how deep each contig was read. Give it the contigs and the reads aligned to them. The step writes which bin each contig went to, and the bins themselves as maxbin_out.0*.fasta.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    lists: "bins",
    readsOnContigs: true,
    extraInputs: [{ label: "Reads aligned to the contigs", formats: ["bam"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda maxbin2 samtools",
      docker: "docker pull quay.io/biocontainers/maxbin2:<tag>",
      source: "https://sourceforge.net/projects/maxbin2/",
    },
    settings: [{ setting: MIN_CONTIG, text: "{value}" }],
    command:
      "samtools index {annot} && samtools idxstats {annot} | awk '$1 != \"*\" { print $1 \"\\t\" $3 / ($2 / 1000) }' > maxbin_abundance.txt && run_MaxBin.pl -contig {in} -abund maxbin_abundance.txt -out maxbin_out -thread {threads} -min_contig_length {set.minContig} && awk -v OFS='\\t' 'BEGIN { print \"contig\", \"bin\" } FNR == 1 { n = FILENAME; sub(/[.]fasta$/, \"\", n); sub(/.*[.]/, \"\", n) } /^>/ { print substr($1, 2), \"bin_\" n }' maxbin_out.0*.fasta > {out}",
    license: "BSD-3-Clause",
    language: "Perl",
    homepage: "https://sourceforge.net/projects/maxbin/",
    citation: "Wu Y.W. et al. (2016) MaxBin 2.0: an automated binning algorithm to recover genomes from multiple metagenomic datasets. Bioinformatics 32(4):605-607.",
    popularity: 72,
  },
  {
    id: "vamb",
    name: "VAMB",
    dataTypes: ["Metagenomics"],
    category: "Clustering",
    summary: "Sorts the contigs of a metagenome with a neural network.",
    description:
      "VAMB learns a short description of each contig from its words and its depth, with a variational autoencoder, and groups the contigs whose descriptions are close. It is at its best with many samples of the same community, where the depths differ from sample to sample; with a single sample it tends to cut an organism into several bins.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    lists: "bins",
    readsOnContigs: true,
    extraInputs: [{ label: "Reads aligned to the contigs", formats: ["bam"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda vamb",
      docker: "docker pull quay.io/biocontainers/vamb:<tag>",
      source: "https://github.com/RasmussenLab/vamb",
    },
    settings: [{ setting: MIN_CONTIG, text: "{value}" }],
    command:
      "rm -rf vamb_bam vamb_out && mkdir vamb_bam && cp {annot} vamb_bam/sample.bam && vamb bin default --outdir vamb_out --fasta {in} --bamdir vamb_bam -p {threads} -m {set.minContig} --seed 1 && awk -v OFS='\\t' 'BEGIN { print \"contig\", \"bin\" } NR > 1 { print $2, \"bin_\" $1 }' vamb_out/vae_clusters_unsplit.tsv > {out}",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/RasmussenLab/vamb",
    citation: "Nissen J.N. et al. (2021) Improved metagenome binning and assembly using deep variational autoencoders. Nature Biotechnology 39(5):555-560.",
    popularity: 66,
  },
  {
    id: "dastool",
    name: "DAS Tool",
    dataTypes: ["Metagenomics"],
    category: "Clustering",
    summary: "Keeps the best bins out of several binnings.",
    description:
      "Binning programs disagree, and each is better on some organisms. DAS Tool scores every bin of every binning on the single-copy genes it holds, and keeps the best set without a contig in two bins. Give it the tables that two binnings wrote, and the contigs.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Contigs of the metagenome", formats: ["fasta"] }, { label: "Second binning (contig, bin)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda das_tool",
      docker: "docker pull quay.io/biocontainers/das_tool:<tag>",
      source: "https://github.com/cmks/DAS_Tool",
    },
    command:
      "awk -F'\\t' -v OFS='\\t' 'NR > 1 { print $1, $2 }' {in} > dastool_a.tsv && awk -F'\\t' -v OFS='\\t' 'NR > 1 { print $1, $2 }' {annot} > dastool_b.tsv && rm -rf dastool_out && DAS_Tool -i dastool_a.tsv,dastool_b.tsv -l first,second -c {ref} -o dastool_out -t {threads} --write_bins && awk -v OFS='\\t' 'BEGIN { print \"contig\", \"bin\" } /^>/ { n = FILENAME; sub(/.*\\//, \"\", n); sub(/[.]fa$/, \"\", n); print substr($1, 2), n }' dastool_out_DASTool_bins/*.fa > {out}",
    license: "BSD-3-Clause",
    language: "R",
    homepage: "https://github.com/cmks/DAS_Tool",
    citation: "Sieber C.M.K. et al. (2018) Recovery of genomes from metagenomes via a dereplication, aggregation and scoring strategy. Nature Microbiology 3(7):836-843.",
    popularity: 70,
  },
  {
    id: "roary",
    name: "Roary",
    dataTypes: ["DNA"],
    category: "Comparative genomics",
    summary: "Finds the genes shared by a group of bacterial strains.",
    description:
      "Roary compares the annotated genes of many strains of one species and sorts them: the core genes, present in all, and the accessory genes, present in some. It also writes an alignment of the core genes, which a tree program can read. Give it one annotation per sample, from Prokka or Bakta, with the sequence inside the file.",
    inputs: ["gff3"],
    outputs: ["tsv", "msa"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda roary",
      docker: "docker pull quay.io/biocontainers/roary:<tag>",
      source: "https://github.com/sanger-pathogens/Roary",
    },
    command:
      "rm -rf roary_in roary_out && mkdir roary_in && while IFS=$'\\t' read -r name condition file; do cp \"$file\" \"roary_in/$name.gff\"; done < <(tail -n +2 {in}) && roary -p {threads} -f roary_out -e -n roary_in/*.gff",
    outputFiles: { tsv: "roary_out/gene_presence_absence.Rtab", msa: "roary_out/core_gene_alignment.aln" },
    license: "GPL-3.0",
    language: "Perl",
    homepage: "https://sanger-pathogens.github.io/Roary/",
    citation: "Page A.J. et al. (2015) Roary: rapid large-scale prokaryote pan genome analysis. Bioinformatics 31(22):3691-3693.",
    popularity: 82,
  },
  {
    id: "gubbins",
    name: "Gubbins",
    dataTypes: ["DNA"],
    category: "Phylogenetics",
    summary: "Finds the regions that came from another strain, and the tree without them.",
    description:
      "Bacteria swap pieces of their genome. Those pieces carry many changes at once and mislead a tree. Gubbins finds the regions where changes pile up, removes them and builds the tree again, until it stops changing. Give it an alignment of whole genomes of one species, all the same length.",
    inputs: ["msa"],
    outputs: ["newick", "gff3"],
    install: {
      conda: "conda install -c conda-forge -c bioconda gubbins",
      docker: "docker pull quay.io/biocontainers/gubbins:<tag>",
      source: "https://github.com/nickjcroucher/gubbins",
    },
    command:
      "rm -f gubbins_out.* && run_gubbins.py --threads {threads} --prefix gubbins_out --tree-builder fasttree {in}",
    outputFiles: { newick: "gubbins_out.final_tree.tre", gff3: "gubbins_out.recombination_predictions.gff" },
    license: "GPL-2.0-or-later",
    language: "Python",
    homepage: "https://github.com/nickjcroucher/gubbins",
    citation: "Croucher N.J. et al. (2015) Rapid phylogenetic analysis of large samples of recombinant bacterial whole genome sequences using Gubbins. Nucleic Acids Research 43(3):e15.",
    popularity: 76,
  },
  {
    id: "seqsero2",
    name: "SeqSero2",
    dataTypes: ["DNA"],
    category: "Genotyping",
    summary: "Tells the serotype of a Salmonella genome.",
    description:
      "Salmonella strains are named by their serotype, read from three surface markers. SeqSero2 finds those markers in an assembly or in reads and gives the serotype, without the laboratory test. It only works for Salmonella.",
    inputs: ["fasta", "fastq"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda seqsero2",
      docker: "docker pull quay.io/biocontainers/seqsero2:<tag>",
      source: "https://github.com/denglab/SeqSero2",
    },
    command:
      "rm -rf seqsero_out && SeqSero2_package.py -t 4 -m k -i {in} -d seqsero_out -p {threads} && cp seqsero_out/SeqSero_result.tsv {out}",
    commandFrom: {
      fastq: "rm -rf seqsero_out && SeqSero2_package.py -t 3 -m k -i {in} -d seqsero_out -p {threads} && cp seqsero_out/SeqSero_result.tsv {out}",
    },
    pairedCommand:
      "rm -rf seqsero_out && SeqSero2_package.py -t 2 -m k -i {in1} {in2} -d seqsero_out -p {threads} && cp seqsero_out/SeqSero_result.tsv {out}",
    license: "GPL-2.0-or-later",
    language: "Python",
    homepage: "http://denglab.info/SeqSero2",
    citation: "Zhang S. et al. (2019) SeqSero2: rapid and improved Salmonella serotype determination using whole-genome sequencing data. Applied and Environmental Microbiology 85(23):e01746-19.",
    popularity: 64,
  },
  {
    id: "sistr",
    name: "SISTR",
    dataTypes: ["DNA"],
    category: "Genotyping",
    summary: "Serotype and cgMLST type of a Salmonella genome.",
    description:
      "SISTR reads the surface markers of a Salmonella assembly, like SeqSero2, and also types the 330 genes of its cgMLST scheme, which places the strain among the known ones. It only reads assemblies, not raw reads, and only works for Salmonella.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda sistr_cmd \"python=3.9\" \"pandas<1.4\" \"setuptools<81\"",
      docker: "docker pull quay.io/biocontainers/sistr_cmd:<tag>",
      source: "https://github.com/phac-nml/sistr_cmd",
    },
    command:
      "sistr -i {in} {sample} -f tab -o sistr_out -t {threads} && cp sistr_out.tab {out}",
    license: "Apache-2.0",
    language: "Python",
    homepage: "https://github.com/phac-nml/sistr_cmd",
    citation: "Yoshida C.E. et al. (2016) The Salmonella In Silico Typing Resource (SISTR): an open web-accessible tool for rapidly typing and subtyping draft Salmonella genomes. PLoS ONE 11(1):e0147101.",
    popularity: 62,
  },
  {
    id: "resfinder",
    name: "ResFinder",
    dataTypes: ["DNA"],
    category: "Genotyping",
    summary: "Finds the acquired resistance genes of a bacterium.",
    description:
      "ResFinder looks in an assembly or in reads for the resistance genes that bacteria pass to each other, and names the drugs each one acts on. It reads its database from the public repository, downloaded once. It does not look at the changes in the bacterium's own genes unless you give it the species.",
    inputs: ["fasta", "fastq"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda resfinder",
      docker: "docker pull quay.io/biocontainers/resfinder:<tag>",
      source: "https://bitbucket.org/genomicepidemiology/resfinder",
    },
    prepare: "get_database resfinder resfinder_db git clone --depth 1 https://bitbucket.org/genomicepidemiology/resfinder_db.git .",
    command:
      "rm -rf resfinder_out && python -m resfinder -ifa {in} -o resfinder_out -acq -db_res {shared}resfinder_db && cp resfinder_out/ResFinder_results_tab.txt {out}",
    commandFrom: {
      fastq: "rm -rf resfinder_out && python -m resfinder -ifq {in} -o resfinder_out -acq -db_res {shared}resfinder_db && cp resfinder_out/ResFinder_results_tab.txt {out}",
    },
    pairedCommand:
      "rm -rf resfinder_out && python -m resfinder -ifq {in1} {in2} -o resfinder_out -acq -db_res {shared}resfinder_db && cp resfinder_out/ResFinder_results_tab.txt {out}",
    license: "Apache-2.0",
    language: "Python",
    homepage: "http://cge.cbs.dtu.dk/services/ResFinder/",
    citation: "Bortolaia V. et al. (2020) ResFinder 4.0 for predictions of phenotypes from genotypes. Journal of Antimicrobial Chemotherapy 75(12):3491-3500.",
    popularity: 78,
  },
  {
    id: "plasmidfinder",
    name: "PlasmidFinder",
    dataTypes: ["DNA"],
    category: "Genotyping",
    summary: "Says which plasmid families a genome carries.",
    description:
      "Plasmids are grouped by the gene that copies them. PlasmidFinder looks for those genes in an assembly and names the families found, which tells whether two strains carry related plasmids. The version we tried writes only a JSON file, so the step turns it into a table.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda plasmidfinder blast",
      docker: "docker pull quay.io/biocontainers/plasmidfinder:<tag>",
      source: "https://bitbucket.org/genomicepidemiology/plasmidfinder",
    },
    prepare: "get_database plasmidfinder plasmidfinder_db git clone --depth 1 https://bitbucket.org/genomicepidemiology/plasmidfinder_db.git .",
    command:
      "rm -rf plasmidfinder_out && mkdir plasmidfinder_out && plasmidfinder -i {in} -o plasmidfinder_out -p {shared}plasmidfinder_db -j plasmidfinder_out/result.json && python3 plasmidfinder_table.py > {out}",
    script: { name: "plasmidfinder_table.py", code: `
import json

d = json.load(open("plasmidfinder_out/result.json"))
print("sequence\tstart\tend\tplasmid_family\tidentity")
for key in d.get("seq_regions", {}):
    # key: <sequence name> <description>:<start>..<end>:<database entry>:<identity>
    name, span, entry, identity = key.rsplit(":", 3)
    start, end = span.split("..")
    print("\t".join([name.split()[0], start, end, entry.split("_")[0], identity]))
` },
    license: "Apache-2.0",
    language: "Python",
    homepage: "https://cge.cbs.dtu.dk/services/PlasmidFinder/",
    citation: "Carattoli A. et al. (2014) In silico detection and typing of plasmids using PlasmidFinder and plasmid multilocus sequence typing. Antimicrobial Agents and Chemotherapy 58(7):3895-3903.",
    popularity: 66,
  },
  {
    id: "tb-profiler",
    name: "TB-Profiler",
    dataTypes: ["DNA"],
    category: "Genotyping",
    summary: "Reads the lineage and the resistance of a tuberculosis genome.",
    description:
      "TB-Profiler aligns the reads of a Mycobacterium tuberculosis strain to the reference genome, calls the variants and compares them with a curated panel: it writes the lineage of the strain and the drugs it is expected to resist. The panel comes with the package. It only works for M. tuberculosis.",
    inputs: ["fastq"],
    outputs: ["tsv", "html"],
    install: {
      conda: "conda install -c conda-forge -c bioconda tb-profiler",
      docker: "docker pull quay.io/biocontainers/tb-profiler:<tag>",
      source: "https://github.com/jodyphelan/TBProfiler",
    },
    command:
      "rm -rf tbprofiler_out && tb-profiler profile -1 {in} -t {threads} -p tbprofiler --csv --txt --dir tbprofiler_out",
    pairedCommand:
      "rm -rf tbprofiler_out && tb-profiler profile -1 {in1} -2 {in2} -t {threads} -p tbprofiler --csv --txt --dir tbprofiler_out",
    outputFiles: { tsv: "tbprofiler_out/results/tbprofiler.results.csv", html: "tbprofiler_out/results/tbprofiler.results.txt" },
    license: "GPL-3.0-or-later",
    language: "Python",
    homepage: "https://github.com/jodyphelan/TBProfiler",
    citation: "Phelan J.E. et al. (2019) Integrating informatics tools and portable sequencing technology for rapid detection of resistance to anti-tuberculous drugs. Genome Medicine 11:41.",
    popularity: 72,
  },
  {
    id: "kallisto",
    name: "kallisto",
    dataTypes: ["RNA"],
    category: "Transcript quantification",
    summary: "Counts transcripts without aligning the reads.",
    description:
      "kallisto builds an index of the transcript sequences and, for each read, finds which transcripts it is compatible with, without a full alignment. It then shares the reads between the transcripts of a gene by expectation maximisation. It is quick and needs little memory; it gives abundances, not alignments, so nothing downstream can look at where a read sat.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Transcript sequences", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda kallisto",
      docker: "docker pull quay.io/biocontainers/kallisto:<tag>",
      source: "https://github.com/pachterlab/kallisto",
    },
    command:
      "kallisto index -i kallisto.idx {ref} && kallisto quant -i kallisto.idx -o kallisto_out -t {threads} --single -l 200 -s 30 {in} && cp kallisto_out/abundance.tsv {out}",
    pairedCommand:
      "kallisto index -i kallisto.idx {ref} && kallisto quant -i kallisto.idx -o kallisto_out -t {threads} {in1} {in2} && cp kallisto_out/abundance.tsv {out}",
    license: "BSD-2-Clause",
    language: "C++",
    homepage: "https://pachterlab.github.io/kallisto/about.html",
    citation: "Bray N.L. et al. (2016) Near-optimal probabilistic RNA-seq quantification. Nature Biotechnology 34(5):525-527.",
    popularity: 92,
  },
  {
    id: "cufflinks",
    name: "Cufflinks",
    dataTypes: ["RNA"],
    category: "Transcript quantification",
    summary: "Measures the abundance of each transcript from aligned reads.",
    description:
      "Cufflinks takes reads already aligned to the genome and gives an FPKM for every transcript of the annotation, sharing the reads of a gene between its isoforms. The aligner must write the XS tag on spliced reads: with HISAT2 use --dta-cufflinks, or the step will report almost nothing. Cufflinks is no longer developed; newer work uses StringTie or kallisto.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Annotation", formats: ["gtf", "gff3"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda cufflinks",
      docker: "docker pull quay.io/biocontainers/cufflinks:<tag>",
      source: "http://cole-trapnell-lab.github.io/cufflinks/",
    },
    command:
      "cufflinks -p {threads} -G {annot} -o cufflinks_out {in} && cp cufflinks_out/isoforms.fpkm_tracking {out}",
    license: "BSL-1.0",
    language: "C++",
    homepage: "http://cole-trapnell-lab.github.io/cufflinks",
    citation: "Trapnell C. et al. (2010) Transcript assembly and quantification by RNA-Seq reveals unannotated transcripts and isoform switching during cell differentiation. Nature Biotechnology 28(5):511-515.",
    popularity: 90,
  },
  {
    id: "tpmcalculator",
    name: "TPMCalculator",
    dataTypes: ["RNA"],
    category: "Transcript quantification",
    summary: "Counts reads and TPM per gene, exon and intron.",
    description:
      "TPMCalculator reads a BAM file and an annotation and writes, for each gene and each transcript, the reads and the TPM over the whole region, over the exons alone and over the introns alone. The intron columns are what sets it apart: they show reads where no mature transcript should be. It counts the reads over each region instead of sharing them between isoforms, so for a gene with many isoforms the per-transcript values are rough.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Annotation", formats: ["gtf", "gff3"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda tpmcalculator",
      docker: "docker pull quay.io/biocontainers/tpmcalculator:<tag>",
      source: "https://github.com/ncbi/TPMCalculator",
    },
    command:
      "TPMCalculator -g {annot} -b {in} -p -e && cp *_transcripts.out {out}",
    license: "Public domain (NCBI)",
    language: "C++",
    homepage: "https://github.com/ncbi/TPMCalculator",
    citation: "Vera Alvarez R. et al. (2019) TPMCalculator: one-step software to quantify mRNA abundance of genomic features. Bioinformatics 35(11):1960-1962.",
    popularity: 55,
  },
  {
    id: "tetranscripts",
    name: "TEtranscripts",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Compares genes and transposable elements between two conditions.",
    description:
      "Reads that fall on transposable elements map to many places at once, and most counting tools drop them. TEtranscripts shares those reads between the element families by expectation maximisation, counts genes at the same time, and runs DESeq2 to compare two conditions. It needs an annotation of the elements, which comes from RepeatMasker or from the authors' own files.",
    inputs: ["bam"],
    outputs: ["tsv"],
    comparesSamples: true,
    extraInputs: [{ label: "Annotation", formats: ["gtf", "gff3"] }, { label: "Transposable elements", formats: ["gtf", "gff3"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda tetranscripts bioconductor-deseq2 r-base",
      docker: "docker pull quay.io/biocontainers/tetranscripts:<tag>",
      source: "https://github.com/mhammell-laboratory/TEtranscripts",
    },
    command:
      "TE_CONDS=$(awk -F'\\t' 'NR > 1 && $2 != \"\" && !seen[$2]++ { printf \"%s \", $2 }' {in}) && set -- $TE_CONDS && TEtranscripts --format BAM --mode multi --sortByPos --GTF {ref} --TE {annot} --project te -c $(awk -F'\\t' -v k=\"$1\" 'NR > 1 && $2 == k { printf \"%s \", $3 }' {in}) -t $(awk -F'\\t' -v k=\"$2\" 'NR > 1 && $2 == k { printf \"%s \", $3 }' {in}) && cp te_gene_TE_analysis.txt {out}",
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://hammelllab.labsites.cshl.edu/software/#TEtranscripts",
    citation: "Jin Y. et al. (2015) TEtranscripts: a package for including transposable elements in differential expression analysis of RNA-seq datasets. Bioinformatics 31(22):3593-3599.",
    popularity: 62,
  },
  {
    id: "rapmap",
    name: "RapMap",
    dataTypes: ["RNA"],
    category: "Read alignment",
    summary: "Finds which transcripts each read belongs to, without a full alignment.",
    description:
      "RapMap reports, for every read, all the transcripts it maps to, in SAM form, without computing a base-by-base alignment. It was the mapping engine behind Salmon and is useful when you want the list of compatible transcripts rather than abundances. A read from a gene with several isoforms maps to all of them, so the primary alignment of a read means little.",
    inputs: ["fastq"],
    outputs: ["bam"],
    extraInputs: [{ label: "Transcript sequences", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda rapmap samtools",
      docker: "docker pull quay.io/biocontainers/rapmap:<tag>",
      source: "https://github.com/COMBINE-lab/RapMap",
    },
    command:
      "rapmap quasiindex -t {ref} -i rapmap_idx -k 31 && rapmap quasimap -i rapmap_idx -r {in} -t {threads} | samtools sort -@ {threads} -o {out} - && samtools index {out}",
    pairedCommand:
      "rapmap quasiindex -t {ref} -i rapmap_idx -k 31 && rapmap quasimap -i rapmap_idx -1 {in1} -2 {in2} -t {threads} | samtools sort -@ {threads} -o {out} - && samtools index {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/COMBINE-lab/RapMap",
    citation: "Srivastava A. et al. (2016) RapMap: a rapid, sensitive and accurate tool for mapping RNA-seq reads to transcriptomes. Bioinformatics 32(12):i192-i200.",
    popularity: 58,
  },
  {
    id: "soapsplice",
    name: "SOAPsplice",
    dataTypes: ["RNA"],
    category: "Read alignment",
    summary: "Aligns RNA reads across splice junctions and lists the junctions.",
    description:
      "SOAPsplice aligns RNA-seq reads to a genome and writes the splice junctions it crossed, with the number of reads on each. It finds junctions without an annotation, so it can show a junction nobody has described yet. The index is built with 2bwt-builder, which comes with the package.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda soapsplice",
      docker: "docker pull quay.io/biocontainers/soapsplice:<tag>",
      source: "https://github.com/aquaskyline/SOAPsplice",
    },
    command:
      "cp {ref} soap_ref.fa && 2bwt-builder soap_ref.fa && soapsplice -d soap_ref.fa.index -1 {in} -o soapsplice_out -p {threads} && cp soapsplice_out.junc {out}",
    pairedCommand:
      "cp {ref} soap_ref.fa && 2bwt-builder soap_ref.fa && soapsplice -d soap_ref.fa.index -1 {in1} -2 {in2} -o soapsplice_out -p {threads} && cp soapsplice_out.junc {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "http://soap.genomics.org.cn/index.html",
    citation: "Huang S. et al. (2011) SOAPsplice: genome-wide ab initio detection of splice junctions from RNA-Seq data. Frontiers in Genetics 2:46.",
    popularity: 52,
  },
  {
    id: "trans-abyss",
    name: "Trans-ABySS",
    dataTypes: ["RNA"],
    category: "Transcriptome assembly",
    summary: "Assembles transcripts from RNA reads, without a genome.",
    description:
      "Trans-ABySS assembles RNA-seq reads into transcripts with the ABySS graph, at one or several word lengths, and merges the results. It needs no genome, so it suits an organism with no reference, or transcripts that the reference does not hold. Several word lengths give more complete transcripts, at the cost of time.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda transabyss abyss blat",
      docker: "docker pull quay.io/biocontainers/transabyss:<tag>",
      source: "https://github.com/bcgsc/transabyss",
    },
    settings: [{ setting: KMER, text: "{value}" }],
    command:
      "rm -rf transabyss_out && transabyss --se {in} --outdir transabyss_out --threads {threads} -k {set.kmer} && cp transabyss_out/transabyss-final.fa {out}",
    pairedCommand:
      "rm -rf transabyss_out && transabyss --pe {in1} {in2} --outdir transabyss_out --threads {threads} -k {set.kmer} && cp transabyss_out/transabyss-final.fa {out}",
    license: "GPL-3.0",
    language: "Python",
    homepage: "http://www.bcgsc.ca/platform/bioinfo/software/trans-abyss",
    citation: "Robertson G. et al. (2010) De novo assembly and analysis of RNA-seq data. Nature Methods 7(11):909-912.",
    popularity: 57,
  },
  {
    id: "oases",
    name: "Oases",
    dataTypes: ["RNA"],
    category: "Transcriptome assembly",
    summary: "Assembles transcripts with the Velvet graph.",
    description:
      "Oases takes the graph that Velvet builds from the reads and walks it to produce transcripts, grouped into loci that stand for a gene and its isoforms. It is one of the oldest transcriptome assemblers and is no longer developed; it stays useful for small sets of reads and for comparison with newer assemblers.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda oases velvet",
      docker: "docker pull quay.io/biocontainers/oases:<tag>",
      source: "https://github.com/dzerbino/oases",
    },
    settings: [{ setting: KMER, text: "{value}" }],
    command:
      "rm -rf oases_out && velveth oases_out {set.kmer} -fastq -short {in} && velvetg oases_out -read_trkg yes && oases oases_out && cp oases_out/transcripts.fa {out}",
    pairedCommand:
      "rm -rf oases_out && velveth oases_out {set.kmer} -fastq -shortPaired -separate {in1} {in2} && velvetg oases_out -read_trkg yes && oases oases_out && cp oases_out/transcripts.fa {out}",
    license: "GPL-3.0",
    language: "C",
    homepage: "https://github.com/dzerbino/oases",
    citation: "Schulz M.H. et al. (2012) Oases: robust de novo RNA-seq assembly across the dynamic range of expression levels. Bioinformatics 28(8):1086-1092.",
    popularity: 60,
  },
  {
    id: "detonate",
    name: "DETONATE",
    dataTypes: ["RNA"],
    category: "Quality control",
    summary: "Scores a transcriptome assembly against the reads it came from.",
    description:
      "DETONATE gives a transcriptome assembly a score that says how well it explains the reads, without needing a reference. The score is negative and only comparable between assemblies of the same reads: the higher, the better. Use it to choose between assemblers or word lengths. It aligns the reads with bowtie, so it takes as long as a mapping run.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    reportOnly: true,
    extraInputs: [{ label: "Reads the assembly came from", formats: ["fastq"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda detonate bowtie",
      docker: "docker pull quay.io/biocontainers/detonate:<tag>",
      source: "https://deweylab.biostat.wisc.edu/detonate/",
    },
    settings: [{ setting: FRAGMENT_LENGTH, text: "{value}" }],
    command:
      "rsem-eval-calculate-score -p {threads} {ref} {in} detonate {set.fragment} && cp detonate.score {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "http://deweylab.biostat.wisc.edu/detonate/",
    citation: "Li B. et al. (2014) Evaluation of de novo transcriptome assemblies from RNA-Seq data. Genome Biology 15(12):553.",
    popularity: 50,
  },
  {
    id: "peakzilla",
    name: "Peakzilla",
    dataTypes: ["DNA"],
    category: "Peak calling",
    summary: "Finds narrow peaks of transcription factor binding.",
    description:
      "Peakzilla models the two piles of reads that sit either side of a bound site and reports a narrow peak with its summit. It was made for transcription factors, not for broad marks, and works from BED files of reads rather than BAM. Give it a control sample: without one it reports more peaks than it should.",
    inputs: ["bed"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda peakzilla python=2.7",
      docker: "docker pull quay.io/biocontainers/peakzilla:<tag>",
      source: "https://github.com/steinmann/peakzilla",
    },
    settings: [{ setting: CONTROL, text: " {control}" }],
    command:
      "peakzilla.py {in}{set.control} > {out}",
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://github.com/steinmann/peakzilla",
    citation: "Bardet A.F. et al. (2013) Identification of transcription factor binding sites from ChIP-seq data at high resolution. Bioinformatics 29(21):2705-2713.",
    popularity: 48,
  },
  {
    id: "seacr",
    name: "SEACR",
    dataTypes: ["DNA"],
    category: "Peak calling",
    summary: "Finds enriched regions in CUT&RUN data.",
    description:
      "SEACR was written for CUT&RUN and CUT&Tag, where almost no reads fall outside the true regions. It compares the pile-up of the sample with that of a control, or with a chosen top fraction, and keeps the blocks that stand out. On ordinary ChIP-seq, where the background is high, it reports only the strongest regions.",
    inputs: ["bedgraph"],
    outputs: ["bed"],
    install: {
      conda: "conda install -c conda-forge -c bioconda seacr bedtools",
      docker: "docker pull quay.io/biocontainers/seacr:<tag>",
      source: "https://github.com/FredHutch/SEACR",
    },
    settings: [{ setting: CONTROL, text: "{control}" }],
    command:
      "SEACR_CTRL={set.control} && SEACR_1.3.sh {in} \"${SEACR_CTRL:-0.01}\" norm stringent seacr_out && cp seacr_out.stringent.bed {out}",
    license: "GPL-3.0",
    language: "R",
    homepage: "https://github.com/FredHutch/SEACR",
    citation: "Meers M.P. et al. (2019) Peak calling by Sparse Enrichment Analysis for CUT&RUN chromatin profiling. Epigenetics & Chromatin 12:42.",
    popularity: 63,
  },
  {
    id: "megadepth",
    name: "megadepth",
    dataTypes: ["DNA", "RNA"],
    category: "Genome arithmetic",
    summary: "Writes the coverage of a BAM file, quickly.",
    description:
      "megadepth reads a BAM or a BigWig and writes the depth at every position as a BEDGRAPH, or sums it over the regions of a BED file. It was built to run over thousands of files, so it is quicker than samtools depth and gives the same numbers.",
    inputs: ["bam"],
    outputs: ["bedgraph"],
    install: {
      conda: "conda install -c conda-forge -c bioconda megadepth",
      docker: "docker pull quay.io/biocontainers/megadepth:<tag>",
      source: "https://github.com/ChristopherWilks/megadepth",
    },
    command:
      "megadepth {in} --coverage > {out}",
    license: "MIT",
    language: "C++",
    homepage: "https://bioconductor.org/packages/megadepth",
    citation: "Wilks C. et al. (2021) Megadepth: efficient coverage quantification for BigWigs and BAMs. Bioinformatics 37(18):3014-3016.",
    popularity: 54,
  },
  {
    id: "ataqv",
    name: "ataqv",
    dataTypes: ["DNA"],
    category: "Quality control",
    summary: "Measures the quality of an ATAC-seq experiment.",
    description:
      "ataqv reads an ATAC-seq alignment and reports the figures that say whether the experiment worked: the enrichment at the transcription start sites, the spread of fragment lengths, the share of reads in peaks, the duplicates and the mitochondrial reads. It needs properly paired reads and the list of the autosomes of the organism.",
    inputs: ["bam"],
    outputs: ["html", "tsv"],
    reportOnly: true,
    extraInputs: [{ label: "Transcription start sites", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda ataqv",
      docker: "docker pull quay.io/biocontainers/ataqv:<tag>",
      source: "https://github.com/ParkerLab/ataqv",
    },
    formatOptions: { html: "ataqv.html", tsv: "ataqv.txt" },
    settings: [{ setting: ORGANISM, text: "{value}" }],
    command:
      "ataqv --tss-file {annot} --metrics-file ataqv.json.gz --name {sample} --ignore-read-groups {set.organism} {in} > ataqv.txt && mkarv ataqv_report ataqv.json.gz && cp ataqv_report/index.html ataqv.html",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/ParkerLab/ataqv/",
    citation: "Orchard P. et al. (2020) Quantification, dynamic visualization, and validation of bias in ATAC-seq data with ataqv. Cell Systems 10(3):298-306.",
    popularity: 58,
  },
  {
    id: "phantompeakqualtools",
    name: "phantompeakqualtools",
    dataTypes: ["DNA"],
    category: "Quality control",
    summary: "Measures the signal of a ChIP-seq experiment and the fragment length.",
    description:
      "This tool cross-correlates the reads of the two strands and reads two numbers from the result: the fragment length of the library, and how far the true signal stands above the background (NSC and RSC). The ENCODE project uses those numbers to accept or reject a ChIP-seq experiment. It also gives the fragment length that a peak caller needs.",
    inputs: ["bam"],
    outputs: ["tsv"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda phantompeakqualtools gawk",
      docker: "docker pull quay.io/biocontainers/phantompeakqualtools:<tag>",
      source: "https://github.com/kundajelab/phantompeakqualtools",
    },
    settings: [{ setting: CONTROL, text: " -i={control}" }],
    command:
      "run_spp.R -c={in}{set.control} -out={out}",
    license: "MIT",
    language: "R",
    homepage: "https://code.google.com/archive/p/phantompeakqualtools/",
    citation: "Landt S.G. et al. (2012) ChIP-seq guidelines and practices of the ENCODE and modENCODE consortia. Genome Research 22(9):1813-1831.",
    popularity: 66,
  },
  {
    id: "uropa",
    name: "UROPA",
    dataTypes: ["DNA"],
    category: "Genome annotation",
    summary: "Gives each peak its nearest gene, by your own rules.",
    description:
      "UROPA takes a BED file of peaks and an annotation, and attaches to each peak the feature that fits the rules you set: which feature, which anchor (start, centre or end), and how far away it may be. The distance is measured from the centre of the peak, so a peak whose edge is just inside the limit can still fall outside it.",
    inputs: ["bed"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Annotation", formats: ["gtf", "gff3"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda uropa python=3.11",
      docker: "docker pull quay.io/biocontainers/uropa:<tag>",
      source: "https://github.com/loosolab/UROPA",
    },
    settings: [{ setting: FEATURE, text: "{value}" }, { setting: DISTANCE, text: "{value}" }],
    command:
      "uropa --bed {in} --gtf {annot} --feature {set.feature} --feature-anchor start --distance {set.distance} --show-attributes gene_id --prefix uropa -t {threads} && cp uropa_finalhits.txt {out}",
    license: "MIT",
    language: "Python",
    homepage: "http://uropa-manual.readthedocs.io/introduction.html",
    citation: "Kondili M. et al. (2017) UROPA: a tool for Universal RObust Peak Annotation. Scientific Reports 7:2593.",
    popularity: 56,
  },
  {
    id: "bs-seeker2",
    name: "BS-Seeker2",
    dataTypes: ["DNA"],
    category: "Methylation",
    summary: "Aligns bisulfite reads and gives the methylation of every C.",
    description:
      "After bisulfite treatment an unmethylated C reads as a T, so the reads no longer match the genome. BS-Seeker2 builds two converted copies of the genome, aligns the reads to both with Bowtie2, and then counts, at every C, how many reads kept the C. The output gives the level and the depth for each position, in CG, CHG and CHH context.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bs-seeker2 python=2.7 bowtie2",
      docker: "docker pull quay.io/biocontainers/bs-seeker2:<tag>",
      source: "https://github.com/BSSeeker/BSseeker2",
    },
    command:
      "cp {ref} bs_ref.fa && bs_seeker2-build.py -f bs_ref.fa --aligner=bowtie2 -d bsidx && bs_seeker2-align.py -i {in} -g bs_ref.fa -d bsidx --aligner=bowtie2 -o bs.bam --bt2-p {threads} && bs_seeker2-call_methylation.py -i bs.bam -o bs_calls -d bsidx/bs_ref.fa_bowtie2 && zcat bs_calls.CGmap.gz > {out}",
    license: "MIT",
    language: "Python",
    homepage: "http://pellegrini-legacy.mcdb.ucla.edu/bs_seeker2/",
    citation: "Guo W. et al. (2013) BS-Seeker2: a versatile aligning pipeline for bisulfite sequencing data. BMC Genomics 14:774.",
    popularity: 62,
  },
  {
    id: "umis",
    name: "umis",
    dataTypes: ["RNA"],
    category: "Single cell",
    summary: "Moves the cell barcode and the UMI into the read name.",
    description:
      "Single-cell protocols put the cell barcode and the unique molecular identifier at the start of one read of the pair. umis cuts them out, writes them into the read name, and can then count the reads of each barcode or split the file by cell. Everything downstream reads them from the name. The transform file, which describes where the pieces sit, has to match the protocol.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    pairsOnly: true,
    extraInputs: [{ label: "Transform file", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda umis",
      docker: "docker pull quay.io/biocontainers/umis:<tag>",
      source: "https://github.com/vals/umis",
    },
    command:
      "gzip -c {in1} > u1.fq.gz && gzip -c {in2} > u2.fq.gz && umis fastqtransform {ref} u1.fq.gz u2.fq.gz > transformed.fq && umis cb_histogram transformed.fq > {out}",
    pairedCommand:
      "gzip -c {in1} > u1.fq.gz && gzip -c {in2} > u2.fq.gz && umis fastqtransform {ref} u1.fq.gz u2.fq.gz > transformed.fq && umis cb_histogram transformed.fq > {out}",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/vals/umis/",
    citation: "Svensson V. et al. (2017) Power analysis of single-cell RNA-sequencing experiments. Nature Methods 14(4):381-387.",
    popularity: 52,
  },
  {
    id: "seqcluster",
    name: "seqcluster",
    dataTypes: ["RNA"],
    category: "Small RNA",
    summary: "Collapses identical small RNA reads and groups them.",
    description:
      "Small RNA libraries hold the same short sequences many times over. seqcluster collapses the identical reads into one entry that carries its count, which every small RNA tool after it expects, and can then group the sequences that come from the same place in the genome. The collapse step drops the reads that are too short.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda seqcluster 'setuptools<81'",
      docker: "docker pull quay.io/biocontainers/seqcluster:<tag>",
      source: "https://github.com/lpantano/seqcluster",
    },
    command:
      "rm -rf seqcluster_out && seqcluster collapse -f {in} -o seqcluster_out && cp seqcluster_out/*_trimmed.fastq {out}",
    license: "MIT",
    language: "Python",
    homepage: "http://seqcluster.readthedocs.org",
    citation: "Pantano L. et al. (2011) SeqBuster, a bioinformatic tool for the processing and analysis of small RNAs datasets. Nucleic Acids Research 39(5):e34.",
    popularity: 50,
  },
  {
    id: "htseq",
    name: "HTSeq",
    dataTypes: ["RNA"],
    category: "Quantification",
    summary: "Counts the reads that fall on each gene, carefully.",
    description:
      "htseq-count reads an alignment and an annotation and gives the number of reads on each gene. It is deliberately strict: a read that overlaps two genes at once, one whose mapping quality is low, or one that maps to two places is left out rather than shared. The count is therefore a little below the true number of reads, but every counted read belongs to the gene it is counted on. It is the counting step behind most differential expression work with DESeq2 or edgeR.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Annotation", formats: ["gtf", "gff3"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda htseq samtools",
      docker: "docker pull quay.io/biocontainers/htseq:<tag>",
      source: "https://github.com/htseq/htseq",
    },
    settings: [{ setting: STRAND, text: "{value}" }],
    command:
      "HTSEQ_STRAND={set.strand} && case \"$HTSEQ_STRAND\" in forward) HTSEQ_STRAND=yes;; reverse) HTSEQ_STRAND=reverse;; *) HTSEQ_STRAND=no;; esac && htseq-count -f bam -r pos -s \"$HTSEQ_STRAND\" -t exon -i gene_id {in} {annot} > {out}",
    license: "GPL-3.0-only",
    language: "Python",
    homepage: "http://htseq.readthedocs.io/en/release_0.9.1/",
    citation: "Putri G.H. et al. (2022) Analysing high-throughput sequencing data in Python with HTSeq 2.0. Bioinformatics 38(10):2943-2945.",
    popularity: 88,
  },
  {
    id: "blat",
    name: "BLAT",
    dataTypes: ["DNA"],
    category: "Similarity search",
    summary: "Finds where a sequence sits in a genome, almost instantly.",
    description:
      "BLAT keeps an index of the whole genome in memory, so it finds the place of a sequence that is nearly identical in a fraction of a second. It is built for sequences from the same species or a close one: for distant homologues BLAST remains the tool. Its table gives the position block by block, which is how it shows a sequence split across introns.",
    inputs: ["fasta"],
    outputs: ["psl"],
    extraInputs: [{ label: "Genome or sequences to search", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda blat",
      docker: "docker pull quay.io/biocontainers/blat:<tag>",
      source: "https://genome.ucsc.edu/goldenPath/help/blatSpec.html",
    },
    command:
      "blat {ref} {in} {out} -noHead",
    license: "Free for personal, academic and non-profit use; commercial license required",
    language: "C",
    homepage: "http://genome.ucsc.edu/cgi-bin/hgBlat?command=start",
    citation: "Kent W.J. (2002) BLAT - the BLAST-like alignment tool. Genome Research 12(4):656-664.",
    popularity: 90,
  },
  {
    id: "meme_suite",
    name: "MEME Suite",
    dataTypes: ["DNA"],
    category: "Motif discovery",
    summary: "Finds the short pattern shared by a set of sequences.",
    description:
      "MEME looks for a short pattern that comes back in many of the given sequences without being told what it is, and writes it as the frequency of each letter at each position. It suits the sequences under peaks of a transcription factor, where the binding site is unknown. It reports an expectation value for each pattern: a value well below one means the pattern would not appear by chance.",
    inputs: ["fasta"],
    outputs: ["html", "tsv"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda meme",
      docker: "docker pull quay.io/biocontainers/meme:<tag>",
      source: "https://meme-suite.org/meme/doc/download.html",
    },
    formatOptions: { html: "meme.html", tsv: "meme.txt" },
    settings: [{ setting: MOTIF_WIDTH, text: "{value}" }],
    command:
      "meme {in} -dna -revcomp -mod zoops -nmotifs 3 -minw 6 -maxw {set.motifWidth} -p 4 -oc meme_out && cp meme_out/meme.html meme.html && cp meme_out/meme.txt meme.txt",
    license: "Free for educational, research and non-profit use; commercial license required",
    language: "C",
    homepage: "http://meme-suite.org/",
    citation: "Bailey T.L. et al. (2015) The MEME Suite. Nucleic Acids Research 43(W1):W39-W49.",
    popularity: 92,
  },
  {
    id: "igvtools",
    name: "IGVtools",
    dataTypes: ["DNA"],
    category: "Visualisation",
    summary: "Turns an alignment into a coverage track for IGV.",
    description:
      "igvtools count walks the alignment and writes the average depth over windows of a chosen size, which is what a genome browser needs to draw coverage quickly. Unlike samtools depth it keeps the secondary alignments of reads that map to several places, so its total is slightly higher on data with repeats.",
    inputs: ["bam"],
    outputs: ["wig"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda igvtools",
      docker: "docker pull quay.io/biocontainers/igvtools:<tag>",
      source: "https://github.com/igvteam/igv",
    },
    settings: [{ setting: BIN, text: "{value}" }],
    command:
      "igvtools count -w {set.bin} {in} {out} {ref}",
    license: "MIT",
    language: "Java",
    homepage: "https://software.broadinstitute.org/software/igv/igvtools",
    citation: "Robinson J.T. et al. (2011) Integrative Genomics Viewer. Nature Biotechnology 29(1):24-26.",
    popularity: 75,
  },
  {
    id: "dssp",
    name: "DSSP",
    dataTypes: ["Structure"],
    category: "Structure analysis",
    summary: "Names the helices and strands of a structure, from its hydrogen bonds.",
    description:
      "DSSP reads the coordinates of a structure and works out where the backbone makes hydrogen bonds, then names each residue: helix, strand, turn or bend. It is the reference assignment that almost every other program and database follows. It also gives the surface each residue exposes to the solvent. It describes what the coordinates say; it does not predict anything.",
    inputs: ["pdb", "mmcif"],
    outputs: ["mmcif"],
    install: {
      conda: "conda install -c conda-forge -c bioconda dssp",
      docker: "docker pull quay.io/biocontainers/dssp:<tag>",
      source: "https://github.com/PDB-REDO/dssp",
    },
    command:
      "mkdssp --output-format mmcif {in} {out}",
    license: "BSD-2-Clause",
    language: "C++",
    homepage: "http://swift.cmbi.ru.nl/gv/dssp/",
    citation: "Kabsch W., Sander C. (1983) Dictionary of protein secondary structure. Biopolymers 22(12):2577-2637.",
    popularity: 80,
  },
  {
    id: "foldseek",
    name: "Foldseek",
    dataTypes: ["Structure"],
    category: "Similarity search",
    summary: "Searches structures by shape, thousands of times faster than before.",
    description:
      "Foldseek writes each structure as a sequence of letters that stand for the shape around every residue, then searches those letters the way a sequence search engine does. It finds relatives whose sequences no longer resemble each other, and gives an expectation value and a TM-score for each hit. Trust the expectation value rather than the score alone: a short well-matching fragment can give a high score on an unrelated fold.",
    inputs: ["pdb", "mmcif"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Structures to search", formats: ["pdb", "mmcif"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda foldseek",
      docker: "docker pull quay.io/biocontainers/foldseek:<tag>",
      source: "https://github.com/steineggerlab/foldseek",
    },
    command:
      "foldseek easy-search {in} {ref} {out} foldseek_tmp --format-output \"query,target,fident,alnlen,qstart,qend,tstart,tend,evalue,bits,alntmscore\" -e 0.001 --threads 4",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://foldseek.com",
    citation: "van Kempen M. et al. (2024) Fast and accurate protein structure search with Foldseek. Nature Biotechnology 42(2):243-246.",
    popularity: 86,
  },
  {
    id: "us-align",
    name: "US-align",
    dataTypes: ["Structure"],
    category: "Structure analysis",
    summary: "Superposes two structures and says how alike they are.",
    description:
      "US-align places two structures on top of each other and reports the TM-score, which runs from 0 to 1 and does not depend on their length: above about 0.5 the two share a fold. It also gives the distance between the superposed atoms and the share of identical residues. It works on proteins, on RNA and on complexes of several chains.",
    inputs: ["pdb", "mmcif"],
    outputs: ["tsv"],
    reportOnly: true,
    extraInputs: [{ label: "Second structure", formats: ["pdb", "mmcif"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda usalign",
      docker: "docker pull quay.io/biocontainers/usalign:<tag>",
      source: "https://zhanggroup.org/US-align/",
    },
    command:
      "USalign {in} {ref} -outfmt 2 > {out}",
    license: "Free for any purpose, with attribution",
    language: "C++",
    homepage: "https://zhanggroup.org/US-align/",
    citation: "Zhang C. et al. (2022) US-align: universal structure alignments of proteins, nucleic acids and macromolecular complexes. Nature Methods 19(9):1109-1115.",
    popularity: 70,
  },
  {
    id: "mcl",
    name: "MCL",
    dataTypes: ["Proteins"],
    category: "Clustering",
    summary: "Cuts a network of similarities into groups.",
    description:
      "MCL simulates a random walk on a network: a walk that starts inside a group tends to stay there, so the groups appear on their own, without being told how many to expect. It is the usual way to turn an all-against-all comparison of proteins into families. The inflation setting decides how fine the groups are: raise it for smaller, tighter groups.",
    inputs: ["network-abc"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda mcl",
      docker: "docker pull quay.io/biocontainers/mcl:<tag>",
      source: "https://github.com/micans/mcl",
    },
    settings: [{ setting: INFLATION, text: "{value}" }],
    command:
      "mcl {in} --abc -I {set.inflation} -te 4 -o {out}",
    license: "GPL-3.0-only",
    language: "C",
    homepage: "http://micans.org/mcl/",
    citation: "Enright A.J., Van Dongen S., Ouzounis C.A. (2002) An efficient algorithm for large-scale detection of protein families. Nucleic Acids Research 30(7):1575-1584.",
    popularity: 78,
  },
  {
    id: "dsk",
    name: "DSK",
    dataTypes: ["DNA"],
    category: "Sequence processing",
    summary: "Counts every word of k letters, with little memory.",
    description:
      "DSK counts the k-mers of a set of reads or of a genome while keeping only a part of them in memory at a time, so a large dataset does not need a large machine. It keeps one of the two strands, the smaller of a word and its reverse complement, so a word and its mirror share one count. In its table it prints whichever of the two it met first, which is worth knowing before comparing two tables.",
    inputs: ["fastq", "fasta"],
    outputs: ["kmer-counts"],
    install: {
      conda: "conda install -c conda-forge -c bioconda dsk",
      docker: "docker pull quay.io/biocontainers/dsk:<tag>",
      source: "https://github.com/GATB/dsk",
    },
    settings: [{ setting: KMER, text: "{value}" }],
    command:
      "dsk -file {in} -kmer-size {set.kmer} -abundance-min 1 -nb-cores 4 -out dsk_out && dsk2ascii -file dsk_out.h5 -out {out}",
    license: "AGPL-3.0-or-later",
    language: "C++",
    homepage: "http://minia.genouest.org/dsk/",
    citation: "Rizk G., Lavenier D., Chikhi R. (2013) DSK: k-mer counting with very low memory usage. Bioinformatics 29(5):652-653.",
    popularity: 66,
  },
  {
    id: "kat",
    name: "KAT",
    dataTypes: ["DNA"],
    category: "Quality control",
    summary: "Draws the k-mer spectrum of a set of reads.",
    description:
      "KAT counts the k-mers of the reads and draws how many words occur once, twice, three times and so on. The peak of that curve sits at the coverage of the genome, lowered by the length of the words: with 150 base reads and 27 letter words it sits at about four fifths of the read coverage. A second peak at half the first says the sample is heterozygous, and the words seen once are mostly sequencing errors.",
    inputs: ["fastq"],
    outputs: ["tsv", "png"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda kat",
      docker: "docker pull quay.io/biocontainers/kat:<tag>",
      source: "https://github.com/TGAC/KAT",
    },
    formatOptions: { tsv: "kat_hist.tsv", png: "kat_hist.png" },
    settings: [{ setting: KMER, text: "{value}" }],
    command:
      "kat hist -o kat_hist -m {set.kmer} -t 4 {in} && cp kat_hist kat_hist.tsv",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "http://www.earlham.ac.uk/kat-tools",
    citation: "Mapleson D. et al. (2017) KAT: a K-mer analysis toolkit to quality control NGS datasets and genome assemblies. Bioinformatics 33(4):574-576.",
    popularity: 64,
  },
  {
    id: "simka",
    name: "Simka",
    dataTypes: ["Metagenomics"],
    category: "Comparative genomics",
    summary: "Measures how far metagenomes are from each other, without assembling them.",
    description:
      "Simka compares samples by their k-mers alone, which costs far less than assembling or classifying them, and gives a full set of distances, Jaccard and Bray-Curtis among others. The distances depend on how deeply the samples were read: at about one read per base, two samples of the very same mixture still sit at 0.57, while at seven they fall to 0.10. Compare samples read to a similar depth.",
    inputs: ["fastq"],
    outputs: ["distance-matrix"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda simka",
      docker: "docker pull quay.io/biocontainers/simka:<tag>",
      source: "https://github.com/GATB/simka",
    },
    settings: [{ setting: KMER, text: "{value}" }],
    command:
      "awk -F'\\t' 'NR > 1 && $3 != \"\" { print $1 \": \" $3 }' {in} > simka_list.txt && simka -in simka_list.txt -out simka_out -out-tmp simka_tmp -kmer-size {set.kmer} -abundance-min 2 -nb-cores 4 && gunzip -c simka_out/mat_presenceAbsence_jaccard.csv.gz > {out}",
    license: "AGPL-3.0-or-later",
    language: "C++",
    homepage: "https://github.com/GATB/simka",
    citation: "Benoit G. et al. (2016) Multiple comparative metagenomics using multiset k-mer counting. PeerJ Computer Science 2:e94.",
    popularity: 55,
  },
  {
    id: "soapdenovo2",
    name: "SOAPdenovo2",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Assembles a genome from short reads, very quickly.",
    description:
      "SOAPdenovo2 builds a de Bruijn graph from paired short reads and joins the contigs into scaffolds with the pairs. It is fast, a bacterial genome takes under a minute, but it expects reads whose errors have been corrected: on reads carrying errors in about three bases in a thousand its assembly keeps that same rate, while the same reads without errors give an assembly ten times less fragmented. Correct or trim the reads before it, or use an assembler that corrects them itself.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    pairsOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda soapdenovo2",
      docker: "docker pull quay.io/biocontainers/soapdenovo2:<tag>",
      source: "https://github.com/aquaskyline/SOAPdenovo2",
    },
    settings: [{ setting: ASSEMBLY_KMER, text: "{value}" }],
    command:
      "printf 'max_rd_len=250\\n[LIB]\\navg_ins=350\\nreverse_seq=0\\nasm_flags=3\\nrank=1\\nq1=%s\\nq2=%s\\n' {in1} {in2} > soap.cfg && SOAPdenovo-63mer all -s soap.cfg -K {set.assemblyKmer} -R -p 4 -o soap_out && cp soap_out.scafSeq {out}",
    pairedCommand:
      "printf 'max_rd_len=250\\n[LIB]\\navg_ins=350\\nreverse_seq=0\\nasm_flags=3\\nrank=1\\nq1=%s\\nq2=%s\\n' {in1} {in2} > soap.cfg && SOAPdenovo-63mer all -s soap.cfg -K {set.assemblyKmer} -R -p 4 -o soap_out && cp soap_out.scafSeq {out}",
    license: "GPL-3.0-or-later",
    language: "C",
    homepage: "https://github.com/aquaskyline/SOAPdenovo2",
    citation: "Luo R. et al. (2012) SOAPdenovo2: an empirically improved memory-efficient short-read de novo assembler. GigaScience 1:18.",
    popularity: 74,
  },
  {
    id: "masurca",
    name: "MaSuRCA",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Assembles a genome by turning the reads into long, almost error-free super-reads.",
    description:
      "MaSuRCA first extends every read as far as its continuation is unambiguous, which turns millions of short reads into far fewer long super-reads, then assembles those with an overlap assembler. It corrects the errors of the reads on the way, so it needs no correction beforehand: on reads carrying errors in three bases in a thousand it still gave an assembly with one difference from the true genome every 135 kb. It costs much more time than a de Bruijn assembler.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    pairsOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda masurca",
      docker: "docker pull quay.io/biocontainers/masurca:<tag>",
      source: "https://github.com/alekseyzimin/masurca",
    },
    command:
      "printf 'DATA\\nPE= pe 350 35 %s %s\\nEND\\nPARAMETERS\\nGRAPH_KMER_SIZE = auto\\nUSE_LINKING_MATES = 1\\nNUM_THREADS = 4\\nJF_SIZE = 200000000\\nEND\\n' {in1} {in2} > masurca.cfg && masurca masurca.cfg && ./assemble.sh && cp CA/primary.genome.scf.fasta {out}",
    pairedCommand:
      "printf 'DATA\\nPE= pe 350 35 %s %s\\nEND\\nPARAMETERS\\nGRAPH_KMER_SIZE = auto\\nUSE_LINKING_MATES = 1\\nNUM_THREADS = 4\\nJF_SIZE = 200000000\\nEND\\n' {in1} {in2} > masurca.cfg && masurca masurca.cfg && ./assemble.sh && cp CA/primary.genome.scf.fasta {out}",
    license: "GPL-3.0-only",
    language: "C++",
    homepage: "http://www.genome.umd.edu/masurca.html",
    citation: "Zimin A.V. et al. (2013) The MaSuRCA genome assembler. Bioinformatics 29(21):2669-2677.",
    popularity: 72,
  },
  {
    id: "paladin",
    name: "PALADIN",
    dataTypes: ["Metagenomics"],
    category: "Read alignment",
    summary: "Aligns DNA reads straight onto proteins.",
    description:
      "PALADIN translates each read in all frames and aligns it to a set of proteins, so reads from a metagenome can be assigned to protein families without being assembled first. On reads taken from known coding sequences it placed 979 of 1,000 on the very protein they came from, the other 21 on a close paralogue. It reports the alignments in SAM, with the protein as the reference.",
    inputs: ["fastq"],
    outputs: ["bam"],
    extraInputs: [{ label: "Proteins", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda paladin samtools",
      docker: "docker pull quay.io/biocontainers/paladin:<tag>",
      source: "https://github.com/twestbrookunh/paladin",
    },
    command:
      "cp {ref} paladin_ref.fa && paladin index -r3 paladin_ref.fa && paladin align -t 4 -f 0 paladin_ref.fa {in} | samtools sort -o {out} - && samtools index {out}",
    license: "MIT",
    language: "C",
    homepage: "https://github.com/twestbrookunh/paladin",
    citation: "Westbrook A. et al. (2017) PALADIN: protein alignment for functional profiling whole metagenome shotgun data. Bioinformatics 33(10):1473-1478.",
    popularity: 48,
  },
  {
    id: "epa-ng",
    name: "EPA-ng",
    dataTypes: ["Metagenomics"],
    category: "Phylogenetics",
    summary: "Hangs new sequences on a tree that already exists.",
    description:
      "Rather than build a tree again with the new sequences in it, EPA-ng finds, for each new sequence, the branch of a reference tree it most likely hangs from, and keeps the other candidate branches with a weight. That is what lets thousands of amplicon reads be placed on a curated tree in minutes. It needs the reference alignment, its tree, and the new sequences aligned in the same columns.",
    inputs: ["msa"],
    outputs: ["jplace"],
    extraInputs: [{ label: "Reference alignment", formats: ["msa"] }, { label: "Reference tree", formats: ["newick"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda epa-ng",
      docker: "docker pull quay.io/biocontainers/epa-ng:<tag>",
      source: "https://github.com/pierrebarbera/epa-ng",
    },
    command:
      "epa-ng --ref-msa {ref} --tree {annot} --query {in} --model GTR+G --threads 4 --outdir . --redo && cp epa_result.jplace {out}",
    license: "AGPL-3.0",
    language: "C++",
    homepage: "https://github.com/Pbdas/epa-ng",
    citation: "Barbera P. et al. (2019) EPA-ng: massively parallel evolutionary placement of genetic sequences. Systematic Biology 68(2):365-369.",
    popularity: 58,
  },
  {
    id: "ezclermont",
    name: "EzClermont",
    dataTypes: ["DNA"],
    category: "Genotyping",
    summary: "Names the phylogroup of an Escherichia coli genome.",
    description:
      "EzClermont runs the Clermont typing, the quadruplex PCR that laboratories use to sort Escherichia coli into phylogroups, on an assembly instead of in a tube: it looks for the same marker fragments in the sequence. On the reference strains it gives the expected answers, phylogroup A for K-12 and E for the O157:H7 strain Sakai. It needs an assembly, not reads.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda ezclermont",
      docker: "docker pull quay.io/biocontainers/ezclermont:<tag>",
      source: "https://github.com/nickp60/ezclermont",
    },
    command:
      "ezclermont {in} > {out} || true",
    license: "MIT License",
    language: "Python",
    homepage: "http://ezclermont.hutton.ac.uk/",
    citation: "Waters N.R. et al. (2020) Easy phylotyping of Escherichia coli via the EzClermont web app and command-line tool. Access Microbiology 2(9):acmi000143.",
    popularity: 45,
  },
  {
    id: "ganon",
    name: "Ganon",
    dataTypes: ["Metagenomics"],
    category: "Taxonomic profiling",
    summary: "Says which genome each read comes from, very fast.",
    description:
      "Ganon builds an index of the reference genomes as a set of Bloom filters, then assigns every read to the genome whose k-mers it shares. On a mixture of two bacteria read at random it assigned all 400,000 reads to the right genome and none to the third genome of the index. Give it the reference genomes as one FASTA holding one record per genome; it builds the index itself at each run.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference genomes", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda ganon",
      docker: "docker pull quay.io/biocontainers/ganon:<tag>",
      source: "https://github.com/pirovc/ganon",
    },
    command:
      "mkdir -p ganon_ref && awk '/^>/ { name = substr($1, 2); gsub(/[^A-Za-z0-9._-]/, \"_\", name); file = \"ganon_ref/\" name \".fa\" } { print > file }' {ref} && ganon build-custom --input ganon_ref/*.fa --db-prefix ganon_db --threads 4 --level file --taxonomy skip --filter-type ibf && ganon classify --db-prefix ganon_db --single-reads {in} --output-prefix ganon_out --threads 4 --output-one && cp ganon_out.one {out}",
    license: "MIT License",
    language: "C++",
    homepage: "https://pirovc.github.io/ganon/",
    citation: "Piro V.C. et al. (2020) ganon: precise metagenomics classification against large and up-to-date sets of reference sequences. Bioinformatics 36(Suppl 1):i12-i20.",
    popularity: 52,
  },
  {
    id: "clark",
    name: "CLARK",
    dataTypes: ["Metagenomics"],
    category: "Taxonomic profiling",
    summary: "Assigns reads to genomes by the words that belong to one genome only.",
    description:
      "CLARK keeps, for each reference genome, the k-mers that no other genome of the set has, and assigns a read to the genome whose own words it carries. On a mixture of two bacteria it put 397,563 of 400,000 reads on the right genome, left 153 unassigned, and placed 2,278 Escherichia coli reads on Klebsiella pneumoniae, which shares sequence with it. The step uses CLARK-l, the light version: the full CLARK asks for more memory than most machines have, even for three genomes.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference genomes", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda clark",
      docker: "docker pull quay.io/biocontainers/clark:<tag>",
      source: "http://clark.cs.ucr.edu/",
    },
    command:
      "mkdir -p clark_ref clark_db && awk '/^>/ { name = substr($1, 2); gsub(/[^A-Za-z0-9._-]/, \"_\", name); file = \"clark_ref/\" name \".fa\"; print name > \"clark_names.txt\" } { print > file }' {ref} && awk '{ print \"clark_ref/\" $1 \".fa \" $1 }' clark_names.txt > clark_targets.txt && CLARK-l -T clark_targets.txt -D clark_db/ -O {in} -R clark_out -n 4 && cp clark_out.csv {out}",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "http://clark.cs.ucr.edu/",
    citation: "Ounit R. et al. (2015) CLARK: fast and accurate classification of metagenomic and genomic sequences using discriminative k-mers. BMC Genomics 16:236.",
    popularity: 56,
  },
  {
    id: "pftools",
    name: "pftools",
    dataTypes: ["Proteins"],
    category: "Similarity search",
    summary: "Looks for a PROSITE pattern or profile in a set of proteins.",
    description:
      "pftools is the engine behind PROSITE. Given a pattern written in the PROSITE way, or a weighted profile built from an alignment, it reports every place in the proteins where it occurs, with the matching residues. On the ATP-binding P-loop pattern it found the same 325 places in the proteins of Escherichia coli as a plain regular expression, 324 of them at exactly the same position.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda pftools",
      docker: "docker pull quay.io/biocontainers/pftools:<tag>",
      source: "https://github.com/sib-swiss/pftools3",
    },
    settings: [{ setting: PATTERN, text: "{value}" }],
    command:
      "PFT_PATTERN=\"{set.pattern}\" && pfsearchV3 -f \"pattern{$PFT_PATTERN}\" {in} > {out}",
    license: "GPL-2.0-or-later",
    language: "C",
    homepage: "https://github.com/sib-swiss/pftools3",
    citation: "Schuepbach T. et al. (2013) pfsearchV3: a code acceleration and heuristic to search PROSITE profiles. Bioinformatics 29(9):1215-1217.",
    popularity: 44,
  },
  {
    id: "angsd",
    name: "ANGSD",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Measures allele frequencies in a population without calling genotypes.",
    description:
      "ANGSD works on the likelihoods of the alignment rather than on called genotypes, which is what makes it sound on data read only a few times: the doubt stays in the calculation instead of being hidden by a hard call. On eight simulated individuals it found every one of the 288 sites that really varied, invented none, and its frequency matched the true one exactly at every site. Mind that it names the two alleles major and minor, so for a site where the alternative is the commoner one its frequency is that of the reference allele.",
    inputs: ["bam"],
    outputs: ["tsv"],
    comparesSamples: true,
    ungrouped: true,
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda angsd",
      docker: "docker pull quay.io/biocontainers/angsd:<tag>",
      source: "https://github.com/ANGSD/angsd",
    },
    command:
      "awk -F'\\t' 'NR > 1 && $3 != \"\" { print $3 }' {in} > angsd_bams.txt && angsd -bam angsd_bams.txt -ref {ref} -out angsd_out -GL 2 -doMajorMinor 1 -doMaf 1 -SNP_pval 1e-6 -minMapQ 20 -minQ 20 -nThreads 4 && gunzip -c angsd_out.mafs.gz > {out}",
    license: "GPLv3, MIT",
    language: "C++",
    homepage: "http://www.popgen.dk/angsd",
    citation: "Korneliussen T.S., Albrechtsen A., Nielsen R. (2014) ANGSD: Analysis of Next Generation Sequencing Data. BMC Bioinformatics 15:356.",
    popularity: 68,
  },
  {
    id: "tracy",
    name: "Tracy",
    dataTypes: ["DNA"],
    category: "Sequence processing",
    summary: "Reads the curves of a Sanger trace again, and sees the double peaks.",
    description:
      "Tracy opens the raw trace of a Sanger run and calls the bases from the curves itself, instead of trusting the bases the instrument wrote. That is what lets it see two peaks at one position: on a trace of a heterozygous sample it gave both bases at six of the seven heterozygous positions. Where its call and the instrument's line up, the two agree on 98.6 % of the bases; the ends of the run, where the signal is poor, are where they part.",
    inputs: ["ab1"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda tracy",
      docker: "docker pull quay.io/biocontainers/tracy:<tag>",
      source: "https://github.com/gear-genomics/tracy",
    },
    command:
      "tracy basecall -f fastq -y primary -o {out} {in}",
    license: "BSD-3-Clause",
    language: "C++",
    homepage: "https://github.com/gear-genomics/tracy",
    citation: "Rausch T., Fritz M.H., Untergasser A., Benes V. (2020) Tracy: basecalling, alignment, assembly and deconvolution of sanger chromatogram trace files. BMC Genomics 21:230.",
    popularity: 40,
  },
  {
    id: "psmc",
    name: "PSMC",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Reads the history of a population in the genome of one individual.",
    description:
      "Along the two chromosomes of a single individual, stretches where the two copies differ a lot are old and stretches where they hardly differ are recent; PSMC turns that into a curve of population size through time. It needs a genome read deeply enough to call both copies with confidence, and a long one: on a simulated genome of 30 Mb with a population size that never changed, it held 33 of the 35 informative intervals within a factor two of flat and put the present size at 6,800 against the true 10,000. With a genome of a few hundred megabases, read the oldest and the most recent intervals with caution.",
    inputs: ["bam"],
    outputs: ["tsv"],
    reportOnly: true,
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda psmc bcftools",
      docker: "docker pull quay.io/biocontainers/psmc:<tag>",
      source: "https://github.com/lh3/psmc",
    },
    command:
      "bcftools mpileup -C50 -f {ref} {in} | bcftools call -c | vcfutils.pl vcf2fq -d 5 -D 100 | gzip > psmc_diploid.fq.gz && fq2psmcfa -q20 psmc_diploid.fq.gz > psmc_in.psmcfa && psmc -N25 -t15 -r5 -p \"4+25*2+4+6\" -o {out} psmc_in.psmcfa",
    license: "MIT",
    language: "C",
    homepage: "https://github.com/lh3/psmc",
    citation: "Li H., Durbin R. (2011) Inference of human population history from individual whole-genome sequences. Nature 475(7357):493-496.",
    popularity: 62,
  },
  {
    id: "xtandem",
    name: "X!Tandem",
    dataTypes: ["Proteins"],
    category: "Peptide identification",
    summary: "Finds the peptide behind each spectrum, with a long-standing open search engine.",
    description:
      "X!Tandem compares each spectrum with the peptides that the chosen enzyme would cut from the proteins of the species, and scores the match by how many of the expected fragments are there. The step also searches the same proteins reversed, which are false, so the share of errors can be counted, and writes the table that Percolator or MS2Rescore read. On 200 spectra built from known peptides it kept 173 at one percent of errors, 170 of them carrying the right peptide.",
    inputs: ["mzml"],
    outputs: ["identified-spectra"],
    comparesSamples: true,
    ungrouped: true,
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }, { label: "Proteins of the species", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda xtandem python",
      docker: "docker pull quay.io/biocontainers/xtandem:<tag>",
      source: "https://github.com/jbcrumpton/xtandem",
    },
    settings: [
      { setting: PRECURSOR_TOLERANCE, text: "{value}" },
      { setting: FRAGMENT_TOLERANCE, text: "{value}" },
      { setting: MISSED_CLEAVAGES, text: "{value}" },
      { setting: ENZYME, text: "{value}" },
      { setting: PHOSPHORYLATION, text: "{value}" },
    ],
    command:
      "python run_xtandem.py {in} {ref} {out} {set.precursorTolerance} {set.fragmentTolerance} {set.missedCleavages} {set.enzyme} {set.phosphorylation}",
    script: { name: "run_xtandem.py", code: XTANDEM_SCRIPT },
    license: "The-Artistic-License",
    language: "C++",
    homepage: "http://www.thegpm.org/TANDEM/",
    citation: "Craig R., Beavis R.C. (2004) TANDEM: matching proteins with tandem mass spectra. Bioinformatics 20(9):1466-1467.",
    popularity: 76,
  },
  {
    id: "pear",
    name: "PEAR",
    dataTypes: ["DNA"],
    category: "Read preparation",
    summary: "Joins paired reads into one longer read where they overlap.",
    description:
      "PEAR merges the two reads of a pair wherever their ends overlap, which gives one read as long as the fragment. On 2,000 simulated pairs whose fragments were shorter than twice the read length it merged all 2,000, and 1,999 came out at exactly the right length. Reads whose pair does not overlap are dropped, so run it only on libraries with short fragments.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    pairsOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda pear",
      docker: "docker pull quay.io/biocontainers/pear:<tag>",
      source: "https://cme.h-its.org/exelixis/web/software/pear/",
    },
    command:
      "pear -f {in1} -r {in2} -o pear_out -j {threads} && mv pear_out.assembled.fastq {out}",
    pairedCommand:
      "pear -f {in1} -r {in2} -o pear_out -j {threads} && mv pear_out.assembled.fastq {out}",
    license: "CC-BY-NC-SA-3.0",
    language: "C++",
    homepage: "http://sco.h-its.org/exelixis/web/software/pear/",
    citation: "Zhang J, Kobert K, Flouri T, Stamatakis A. PEAR: a fast and accurate Illumina Paired-End reAd mergeR. Bioinformatics. 2014;30(5):614-620.",
    popularity: 3906,
  },
  {
    id: "fasta",
    name: "FASTA",
    dataTypes: ["Proteins"],
    category: "Sequence similarity search",
    summary: "Finds which known proteins look like yours.",
    description:
      "FASTA (fasta36) compares every sequence you give it against a database of sequences and reports the closest matches with an e-value. On 40 proteins whose residues had been changed at random in 35 places out of a hundred, it put the right protein first for 39 of them, with a median e-value of 2e-78. Give the database as a FASTA file of proteins.",
    inputs: ["fasta"],
    outputs: ["blast-tab"],
    extraInputs: [{ label: "Protein database", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda fasta3",
      docker: "docker pull quay.io/biocontainers/fasta3:<tag>",
      source: "https://github.com/wrpearson/fasta36",
    },
    command:
      "fasta36 -m 8C -E 1e-3 -T {threads} {in} {ref} > {out}",
    license: "Apache-2.0",
    language: "C",
    homepage: "http://fasta.bioch.virginia.edu/",
    citation: "Pearson WR, Lipman DJ. Improved tools for biological sequence comparison. PNAS. 1988;85(8):2444-2448.",
    popularity: 14822,
  },
  {
    id: "gmap",
    name: "GMAP",
    dataTypes: ["RNA"],
    category: "Read alignment",
    summary: "Places cDNA and transcript sequences on a genome.",
    description:
      "GMAP aligns long cDNA or transcript sequences to a genome and reports the exons it found. On 100 coding sequences taken from a bacterial genome it placed every one with the whole sequence covered, 99 of them at exactly the right first base, last base and strand; the hundredth sits on a second copy of the same gene, whose 906 bases are identical. It builds its own index of the reference once for all samples.",
    inputs: ["fasta"],
    outputs: ["gff3"],
    install: {
      conda: "conda install -c conda-forge -c bioconda gmap",
      docker: "docker pull quay.io/biocontainers/gmap:<tag>",
      source: "http://research-pub.gene.com/gmap/",
    },
    prepare: "gmap_build -d gmap_idx -D gmap_db {ref}",
    command:
      "gmap -d gmap_idx -D {shared}gmap_db -f gff3_gene -t {threads} {in} > {out}",
    license: "Apache-2.0",
    language: "C",
    homepage: "http://research-pub.gene.com/gmap/",
    citation: "Wu TD, Watanabe CK. GMAP: a genomic mapping and alignment program for mRNA and EST sequences. Bioinformatics. 2005;21(9):1859-1875.",
    popularity: 3729,
  },
  {
    id: "primer3",
    name: "Primer3",
    dataTypes: ["DNA"],
    category: "Primers and probes",
    summary: "Designs a pair of PCR primers for each sequence.",
    description:
      "Primer3 picks the two short oligonucleotides that will amplify a given sequence, respecting melting temperature, length and GC content. On 20 regions of a bacterial genome it returned a pair for every one, each primer found nowhere else in the genome, and each product exactly the announced length. The step writes one line per sequence with both primers, their melting temperatures and the product length.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda primer3",
      docker: "docker pull quay.io/biocontainers/primer3:<tag>",
      source: "https://github.com/primer3-org/primer3",
    },
    command:
      "python3 run_primer3.py {in} {out}",
    script: { name: "run_primer3.py", code: `
"""Designs one pair of PCR primers for every sequence of a FASTA file."""
import subprocess
import sys

fasta, out = sys.argv[1], sys.argv[2]

sequences = []
name = None
parts = []
for line in open(fasta):
    line = line.strip()
    if line.startswith(">"):
        if name:
            sequences.append((name, "".join(parts)))
        name = line[1:].split()[0]
        parts = []
    elif line:
        parts.append(line)
if name:
    sequences.append((name, "".join(parts)))
if not sequences:
    sys.exit("No sequence in " + fasta)

records = []
for name, sequence in sequences:
    records.append(
        "SEQUENCE_ID=%s\\nSEQUENCE_TEMPLATE=%s\\n"
        "PRIMER_TASK=generic\\nPRIMER_PICK_LEFT_PRIMER=1\\nPRIMER_PICK_RIGHT_PRIMER=1\\n"
        "PRIMER_NUM_RETURN=1\\nPRIMER_OPT_SIZE=20\\nPRIMER_MIN_SIZE=18\\nPRIMER_MAX_SIZE=25\\n"
        "PRIMER_OPT_TM=60.0\\nPRIMER_MIN_TM=57.0\\nPRIMER_MAX_TM=63.0\\n"
        "PRIMER_MIN_GC=30.0\\nPRIMER_MAX_GC=70.0\\nPRIMER_PRODUCT_SIZE_RANGE=100-1000\\n=\\n"
        % (name, sequence)
    )

run = subprocess.run(
    ["primer3_core"], input="".join(records), capture_output=True, text=True
)
if run.returncode != 0:
    sys.exit(run.stderr.strip() or "primer3_core failed")

fields = [
    "PRIMER_LEFT_0_SEQUENCE",
    "PRIMER_RIGHT_0_SEQUENCE",
    "PRIMER_LEFT_0_TM",
    "PRIMER_RIGHT_0_TM",
    "PRIMER_PAIR_0_PRODUCT_SIZE",
    "PRIMER_LEFT_0",
    "PRIMER_RIGHT_0",
]
with open(out, "w") as handle:
    handle.write(
        "sequence\\tleft_primer\\tright_primer\\tleft_tm\\tright_tm\\tproduct_size\\t"
        "left_position\\tright_position\\tnote\\n"
    )
    current = {}
    for line in run.stdout.splitlines():
        if line == "=":
            if current:
                values = [current.get(f, "") for f in fields]
                note = current.get("PRIMER_ERROR", "") or (
                    "" if values[0] else "no primer pair found"
                )
                handle.write(
                    "\\t".join([current.get("SEQUENCE_ID", "")] + values + [note]) + "\\n"
                )
            current = {}
        elif "=" in line:
            key, value = line.split("=", 1)
            current[key] = value
print("Primers written for %d sequences" % len(sequences))
` },
    license: "GPLv2",
    language: "C",
    homepage: "http://primer3.ut.ee/",
    citation: "Untergasser A, Cutcutache I, Koressaar T, et al. Primer3--new capabilities and interfaces. Nucleic Acids Res. 2012;40(15):e115.",
    popularity: 12544,
  },
  {
    id: "admixture",
    name: "ADMIXTURE",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Splits individuals into a chosen number of ancestral populations.",
    description:
      "ADMIXTURE estimates, for each individual, which share of its genome comes from each of K ancestral populations. On 90 simulated individuals, 60 from two pure populations and 30 of mixed ancestry, the proportions it returned differed from the simulated ones by 0.0028 on average, and it gave every pure individual a share of 1.000. The step converts the variants to PLINK format itself.",
    inputs: ["vcf"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda admixture plink2",
      docker: "docker pull quay.io/biocontainers/admixture:<tag>",
      source: "https://dalexander.github.io/admixture/",
    },
    settings: [{ setting: POPULATIONS, text: "{value}" }],
    command:
      "plink2 --vcf {in} --make-bed --out admixture_in --allow-extra-chr --max-alleles 2 --set-missing-var-ids @:# && admixture admixture_in.bed {set.populations} -j{threads} && (printf 'sample'; for k in $(seq 1 {set.populations}); do printf '\\tpopulation%s' \"$k\"; done; printf '\\n'; paste <(awk '{ print $2 }' admixture_in.fam) <(tr ' ' '\\t' < admixture_in.{set.populations}.Q)) > {out}",
    license: "Free for academic use",
    language: "C++",
    homepage: "http://software.genetics.ucla.edu/admixture/",
    citation: "Alexander DH, Novembre J, Lange K. Fast model-based estimation of ancestry in unrelated individuals. Genome Res. 2009;19(9):1655-1664.",
    popularity: 7264,
  },
  {
    id: "kraken",
    name: "Kraken",
    dataTypes: ["Metagenomics"],
    category: "Taxonomic profiling",
    summary: "Says which genome each read comes from, by exact k-mer matches.",
    description:
      "Kraken assigns every read to the genome whose 31-mers it shares, and falls back to a common ancestor when several genomes share them. On 100,000 reads drawn from two bacteria it classified all of them, 99,873 at the right genome and never at a wrong one; the other 127 fall to the node above both, since the index the step builds holds no taxonomy above the genomes you give it. Give the reference genomes as one FASTA holding one record per genome; the step builds the index itself, once for all samples.",
    inputs: ["fastq"],
    outputs: ["kraken-report"],
    extraInputs: [{ label: "Reference genomes", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda kraken jellyfish=1.1.11",
      docker: "docker pull quay.io/biocontainers/kraken:<tag>",
      source: "https://github.com/DerrickWood/kraken",
    },
    prepare: "rm -rf kraken_db && mkdir -p kraken_db/library kraken_db/taxonomy && printf '1\\t|\\t1\\t|\\tno rank\\t|\\n' > kraken_db/taxonomy/nodes.dmp && printf '1\\t|\\troot\\t|\\t\\t|\\tscientific name\\t|\\n' > kraken_db/taxonomy/names.dmp && awk '/^>/ { n++; id = substr($1, 2); printf(\"%d\\t|\\t1\\t|\\tspecies\\t|\\n\", n + 1) >> \"kraken_db/taxonomy/nodes.dmp\"; printf(\"%d\\t|\\t%s\\t|\\t\\t|\\tscientific name\\t|\\n\", n + 1, id) >> \"kraken_db/taxonomy/names.dmp\"; print \">kraken:taxid|\" n + 1 \"|\" id; next } { print }' {ref} > kraken_db/library/genomes.fa && kraken-build --add-to-library kraken_db/library/genomes.fa --db kraken_db && kraken-build --build --db kraken_db --threads {threads} --minimizer-len 12",
    command:
      "kraken --db {shared}kraken_db --threads {threads} --output kraken_hits.txt {in} && kraken-report --db {shared}kraken_db kraken_hits.txt > {out}",
    license: "GPL-3.0-or-later",
    language: "C++ and Perl",
    homepage: "https://ccb.jhu.edu/software/kraken/",
    citation: "Wood DE, Salzberg SL. Kraken: ultrafast metagenomic sequence classification using exact alignments. Genome Biol. 2014;15(3):R46.",
    popularity: 9282,
  },
  {
    id: "infernal",
    name: "Infernal",
    dataTypes: ["RNA"],
    category: "RNA structure",
    summary: "Finds the genes of an RNA family, by sequence and by shape.",
    description:
      "Infernal builds a covariance model from an aligned RNA family, which describes both the bases and the pairs that hold the molecule's shape, then searches a genome for other copies. A model built from three of the seven 16S ribosomal genes of Escherichia coli found all seven, each at exactly the annotated first and last base and on the right strand, with no false hit. When the alignment does not say which bases pair, the step folds the family with RNAalifold first. A model without paired bases needs no calibration and searches at once; one that describes a real structure must be calibrated first, which the step does on its own and which can take hours for a long family.",
    inputs: ["msa"],
    outputs: ["infernal-tbl"],
    extraInputs: [{ label: "Genome to search", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda infernal viennarna",
      docker: "docker pull quay.io/biocontainers/infernal:<tag>",
      source: "http://eddylab.org/infernal/",
    },
    command:
      "if grep -q '^#=GC SS_cons' {in}; then cp {in} infernal_family.stk; else RNAalifold --noPS --aln-stk=infernal_family {in} > infernal_fold.txt; fi && cmbuild -F infernal_model.cm infernal_family.stk && { cmsearch --cpu {threads} --tblout {out} infernal_model.cm {ref} > infernal_hits.txt || { echo 'Calibrating the model, which can take hours for a long family.' >&2 && cmcalibrate --cpu {threads} infernal_model.cm && cmsearch --cpu {threads} --tblout {out} infernal_model.cm {ref} > infernal_hits.txt; }; }",
    license: "BSD-3-Clause",
    language: "C",
    homepage: "http://eddylab.org/infernal/",
    citation: "Nawrocki EP, Eddy SR. Infernal 1.1: 100-fold faster RNA homology searches. Bioinformatics. 2013;29(22):2933-2935.",
    popularity: 2688,
  },
  {
    id: "hh-suite",
    name: "HH-suite",
    dataTypes: ["Proteins"],
    category: "Sequence similarity search",
    summary: "Finds distant relatives of a protein, profile against profile.",
    description:
      "HH-suite compares a profile built from your protein against profiles built from a database, which finds relatives too distant for a plain sequence search. With every query sequence changed in 40 residues out of a hundred, it still put the right protein first for all 20 queries, at a probability of 100 percent. The step builds the profile database from your FASTA file once for all samples.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Protein database", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda hhsuite",
      docker: "docker pull quay.io/biocontainers/hhsuite:<tag>",
      source: "https://github.com/soedinglab/hh-suite",
    },
    prepare: "rm -rf hh_a3m hh_hhm && mkdir -p hh_a3m hh_hhm && awk '/^>/ { name = substr($1, 2); gsub(/[^A-Za-z0-9_.|-]/, \"_\", name); f = \"hh_a3m/\" name \".a3m\" } { print > f }' {ref} && for f in hh_a3m/*.a3m; do hhmake -i \"$f\" -o \"hh_hhm/$(basename \"$f\" .a3m).hhm\" -v 0; done && ffindex_build -s hh_db_a3m.ffdata hh_db_a3m.ffindex hh_a3m/ && ffindex_build -s hh_db_hhm.ffdata hh_db_hhm.ffindex hh_hhm/ && cstranslate -f -i hh_db_a3m -o hh_db_cs219 -A \"$CONDA_PREFIX/data/cs219.lib\" -D \"$CONDA_PREFIX/data/context_data.lib\" -x 0.3 -c 4 -b -I a3m",
    command:
      "hhsearch -i {in} -d {shared}hh_db -o hh_hits.hhr -cpu {threads} -v 0 && awk '/^ No Hit/ { f = 1; print \"hit\\tprobability\\te_value\"; next } f && NF == 0 { exit } f { name = substr($0, 5, 30); sub(/ +$/, \"\", name); split(substr($0, 36), a, \" \"); print name \"\\t\" a[1] \"\\t\" a[2] }' hh_hits.hhr > {out}",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "https://github.com/soedinglab/hh-suite",
    citation: "Steinegger M, Meier M, Mirdita M, et al. HH-suite3 for fast remote homology detection and deep protein annotation. BMC Bioinformatics. 2019;20(1):473.",
    popularity: 2298,
  },
  {
    id: "psipred",
    name: "PSIPRED",
    dataTypes: ["Proteins", "Structure"],
    category: "Protein structure",
    summary: "Predicts which parts of a protein are helix or strand.",
    description:
      "PSIPRED reads a protein sequence and says, residue by residue, whether it forms a helix, a strand or neither. Run on ubiquitin from its sequence alone, without a profile, it agreed with the structure measured by crystallography on 61 of the 76 residues, so 80.3 percent. Give it one protein per run; a profile built from a database would raise the figure further.",
    inputs: ["fasta"],
    outputs: ["secondary-structure"],
    install: {
      conda: "conda install -c conda-forge -c bioconda psipred",
      docker: "docker pull quay.io/biocontainers/psipred:<tag>",
      source: "https://github.com/psipred/psipred",
    },
    command:
      "D=\"$CONDA_PREFIX/share/psipred/data\" && seq2mtx {in} > psipred.mtx && psipred psipred.mtx \"$D/weights.dat\" \"$D/weights.dat2\" \"$D/weights.dat3\" > psipred.ss && psipass2 \"$D/weights_p2.dat\" 1 1.0 1.0 {out} psipred.ss > psipred.horiz",
    license: "GPL-3.0 (since version 4.1)",
    language: "C",
    homepage: "http://bioinf.cs.ucl.ac.uk/psipred/",
    citation: "Jones DT. Protein secondary structure prediction based on position-specific scoring matrices. J Mol Biol. 1999;292(2):195-202.",
    popularity: 11338,
  },
  {
    id: "hifiasm",
    name: "Hifiasm",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Assembles a genome from accurate long reads.",
    description:
      "Hifiasm assembles PacBio HiFi reads, which are long and almost error free, into contigs. On simulated HiFi reads of Escherichia coli at 20-fold coverage it returned the whole 4.64 Mb genome as a single contig in 47 seconds, covering 99.98 percent of the reference with 0.02 differences per 100 kb. The step turns the bloom filter off, which is what the authors advise for genomes under 100 Mb.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda hifiasm",
      docker: "docker pull quay.io/biocontainers/hifiasm:<tag>",
      source: "https://github.com/chhylp123/hifiasm",
    },
    command:
      "hifiasm -o hifiasm_out -t {threads} -f 0 {in} 2> hifiasm.log && awk '/^S/ { print \">\" $2 \"\\n\" $3 }' hifiasm_out.bp.p_ctg.gfa > {out}",
    license: "MIT",
    language: "C++",
    homepage: "https://github.com/chhylp123/hifiasm",
    citation: "Cheng H, Concepcion GT, Feng X, et al. Haplotype-resolved de novo assembly using phased assembly graphs with hifiasm. Nat Methods. 2021;18(2):170-175.",
    popularity: 3269,
  },
  {
    id: "canu",
    name: "Canu",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Assembles a genome from long reads, correcting them first.",
    description:
      "Canu corrects long reads against each other, trims them and then assembles them. On simulated HiFi reads of Escherichia coli at 20-fold coverage it returned the genome as one contig of 4.64 Mb plus two small pieces, covering 99.96 percent of the reference with 0.45 differences per 100 kb. It is slower than Hifiasm, about half an hour for a bacterium on four cores, because of the correction step.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda canu",
      docker: "docker pull quay.io/biocontainers/canu:<tag>",
      source: "https://github.com/marbl/canu",
    },
    settings: [{ setting: REQUIRED_GENOME_SIZE, text: "{value}" }, { setting: LONG_READS, text: { "nanopore-r9": "-nanopore", "nanopore-r10": "-nanopore", hifi: "-pacbio-hifi" } }],
    command:
      "rm -rf canu_out && canu -p canu_asm -d canu_out genomeSize={set.genomeSize} useGrid=false maxThreads={threads} {set.longReads} {in} && cp canu_out/canu_asm.contigs.fasta {out}",
    license: "GPL-2.0-or-later and others",
    language: "C++ and Perl",
    homepage: "https://github.com/marbl/canu",
    citation: "Koren S, Walenz BP, Berlin K, et al. Canu: scalable and accurate long-read assembly via adaptive k-mer weighting and repeat separation. Genome Res. 2017;27(5):722-736.",
    popularity: 6951,
  },
  {
    id: "vep",
    name: "Ensembl VEP",
    dataTypes: ["DNA"],
    category: "Variant annotation",
    summary: "Says what each variant does to the genes it falls in.",
    description:
      "VEP reads a VCF and reports, for every variant, which gene and transcript it touches and what it changes in the protein. On 400 variants planted at known positions of a bacterial genome it gave exactly the expected effect for all 320 substitutions, and the same term as a hand calculation for 74 of the 80 insertions and deletions; the other six, three bases inserted across a codon boundary, it called protein altering, which is the more precise term. The step indexes the annotation itself and runs without any downloaded cache.",
    inputs: ["vcf"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }, { label: "Gene annotation", formats: ["gtf", "gff3"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda ensembl-vep htslib",
      docker: "docker pull quay.io/biocontainers/ensembl-vep:<tag>",
      source: "https://github.com/Ensembl/ensembl-vep",
    },
    command:
      "grep -v '^#' {annot} | sort -k1,1 -k4,4n | bgzip -c > vep_annot.gz && tabix -p gff vep_annot.gz && vep -i {in} --gtf vep_annot.gz --fasta {ref} -o {out} --tab --no_stats --force_overwrite --distance 0 --fork {threads}",
    license: "Apache-2.0",
    language: "Perl",
    homepage: "http://www.ensembl.org/vep",
    citation: "McLaren W, Gil L, Hunt SE, et al. The Ensembl Variant Effect Predictor. Genome Biol. 2016;17(1):122.",
    popularity: 9132,
  },
  {
    id: "mitos",
    name: "MITOS",
    dataTypes: ["DNA"],
    category: "Genome annotation",
    summary: "Annotates the genes of a mitochondrial genome.",
    description:
      "MITOS finds the protein, transfer RNA and ribosomal RNA genes of a mitochondrial genome. On the human mitochondrial genome it found all 37 annotated genes, 32 of them with exactly the annotated first and last base; the five others end one to six bases away, at the incomplete stop codons that the annotation completes by hand. It downloads its reference data once, about 20 MB.",
    inputs: ["fasta"],
    outputs: ["gff3"],
    install: {
      conda: "conda install -c conda-forge -c bioconda mitos",
      docker: "docker pull quay.io/biocontainers/mitos:<tag>",
      source: "https://gitlab.com/Bernt/MITOS",
    },
    prepare: "get_database mitos mitos_ref download https://zenodo.org/records/4284483/files/refseq89m.tar.bz2",
    settings: [{ setting: MITO_CODE, text: "{value}" }],
    command:
      "rm -rf mitos_out && mkdir mitos_out && runmitos.py -i {in} -o mitos_out -c {set.mitoCode} -R {shared}mitos_ref -r refseq89m && cp mitos_out/result.gff {out}",
    license: "MIT",
    language: "Python",
    homepage: "https://mitos.bioinf.uni-leipzig.de/index.py",
    citation: "Bernt M, Donath A, Juhling F, et al. MITOS: improved de novo metazoan mitochondrial genome annotation. Mol Phylogenet Evol. 2013;69(2):313-319.",
    popularity: 4263,
  },
  {
    id: "circos",
    name: "Circos",
    dataTypes: ["DNA"],
    category: "Visualisation",
    summary: "Draws a circular figure of what aligns to what.",
    description:
      "Circos draws the sequences of an alignment as arcs of a circle and joins the matching parts with ribbons. Given the three contigs of an assembly aligned to their reference, it drew the four arcs with their names and the three ribbons in three seconds, and the arcs took up the angles their lengths call for, within 0.7 percent. Feed it an alignment in PAF format, such as the output of minimap2.",
    inputs: ["paf"],
    outputs: ["png"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda circos",
      docker: "docker pull quay.io/biocontainers/circos:<tag>",
      source: "https://github.com/node/circos",
    },
    command:
      "rm -rf circos_in && mkdir circos_in && awk -F'\\t' 'BEGIN { OFS = \" \" } { if (!($1 in q)) { q[$1] = 1; print \"chr\", \"-\", $1, $1, 0, $2, \"chr\" ++i > \"circos_in/karyotype.txt\" } if (!($6 in r)) { r[$6] = 1; print \"chr\", \"-\", $6, $6, 0, $7, \"grey\" > \"circos_in/karyotype.txt\" } print $1, $3, $4, $6, $8, $9 > \"circos_in/links.txt\" }' {in} && printf '%s\\n' 'karyotype = circos_in/karyotype.txt' 'chromosomes_units = 1000000' '<ideogram>' '<spacing>' 'default = 0.01r' '</spacing>' 'radius = 0.85r' 'thickness = 30p' 'fill = yes' 'show_label = yes' 'label_font = default' 'label_radius = 1.05r' 'label_size = 24' '</ideogram>' '<links>' '<link>' 'file = circos_in/links.txt' 'radius = 0.82r' 'bezier_radius = 0.1r' 'color = blue_a3' 'thickness = 4' '</link>' '</links>' '<image>' 'dir = circos_in' 'file = circos.png' 'png = yes' 'svg = no' 'radius = 750p' 'background = white' 'angle_offset = -90' 'auto_alpha_colors = yes' 'auto_alpha_steps = 5' '</image>' '<<include etc/colors_fonts_patterns.conf>>' '<<include etc/housekeeping.conf>>' > circos_in/circos.conf && circos -conf circos_in/circos.conf && cp circos_in/circos.png {out}",
    license: "GNU General Public License v2 (GPLv2)",
    language: "Perl",
    homepage: "http://circos.ca/",
    citation: "Krzywinski M, Schein J, Birol I, et al. Circos: an information aesthetic for comparative genomics. Genome Res. 2009;19(9):1639-1645.",
    popularity: 8929,
  },
  {
    id: "picrust2",
    name: "PICRUSt2",
    dataTypes: ["Metagenomics"],
    category: "Functional profiling",
    summary: "Guesses which enzymes a community carries, from its 16S sequences.",
    description:
      "PICRUSt2 places your 16S sequences on a reference tree of genomes whose gene content is known, then predicts which enzymes and pathways the community carries. Given the 16S sequence of Escherichia coli, 90.3 percent of the enzymes it predicted are really in that genome, and the prediction resembled the true enzyme set of the right species twice as closely as that of the other bacterium tried. The step places sequences with SEPP, which fits in 16 GB of memory where the default tool does not.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Abundance table", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda picrust2=2.5.2",
      docker: "docker pull quay.io/biocontainers/picrust2:<tag>",
      source: "https://github.com/picrust/picrust2",
    },
    command:
      "rm -rf picrust2_out && picrust2_pipeline.py -s {in} -i {ref} -o picrust2_out -p {threads} -t sepp --in_traits EC && gunzip -c picrust2_out/EC_metagenome_out/pred_metagenome_unstrat.tsv.gz > {out}",
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://github.com/picrust/picrust2",
    citation: "Douglas GM, Maffei VJ, Zaneveld JR, et al. PICRUSt2 for prediction of metagenome functions. Nat Biotechnol. 2020;38(6):685-688.",
    popularity: 4610,
  },
  {
    id: "centrifuge",
    name: "Centrifuge",
    dataTypes: ["Metagenomics"],
    category: "Taxonomic classification",
    summary: "Says which species each read comes from, from your own set of genomes.",
    description:
      "Centrifuge builds a compressed index of the genomes you give it and then names the species of every read. On 100,000 reads drawn from three bacterial genomes it put 99,873 on the right genome alone and none on a wrong one; the remaining 127 come from a stretch two of the genomes share, and it reports both. The index is built once for all samples and takes seconds on a few bacterial genomes.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference genomes", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda centrifuge",
      docker: "docker pull quay.io/biocontainers/centrifuge:<tag>",
      source: "https://github.com/DaehwanKimLab/centrifuge",
    },
    prepare: "rm -rf centrifuge_db && mkdir -p centrifuge_db && printf '1\\t|\\t1\\t|\\tno rank\\t|\\n' > centrifuge_db/nodes.dmp && printf '1\\t|\\troot\\t|\\t\\t|\\tscientific name\\t|\\n' > centrifuge_db/names.dmp && awk '/^>/ { n++; id = substr($1, 2); gsub(/[^A-Za-z0-9_.-]/, \"_\", id); print id \"\\t\" n + 1 >> \"centrifuge_db/seqid2taxid.map\"; printf(\"%d\\t|\\t1\\t|\\tspecies\\t|\\n\", n + 1) >> \"centrifuge_db/nodes.dmp\"; printf(\"%d\\t|\\t%s\\t|\\t\\t|\\tscientific name\\t|\\n\", n + 1, id) >> \"centrifuge_db/names.dmp\"; print \">\" id; next } { print }' {ref} > centrifuge_db/genomes.fa && centrifuge-build -p {threads} --conversion-table centrifuge_db/seqid2taxid.map --taxonomy-tree centrifuge_db/nodes.dmp --name-table centrifuge_db/names.dmp centrifuge_db/genomes.fa centrifuge_db/idx",
    command:
      "centrifuge -p {threads} -x {shared}centrifuge_db/idx -U {in} -S centrifuge_hits.txt --report-file {out}",
    pairedCommand:
      "centrifuge -p {threads} -x {shared}centrifuge_db/idx -1 {in1} -2 {in2} -S centrifuge_hits.txt --report-file {out}",
    license: "GPL-3.0-only",
    language: "C++",
    homepage: "https://ccb.jhu.edu/software/centrifuge/",
    citation: "Kim D, Song L, Breitwieser FP, Salzberg SL. Centrifuge: rapid and sensitive classification of metagenomic sequences. Genome Res. 2016;26(12):1721-1729.",
    popularity: 821,
  },
  {
    id: "qualimap",
    name: "QualiMap",
    dataTypes: ["DNA", "RNA"],
    category: "Quality control",
    summary: "Measures how well the reads of an alignment cover the genome.",
    description:
      "QualiMap reads an alignment and reports how many reads were placed, how evenly they cover the genome, the depth at each position, the insert sizes and the GC content, as an HTML report. On a test alignment its counts matched samtools flagstat read for read and its mean coverage matched a depth computed by hand to four decimals.",
    inputs: ["bam"],
    outputs: ["html"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda qualimap",
      docker: "docker pull quay.io/biocontainers/qualimap:<tag>",
      source: "https://bitbucket.org/kokonech/qualimap/src/master/",
    },
    command:
      "qualimap bamqc -bam {in} -outdir qualimap_out -nt {threads} --java-mem-size=4G && cp qualimap_out/qualimapReport.html {out}",
    license: "GPL-2.0-or-later",
    language: "Java",
    homepage: "https://qualimap.bioinfo.cipf.es/",
    citation: "Okonechnikov K, Conesa A, Garcia-Alcalde F. Qualimap 2: advanced multi-sample quality control for high-throughput sequencing data. Bioinformatics. 2016;32(2):292-294.",
    popularity: 675,
  },
  {
    id: "ncoils",
    name: "ncoils",
    dataTypes: ["Proteins"],
    category: "Protein feature prediction",
    summary: "Marks the stretches of a protein that form a coiled coil.",
    description:
      "ncoils scores every window of a protein against the heptad pattern of coiled coils and reports the stretches that score high. On the 4,403 proteins of Escherichia coli it flagged 38 of the 41 that UniProt annotates with a coiled coil, covering 61 per cent of the annotated residues, and flagged 322 others, about 7 per cent of the rest. UniProt's own annotations here are themselves predictions, so treat both as leads to check.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda coils",
      docker: "docker pull quay.io/biocontainers/coils:<tag>",
      source: "https://github.com/biopython/biopython/tree/master/Doc",
    },
    command:
      "COILSDIR=\"$CONDA_PREFIX/share/coils\" ncoils -f < {in} > coils_marked.fa && awk '/^>/ { if (name != \"\") report(); name = substr($1, 2); seq = \"\"; next } { seq = seq $0 } function report(  i, c, start) { start = 0; for (i = 1; i <= length(seq); i++) { c = substr(seq, i, 1); if (c ~ /[a-z]/) { if (start == 0) start = i } else if (start > 0) { print name \"\\t\" start \"\\t\" i - 1 \"\\t\" i - start; start = 0 } } if (start > 0) print name \"\\t\" start \"\\t\" length(seq) \"\\t\" length(seq) - start + 1 } END { if (name != \"\") report() }' coils_marked.fa > {out}",
    license: "GPL",
    language: "C",
    homepage: "http://www.predictprotein.org",
    citation: "Lupas A, Van Dyke M, Stock J. Predicting coiled coils from protein sequences. Science. 1991;252(5009):1162-1164.",
    popularity: 3617,
  },
  {
    id: "cafe5",
    name: "cafe5",
    dataTypes: ["Proteins"],
    category: "Comparative genomics",
    summary: "Estimates how fast gene families gain and lose genes along a tree.",
    description:
      "CAFE5 takes a table of how many genes each species has in each family and a dated tree, and estimates the rate at which families gain and lose genes. On families simulated at four known rates it recovered 0.0095 for 0.01, 0.0172 for 0.02, 0.0420 for 0.05 and 0.0788 for 0.10: always a little low, and more so as the rate rises, so read the figure as a floor. The step gives you the result for each family; the fitted rate itself is written next to it, in cafe_out/Base_results.txt.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Dated species tree", formats: ["newick"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda cafe",
      docker: "docker pull quay.io/biocontainers/cafe:<tag>",
      source: "https://github.com/hahnlab/CAFE5",
    },
    command:
      "cafe5 -i {in} -t {ref} -o cafe_out -c {threads} && cp cafe_out/Base_family_results.txt {out}",
    license: "ECL-2.0",
    language: "C++",
    homepage: "https://github.com/hahnlab/CAFE5",
    citation: "Mendes FK, Vanderpool D, Fulton B, Hahn MW. CAFE 5 models variation in evolutionary rates among gene families. Bioinformatics. 2021;36(22-23):5516-5518.",
    popularity: 631,
  },
  {
    id: "msconvert",
    name: "msConvert",
    dataTypes: ["Proteins"],
    category: "Mass spectrometry",
    summary: "Turns mass spectrometry files from one open format into another.",
    description:
      "msConvert reads a run in one format and writes it in another, keeping the spectra as they are. Converting 200 spectra from mzML to mzXML and back kept every spectrum, every precursor mass to a thousandth and all 5,962 peaks of each spectrum identical. It also reads the makers' own formats where their libraries are installed, which is how most pipelines start.",
    inputs: ["mzml"],
    outputs: ["mzxml"],
    install: {
      conda: "conda install -c conda-forge -c bioconda proteowizard",
      docker: "docker pull quay.io/biocontainers/proteowizard:<tag>",
      source: "https://github.com/ProteoWizard/pwiz",
    },
    command:
      "msconvert {in} --mzXML --outfile {out} -o .",
    license: "Apache-2.0",
    language: "C++",
    homepage: "http://proteowizard.sourceforge.net/tools.shtml",
    citation: "Chambers MC, Maclean B, Burke R, et al. A cross-platform toolkit for mass spectrometry and proteomics. Nat Biotechnol. 2012;30(10):918-920.",
    popularity: 1231,
  },
  {
    id: "crispresso2",
    name: "CRISPResso2",
    dataTypes: ["DNA"],
    category: "Genome editing",
    summary: "Counts the edits a CRISPR experiment left in the reads of an amplicon.",
    description:
      "CRISPResso2 aligns the reads of an amplicon to the sequence you expected and counts which of them carry an insertion or a deletion near the cut site. On 20,000 simulated reads of which exactly 8,051 had been given an edit, it reported 8,051 modified reads, 40.255 per cent, aligned all 20,000 and discarded none. Without a guide sequence it counts edits anywhere in the amplicon.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda crispresso2",
      docker: "docker pull quay.io/biocontainers/crispresso2:<tag>",
      source: "https://github.com/pinellolab/CRISPResso2",
    },
    settings: [{ setting: AMPLICON, text: "{value}" }],
    command:
      "CRISPResso --fastq_r1 {in} --amplicon_seq {set.amplicon} -o crispresso_out -n run --n_processes {threads} && cp crispresso_out/CRISPResso_on_run/CRISPResso_quantification_of_editing_frequency.txt {out}",
    license: "Free for non-commercial academic use; commercial license required",
    language: "Python",
    homepage: "https://github.com/pinellolab/CRISPResso2",
    citation: "Clement K, Rees H, Canver MC, et al. CRISPResso2 provides accurate and rapid genome editing sequence analysis. Nat Biotechnol. 2019;37(3):224-226.",
    popularity: 781,
  },
  {
    id: "vardict",
    name: "vardict",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Calls substitutions and short insertions or deletions from an alignment.",
    description:
      "VarDict walks the alignment region by region and reports the variants it sees with their allele fraction, which lets it find variants carried by only part of the sample. On an alignment of 3,000,000 simulated reads carrying 400 known variants it reported exactly 400, all of them real, 383 at the exact base and the others an indel shifted by a base or so, and invented none.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda vardict-java r-base samtools",
      docker: "docker pull quay.io/biocontainers/vardict-java:<tag>",
      source: "https://github.com/AstraZeneca-NGS/VarDictJava",
    },
    settings: [{ setting: VARIANT_FREQUENCY, text: "{fraction}" }],
    command:
      "samtools faidx {ref} && awk 'BEGIN { OFS = \"\\t\" } { for (s = 0; s < $2; s += 50000) { e = s + 50000; if (e > $2) e = $2; print $1, s, e } }' {ref}.fai > vardict_regions.bed && vardict-java -G {ref} -f {set.variantFrequency} -N sample -b {in} -c 1 -S 2 -E 3 --th {threads} vardict_regions.bed | teststrandbias.R | var2vcf_valid.pl -N sample -E -f {set.variantFrequency} > {out}",
    license: "MIT AND GPL-2.0-or-later",
    language: "Java",
    homepage: "https://github.com/AstraZeneca-NGS/VarDict",
    citation: "Lai Z, Markovets A, Ahdesmaki M, et al. VarDict: a novel and versatile variant caller for next-generation sequencing in cancer research. Nucleic Acids Res. 2016;44(11):e108.",
    popularity: 562,
  },
  {
    id: "peptideprophet",
    name: "PeptideProphet",
    dataTypes: ["Proteins"],
    category: "Mass spectrometry",
    summary: "Gives each peptide match a probability of being right.",
    description:
      "PeptideProphet searches your spectra against the protein database with X!Tandem, then learns from the scores themselves which matches look like the right ones and gives each a probability. On 200 simulated spectra searched against a database missing half of the true proteins, it gave a probability of 1.00 to all 89 matches that were right and at most 0.34 to the wrong ones, so a cut at 0.9 keeps every right match and no wrong one. Put decoy entries named DECOY_ in the database to let it check itself.",
    inputs: ["mzml"],
    outputs: ["pep-xml"],
    extraInputs: [{ label: "Protein database", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda tpp",
      docker: "docker pull quay.io/biocontainers/tpp:<tag>",
      source: "https://sourceforge.net/projects/sashimi/files/",
    },
    settings: [{ setting: PRECURSOR_TOLERANCE, text: "{value}" }, { setting: FRAGMENT_TOLERANCE, text: "{value}" }, { setting: MISSED_CLEAVAGES, text: "{value}" }, { setting: ENZYME, text: "{value}" }, { setting: METHIONINE, text: "{value}" }],
    command:
      "printf '<?xml version=\"1.0\"?>\\n<bioml label=\"x! taxon-to-file matching list\">\\n<taxon label=\"db\">\\n<file format=\"peptide\" URL=\"%s\" />\\n</taxon>\\n</bioml>\\n' \"$(cd \"$(dirname {ref})\" && pwd)/$(basename {ref})\" > taxonomy.xml && python3 write_tandem_params.py {in} {set.precursorTolerance} {set.fragmentTolerance} {set.missedCleavages} {set.enzyme} {set.methionine} && xtandem tandem_input.xml && Tandem2XML tandem_out.xml tandem.pep.xml && PeptideProphetParser tandem.pep.xml DECOY=DECOY_ DECOYPROBS && cp tandem.pep.xml {out}",
    script: { name: "write_tandem_params.py", code: `
import sys

spectra, precursor, fragment, missed, enzyme, methionine = sys.argv[1:7]
site = "[KR]|{P}" if enzyme == "trypsin" else "[K]|{P}"
fragment_da = max(0.01, 2 * float(fragment) * 500 / 1e6)
settings = {
    "list path, taxonomy information": "taxonomy.xml",
    "protein, taxon": "db",
    "spectrum, path": spectra,
    "output, path": "tandem_out.xml",
    "spectrum, parent monoisotopic mass error plus": precursor,
    "spectrum, parent monoisotopic mass error minus": precursor,
    "spectrum, parent monoisotopic mass error units": "ppm",
    "spectrum, fragment monoisotopic mass error": round(fragment_da, 4),
    "spectrum, fragment monoisotopic mass error units": "Daltons",
    "spectrum, fragment mass type": "monoisotopic",
    "protein, cleavage site": site,
    "scoring, maximum missed cleavage sites": missed,
    "residue, modification mass": "57.021464@C",
    "residue, potential modification mass": "15.994915@M" if methionine == "yes" else "",
    "refine": "no",
    "output, results": "valid",
    "output, maximum valid expectation value": 1000,
    "output, path hashing": "no",
    "output, sequences": "no",
    "output, spectra": "no",
    "output, proteins": "yes",
    # Tandem2XML reads the enzyme from the parameters, so they must be written out.
    "output, parameters": "yes",
    "output, histograms": "no",
}
with open("tandem_input.xml", "w") as handle:
    handle.write('<?xml version="1.0"?>\\n<bioml>\\n')
    for key, value in settings.items():
        handle.write('  <note type="input" label="%s">%s</note>\\n' % (key, value))
    handle.write("</bioml>\\n")
` },
    license: "GPL-2.0 and LGPL",
    language: "C++",
    homepage: "http://peptideprophet.sourceforge.net/index.html",
    citation: "Keller A, Nesvizhskii AI, Kolker E, Aebersold R. Empirical statistical model to estimate the accuracy of peptide identifications made by MS/MS and database search. Anal Chem. 2002;74(20):5383-5392.",
    popularity: 4142,
  },
  {
    id: "proteinprophet",
    name: "ProteinProphet",
    dataTypes: ["Proteins"],
    category: "Mass spectrometry",
    summary: "Groups validated peptides into proteins and scores each protein.",
    description:
      "ProteinProphet takes scored peptide matches and works out which proteins explain them, sharing a peptide found in several proteins between them. On a test where 94 true proteins were in the database, it reported 83 of them, every one above 0.9. Six more proteins passed 0.9, each of them holding the matched peptide in its own sequence: a short peptide cannot say which copy it came from, and that is the limit of the method, not a fault of the tool.",
    inputs: ["pep-xml"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda tpp",
      docker: "docker pull quay.io/biocontainers/tpp:<tag>",
      source: "http://tools.proteomecenter.org/ProteinProphet.php",
    },
    command:
      "ProteinProphet {in} protein_groups.prot.xml && python3 read_protxml.py protein_groups.prot.xml > {out}",
    script: { name: "read_protxml.py", code: `
import sys
import xml.etree.ElementTree as ET

ns = "{http://regis-web.systemsbiology.net/protXML}"
root = ET.parse(sys.argv[1]).getroot()
print("protein\\tprobability\\tpeptides\\tcoverage")
rows = []
for protein in root.iter(ns + "protein"):
    peptides = len([p for p in protein.iter(ns + "peptide")])
    rows.append((float(protein.get("probability") or 0), protein.get("protein_name"),
                 peptides, protein.get("percent_coverage") or ""))
for probability, name, peptides, coverage in sorted(rows, reverse=True):
    print("%s\\t%.4f\\t%d\\t%s" % (name, probability, peptides, coverage))
` },
    license: "GPL-2.0 and LGPL",
    language: "C++",
    homepage: "http://tools.proteomecenter.org/ProteinProphet.php",
    citation: "Nesvizhskii AI, Keller A, Kolker E, Aebersold R. A statistical model for identifying proteins by tandem mass spectrometry. Anal Chem. 2003;75(17):4646-4658.",
    popularity: 3996,
  },
  {
    id: "ltr_retriever",
    name: "LTR_retriever",
    dataTypes: ["DNA"],
    category: "Repeat annotation",
    summary: "Finds the full-length LTR retrotransposons of a genome.",
    description:
      "LTR_retriever takes the candidates found by LTRharvest and keeps those that really are LTR retrotransposons, checking their repeats, their target site duplication and their internal genes. On the genome of Saccharomyces cerevisiae it kept 33 elements, every one of them a Ty element that the reference annotates, 26 of them at exactly the annotated bounds once the five bases of the target site duplication it adds at each end are taken off, and kept nothing that was not one. It misses the Ty elements whose two repeats have drifted too far apart.",
    inputs: ["fasta"],
    outputs: ["gff3"],
    install: {
      conda: "conda install -c conda-forge -c bioconda ltr_retriever repeatmasker=4.1.0 genometools-genometools",
      docker: "docker pull quay.io/biocontainers/ltr_retriever:<tag>",
      source: "https://github.com/oushujun/LTR_retriever",
    },
    command:
      "cp {in} ltr_genome.fa && gt suffixerator -db ltr_genome.fa -indexname ltr_index -tis -suf -lcp -des -ssp -sds -dna && gt ltrharvest -index ltr_index -minlenltr 100 -maxlenltr 7000 -mintsd 4 -maxtsd 6 -motif TGCA -motifmis 1 -similar 85 -vic 10 -seed 20 -seqids yes > ltr_candidates.scn && RMBLAST_DIR=\"$CONDA_PREFIX/bin\" LTR_retriever -genome ltr_genome.fa -inharvest ltr_candidates.scn -threads {threads} && cp ltr_genome.fa.mod.pass.list.gff3 {out}",
    license: "GPL-3.0-or-later",
    language: "Perl",
    homepage: "https://github.com/oushujun/LTR_retriever",
    citation: "Ou S, Jiang N. LTR_retriever: a highly accurate and sensitive program for identification of long terminal repeat retrotransposons. Plant Physiol. 2018;176(2):1410-1422.",
    popularity: 685,
  },
  {
    id: "faststructure",
    name: "fastSTRUCTURE",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Splits individuals into ancestral populations from their genotypes.",
    description:
      "fastSTRUCTURE estimates, for each individual, what share of its ancestry comes from each of K populations. On 90 individuals simulated over 5,000 markers, 60 of them from pure populations and 30 of known mixed ancestry, its shares were 0.009 away from the simulated ones on average and 0.08 at worst, and it gave every pure individual at least 0.96 to the right population. Run it at several values of K.",
    inputs: ["vcf"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda faststructure plink2",
      docker: "docker pull quay.io/biocontainers/faststructure:<tag>",
      source: "https://github.com/rajanil/fastStructure",
    },
    settings: [{ setting: POPULATIONS, text: "{value}" }],
    command:
      "plink2 --vcf {in} --make-bed --out faststructure_in --allow-extra-chr --snps-only --set-missing-var-ids '@:#' --double-id && structure.py -K {set.populations} --input=faststructure_in --output=faststructure_out --full && awk -v k={set.populations} 'BEGIN { OFS = \"\\t\"; printf \"sample\"; for (i = 1; i <= k; i++) printf \"\\tpop%d\", i; printf \"\\n\" } NR == FNR { name[FNR] = $2; next } { printf \"%s\", name[FNR]; for (i = 1; i <= NF; i++) printf \"\\t%s\", $i; printf \"\\n\" }' faststructure_in.fam faststructure_out.{set.populations}.meanQ > {out}",
    license: "MIT",
    language: "Python",
    homepage: "http://rajanil.github.io/fastStructure/",
    citation: "Raj A, Stephens M, Pritchard JK. fastSTRUCTURE: variational inference of population structure in large SNP data sets. Genetics. 2014;197(2):573-589.",
    popularity: 1129,
  },
  {
    id: "umi-tools",
    name: "UMI-tools",
    dataTypes: ["DNA", "RNA"],
    category: "Read preparation",
    summary: "Collapses the copies a PCR made of the same original molecule.",
    description:
      "UMI-tools groups the reads that carry the same unique molecular identifier at the same position and keeps one of each, which removes the copies PCR made without touching two molecules that happen to start together. On 5,854 reads made from 2,000 molecules it returned 2,032, exactly the number of distinct identifier and position pairs in the alignment, and invented none. The identifier must already be in the read name, after an underscore.",
    inputs: ["bam"],
    outputs: ["bam"],
    install: {
      conda: "conda install -c conda-forge -c bioconda \"umi_tools>=1.1.5\"",
      docker: "docker pull quay.io/biocontainers/umi_tools:<tag>",
      source: "https://github.com/CGATOxford/UMI-tools",
    },
    command:
      "umi_tools dedup -I {in} -S {out} --umi-separator=_ --method=unique",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/CGATOxford/UMI-tools",
    citation: "Smith T, Heger A, Sudbery I. UMI-tools: modeling sequencing errors in Unique Molecular Identifiers to improve quantification accuracy. Genome Res. 2017;27(3):491-499.",
    popularity: 309,
  },
  {
    id: "idba",
    name: "IDBA",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Assembles short paired reads into contigs over several k-mer sizes.",
    description:
      "IDBA-UD assembles short reads, starting from a small k-mer and growing it, which copes with parts of the genome read more deeply than others. On 900,000 simulated pairs of 150 bases from a bacterial genome, with the k-mer setting left at 55, it produced 199 contigs with an N50 of 61 kb covering 98.0 per cent of the genome, with 0.09 differences per 100 kb. A larger k-mer gives longer contigs on a genome read this deeply.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    pairsOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda idba",
      docker: "docker pull quay.io/biocontainers/idba:<tag>",
      source: "https://github.com/loneknightpy/idba",
    },
    settings: [{ setting: ASSEMBLY_KMER, text: "{value}" }],
    command:
      "fq2fa --merge {in1} {in2} idba_reads.fa && idba_ud -r idba_reads.fa -o idba_out --num_threads {threads} --mink 25 --maxk {set.assemblyKmer} --step 20 && cp idba_out/contig.fa {out}",
    pairedCommand:
      "fq2fa --merge {in1} {in2} idba_reads.fa && idba_ud -r idba_reads.fa -o idba_out --num_threads {threads} --mink 25 --maxk {set.assemblyKmer} --step 20 && cp idba_out/contig.fa {out}",
    license: "GPL-2.0-or-later",
    language: "C++",
    homepage: "https://i.cs.hku.hk/%7Ealse/idba",
    citation: "Peng Y, Leung HC, Yiu SM, Chin FY. IDBA-UD: a de novo assembler for single-cell and metagenomic sequencing data with highly uneven depth. Bioinformatics. 2012;28(11):1420-1428.",
    popularity: 214,
  },
  {
    id: "andersen-lab_ivar",
    name: "iVar",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Calls variants and builds a consensus from amplicon sequencing.",
    description:
      "iVar reads the pileup of an alignment and reports every base that differs from the reference, with its depth and its frequency. On an alignment carrying 400 known variants it found all 400, 383 of them at the exact base, and with the frequency threshold left at 5 per cent it added 4 calls that are only sequencing noise; raising the threshold to 50 per cent leaves exactly the 400. It was written for the small genomes of viral amplicon panels; on a bacterial genome the pileup it needs takes half an hour.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda ivar",
      docker: "docker pull quay.io/biocontainers/ivar:<tag>",
      source: "https://github.com/andersen-lab/ivar",
    },
    settings: [{ setting: VARIANT_QUALITY, text: "{value}" }, { setting: VARIANT_FREQUENCY, text: "{fraction}" }],
    command:
      "samtools mpileup -aa -A -d 0 -B -Q 0 --reference {ref} {in} | ivar variants -p ivar_variants -q {set.variantQuality} -t {set.variantFrequency} -m 10 -r {ref} && cp ivar_variants.tsv {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://andersen-lab.github.io/ivar/html/",
    citation: "Grubaugh ND, Gangavarapu K, Quick J, et al. An amplicon-based sequencing framework for accurately measuring intrahost virus diversity using PrimalSeq and iVar. Genome Biol. 2019;20(1):8.",
    popularity: 544,
  },
  {
    id: "assemblytics",
    name: "Assemblytics",
    dataTypes: ["DNA"],
    category: "Structural variants",
    summary: "Reads large insertions and deletions out of two aligned genomes.",
    description:
      "Assemblytics compares an assembly with a reference, from their whole-genome alignment, and reports the insertions, deletions and repeat expansions between them. On a genome carrying 60 planted events of 50 to 3,000 bases it reported 58, every one of them real, with the right size to within 50 bases for 56, and invented none. Its labels describe one genome relative to the other, so check which way round you gave them.",
    inputs: ["fasta"],
    outputs: ["bed"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda assemblytics mummer4",
      docker: "docker pull quay.io/biocontainers/assemblytics:<tag>",
      source: "https://github.com/MariaNattestad/Assemblytics",
    },
    command:
      "nucmer --maxmatch -l 100 -c 500 -t {threads} -p assemblytics_aln {ref} {in} && assemblytics -d assemblytics_aln.delta -o assemblytics_out -l 10000 -min 50 -max 10000 && cp assemblytics_out/assemblytics_structural_variants.bed {out}",
    license: "MIT",
    language: "Python",
    homepage: "http://assemblytics.com/",
    citation: "Nattestad M, Schatz MC. Assemblytics: a web analytics tool for the detection of variants from an assembly. Bioinformatics. 2016;32(19):3021-3023.",
    popularity: 212,
  },
  {
    id: "snmf",
    name: "snmf",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Estimates ancestry proportions from genotypes, by matrix factorisation.",
    description:
      "sNMF splits individuals into K ancestral populations and gives each one its share of every population, using a factorisation rather than a full genetic model, which makes it fast. On 90 individuals simulated over 5,000 markers, 60 of them pure and 30 of known mixed ancestry, its shares were 0.018 away from the simulated ones on average and 0.09 at worst, and it gave every pure individual at least 0.91 to the right population.",
    inputs: ["vcf"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda snmf",
      docker: "docker pull quay.io/biocontainers/snmf:<tag>",
      source: "http://membres-timc.imag.fr/Olivier.Francois/snmf/index.htm",
    },
    settings: [{ setting: POPULATIONS, text: "{value}" }],
    command:
      "vcf2geno {in} snmf_in.geno && sNMF -x snmf_in.geno -K {set.populations} -p {threads} && grep -m1 '^#CHROM' {in} | cut -f10- | tr '\\t' '\\n' > snmf_samples.txt && awk -v k={set.populations} 'BEGIN { OFS = \"\\t\"; printf \"sample\"; for (i = 1; i <= k; i++) printf \"\\tpop%d\", i; printf \"\\n\" } NR == FNR { name[FNR] = $1; next } { printf \"%s\", name[FNR]; for (i = 1; i <= NF; i++) printf \"\\t%s\", $i; printf \"\\n\" }' snmf_samples.txt snmf_in.{set.populations}.Q > {out}",
    license: "GNU GPL v3",
    language: "C",
    homepage: "http://membres-timc.imag.fr/Olivier.Francois/snmf/index.htm",
    citation: "Frichot E, Mathieu F, Trouillon T, Bouchard G, Francois O. Fast and efficient estimation of individual ancestry coefficients. Genetics. 2014;196(4):973-983.",
    popularity: 261,
  },
  {
    id: "metaquast",
    name: "MetaQUAST",
    dataTypes: ["Metagenomics"],
    category: "Quality control",
    summary: "Judges a metagenome assembly against several reference genomes at once.",
    description:
      "MetaQUAST compares an assembly with every reference you give it and says, for each one, how much of it the assembly covers, how many contigs are wrongly joined and how many bases differ. Given an assembly of one bacterium and three reference genomes, it attributed the assembly to the right genome alone, with 97.75 per cent of it covered, no wrong join, 6.92 mismatches per 100 kb and nothing at all attributed to the other two.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference genomes", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda \"quast>=5.2\" \"python=3.11\"",
      docker: "docker pull quay.io/biocontainers/quast:<tag>",
      source: "https://github.com/ablab/quast",
    },
    command:
      "rm -rf metaquast_refs && mkdir metaquast_refs && awk '/^>/ { name = substr($1, 2); gsub(/[^A-Za-z0-9_.-]/, \"_\", name); f = \"metaquast_refs/\" name \".fa\" } { print > f }' {ref} && metaquast.py -o metaquast_out -t {threads} --no-icarus --no-plots -r \"$(ls metaquast_refs/*.fa | paste -sd, -)\" {in} && cp metaquast_out/summary/TSV/Genome_fraction.tsv {out}",
    license: "GPL-2.0",
    language: "Python",
    homepage: "http://quast.sourceforge.net/metaquast.html",
    citation: "Mikheenko A, Saveliev V, Gurevich A. MetaQUAST: evaluation of metagenome assemblies. Bioinformatics. 2016;32(7):1088-1090.",
    popularity: 380,
  },
  {
    id: "mstmap",
    name: "MSTMap",
    dataTypes: ["DNA"],
    category: "Genetic mapping",
    summary: "Orders markers along a chromosome from the genotypes of a cross.",
    description:
      "MSTMap groups markers that travel together and puts them in the order that needs the fewest recombinations, then gives each one a position in centimorgans. On 200 markers simulated 1.5 cM apart in 180 recombinant inbred lines, given in a shuffled order, it recovered one linkage group in exactly the right order, with a map 301.0 cM long against the 298.5 cM simulated.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda mstmap",
      docker: "docker pull quay.io/biocontainers/mstmap:<tag>",
      source: "http://alumni.cs.ucr.edu/~yonghui/mstmap.html",
    },
    settings: [{ setting: POPULATION_TYPE, text: "{value}" }],
    command:
      "python3 write_mstmap_input.py {in} {set.populationType} mstmap_in.txt && mstmap mstmap_in.txt mstmap_out.txt && awk 'BEGIN { OFS = \"\\t\"; print \"marker\", \"group\", \"position_cM\" } /^group/ { group = $2; next } /^;/ { next } NF == 2 { print $1, group, $2 }' mstmap_out.txt > {out}",
    script: { name: "write_mstmap_input.py", code: `
# Turns a table of genotypes into the input MSTMap wants: a block of parameters, then the table.
# The table has one line per marker: its name, then one letter per individual (A, B or U for unknown).
import csv
import sys

table, population, output = sys.argv[1:4]
with open(table, newline="") as handle:
    rows = list(csv.reader(handle, delimiter="\\t"))
header, markers = rows[0], rows[1:]
individuals = header[1:]
with open(output, "w") as handle:
    handle.write("population_type %s\\n" % population)
    handle.write("population_name sample\\n")
    handle.write("distance_function haldane\\n")
    handle.write("cut_off_p_value 1e-6\\n")
    handle.write("no_map_dist 15\\n")
    handle.write("no_map_size 0\\n")
    handle.write("missing_threshold 0.2\\n")
    handle.write("estimation_before_clustering no\\n")
    handle.write("detect_bad_data yes\\n")
    handle.write("objective_function COUNT\\n")
    handle.write("number_of_loci %d\\n" % len(markers))
    handle.write("number_of_individual %d\\n\\n" % len(individuals))
    handle.write("locus_name\\t" + "\\t".join(individuals) + "\\n")
    for row in markers:
        handle.write("\\t".join([row[0]] + [c.strip() or "U" for c in row[1:]]) + "\\n")
print("markers:", len(markers), "individuals:", len(individuals), file=sys.stderr)
` },
    license: "GPL3",
    language: "C++",
    homepage: "http://alumni.cs.ucr.edu/~yonghui/mstmap.html",
    citation: "Wu Y, Bhat PR, Close TJ, Lonardi S. Efficient and accurate construction of genetic linkage maps from the minimum spanning tree of a graph. PLoS Genet. 2008;4(10):e1000212.",
    popularity: 443,
  },
  {
    id: "revbayes",
    name: "RevBayes",
    dataTypes: ["DNA"],
    category: "Phylogenetics",
    summary: "Infers a tree by Bayesian inference, with the model you write yourself.",
    description:
      "RevBayes runs a Markov chain over trees and model parameters and returns the tree the data support, with a probability on every branch. On a simulated alignment of 30 species and 3,000 bases it recovered exactly the tree the data came from, all 27 clades and no other, in sixteen minutes at 20,000 generations. Raise the generations until the two halves of the run agree.",
    inputs: ["msa"],
    outputs: ["newick"],
    install: {
      conda: "conda install -c conda-forge -c bioconda revbayes",
      docker: "docker pull quay.io/biocontainers/revbayes:<tag>",
      source: "https://github.com/revbayes/revbayes",
    },
    settings: [{ setting: MCMC_GENERATIONS, text: "{value}" }],
    command:
      "python3 run_revbayes.py {in} {set.mcmcGenerations} {out}",
    script: { name: "run_revbayes.py", code: `
# Writes the Rev script RevBayes reads, runs the chain, then turns the tree it annotates into Newick.
# The model is GTR with four rate classes and a flat prior on the topology.
import re
import subprocess
import sys

alignment, generations, output = sys.argv[1], int(sys.argv[2]), sys.argv[3]
MODEL = '''n_taxa <- data.ntaxa()
taxa <- data.taxa()
moves = VectorMoves()
monitors = VectorMonitors()
er ~ dnDirichlet(v(1,1,1,1,1,1))
pi ~ dnDirichlet(v(1,1,1,1))
moves.append(mvBetaSimplex(er, weight=3))
moves.append(mvBetaSimplex(pi, weight=2))
Q := fnGTR(er, pi)
alpha ~ dnUniform(0, 10)
moves.append(mvScale(alpha, weight=2))
rates := fnDiscretizeGamma(alpha, alpha, 4)
topology ~ dnUniformTopology(taxa)
moves.append(mvNNI(topology, weight=20))
moves.append(mvSPR(topology, weight=10))
for (i in 1:(2*n_taxa-3)) {
    bl[i] ~ dnExponential(10.0)
    moves.append(mvScale(bl[i], weight=1))
}
psi := treeAssembly(topology, bl)
seq ~ dnPhyloCTMC(tree=psi, Q=Q, siteRates=rates, type="DNA")
seq.clamp(data)
mymodel = model(psi)
monitors.append(mnModel(filename="revbayes.log", printgen=50))
monitors.append(mnFile(psi, filename="revbayes.trees", printgen=50))
mymcmc = mcmc(mymodel, monitors, moves)
'''
SUMMARY = '''treetrace = readTreeTrace("revbayes.trees", treetype="non-clock", burnin=0.25)
map_tree = mapTree(treetrace, "revbayes_map.tree")
q()
'''
with open("revbayes_run.Rev", "w") as handle:
    handle.write('data <- readDiscreteCharacterData("%s")\\n' % alignment)
    handle.write(MODEL)
    handle.write("mymcmc.run(generations=%d)\\n" % generations)
    handle.write(SUMMARY)
subprocess.run(["rb", "revbayes_run.Rev"], check=True)

text = open("revbayes_map.tree").read()
names = dict(re.findall(r"^[ \\t]*(\\d+)[ \\t]+([^\\s,;]+)", text, re.M))
match = re.search(r"^[ \\t]*tree [^=]*=[^(]*(\\(.*;)[ \\t]*$", text, re.M)
if not match:
    sys.exit("RevBayes wrote no tree: look at revbayes.log.")
tree = re.sub(r"\\[[^\\]]*\\]", "", match.group(1))
tree = re.sub(r"(?<![A-Za-z0-9_.])(\\d+)(?=[:,)])", lambda m: names.get(m.group(1), m.group(1)), tree)
with open(output, "w") as handle:
    handle.write(tree.strip() + "\\n")
` },
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "https://revbayes.github.io/",
    citation: "Hoehna S, Landis MJ, Heath TA, et al. RevBayes: Bayesian phylogenetic inference using graphical models and an interactive model-specification language. Syst Biol. 2016;65(4):726-736.",
    popularity: 197,
  },
  {
    id: "graphlan",
    name: "GraPhlAn",
    dataTypes: ["Metagenomics"],
    category: "Visualisation",
    summary: "Draws a tree as a circle, ready to annotate.",
    description:
      "GraPhlAn draws a tree in a circle, with a marker on each leaf, which fits trees of hundreds of species on one page. Asked to draw a tree of 30 species with 15 leaves marked red and 15 blue, the picture holds the two colours in a ratio of 1.003 against the 1.000 expected. The annotation file you give it sets the colours, the marker sizes and the rings around the tree, one instruction per line.",
    inputs: ["newick"],
    outputs: ["png"],
    extraInputs: [{ label: "Annotation of the tree", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda graphlan",
      docker: "docker pull quay.io/biocontainers/graphlan:<tag>",
      source: "https://github.com/biobakery/graphlan",
    },
    command:
      "graphlan_annotate.py --annot {ref} {in} graphlan_tree.xml && graphlan.py graphlan_tree.xml {out} --dpi 150 --size 7",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/biobakery/graphlan",
    citation: "Asnicar F, Weingart G, Tickle TL, Huttenhower C, Segata N. Compact graphical representation of phylogenetic data and metadata with GraPhlAn. PeerJ. 2015;3:e1029.",
    popularity: 562,
  },
  {
    id: "gerp",
    name: "GERP++",
    dataTypes: ["DNA"],
    category: "Comparative genomics",
    summary: "Scores every column of an alignment by how much evolution has spared it.",
    description:
      "GERP++ compares the substitutions a column of an alignment actually shows with the number its tree would allow, and reports the difference: the higher it is, the more selection has held that position. On an alignment of 30 species and 3,000 columns, it gave its highest score, 4.18, to exactly the 1,171 columns identical in all 30 species, including all 300 of a block planted to be conserved, and to no other column; every column with a substitution in it scored at most 3.35.",
    inputs: ["msa"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Tree of the species", formats: ["newick"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda gerp",
      docker: "docker pull quay.io/biocontainers/gerp:<tag>",
      source: "http://mendel.stanford.edu/sidowlab/downloads/gerp/index.html",
    },
    command:
      "REFSEQ=$(awk '/^>/ { print substr($1, 2); exit }' {in}) && gerpcol -t {ref} -f {in} -a -e \"$REFSEQ\" -x .rates && awk 'BEGIN { OFS = \"\\t\"; print \"position\", \"neutral_rate\", \"rejected_substitutions\" } { print NR, $1, $2 }' {in}.rates > {out}",
    license: "GNU GPL v3",
    language: "C++",
    homepage: "http://mendel.stanford.edu/sidowlab/downloads/gerp/index.html",
    citation: "Davydov EV, Goode DL, Sirota M, Cooper GM, Sidow A, Batzoglou S. Identifying a high fraction of the human genome to be under selective constraint using GERP++. PLoS Comput Biol. 2010;6(12):e1001025.",
    popularity: 1192,
  },
  {
    id: "searchgui",
    name: "SearchGUI",
    dataTypes: ["Proteins"],
    category: "Mass spectrometry",
    summary: "Runs a database search with one command, and counts the errors with decoys.",
    description:
      "SearchGUI drives several search engines from one set of parameters; this step uses X!Tandem. Against a database missing half of the proteins the spectra came from, holding the errors at one per cent, it reported 104 spectra and gave the planted peptide for 103 of them, which covers every one of the 100 whose protein was still there. It adds reversed proteins itself to count the errors, and the table keeps their lines so later steps can use them.",
    inputs: ["mzml"],
    outputs: ["identified-spectra"],
    comparesSamples: true,
    ungrouped: true,
    extraInputs: [{ label: "Sample sheet (two conditions, at least two samples each)", formats: ["tsv"] }, { label: "Proteins of the species", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda searchgui",
      docker: "docker pull quay.io/biocontainers/searchgui:<tag>",
      source: "https://github.com/compomics/searchgui",
    },
    settings: [{ setting: PRECURSOR_TOLERANCE, text: "{value}" }, { setting: FRAGMENT_TOLERANCE, text: "{value}" }, { setting: MISSED_CLEAVAGES, text: "{value}" }, { setting: ENZYME, text: "{value}" }, { setting: METHIONINE, text: "{value}" }],
    command:
      "python3 run_searchgui.py {in} {annot} {out} {set.precursorTolerance} {set.fragmentTolerance} {set.missedCleavages} {set.enzyme} {set.methionine}",
    script: { name: "run_searchgui.py", code: `
# Usage: python run_searchgui.py <samples.tsv> <proteins.fasta> <out.tsv> <precursor ppm> <fragment ppm> <missed cleavages> <trypsin or lysc> <keep or leave>
# samples.tsv has one line per sample and the columns: sample, condition, file (its spectra, in mzML).
# Runs SearchGUI with X!Tandem on each sample, then writes one line per spectrum: the best peptide,
# its score, and the share of errors above that score. Decoy lines stay in the table: later steps need them.
import csv
import glob
import gzip
import math
import os
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
import zipfile

sheet, fasta, output = sys.argv[1:4]
precursor, fragment, missed = float(sys.argv[4]), float(sys.argv[5]), int(sys.argv[6])
enzyme, methionine = sys.argv[7], sys.argv[8] == "keep"
with open(sheet, newline="") as handle:
    samples = list(csv.DictReader(handle, delimiter="\\t"))

jar = glob.glob(os.path.join(os.environ.get("CONDA_PREFIX", ""), "share", "searchgui*", "SearchGUI-*.jar"))
if not jar:
    sys.exit("SearchGUI jar not found in the environment.")
jar = jar[0]

names, sequences = {}, []
with open(fasta) as handle:
    for line in handle:
        line = line.strip()
        if line.startswith(">"):
            key, _, title = line[1:].partition(" ")
            gene = re.search(r"\\bGN=(\\S+)", title)
            accession = key.split("|")[1] if key.count("|") == 2 else key
            names[key] = (accession, gene.group(1) if gene else accession)
            sequences.append((key, []))
        elif line:
            sequences[-1][1].append(line)
os.makedirs("searchgui_in", exist_ok=True)
with open("searchgui_in/proteins.fasta", "w") as handle:
    for key, parts in sequences:
        handle.write(">" + key + "\\n" + "".join(parts) + "\\n")
    for key, parts in sequences:
        handle.write(">DECOY_" + key + "\\n" + "".join(parts)[::-1] + "\\n")

fragment_da = max(0.01, 2 * fragment * 500 / 1e6)
modifications = ["-fixed_mods", "Carbamidomethylation of C"]
if methionine:
    modifications += ["-variable_mods", "Oxidation of M"]
subprocess.run(["java", "-cp", jar, "eu.isas.searchgui.cmd.IdentificationParametersCLI",
                "-out", "searchgui_in/params.par", "-prec_tol", str(precursor), "-prec_ppm", "1",
                "-frag_tol", "%.4f" % fragment_da, "-frag_ppm", "0",
                "-enzyme", "Trypsin" if enzyme == "trypsin" else "Lys-C",
                "-xtandem_npeaks", "50", "-fasta_decoy_tag", "DECOY_",
                "-mc", str(missed)] + modifications,
               check=True)

MASS = {"15.9949": "Oxidation", "42.0106": "Acetyl", "57.0215": "Carbamidomethyl", "79.9663": "Phospho"}
PROTON = 1.00727646688
rows = []
for sample in samples:
    name = sample["sample"]
    folder = "searchgui_out_" + name
    os.makedirs(folder, exist_ok=True)
    subprocess.run(["java", "-cp", jar, "eu.isas.searchgui.cmd.SearchCLI",
                    "-spectrum_files", os.path.abspath(sample["file"]),
                    "-fasta_file", os.path.abspath("searchgui_in/proteins.fasta"),
                    "-output_folder", folder, "-id_params", "searchgui_in/params.par",
                    "-xtandem", "1", "-comet", "0", "-msgf", "0", "-omssa", "0", "-ms_amanda", "0",
                    "-myrimatch", "0", "-andromeda", "0", "-meta_morpheus", "0", "-sage", "0",
                    "-threads", os.environ.get("THREADS", "1")], check=True)
    with zipfile.ZipFile(os.path.join(folder, "searchgui_out.zip")) as archive:
        archive.extractall(os.path.join(folder, "unpacked"))
    found = glob.glob(os.path.join(folder, "unpacked", "*.t.xml.gz")) + glob.glob(os.path.join(folder, "unpacked", "*.t.xml"))
    if not found:
        sys.exit("SearchGUI wrote no X!Tandem result for " + name)
    opener = gzip.open if found[0].endswith(".gz") else open
    with opener(found[0], "rb") as handle:
        root = ET.fromstring(handle.read())
    for group in root:
        if group.get("type") != "model":
            continue
        proteins = group.findall("protein")
        domain = proteins[0].find("peptide/domain") if proteins else None
        if domain is None:
            continue
        labels = [p.get("label").split()[0] for p in proteins]
        real = [p for p in labels if not p.startswith("DECOY_")]
        accessions = [names.get(p, (p, p)) for p in (real or [p[6:] for p in labels])]
        peptide = domain.get("seq")
        shifts = []
        for mod in domain.findall("aa"):
            shifts.append((int(mod.get("at")) - int(domain.get("start")), float(mod.get("modified"))))
        text, shift = peptide, 0
        for at, mass in sorted(shifts):
            tag = "[" + MASS.get("%.4f" % mass, "+%.4f" % mass) + "]"
            if 0 <= at < len(peptide):
                text = text[:at + shift + 1] + tag + text[at + shift + 1:]
                shift += len(tag)
        expect = float(domain.get("expect"))
        rows.append({
            "sample": name, "condition": sample["condition"], "file": os.path.abspath(sample["file"]),
            "scan": group.get("id"), "retention_time": group.get("rt") or "",
            "charge": group.get("z"), "observed_mass": float(group.get("mh")) - PROTON,
            "mass": float(domain.get("mh")) - PROTON, "peptide": text,
            "protein": ";".join(a for a, _ in accessions), "gene": ";".join(g for _, g in accessions),
            "decoy": 0 if real else 1, "score": -math.log10(max(expect, 1e-300)),
            "feature:hyperscore": domain.get("hyperscore"), "feature:nextscore": domain.get("nextscore"),
            "feature:deltaMass": "%.6f" % (float(group.get("mh")) - float(domain.get("mh"))),
            "feature:length": str(len(peptide)), "feature:charge": group.get("z"),
        })

if not rows:
    sys.exit("SearchGUI matched no spectrum: check the proteins, the enzyme and the tolerances.")


def add_errors(rows):
    """Counts the errors with the decoys: q_value, the share of errors down to this score, and pep, the risk of error of this line."""
    rows.sort(key=lambda r: -r["score"])
    decoys, shares, blocks = 0, [], []
    for i, r in enumerate(rows):
        decoys += r["decoy"]
        shares.append((decoys + 1) / max(1, i + 1 - decoys))
        blocks.append([r["decoy"], 1])
        while len(blocks) > 1 and blocks[-2][0] * blocks[-1][1] >= blocks[-1][0] * blocks[-2][1]:
            last = blocks.pop()
            blocks[-1][0] += last[0]
            blocks[-1][1] += last[1]
    best = 1.0
    for r, share in zip(reversed(rows), reversed(shares)):
        best = min(best, share)
        r["q_value"] = best
    i = 0
    for wrong, lines in blocks:
        for r in rows[i:i + lines]:
            r["pep"] = min(1.0, (wrong + 0.5) / max(1, lines - wrong))
        i += lines


add_errors(rows)
order = [s["sample"] for s in samples]
rows.sort(key=lambda r: order.index(r["sample"]))
first = ["sample", "condition", "file", "scan", "retention_time", "charge", "observed_mass", "mass",
         "peptide", "protein", "gene", "decoy", "score", "q_value", "pep"]
others = [name for name in rows[0] if name not in first]
with open(output, "w", newline="") as handle:
    out = csv.DictWriter(handle, first + others, delimiter="\\t", lineterminator="\\n")
    out.writeheader()
    out.writerows(rows)
good = [r for r in rows if r["q_value"] <= 0.01 and not r["decoy"]]
print(len(good), "spectra identified with at most 1 % of errors.", file=sys.stderr)
` },
    license: "Apache-2.0",
    language: "Java",
    homepage: "http://compomics.github.io/projects/searchgui.html",
    citation: "Barsnes H, Vaudel M. SearchGUI: a highly adaptable common interface for proteomics search and de novo engines. J Proteome Res. 2018;17(7):2552-2555.",
    popularity: 302,
  },
  {
    id: "carveme",
    name: "CarveMe",
    dataTypes: ["Proteins"],
    category: "Metabolic modelling",
    summary: "Builds a metabolic model of a species from its proteins.",
    description:
      "CarveMe matches the proteins of a species against a universal set of reactions and carves out the model that fits them, filling the gaps needed for the cell to grow. From the 4,318 proteins of Escherichia coli it built a model of 2,465 reactions, 1,546 compounds and 1,610 genes in ten minutes, and that model grows at 0.67 per hour on a minimal medium with glucose, close to the published model of the same species.",
    inputs: ["fasta"],
    outputs: ["sbml"],
    install: {
      conda: "conda install -c conda-forge -c bioconda carveme diamond pyscipopt \"scip=10.0.*\"",
      docker: "docker pull quay.io/biocontainers/carveme:<tag>",
      source: "https://github.com/cdanielmachado/carveme",
    },
    command:
      "carve {in} -o {out} --solver scip --fbc2",
    license: "Apache-2.0",
    language: "Python",
    homepage: "https://github.com/cdanielmachado/carveme",
    citation: "Machado D, Andrejev S, Tramontano M, Patil KR. Fast automated reconstruction of genome-scale metabolic models for microbial species and communities. Nucleic Acids Res. 2018;46(15):7542-7553.",
    popularity: 354,
  },
  {
    id: "dsrc",
    name: "DSRC",
    dataTypes: ["DNA", "RNA", "Metagenomics"],
    category: "Sequence processing",
    summary: "Packs a read file smaller than gzip does.",
    description:
      "DSRC rewrites a FASTQ file with a method built for reads: the names, the bases and the qualities are stored in three separate streams, each packed the way that suits it. On half a million real Illumina reads the file it wrote was a quarter smaller than the same reads gzipped, and unpacking gives back the original byte for byte. Use it to archive a run once the analysis is over; any tool downstream needs the reads unpacked again. This step checks the round trip itself and stops if the unpacked file differs from the one it was given.",
    inputs: ["fastq"],
    outputs: ["dsrc-reads"],
    install: {
      conda: "conda install -c conda-forge -c bioconda dsrc",
      docker: "docker pull quay.io/biocontainers/dsrc:<tag>",
      source: "https://github.com/refresh-bio/DSRC",
    },
    command:
      "zcat -f {in} > dsrc_input.fq && dsrc c -t{threads} dsrc_input.fq reads.dsrc && dsrc d -t{threads} reads.dsrc dsrc_check.fq && cmp dsrc_input.fq dsrc_check.fq && rm -f dsrc_check.fq dsrc_input.fq && cp reads.dsrc {out}",
    license: "GPL-2.0-or-later",
    language: "C++",
    homepage: "http://sun.aei.polsl.pl/dsrc",
    citation: "Deorowicz S. et al. (2011) Compression of DNA sequence reads in FASTQ format. Bioinformatics 27(6):860-862.",
    popularity: 63,
  },
  {
    id: "quip",
    name: "Quip",
    dataTypes: ["DNA", "RNA", "Metagenomics"],
    category: "Sequence processing",
    summary: "Packs a read file small, and can use the reads themselves as a reference.",
    description:
      "Quip compresses FASTQ with models of its own for each part of a read, and on half a million real Illumina reads it came out a third smaller than gzip. It can also assemble the reads on the fly and store them against that assembly, which helps when the same fragments come back often. Unpacking returns the same names, bases and qualities, and this step checks that before keeping the archive. The one thing Quip drops is the name some files repeat on the + line. Like any read archive, it has to be unpacked before another tool reads it.",
    inputs: ["fastq"],
    outputs: ["quip-reads"],
    install: {
      conda: "conda install -c conda-forge -c bioconda quip",
      docker: "docker pull quay.io/biocontainers/quip:<tag>",
      source: "https://github.com/dcjones/quip",
    },
    command:
      "zcat -f {in} > quip_input.fq && quip -c quip_input.fq > reads.qp && quip -d -c reads.qp > quip_check.fq && awk 'NR % 4 == 3 { $0 = \"+\" } 1' quip_input.fq | cmp - quip_check.fq && rm -f quip_check.fq quip_input.fq && cp reads.qp {out}",
    license: "BSD-3-Clause",
    language: "C",
    homepage: "http://homes.cs.washington.edu/%7Edcjones/quip/",
    citation: "Jones D.C. et al. (2012) Compression of next-generation sequencing reads aided by highly efficient de novo assembly. Nucleic Acids Research 40(22):e171.",
    popularity: 61,
  },
  {
    id: "genomethreader",
    name: "GenomeThreader",
    dataTypes: ["DNA", "RNA"],
    category: "Gene finding",
    summary: "Places known transcripts on a genome and writes the gene structures they imply.",
    description:
      "GenomeThreader aligns cDNA or protein sequences to a genome while allowing for introns, and reports the gene structure each alignment implies: where the gene starts and ends, and where every exon lies. Give it the genome as the extra input and the transcripts as the sample. It suits a newly assembled genome for which transcripts of a related species, or of the same one, are already known.",
    inputs: ["fasta"],
    outputs: ["gff3"],
    extraInputs: [{ label: "Genome to place the transcripts on", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda genomethreader",
      docker: "docker pull quay.io/biocontainers/genomethreader:<tag>",
      source: "https://genomethreader.org/",
    },
    command:
      "gth -genomic {ref} -cdna {in} -gff3out -skipalignmentout -o gth_out.gff3 -force && cp gth_out.gff3 {out}",
    license: "ISC",
    language: "C",
    homepage: "http://genomethreader.org/",
    citation: "Gremme G. et al. (2005) Engineering a software tool for gene structure prediction in higher organisms. Information and Software Technology 47(15):965-978.",
    popularity: 64,
  },
  {
    id: "eukrep",
    name: "EukRep",
    dataTypes: ["Metagenomics", "DNA"],
    category: "Taxonomic classification",
    summary: "Separates the eukaryotic contigs of an assembly from the bacterial ones.",
    description:
      "EukRep reads each contig of a metagenome assembly and decides, from the frequency of its five-letter words alone, whether it comes from a eukaryote or from a bacterium or archaeon. It needs no reference genome and no gene prediction, which is what makes it useful on communities whose eukaryotes are not in any database. It keeps the contigs it calls eukaryotic; the others are written beside them. Contigs under a few kilobases carry too little signal, so filter short ones out first.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda eukrep \"python=3.6\" \"setuptools<81\" \"semantic_version<2.9\"",
      docker: "docker pull quay.io/biocontainers/eukrep:<tag>",
      source: "https://github.com/patrickwest/EukRep",
    },
    command:
      "rm -f eukrep_eukaryote.fa eukrep_prokaryote.fa && EukRep -i {in} -o eukrep_eukaryote.fa --prokarya eukrep_prokaryote.fa && cp eukrep_eukaryote.fa {out}",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/patrickwest/EukRep",
    citation: "West P.T. et al. (2018) Genome-reconstruction for eukaryotes from complex natural microbial communities. Genome Research 28(4):569-580.",
    popularity: 66,
  },
  {
    id: "moods",
    name: "MOODS",
    dataTypes: ["DNA"],
    category: "Motif discovery",
    summary: "Finds every place in a sequence that matches a known binding site.",
    description:
      "MOODS takes a position weight matrix, the table of how often each base appears at each position of a binding site, and reports every place in the given sequences that resembles it closely enough. The threshold is set from a p-value, so it is the rate of matches expected by chance that you choose, not an arbitrary score. Both strands are read. Give the matrix as the extra input; it is the frequency table a motif database or a motif finder provides.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Position weight matrix of the site", formats: ["pwm-matrix"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda moods",
      docker: "docker pull quay.io/biocontainers/moods:<tag>",
      source: "https://github.com/jhkorhonen/MOODS",
    },
    settings: [{ setting: MOTIF_P_VALUE, text: "{value}" }],
    command:
      "moods-dna.py -m {ref} -s {in} -p {set.motifPValue} --batch -o moods_hits.csv && awk -F, 'BEGIN { OFS = \"\\t\"; print \"sequence\", \"matrix\", \"position\", \"strand\", \"score\", \"match\" } NF >= 6 { print $1, $2, $3 + 1, $4, $5, $6 }' moods_hits.csv > {out}",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "https://www.cs.helsinki.fi/group/pssmfind/",
    citation: "Korhonen J. et al. (2009) MOODS: fast search for position weight matrix matches in DNA sequences. Bioinformatics 25(23):3181-3182.",
    popularity: 65,
  },
  {
    id: "nonpareil",
    name: "Nonpareil",
    dataTypes: ["Metagenomics"],
    category: "Quality control",
    summary: "Says how much of a community the reads already cover, and how much more would be needed.",
    description:
      "Nonpareil measures how often the reads of a metagenome overlap each other and fits a curve to it. From that curve it reports the share of the community the sample already reaches and how much sequence the same sample would need to reach 95 %. Read both as careful estimates: on a simulated community it put the coverage a little too low and the sequence needed about twice too high. It answers the question asked before sequencing more: is this library deep enough. It needs no assembly and no reference, only the reads of one sample.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda nonpareil",
      docker: "docker pull quay.io/biocontainers/nonpareil:<tag>",
      source: "https://github.com/lmrodriguezr/nonpareil",
    },
    command:
      "zcat -f {in} > nonpareil_input.fq && nonpareil -s nonpareil_input.fq -T kmer -f fastq -b nonpareil_out -t {threads} && rm -f nonpareil_input.fq && Rscript summarise_nonpareil.R nonpareil_out.npo {out}",
    script: { name: "summarise_nonpareil.R", code: `
# Fits the redundancy curve Nonpareil wrote and reports what it says about the sample.
# Coverage is the share of the community the reads already reach; the effort is how much
# sequence the same sample would need for 95 % coverage.
suppressMessages(library(Nonpareil))
args <- commandArgs(trailingOnly = TRUE)
curve <- Nonpareil.curve(args[1], plot = FALSE)
rows <- data.frame(
  measure = c("reads", "average_read_length_bp", "sequenced_bp", "coverage",
              "diversity_index", "bp_for_95_percent_coverage", "times_current_effort"),
  value = c(curve$R, curve$AL, curve$R * curve$AL, round(curve$C, 4),
            round(curve$diversity, 4), round(curve$LRstar),
            round(curve$LRstar / (curve$R * curve$AL), 2))
)
write.table(rows, args[2], sep = "\\t", quote = FALSE, row.names = FALSE)
` },
    license: "Artistic License 2.0",
    language: "C++",
    homepage: "http://enve-omics.ce.gatech.edu/nonpareil/",
    citation: "Rodriguez-R L.M. et al. (2014) Nonpareil: a redundancy-based approach to assess the level of coverage in metagenomic datasets. Bioinformatics 30(5):629-635.",
    popularity: 72,
  },
  {
    id: "deml",
    name: "deML",
    dataTypes: ["DNA", "RNA"],
    category: "Read preparation",
    summary: "Sorts reads by their index, weighing how likely each assignment is.",
    description:
      "deML reads the index sequences of a run and assigns each read to the sample whose index explains it best, rather than demanding an exact match. It scores every candidate index with the base qualities, so a read whose index has a low-quality base can still be placed, while a read that two indices explain equally well is set aside as a conflict instead of being guessed. Give the table of index sequences as the first extra input and the index reads as the second. The step reports how many reads each index received.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    reportOnly: true,
    extraInputs: [{ label: "Table of index sequences and sample names", formats: ["tsv"] }, { label: "Index reads of the run", formats: ["fastq"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda deml",
      docker: "docker pull quay.io/biocontainers/deml:<tag>",
      source: "https://github.com/grenaud/deML",
    },
    settings: [{ setting: MAX_INDEX_MISMATCH, text: "{value}" }],
    command:
      "deML -i {ref} -f {in} -if1 {annot} -o deml_out --mm {set.maxIndexMismatch} -s deml_summary.txt && awk 'BEGIN { OFS = \"\\t\"; print \"index\", \"reads\", \"share_percent\", \"assigned\", \"unknown\", \"conflict\" } /^RG\\t/ { next } /^-/ { next } NF >= 9 { print $1, $2, $3, $4, $6, $8 }' deml_summary.txt > {out}",
    license: "GPL-3.0-only",
    language: "C++",
    homepage: "http://grenaud.github.io/deML/",
    citation: "Renaud G. et al. (2015) deML: robust demultiplexing of Illumina sequences using a likelihood-based approach. Bioinformatics 31(5):770-772.",
    popularity: 66,
  },
  {
    id: "pastml",
    name: "PastML",
    dataTypes: ["DNA", "RNA", "Proteins"],
    category: "Phylogenetics",
    summary: "Works out what the ancestors on a tree most likely were.",
    description:
      "PastML takes a tree and one trait measured at its tips, such as the country a strain was sampled in or a resistance it carries, and infers the most likely value of that trait at every internal node. It fits a model of change along the branches, so a long branch is allowed more change than a short one, and it can leave a node undecided rather than force a single answer. Give the tree as the sample and the table of tip values as the extra input; its second column is the trait.",
    inputs: ["newick"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Table of the trait at each tip", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda pastml",
      docker: "docker pull quay.io/biocontainers/pastml:<tag>",
      source: "https://github.com/evolbioinfo/pastml",
    },
    command:
      "COLUMN=$(head -1 {ref} | cut -f2) && pastml --tree {in} --data {ref} --columns \"$COLUMN\" --prediction_method MPPA --model F81 --work_dir pastml_work -o pastml_states.tab && cp pastml_states.tab {out}",
    license: "GPL-3.0-or-later",
    language: "Python",
    homepage: "https://pastml.pasteur.fr/",
    citation: "Ishikawa S.A. et al. (2019) A fast likelihood method to reconstruct and visualize ancestral scenarios. Molecular Biology and Evolution 36(9):2069-2085.",
    popularity: 68,
  },
  {
    id: "kwip",
    name: "kWIP",
    dataTypes: ["DNA", "RNA", "Metagenomics"],
    category: "Comparative genomics",
    summary: "Measures how alike samples are from their reads alone, with no assembly or reference.",
    description:
      "kWIP counts the short words of each sample's reads and compares the sketches, weighing each word by how informative it is: words found in every sample or in only one count for little, words that separate the samples count for much. The result is a distance between every pair, which a tree or a clustering step can read. Nothing is assembled and no reference is needed, so it suits a first look at samples whose relationships are unknown. Each sample's sketch takes a little under a gigabyte of memory.",
    inputs: ["fastq"],
    outputs: ["distance-matrix"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda kwip khmer",
      docker: "docker pull quay.io/biocontainers/kwip:<tag>",
      source: "https://github.com/kdmurray91/kwip",
    },
    settings: [{ setting: KMER, text: "{value}" }],
    command:
      "rm -rf kwip_ct && mkdir kwip_ct && while IFS=$'\\t' read -r name condition file; do zcat -f \"$file\" > kwip_reads.fq && load-into-counting.py -k {set.kmer} -N 4 -x 2e8 \"kwip_ct/$name.ct\" kwip_reads.fq; done < <(tail -n +2 {in}) && rm -f kwip_reads.fq && kwip -t {threads} -d kwip_distances.tsv kwip_ct/*.ct && awk -F'\\t' 'BEGIN { OFS = \";\" } { $1 = $1; print }' kwip_distances.tsv > {out}",
    license: "GNU General Public License version 3",
    language: "C++",
    homepage: "https://github.com/kdmurray91/kwip",
    citation: "Murray K.D. et al. (2017) kWIP: the k-mer weighted inner product, a de novo estimator of genetic similarity. PLoS Computational Biology 13(9):e1005727.",
    popularity: 48,
  },
  {
    id: "scoary",
    name: "Scoary",
    dataTypes: ["DNA"],
    category: "Comparative genomics",
    summary: "Finds which genes of a pan-genome go with a trait of the strains.",
    description:
      "Scoary takes the table saying which strains carry which genes, and a trait measured on the same strains, and ranks the genes by how strongly the two go together. It corrects for testing thousands of genes at once, so a gene that stands out only because many were tried does not pass. Give the presence table as the sample, as a pan-genome step writes it, and the table of traits as the extra input: its first column names the strains and the others hold a 1 or a 0 per trait. An association is not a cause; the genes it ranks first are the ones worth looking at.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Table of traits of each strain", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda scoary \"setuptools<81\"",
      docker: "docker pull quay.io/biocontainers/scoary:<tag>",
      source: "https://github.com/AdmiralenOla/Scoary",
    },
    command:
      "python3 run_scoary.py {in} {ref} {out}",
    script: { name: "run_scoary.py", code: `
# Scoary wants the comma-separated table Roary writes; the builder passes the simpler
# presence table (one line per gene, one column per strain, 1 or 0). This turns that table
# and the table of traits into the two files Scoary reads, runs it, and writes its ranking.
import csv
import os
import subprocess
import sys

presence, traits, output = sys.argv[1:4]
with open(presence, newline="") as handle:
    rows = list(csv.reader(handle, delimiter="\\t"))
strains = [c for c in rows[0][1:] if c != ""]
HEAD = ["Gene", "Non-unique Gene name", "Annotation", "No. isolates", "No. sequences",
        "Avg sequences per isolate", "Genome Fragment", "Order within Fragment",
        "Accessory Fragment", "Accessory Order with Fragment", "QC", "Min group size nuc",
        "Max group size nuc", "Avg group size nuc"]
with open("scoary_genes.csv", "w", newline="") as handle:
    out = csv.writer(handle, quoting=csv.QUOTE_ALL)
    out.writerow(HEAD + strains)
    for row in rows[1:]:
        present = [c.strip() not in ("", "0") for c in row[1:1 + len(strains)]]
        count = str(sum(present))
        out.writerow([row[0], "", "", count, count, "1"] + [""] * 8
                     + ["%s_%s" % (row[0], s) if p else "" for s, p in zip(strains, present)])
with open(traits, newline="") as handle:
    sniff = handle.read(4096)
    handle.seek(0)
    delimiter = "\\t" if sniff.count("\\t") >= sniff.count(",") else ","
    trait_rows = list(csv.reader(handle, delimiter=delimiter))
with open("scoary_traits.csv", "w", newline="") as handle:
    csv.writer(handle).writerows(trait_rows)
os.makedirs("scoary_out", exist_ok=True)
subprocess.run(["scoary", "-g", "scoary_genes.csv", "-t", "scoary_traits.csv",
                "-o", "scoary_out", "--no-time"], check=True)
names = trait_rows[0][1:]
with open(output, "w") as handle:
    handle.write("trait\\tgene\\tnaive_p\\tbonferroni_p\\tbenjamini_hochberg_p"
                 "\\tpresent_in_positive\\tpresent_in_negative\\n")
    for name in names:
        path = os.path.join("scoary_out", "%s.results.csv" % name)
        if not os.path.exists(path):
            continue
        for hit in csv.DictReader(open(path, newline="")):
            handle.write("\\t".join([name, hit["Gene"], hit["Naive_p"], hit["Bonferroni_p"],
                                    hit["Benjamini_H_p"], hit["Number_pos_present_in"],
                                    hit["Number_neg_present_in"]]) + "\\n")
print("traits:", len(names), "strains:", len(strains), file=sys.stderr)
` },
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://github.com/AdmiralenOla/Scoary",
    citation: "Brynildsrud O. et al. (2016) Rapid scoring of genes in microbial pan-genome-wide association studies with Scoary. Genome Biology 17(1):238.",
    popularity: 70,
  },
  {
    id: "blockbuster",
    name: "blockbuster",
    dataTypes: ["RNA"],
    category: "Small RNA",
    summary: "Groups overlapping small RNA reads into the blocks they pile into.",
    description:
      "blockbuster reads the positions of mapped small RNA reads and groups those that pile at the same place into one cluster, then splits each cluster into the blocks its reads really form. A microRNA locus appears as a cluster of two blocks, the mature strand and its partner, instead of one wide smear. It works on the positions alone, so it needs no annotation and finds loci that are not yet described. Scattered reads near a true locus widen its edges, so read the block boundaries rather than the cluster's.",
    inputs: ["bed"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda blockbuster",
      docker: "docker pull quay.io/biocontainers/blockbuster:<tag>",
      source: "http://hoffmann.bioinf.uni-leipzig.de/LIFE/blockbuster.html",
    },
    settings: [{ setting: MIN_CLUSTER_HEIGHT, text: "{value}" }],
    command:
      "sort -k1,1 -k2,2n {in} > blockbuster_in.bed && blockbuster.x -format 1 -minClusterHeight {set.minClusterHeight} blockbuster_in.bed > blockbuster_out.txt && awk 'BEGIN { OFS = \"\\t\"; print \"cluster\", \"chromosome\", \"start\", \"end\", \"strand\", \"reads\", \"blocks\" } /^>/ { name = substr($1, 2); chrom = $2; start = $3; end = $4; strand = $5; reads = $6; blocks[name] = 0; order[++n] = name; info[name] = chrom OFS start OFS end OFS strand OFS reads; next } { blocks[order[n]]++ } END { for (i = 1; i <= n; i++) print order[i], info[order[i]], blocks[order[i]] }' blockbuster_out.txt > {out}",
    license: "The 3-Clause BSD License",
    language: "C",
    homepage: "http://hoffmann.bioinf.uni-leipzig.de/LIFE/blockbuster.html",
    citation: "Langenberger D. et al. (2009) Evidence for human microRNA-offset RNAs in small RNA sequencing data. Bioinformatics 25(18):2298-2301.",
    popularity: 59,
  },
  {
    id: "indexcov",
    name: "Indexcov",
    dataTypes: ["DNA", "RNA"],
    category: "Quality control",
    summary: "Estimates coverage along the genome from the alignment index alone, in seconds.",
    description:
      "Indexcov reads only the index of an alignment file, not the alignments, and from the number of records in each chunk it estimates the coverage of every 16-kilobase window of the genome. A whole genome takes seconds instead of the minutes a depth scan needs. The values are scaled so that a typical window is 1, which makes a large deletion or a duplication plain to see, and the file it writes can be loaded in a genome browser. It is a check on the shape of the coverage, not a measure of depth in reads.",
    inputs: ["bam"],
    outputs: ["bed"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda goleft samtools",
      docker: "docker pull quay.io/biocontainers/goleft:<tag>",
      source: "https://github.com/brentp/goleft",
    },
    command:
      "cp {in} indexcov_in.bam && samtools index -@ {threads} indexcov_in.bam && rm -rf indexcov_out && goleft indexcov -d indexcov_out --excludepatt '^$' --sex '' indexcov_in.bam && zcat indexcov_out/*-indexcov.bed.gz > {out} && rm -f indexcov_in.bam indexcov_in.bam.bai",
    license: "MIT",
    language: "Go",
    homepage: "https://github.com/brentp/goleft/tree/master/indexcov#indexcov",
    citation: "Pedersen B.S. et al. (2017) Indexcov: fast coverage quality control for whole-genome sequencing. GigaScience 6(11):gix090.",
    popularity: 55,
  },
  {
    id: "expansionhunter",
    name: "ExpansionHunter",
    dataTypes: ["DNA"],
    category: "Genotyping",
    summary: "Counts how many times a short motif repeats at a named locus.",
    description:
      "Many diseases come from a short motif repeated too many times, and an ordinary variant caller cannot count those repeats: the repeat is longer than a read. ExpansionHunter builds a small graph of the locus, places every read on it, including reads that lie entirely inside the repeat, and reports the number of units on each copy of the chromosome with the interval it is confident in. It only looks at the loci listed in the catalogue you give it as the second extra input.",
    inputs: ["bam"],
    outputs: ["tsv"],
    reportOnly: true,
    extraInputs: [{ label: "Reference genome the reads were aligned to", formats: ["fasta"] }, { label: "Catalogue of the repeat loci", formats: ["repeat-catalog"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda \"expansionhunter<=5.0.0\" samtools",
      docker: "docker pull quay.io/biocontainers/expansionhunter:<tag>",
      source: "https://github.com/Illumina/ExpansionHunter",
    },
    settings: [{ setting: SAMPLE_SEX, text: "{value}" }],
    command:
      "cp {in} eh_input.bam && samtools index -@ {threads} eh_input.bam && ExpansionHunter --reads eh_input.bam --reference {ref} --variant-catalog {annot} --output-prefix expansionhunter --sex {set.sampleSex} && python3 read_expansionhunter.py expansionhunter.json > {out} && rm -f eh_input.bam eh_input.bam.bai",
    script: { name: "read_expansionhunter.py", code: `
# Turns the JSON ExpansionHunter writes into one line per locus.
# The genotype is the number of repeat units on each of the two copies, with the
# interval the tool is confident in, and the counts of the reads behind it.
import json
import sys

with open(sys.argv[1]) as handle:
    report = json.load(handle)
print("\\t".join(["locus", "reference_region", "unit", "genotype", "confidence_interval",
                 "spanning_reads", "flanking_reads", "in_repeat_reads"]))
for locus_id, locus in sorted(report.get("LocusResults", {}).items()):
    for variant in locus.get("Variants", {}).values():
        print("\\t".join([
            locus_id,
            variant.get("ReferenceRegion", ""),
            variant.get("RepeatUnit", ""),
            str(variant.get("Genotype", "")),
            str(variant.get("GenotypeConfidenceInterval", "")),
            str(variant.get("CountsOfSpanningReads", "")),
            str(variant.get("CountsOfFlankingReads", "")),
            str(variant.get("CountsOfInrepeatReads", "")),
        ]))
` },
    license: "Apache-2.0 up to version 5.0.0; current code: PolyForm Strict 1.0.0 (non-commercial use only)",
    language: "C++",
    homepage: "https://github.com/Illumina/ExpansionHunter/",
    citation: "Dolzhenko E. et al. (2019) ExpansionHunter: a sequence-graph-based tool to analyze variation in short tandem repeat regions. Bioinformatics 35(22):4754-4756.",
    popularity: 73,
  },
  {
    id: "glimpse2",
    name: "GLIMPSE2",
    dataTypes: ["DNA"],
    category: "Genotyping",
    summary: "Fills in the genotypes of a genome read at very low depth.",
    description:
      "Sequencing a genome at half a fold costs little but leaves most positions unseen. GLIMPSE2 takes the genotype likelihoods such a run gives and a panel of already known haplotypes, and works out which stretches of which panel haplotypes the sample most likely carries. From those it writes a genotype at every site of the panel, each with a dosage saying how sure it is. Give the panel as the extra input; the result is only as good as the panel's fit to the sample's ancestry.",
    inputs: ["vcf"],
    outputs: ["vcf"],
    extraInputs: [{ label: "Panel of known haplotypes", formats: ["vcf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda glimpse-bio bcftools",
      docker: "docker pull quay.io/biocontainers/glimpse-bio:<tag>",
      source: "https://github.com/odelaneau/GLIMPSE",
    },
    command:
      "bcftools view -Oz -o glimpse_target.vcf.gz {in} && bcftools index -f glimpse_target.vcf.gz && bcftools +fill-tags {ref} -Oz -o glimpse_panel.vcf.gz -- -t AN,AC && bcftools index -f glimpse_panel.vcf.gz && rm -f glimpse_chromosomes.txt && for CHROM in $(bcftools index -s glimpse_panel.vcf.gz | cut -f1); do GLIMPSE2_chunk --input glimpse_panel.vcf.gz --region \"$CHROM\" --output glimpse_chunks.txt --sequential && rm -f glimpse_pieces.txt && while IFS=$'\\t' read -r id chrom input_region output_region rest; do GLIMPSE2_phase --input-gl glimpse_target.vcf.gz --reference glimpse_panel.vcf.gz --input-region \"$input_region\" --output-region \"$output_region\" --output \"glimpse_${CHROM}_$id.bcf\" --threads {threads} && bcftools index -f \"glimpse_${CHROM}_$id.bcf\" && echo \"glimpse_${CHROM}_$id.bcf\" >> glimpse_pieces.txt; done < glimpse_chunks.txt && GLIMPSE2_ligate --input glimpse_pieces.txt --output \"glimpse_$CHROM.bcf\" && echo \"glimpse_$CHROM.bcf\" >> glimpse_chromosomes.txt; done && bcftools concat -f glimpse_chromosomes.txt -Ov -o {out}",
    license: "MIT",
    language: "C++",
    homepage: "https://odelaneau.github.io/GLIMPSE/",
    citation: "Rubinacci S. et al. (2023) Imputation of low-coverage sequencing data from 150,119 UK Biobank genomes. Nature Genetics 55(7):1088-1090.",
    popularity: 70,
  },
  {
    id: "smcpp",
    name: "SMC++",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Reads the size history of a population from a handful of genomes.",
    description:
      "SMC++ looks at how far apart the differences lie along a chromosome and works backwards to the number of ancestors the population had at each time in its past. Unlike the older methods it uses tens of unphased genomes rather than one phased genome, which brings in more recent history. The last few hundred generations stay uncertain all the same. Give it one file holding the variants of several genomes of the same population. Every position absent from the file is taken as identical to the reference, so regions that could not be read should be masked for a real study. The curve it returns is in generations, so multiply by the generation time to read it in years.",
    inputs: ["vcf"],
    outputs: ["tsv"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda smcpp bcftools \"setuptools<81\"",
      docker: "docker pull quay.io/biocontainers/smcpp:<tag>",
      source: "https://github.com/popgenmethods/smcpp",
    },
    settings: [{ setting: MUTATION_RATE, text: "{value}" }],
    command:
      "bcftools view -Oz -o smc_input.vcf.gz {in} && bcftools index -t -f smc_input.vcf.gz && GENOMES=$(bcftools query -l smc_input.vcf.gz | paste -sd, -) && rm -rf smc_data && mkdir smc_data && for CHROM in $(bcftools index -s smc_input.vcf.gz | cut -f1); do smc++ vcf2smc smc_input.vcf.gz \"smc_data/$CHROM.smc.gz\" \"$CHROM\" \"pop:$GENOMES\"; done && smc++ estimate -o smc_out --cores {threads} {set.mutationRate}e-9 smc_data/*.smc.gz && smc++ plot smc_curve.pdf smc_out/model.final.json -c && awk -F, 'BEGIN { OFS = \"\\t\"; print \"generations_ago\", \"effective_population_size\" } NR > 1 { printf \"%.0f\\t%.0f\\n\", $2, $3 }' smc_curve.csv > {out}",
    license: "GPL-3.0-or-later",
    language: "Python",
    homepage: "https://github.com/popgenmethods/smcpp",
    citation: "Terhorst J. et al. (2017) Robust and scalable inference of population history from hundreds of unphased whole genomes. Nature Genetics 49(2):303-309.",
    popularity: 71,
  },
  {
    id: "links",
    name: "LINKS",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Joins contigs into scaffolds using long reads, without aligning them.",
    description:
      "LINKS takes pairs of short words a fixed distance apart out of each long read and looks for them at the ends of the contigs. When enough pairs tie two contig ends together it joins them, in the orientation the reads support. Nothing is aligned, so it runs in minutes on a bacterial genome. Give the contigs as the sample and the long reads as the extra input; it looks at four distances at once, from 2 to 12 kb, so a gap much longer than that stays open. Repeated regions can cause a wrong join, so check the scaffolds against the reads or a close relative.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    extraInputs: [{ label: "Long reads", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda links",
      docker: "docker pull quay.io/biocontainers/links:<tag>",
      source: "https://github.com/bcgsc/LINKS",
    },
    command:
      "cp {in} links_contigs.fa && cp {ref} links_reads.fa && echo \"$PWD/links_reads.fa\" > links_reads.fof && LINKS -f links_contigs.fa -s links_reads.fof -d 2000,4000,8000,12000 -k 20 -t 10,5 -j {threads} -l 5 -a 0.3 -b links_out && cp links_out.scaffolds.fa {out}",
    license: "GPL-3.0",
    language: "Perl",
    homepage: "https://github.com/bcgsc/LINKS",
    citation: "Warren R.L. et al. (2015) LINKS: scalable, alignment-free scaffolding of draft genomes with long reads. GigaScience 4:35.",
    popularity: 67,
  },
  {
    id: "arcs",
    name: "ARCS",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Joins contigs into scaffolds using the barcodes of linked reads.",
    description:
      "Linked reads carry the barcode of the long molecule they came from, so two contigs whose ends share many barcodes probably sat on the same molecule and belong next to each other. ARCS counts those shared barcodes and builds a graph of the contigs from them, then hands the graph to LINKS to lay out the scaffolds. The step uses the k-mer mode, which reads the barcoded reads directly and needs no alignment. Give the contigs as the sample and the linked reads as the extra input.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    extraInputs: [{ label: "Linked reads with their barcodes", formats: ["linked-reads", "fastq"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda arcs links make",
      docker: "docker pull quay.io/biocontainers/arcs:<tag>",
      source: "https://github.com/bcgsc/arcs",
    },
    command:
      "cp {in} arcs_draft.fasta && zcat -f {ref} | gzip -c > arcs_reads.fq.gz && rm -f arcs_draft_*.scaffolds.fa && arcs-make arks draft=arcs_draft reads=arcs_reads t={threads} j=0.55 k_arks=30 c=3 l=3 && cp arcs_draft_*.scaffolds.fa {out}",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://github.com/bcgsc/ARCS/",
    citation: "Yeo S. et al. (2018) ARCS: scaffolding genome drafts with linked reads. Bioinformatics 34(5):725-731.",
    popularity: 66,
  },
  {
    id: "binsanity",
    name: "BinSanity",
    dataTypes: ["Metagenomics"],
    category: "Clustering",
    summary: "Groups the contigs of a metagenome into genomes using their coverage.",
    description:
      "Contigs that belong to the same organism rise and fall together from sample to sample, because they are present in the same number of copies. BinSanity clusters contigs on that coverage alone, with a method that does not need to be told how many genomes to expect. Give the contigs as the sample and a table of their coverage as the extra input, one column per sample. How strongly it lumps is a setting: raise it when one genome comes out in several bins, lower it when two organisms end up together.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    lists: "bins",
    extraInputs: [{ label: "Coverage of each contig, one column per sample", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda binsanity",
      docker: "docker pull quay.io/biocontainers/binsanity:<tag>",
      source: "https://github.com/edgraham/BinSanity",
    },
    settings: [{ setting: BIN_PREFERENCE, text: "{value}" }],
    command:
      "rm -rf binsanity_in binsanity_out && mkdir binsanity_in && cp {in} binsanity_in/contigs.fa && tail -n +2 {ref} > binsanity_coverage.txt && Binsanity -f binsanity_in -l contigs.fa -c binsanity_coverage.txt -p -{set.binPreference} -o binsanity_out && awk 'BEGIN { OFS = \"\\t\"; print \"contig\", \"bin\" } FNR == 1 { name = FILENAME; sub(/.*\\//, \"\", name); sub(/\\.fna$/, \"\", name) } /^>/ { print substr($1, 2), name }' binsanity_out/*.fna > {out}",
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://github.com/edgraham/BinSanity",
    citation: "Graham E.D. et al. (2017) BinSanity: unsupervised clustering of environmental microbial assemblies using coverage and affinity propagation. PeerJ 5:e3035.",
    popularity: 64,
  },
  {
    id: "lrgapcloser",
    name: "LR_Gapcloser",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Fills the gaps of a scaffold with the long reads that cross them.",
    description:
      "A scaffold holds stretches of N where the assembler knew two contigs were linked but not what lay between. LR_Gapcloser aligns long reads across each gap, picks the reads whose ends sit cleanly on both sides, and writes the piece they carry into the gap. The filled sequence comes from the reads themselves, so it inherits their errors, and it may also rewrite a few hundred bases beside the gap: polish the assembly afterwards with short reads if you need per-base accuracy. Give the scaffold as the sample and the long reads as the extra input.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    extraInputs: [{ label: "Long reads", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda lr_gapcloser",
      docker: "docker pull quay.io/biocontainers/lr_gapcloser:<tag>",
      source: "https://github.com/CAFS-bioinformatics/LR_Gapcloser",
    },
    settings: [{ setting: LONG_READ_PLATFORM, text: "{value}" }],
    command:
      "cp {in} lrgapcloser_scaffold.fa && cp {ref} lrgapcloser_reads.fa && rm -rf lrgapcloser_out && bash \"$(command -v LR_Gapcloser.sh)\" -i lrgapcloser_scaffold.fa -l lrgapcloser_reads.fa -s {set.longReadPlatform} -t {threads} -r 2 -o lrgapcloser_out && cp \"$(ls -d lrgapcloser_out/iteration-*/gapclosed.fasta | tail -1)\" {out}",
    license: "GPL-3.0-or-later",
    language: "Perl",
    homepage: "https://github.com/CAFS-bioinformatics/LR_Gapcloser",
    citation: "Xu G.C. et al. (2019) LR_Gapcloser: a tiling path-based gap closer that uses long reads to complete genome assembly. GigaScience 8(1):giy157.",
    popularity: 62,
  },
  {
    id: "tassel",
    name: "TASSEL",
    dataTypes: ["DNA"],
    category: "Genetic mapping",
    summary: "Tests every marker of a population against a measured trait.",
    description:
      "TASSEL runs an association study: for each marker it fits a model of the trait against the genotypes and reports how unlikely the fit would be by chance and how much of the trait's variation the marker explains. The step uses the general linear model, which suits a population with little structure; with structure, add the principal components or a kinship matrix as covariates before trusting the ranking. Give the variants as the sample and a table of the traits as the extra input, its first column naming the samples. Thousands of markers are tested at once, so judge a marker against a corrected threshold, not against 0.05.",
    inputs: ["vcf"],
    outputs: ["tsv"],
    reportOnly: true,
    extraInputs: [{ label: "Table of the traits of each sample", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda tassel",
      docker: "docker pull quay.io/biocontainers/tassel:<tag>",
      source: "https://www.maizegenetics.net/tassel",
    },
    command:
      "python3 write_tassel_phenotype.py {annot} tassel_phenotype.txt && run_pipeline.pl -Xmx6g -fork1 -vcf {in} -fork2 -importGuess tassel_phenotype.txt -combine3 -input1 -input2 -intersect -glm -export tassel_glm -runfork1 -runfork2 && cp tassel_glm1.txt {out}",
    script: { name: "write_tassel_phenotype.py", code: `
# TASSEL reads a phenotype file with two header lines of its own; the builder passes a plain
# table whose first column names the samples and whose other columns hold one trait each.
import csv
import sys

source, output = sys.argv[1:3]
with open(source, newline="") as handle:
    sniff = handle.read(4096)
    handle.seek(0)
    delimiter = "\\t" if sniff.count("\\t") >= sniff.count(",") else ","
    rows = list(csv.reader(handle, delimiter=delimiter))
header, body = rows[0], [r for r in rows[1:] if r and r[0].strip()]
traits = header[1:]
with open(output, "w") as handle:
    handle.write("<Phenotype>\\n")
    handle.write("taxa\\t" + "\\t".join("data" for _ in traits) + "\\n")
    handle.write("Taxa\\t" + "\\t".join(traits) + "\\n")
    for row in body:
        handle.write("\\t".join([row[0]] + [c if c.strip() else "NaN" for c in row[1:]]) + "\\n")
print("samples:", len(body), "traits:", len(traits), file=sys.stderr)
` },
    license: "LGPL V2.1",
    language: "Java",
    homepage: "http://www.maizegenetics.net/tassel",
    citation: "Bradbury P.J. et al. (2007) TASSEL: software for association mapping of complex traits in diverse samples. Bioinformatics 23(19):2633-2635.",
    popularity: 78,
  },
  {
    id: "mmvec",
    name: "mmvec",
    dataTypes: ["Metagenomics"],
    category: "Functional analysis",
    summary: "Finds which microbes go with which metabolites across many samples.",
    description:
      "Microbes and metabolites measured on the same samples are both compositional, so a plain correlation between them invents relationships that are not there. mmvec instead learns, from the samples, how much each microbe raises the chance of seeing each metabolite, and ranks every pair by that. Give the microbe table as the sample and the metabolite table as the extra input, one line per feature and one column per sample, with the same sample names in both. It needs tens of samples at the very least, and the ranking is a lead to test, not a proof that one makes the other.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    reportOnly: true,
    extraInputs: [{ label: "Metabolite table, one column per sample", formats: ["tsv", "expression-matrix"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda mmvec",
      docker: "docker pull quay.io/biocontainers/mmvec:<tag>",
      source: "https://github.com/biocore/mmvec",
    },
    settings: [{ setting: MMVEC_EPOCHS, text: "{value}" }],
    command:
      "python3 run_mmvec.py {in} {ref} {out} {set.mmvecEpochs}",
    script: { name: "run_mmvec.py", code: `
# mmvec reads two BIOM tables; the builder passes two plain tables, one line per feature and
# one column per sample. This writes the BIOM files, trains the model, and returns the
# strength of every microbe-metabolite pair, strongest first.
import subprocess
import sys

import biom
import h5py
import numpy as np
import pandas as pd

microbes, metabolites, output, epochs = sys.argv[1:5]


def read_table(path):
    frame = pd.read_csv(path, sep="\\t", index_col=0)
    return frame.loc[:, ~frame.columns.str.startswith("#")]


microbe_frame = read_table(microbes)
metabolite_frame = read_table(metabolites)
shared = [s for s in microbe_frame.columns if s in metabolite_frame.columns]
if len(shared) < 10:
    sys.exit("The two tables share only %d samples; mmvec needs tens of them." % len(shared))
microbe_frame = microbe_frame[shared]
metabolite_frame = metabolite_frame[shared]
for frame, name in ((microbe_frame, "mmvec_microbes.biom"), (metabolite_frame, "mmvec_metabolites.biom")):
    table = biom.Table(frame.values, list(frame.index), list(frame.columns))
    with h5py.File(name, "w") as handle:
        table.to_hdf5(handle, "pipeomics")
held = max(10, len(shared) // 10)
pd.DataFrame({"#SampleID": shared,
              "set": ["Train"] * (len(shared) - held) + ["Test"] * held}
             ).set_index("#SampleID").to_csv("mmvec_metadata.tsv", sep="\\t")
subprocess.run(["mmvec", "paired-omics",
                "--microbe-file", "mmvec_microbes.biom",
                "--metabolite-file", "mmvec_metabolites.biom",
                "--metadata-file", "mmvec_metadata.tsv",
                "--training-column", "set",
                "--epochs", str(int(epochs)),
                "--latent-dim", "3",
                "--learning-rate", "1e-3",
                "--summary-dir", "mmvec_summary",
                "--ranks-file", "mmvec_ranks.tsv"], check=True)
ranks = pd.read_csv("mmvec_ranks.tsv", sep="\\t", index_col=0)
pairs = ranks.stack().reset_index()
pairs.columns = ["metabolite", "microbe", "score"]
pairs = pairs[["microbe", "metabolite", "score"]].sort_values("score", ascending=False)
pairs.to_csv(output, sep="\\t", index=False, float_format="%.4f")
print("pairs:", len(pairs), "samples:", len(shared), file=sys.stderr)
` },
    license: "BSD-3-Clause",
    language: "Python",
    homepage: "https://github.com/biocore/mmvec",
    citation: "Morton J.T. et al. (2019) Learning representations of microbe-metabolite interactions. Nature Methods 16(12):1306-1314.",
    popularity: 65,
  },
  {
    id: "platon",
    name: "Platon",
    dataTypes: ["DNA"],
    category: "Annotation",
    summary: "Tells the plasmid contigs of a draft assembly from the chromosomal ones.",
    description:
      "A short-read assembly of a bacterium mixes the chromosome and its plasmids in one pile of contigs, and plasmids are where resistance and virulence genes usually travel. Platon scores each contig by how often its proteins are found on plasmids rather than on chromosomes, then checks the contigs it is unsure about for the marks of a plasmid: a replication or mobilisation gene, an origin of transfer, a circular shape. It writes the plasmid contigs on their own and a table describing every contig. Its database is downloaded once, and takes about three gigabytes.",
    inputs: ["fasta"],
    outputs: ["fasta", "tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda platon",
      docker: "docker pull quay.io/biocontainers/platon:<tag>",
      source: "https://github.com/oschwengers/platon",
    },
    prepare: "get_database platon platon_db download https://zenodo.org/records/4066768/files/db.tar.gz",
    command:
      "rm -rf platon_out && platon --db {shared}platon_db/db --threads {threads} --prefix platon --output platon_out {in} && cp platon_out/platon.plasmid.fasta plasmid_contigs.fasta && cp platon_out/platon.tsv platon_table.tsv",
    outputFiles: { fasta: "plasmid_contigs.fasta", tsv: "platon_table.tsv" },
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://github.com/oschwengers/platon",
    citation: "Schwengers O. et al. (2020) Platon: identification and characterization of bacterial plasmid contigs in short-read draft assemblies exploiting protein sequence-based replicon distribution scores. Microbial Genomics 6(10):mgen000398.",
    popularity: 63,
  },
  {
    id: "ray",
    name: "Ray",
    dataTypes: ["DNA", "Metagenomics"],
    category: "Genome assembly",
    summary: "Assembles short reads with several processes working together.",
    description:
      "Ray spreads the k-mers of the reads over several processes that talk to each other through MPI, so one assembly can use many cores, or many machines. The step uses words of 31 bases and one process per thread. It writes scaffolds, and the folder ray_out keeps the contigs and the statistics.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    pairsOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda ray",
      docker: "docker pull quay.io/biocontainers/ray:<tag>",
      source: "https://github.com/sebhtml/ray",
    },
    command:
      "rm -rf ray_out && zcat -f {in1} > ray_1.fastq && zcat -f {in2} > ray_2.fastq && OMPI_MCA_plm_rsh_agent=sh mpiexec --allow-run-as-root --oversubscribe -n {threads} Ray -k 31 -p ray_1.fastq ray_2.fastq -o ray_out && cp ray_out/Scaffolds.fasta {out} && rm -f ray_1.fastq ray_2.fastq",
    pairedCommand:
      "rm -rf ray_out && zcat -f {in1} > ray_1.fastq && zcat -f {in2} > ray_2.fastq && OMPI_MCA_plm_rsh_agent=sh mpiexec --allow-run-as-root --oversubscribe -n {threads} Ray -k 31 -p ray_1.fastq ray_2.fastq -o ray_out && cp ray_out/Scaffolds.fasta {out} && rm -f ray_1.fastq ray_2.fastq",
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "http://denovoassembler.sourceforge.net",
    citation: "Boisvert S. et al. (2010) Ray: Simultaneous Assembly of Reads from a Mix of High-Throughput Sequencing Technologies. Journal of Computational Biology 17(11):1519-1533.",
    popularity: 463,
  },
  {
    id: "ssake",
    name: "SSAKE",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Assembles short reads by extending them base by base.",
    description:
      "SSAKE takes a read, looks for the reads that overlap its end, and extends it one base at a time for as long as they agree. It has no word length to choose, and suits small genomes such as viruses, plasmids or a captured region. Trim the reads first, and give the length of your fragments, which it uses to join the contigs.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    pairsOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda ssake",
      docker: "docker pull quay.io/biocontainers/ssake:<tag>",
      source: "https://github.com/bcgsc/SSAKE",
    },
    settings: [{ setting: FRAGMENT_LENGTH, text: "{value}" }],
    command:
      "paste -d: <(zcat -f {in1} | awk 'NR % 4 == 2') <(zcat -f {in2} | awk 'NR % 4 == 2') | awk '{ print \">pair\" NR \":{set.fragment}\"; print }' > ssake_pairs.fa && SSAKE -f ssake_pairs.fa -w 5 -p 1 -b ssake_out && cp ssake_out_scaffolds.fa {out} && rm -f ssake_pairs.fa",
    pairedCommand:
      "paste -d: <(zcat -f {in1} | awk 'NR % 4 == 2') <(zcat -f {in2} | awk 'NR % 4 == 2') | awk '{ print \">pair\" NR \":{set.fragment}\"; print }' > ssake_pairs.fa && SSAKE -f ssake_pairs.fa -w 5 -p 1 -b ssake_out && cp ssake_out_scaffolds.fa {out} && rm -f ssake_pairs.fa",
    license: "GPL-2.0",
    language: "Perl",
    homepage: "http://www.bcgsc.ca/platform/bioinfo/software/ssake",
    citation: "Warren R.L. et al. (2007) Assembling millions of short DNA sequences using SSAKE. Bioinformatics 23(4):500-501.",
    popularity: 0,
  },
  {
    id: "hapog",
    name: "Hapo-G",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Corrects an assembly with accurate reads, one haplotype at a time.",
    description:
      "Hapo-G aligns accurate reads to an assembly and corrects the bases they disagree with. On a genome with two copies it follows the reads of one copy at a time, so that it does not mix the two in one sequence. Give it the assembly and paired short reads of the same sample. Contigs it did not change are kept in the result.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    pairsOnly: true,
    extraInputs: [{ label: "Assembly to correct", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda \"hapog>=1.3.8\"",
      docker: "docker pull quay.io/biocontainers/hapog:<tag>",
      source: "https://github.com/institut-de-genomique/HAPO-G",
    },
    command:
      "rm -rf hapog_out && hapog --genome {ref} --pe1 {in1} --pe2 {in2} -o hapog_out -t {threads} -u --samtools-mem 1G && cp hapog_out/hapog_results/hapog.fasta {out}",
    pairedCommand:
      "rm -rf hapog_out && hapog --genome {ref} --pe1 {in1} --pe2 {in2} -o hapog_out -t {threads} -u --samtools-mem 1G && cp hapog_out/hapog_results/hapog.fasta {out}",
    license: "CECILL-2.1",
    language: "C, Python",
    homepage: "https://github.com/institut-de-genomique/HAPO-G",
    citation: "Aury J.-M. & Istace B. (2021) Hapo-G, haplotype-aware polishing of genome assemblies with accurate reads. NAR Genomics and Bioinformatics 3(2):lqab034.",
    popularity: 38,
  },
  {
    id: "nextpolish",
    name: "NextPolish",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Corrects the bases of a long-read assembly with short reads.",
    description:
      "NextPolish aligns short reads to an assembly and corrects wrong, missing and extra bases, in two passes of two methods each. It is made for assemblies of long reads, which keep small errors that short reads can settle. Give it the assembly and paired short reads of the same sample.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    pairsOnly: true,
    extraInputs: [{ label: "Assembly to correct", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda nextpolish \"python<3.12\"",
      docker: "docker pull quay.io/biocontainers/nextpolish:<tag>",
      source: "https://github.com/Nextomics/NextPolish",
    },
    command:
      "rm -rf nextpolish_out && realpath {in1} {in2} > nextpolish_reads.txt && printf '[General]\\njob_type = local\\ntask = best\\nrewrite = yes\\nparallel_jobs = 1\\nmultithread_jobs = %s\\ngenome = %s\\ngenome_size = auto\\nworkdir = ./nextpolish_out\\npolish_options = -p {multithread_jobs}\\n[sgs_option]\\nsgs_fofn = ./nextpolish_reads.txt\\nsgs_options = -max_depth 100 -bwa\\n' {threads} \"$(realpath {ref})\" > nextpolish.cfg && nextPolish nextpolish.cfg && cp nextpolish_out/genome.nextpolish.fasta {out}",
    pairedCommand:
      "rm -rf nextpolish_out && realpath {in1} {in2} > nextpolish_reads.txt && printf '[General]\\njob_type = local\\ntask = best\\nrewrite = yes\\nparallel_jobs = 1\\nmultithread_jobs = %s\\ngenome = %s\\ngenome_size = auto\\nworkdir = ./nextpolish_out\\npolish_options = -p {multithread_jobs}\\n[sgs_option]\\nsgs_fofn = ./nextpolish_reads.txt\\nsgs_options = -max_depth 100 -bwa\\n' {threads} \"$(realpath {ref})\" > nextpolish.cfg && nextPolish nextpolish.cfg && cp nextpolish_out/genome.nextpolish.fasta {out}",
    license: "GPL-3.0-or-later",
    language: "C, Python",
    homepage: "https://github.com/Nextomics/NextPolish",
    citation: "Hu J. et al. (2020) NextPolish: a fast and efficient genome polishing tool for long-read assembly. Bioinformatics 36(7):2253-2255.",
    popularity: 38,
  },
  {
    id: "salsa",
    name: "SALSA",
    dataTypes: ["DNA"],
    category: "Genome assembly",
    summary: "Orders contigs into chromosomes with Hi-C reads.",
    description:
      "Two pieces of DNA that sit close on a chromosome are joined more often in a Hi-C experiment. SALSA counts those contacts between the ends of the contigs and lays the contigs out in order and direction. Give the Hi-C reads aligned to the assembly, and the same assembly. Reads placed with little confidence are left out. A few joins can be wrong, so look at the contact map before you trust the scaffolds.",
    inputs: ["bam"],
    outputs: ["fasta"],
    extraInputs: [{ label: "Assembly the reads were aligned to", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda salsa2 bedtools",
      docker: "docker pull quay.io/biocontainers/salsa2:<tag>",
      source: "https://github.com/marbl/SALSA",
    },
    settings: [{ setting: HIC_CUT_SITE, text: "{value}" }],
    command:
      "rm -rf salsa_out && bedtools bamtobed -i {in} | awk '$5 >= 10' | LC_ALL=C sort -k4,4 > salsa_reads.bed && awk '/^>/ { if (name != \"\") print name \"\\t\" size; name = substr($1, 2); size = 0; next } { size += length($0) } END { print name \"\\t\" size }' {ref} > salsa_lengths.txt && run_pipeline.py -a {ref} -l salsa_lengths.txt -b salsa_reads.bed -e {set.hicCutSite} -o salsa_out -m no && cp salsa_out/scaffolds_FINAL.fasta {out} && rm -f salsa_reads.bed",
    license: "MIT",
    language: "Python, C++",
    homepage: "https://github.com/machinegun/SALSA",
    citation: "Ghurye J. et al. (2019) Integrating Hi-C links with assembly graphs for chromosome-scale assembly. PLOS Computational Biology 15(8):e1007273.",
    popularity: 37,
  },
  {
    id: "spotyping",
    name: "SpoTyping",
    dataTypes: ["DNA"],
    category: "Genotyping",
    summary: "Reads the spoligotype of a tuberculosis strain from its reads.",
    description:
      "Spoligotyping sorts the strains of Mycobacterium tuberculosis by which of 43 known spacers they carry. SpoTyping looks for those spacers directly in the reads, or in an assembly, and writes the pattern as 43 zeros and ones and as the octal code used in the databases. The step does not query the SITVIT database.",
    inputs: ["fastq", "fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda spotyping",
      docker: "docker pull quay.io/biocontainers/spotyping:<tag>",
      source: "https://github.com/xiaeryu/SpoTyping-v2.0",
    },
    command:
      "SpoTyping.py --noQuery -o spotyping_out {in} && awk 'BEGIN { print \"sample\\tbinary_code\\toctal_code\" } NF { print \"{sample}\\t\" $(NF-1) \"\\t\" $NF }' spotyping_out > {out}",
    commandFrom: {
      fasta: "SpoTyping.py --noQuery --seq -o spotyping_out {in} && awk 'BEGIN { print \"sample\\tbinary_code\\toctal_code\" } NF { print \"{sample}\\t\" $(NF-1) \"\\t\" $NF }' spotyping_out > {out}",
    },
    pairedCommand:
      "SpoTyping.py --noQuery -o spotyping_out {in1} {in2} && awk 'BEGIN { print \"sample\\tbinary_code\\toctal_code\" } NF { print \"{sample}\\t\" $(NF-1) \"\\t\" $NF }' spotyping_out > {out}",
    license: "GPL-3",
    language: "Python",
    homepage: "https://github.com/xiaeryu/SpoTyping-v2.0",
    citation: "Xia E. et al. (2016) SpoTyping: fast and accurate in silico Mycobacterium spoligotyping from sequence reads. Genome Medicine 8(1):19.",
    popularity: 85,
  },
  {
    id: "strainge",
    name: "StrainGE",
    dataTypes: ["Metagenomics"],
    category: "Taxonomic profiling",
    summary: "Finds which known strains are closest to those in a community.",
    description:
      "StrainGE cuts each reference genome and the reads into k-mers, then looks for the reference that explains the sample best, sets its k-mers aside and looks again. It tells apart strains of the same species and can find several at once. Give a FASTA file with one sequence for each reference strain. The column rapct is its estimate of the share of each strain in the reads.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference strains, one sequence each", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda strainge",
      docker: "docker pull quay.io/biocontainers/strainge:<tag>",
      source: "https://github.com/broadinstitute/strainge",
    },
    command:
      "rm -rf strainge_ref strainge_sample.hdf5 && mkdir strainge_ref && awk '/^>/ { close(file); name = substr($1, 2); gsub(/[^A-Za-z0-9._-]/, \"_\", name); file = \"strainge_ref/\" name \".fa\" } { print > file }' {ref} && for genome in strainge_ref/*.fa; do straingst kmerize -k 23 -o \"${genome%.fa}.hdf5\" \"$genome\"; done && straingst createdb -o strainge_db.hdf5 strainge_ref/*.hdf5 && straingst kmerize -k 23 -o strainge_sample.hdf5 {in} && straingst run -O -o strainge_out strainge_db.hdf5 strainge_sample.hdf5 && cp strainge_out.strains.tsv {out}",
    license: "BSD-3-Clause",
    language: "Python",
    homepage: "https://github.com/broadinstitute/strainge",
    citation: "van Dijk L.R. et al. (2022) StrainGE: a toolkit to track and characterize low-abundance strains in complex microbial communities. Genome Biology 23(1):74.",
    popularity: 29,
  },
  {
    id: "spacepharer",
    name: "SpacePHARER",
    dataTypes: ["DNA", "Metagenomics"],
    category: "Similarity search",
    summary: "Finds the phages a bacterium has met, from its CRISPR spacers.",
    description:
      "A bacterium keeps short pieces of the phages it has met between its CRISPR repeats. SpacePHARER compares those spacers with phage genomes at the level of proteins, which still finds a phage after some of its bases have changed. Give the spacers, and a FASTA file of phage genomes. It prints the matches it trusts at a false discovery rate of 5 per cent.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Phage genomes", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda spacepharer",
      docker: "docker pull quay.io/biocontainers/spacepharer:<tag>",
      source: "https://github.com/soedinglab/spacepharer",
    },
    command:
      "rm -rf spacepharer_tmp && spacepharer createsetdb {ref} spacepharer_phages spacepharer_tmp --threads {threads} && spacepharer createsetdb {ref} spacepharer_phages_rev spacepharer_tmp --reverse-fragments 1 --threads {threads} && spacepharer easy-predict {in} spacepharer_phages spacepharer_out.tsv spacepharer_tmp --threads {threads} && awk 'BEGIN { FS = OFS = \"\\t\"; print \"spacer\", \"phage\", \"p_value\", \"spacer_start\", \"spacer_end\", \"phage_start\", \"phage_end\" } /^>/ { print substr($1, 2), $2, $3, $4, $5, $6, $7 }' spacepharer_out.tsv > {out} && rm -rf spacepharer_tmp",
    license: "GPL-3.0",
    language: "C++",
    homepage: "https://spacepharer.soedinglab.org/",
    citation: "Zhang R. et al. (2021) SpacePHARER: sensitive identification of phages from CRISPR spacers in prokaryotic hosts. Bioinformatics 37(19):3364-3366.",
    popularity: 59,
  },
  {
    id: "hifiadapterfilt",
    name: "HiFiAdapterFilt",
    dataTypes: ["DNA"],
    category: "Read processing",
    summary: "Removes the HiFi reads that still hold a PacBio adapter.",
    description:
      "A few PacBio HiFi reads keep the adapter in their middle, and an assembler can then join pieces that do not belong together. HiFiAdapterFilt looks for the PacBio adapters in every read and removes the whole read when it finds one. Use it before assembling HiFi reads. The file hifi_reads.blocklist names the reads that were removed.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda hifiadapterfilt",
      docker: "docker pull quay.io/biocontainers/hifiadapterfilt:<tag>",
      source: "https://github.com/sheinasim/HiFiAdapterFilt",
    },
    command:
      "zcat -f {in} > hifi_reads.fastq && PATH=\"$(dirname \"$(command -v hifiadapterfilt.sh)\")/HiFiAdapterFilt/DB:$PATH\" hifiadapterfilt.sh -p hifi_reads -t {threads} && test -s hifi_reads.stats && gunzip -c hifi_reads.filt.fastq.gz > {out} && rm -f hifi_reads.fastq",
    license: "GPL-3.0-or-later",
    language: "Bash",
    homepage: "https://github.com/sheinasim/HiFiAdapterFilt",
    citation: "Sim S.B. et al. (2022) HiFiAdapterFilt, a memory efficient read processing pipeline, prevents occurrence of adapter sequence in PacBio HiFi reads and their negative impacts on genome assembly. BMC Genomics 23(1):157.",
    popularity: 88,
  },
  {
    id: "tagdust2",
    name: "TagDust2",
    dataTypes: ["DNA", "RNA"],
    category: "Read trimming",
    summary: "Extracts short inserts, such as small RNAs, from reads that run into the adapter.",
    description:
      "TagDust2 describes a read as a series of parts, here the insert and then the adapter, and works out for each read where one ends and the other begins. It keeps the insert alone. Use it only when the inserts are shorter than the reads, as with small RNAs: a read that shows less than about four bases of adapter does not fit the description and is left out, so an ordinary library would lose most of its reads. Those reads are in tagdust_out_un.fq. It reads one file at a time.",
    inputs: ["fastq"],
    outputs: ["fastq"],
    install: {
      conda: "conda install -c conda-forge -c bioconda tagdust2",
      docker: "docker pull quay.io/biocontainers/tagdust2:<tag>",
      source: "https://sourceforge.net/projects/tagdust/",
    },
    settings: [{ setting: FULL_ADAPTER, text: "{value}" }],
    command:
      "zcat -f {in} > tagdust_in.fastq && tagdust -t {threads} -1 R:N -2 P:{set.fullAdapter} tagdust_in.fastq -o tagdust_out && cp tagdust_out.fq {out} && rm -f tagdust_in.fastq",
    license: "GPL-3.0",
    language: "C",
    homepage: "http://tagdust.sourceforge.net/",
    citation: "Lassmann T. (2015) TagDust2: a generic method to extract reads from sequencing data. BMC Bioinformatics 16(1):24.",
    popularity: 32,
  },
  {
    id: "deploid",
    name: "DEploid",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Separates the strains mixed in one malaria infection.",
    description:
      "A person can carry several strains of the malaria parasite at once. DEploid uses the share of reads that carry each allele to work out how many strains there are, the proportion of each, and the sequence of each at the sites tested. The VCF needs the AD field, and a table must give the frequency of each allele in the population, with the columns CHROM, POS and PLAF. Proportions are in the file deploid_out.prop, the last line being the final estimate. A strain below a tenth of the mixture is read less surely.",
    inputs: ["vcf"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Allele frequencies in the population (CHROM, POS, PLAF)", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda deploid",
      docker: "docker pull quay.io/biocontainers/deploid:<tag>",
      source: "https://github.com/DEploid-dev/DEploid",
    },
    settings: [{ setting: STRAIN_COUNT, text: "{value}" }],
    command:
      "zcat -f {in} > deploid_in.vcf && dEploid -vcf deploid_in.vcf -plaf {annot} -noPanel -k {set.strainCount} -seed 1 -o deploid_out && cp deploid_out.hap {out}",
    license: "GPLv3",
    language: "C++",
    homepage: "https://github.com/mcveanlab/DEploid",
    citation: "Zhu S.J. et al. (2018) Deconvolution of multiple infections in Plasmodium falciparum from high throughput sequencing data. Bioinformatics 34(1):9-15.",
    popularity: 48,
  },
  {
    id: "gassst",
    name: "GASSST",
    dataTypes: ["DNA"],
    category: "Read alignment",
    summary: "Aligns short sequences to a genome from end to end.",
    description:
      "GASSST aligns each short sequence over its whole length, with mismatches and gaps, instead of keeping only the part that fits best. The step keeps the alignments that are at least 90 per cent identical, on both strands, and writes them as a BLAST table. It suits primers, probes and short reads given as FASTA. A sequence found in several places can have several lines.",
    inputs: ["fasta"],
    outputs: ["blast-tab"],
    extraInputs: [{ label: "Genome to search", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda gassst",
      docker: "docker pull quay.io/biocontainers/gassst:<tag>",
      source: "http://www.irisa.fr/symbiose/projects/gassst/",
    },
    command:
      "Gassst -d {ref} -i {in} -o gassst_out.txt -p 90 -m 8 -n {threads} && awk 'BEGIN { FS = OFS = \"\\t\" } NF > 11 { for (i = 1; i <= NF; i++) gsub(/ /, \"\", $i); NF = 12; print }' gassst_out.txt > {out}",
    license: "CeCILL FREE SOFTWARE LICENSE AGREEMENT",
    language: "C++",
    homepage: "http://www.irisa.fr/symbiose/projects/gassst/",
    citation: "Rizk G. & Lavenier D. (2010) GASSST: global alignment short sequence search tool. Bioinformatics 26(20):2534-2540.",
    popularity: 81,
  },
  {
    id: "chewbbaca",
    name: "chewBBACA",
    dataTypes: ["DNA"],
    category: "Comparative genomics",
    summary: "Compares bacterial strains gene by gene (cgMLST).",
    description:
      "chewBBACA finds the genes shared by a set of assemblies of one species, gives a number to each version of each gene, and describes every strain by its list of numbers. Two strains that differ by few numbers are close, which is how outbreaks are followed. The step builds its own list of genes from your genomes, so its numbers cannot be compared with those of a public scheme. In the table, 0 means that the gene could not be called.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda \"chewbbaca>=3.5\"",
      docker: "docker pull quay.io/biocontainers/chewbbaca:<tag>",
      source: "https://github.com/B-UMMI/chewBBACA",
    },
    settings: [{ setting: CORE_SHARE, text: "{value}" }],
    command:
      "rm -rf chew_in chew_schema chew_calls && mkdir chew_in && while IFS=$'\\t' read -r name condition file; do zcat -f \"$file\" > \"chew_in/$name.fasta\"; done < <(tail -n +2 {in}) && chewBBACA.py CreateSchema -i chew_in -o chew_schema --n schema --cpu {threads} && chewBBACA.py AlleleCall -i chew_in -g chew_schema/schema -o chew_calls --cpu {threads} && python3 clean_profiles.py chew_calls/results_alleles.tsv {set.coreShare} > {out}",
    script: { name: "clean_profiles.py", code: `
# Keeps the loci found in enough genomes and writes a plain table of allele numbers.
# chewBBACA marks an allele seen for the first time INF-3: only the number is kept.
# Every other word (LNF, NIPH, ASM...) means the locus could not be called: 0.
import re
import sys

share = float(sys.argv[2]) / 100
with open(sys.argv[1]) as handle:
    rows = [line.rstrip("\\n").split("\\t") for line in handle if line.strip()]
header, profiles = rows[0], rows[1:]


def allele(value):
    match = re.fullmatch(r"(?:INF-)?\\*?(\\d+)", value)
    return match.group(1) if match else "0"


table = [[allele(value) for value in row[1:]] for row in profiles]
kept = [
    column
    for column in range(len(header) - 1)
    if sum(row[column] != "0" for row in table) >= share * len(table)
]
print("\\t".join(["sample"] + [header[column + 1] for column in kept]))
for row, alleles in zip(profiles, table):
    print("\\t".join([row[0]] + [alleles[column] for column in kept]))
` },
    license: "GPL-3.0-or-later",
    language: "Python",
    homepage: "https://github.com/B-UMMI/chewBBACA",
    citation: "Silva M. et al. (2018) chewBBACA: A complete suite for gene-by-gene schema creation and strain identification. Microbial Genomics 4(3):e000166.",
    popularity: 276,
  },
  {
    id: "dinosaur",
    name: "Dinosaur",
    dataTypes: ["Proteins"],
    category: "Mass spectrometry",
    summary: "Finds the peptides seen in the survey scans of a run.",
    description:
      "A peptide shows up in the survey scans as a group of regularly spaced peaks that rises and falls as it leaves the column. Dinosaur finds those groups and writes for each one its mass, charge, time and intensity, whether or not the instrument went on to fragment it. It does not name the peptides. Pictures that help to check the run are in the folder dinosaur_out/qc.",
    inputs: ["mzml"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda dinosaur",
      docker: "docker pull quay.io/biocontainers/dinosaur:<tag>",
      source: "https://github.com/fickludd/dinosaur",
    },
    command:
      "mkdir -p dinosaur_out && cp {in} dinosaur_in.mzML && dinosaur --concurrency={threads} --seed=1 --outDir=dinosaur_out --outName=dinosaur dinosaur_in.mzML && cp dinosaur_out/dinosaur.features.tsv {out} && rm -f dinosaur_in.mzML",
    license: "Apache-2.0",
    language: "Scala",
    homepage: "https://github.com/fickludd/dinosaur/",
    citation: "Teleman J. et al. (2016) Dinosaur: A Refined Open-Source Peptide MS Feature Detector. Journal of Proteome Research 15(7):2143-2151.",
    popularity: 26,
  },
  {
    id: "srst2",
    name: "SRST2",
    dataTypes: ["DNA"],
    category: "Genotyping",
    summary: "Finds which genes of a collection are in the reads, and in which version.",
    description:
      "SRST2 aligns the reads of a bacterium to a collection of genes, such as resistance genes, and reports the genes that are present with the closest version of each, without assembling the genome. The names in the collection must follow its rule: cluster number, gene, allele and sequence number, joined by two underscores. A question mark in the uncertainty column, or a value there, means the call needs a second look.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Collection of genes, named for SRST2", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda srst2",
      docker: "docker pull quay.io/biocontainers/srst2:<tag>",
      source: "https://github.com/katholt/srst2",
    },
    command:
      "zcat -f {in} > srst2_in_1.fastq && srst2 --input_se srst2_in_1.fastq --gene_db {ref} --output srst2_out --threads {threads} --log && cp srst2_out__fullgenes__*__results.txt {out} && rm -f srst2_in_*.fastq",
    pairedCommand:
      "zcat -f {in1} > srst2_in_1.fastq && zcat -f {in2} > srst2_in_2.fastq && srst2 --input_pe srst2_in_1.fastq srst2_in_2.fastq --gene_db {ref} --output srst2_out --threads {threads} --log && cp srst2_out__fullgenes__*__results.txt {out} && rm -f srst2_in_*.fastq",
    license: "BSD",
    language: "Python",
    homepage: "https://github.com/katholt/srst2",
    citation: "Inouye M. et al. (2014) SRST2: Rapid genomic surveillance for public health and hospital microbiology labs. Genome Medicine 6(11):90.",
    popularity: 0,
  },
  {
    id: "minimod",
    name: "minimod",
    dataTypes: ["DNA"],
    category: "Methylation",
    summary: "Counts the methylated bases in long reads, position by position.",
    description:
      "Recent Nanopore and PacBio basecallers write in the BAM file which bases of each read are methylated. minimod gathers those marks and gives, for each CpG of the genome and each strand, the number of reads and the share that is methylated. Give aligned reads that still carry their MM and ML tags: an aligner that drops them leaves nothing to count.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda minimod samtools",
      docker: "docker pull quay.io/biocontainers/minimod:<tag>",
      source: "https://github.com/warp9seq/minimod",
    },
    settings: [{ setting: BASE_MODIFICATION, text: "{value}" }],
    command:
      "samtools index {in} && minimod freq -c {set.baseModification} -t {threads} -o {out} {ref} {in}",
    license: "MIT",
    language: "C",
    homepage: "https://warp9seq.github.io/minimod",
    citation: "Samarasinghe S. et al. (2025) Base modification analysis in long-read sequencing data using minimod. bioRxiv 2025.07.16.665072.",
    popularity: 0,
  },
  {
    id: "isafe",
    name: "iSAFE",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Points to the mutation that natural selection favoured in a region.",
    description:
      "When a mutation spreads quickly, its neighbours spread with it, so a whole region looks selected. iSAFE scores each mutation of the region and puts first those most likely to be the cause. It needs phased genotypes, and a region of at least 200 kb already known to be under selection. The step takes the reference allele as the ancestral one, which is a rough guess: check the best mutations by hand.",
    inputs: ["vcf"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda isafe \"pandas<2\" \"python<3.12\" bcftools",
      docker: "docker pull quay.io/biocontainers/isafe:<tag>",
      source: "https://github.com/alek0991/iSAFE",
    },
    settings: [{ setting: ANALYSED_REGION, text: "{value}" }],
    command:
      "bcftools view -Oz -o isafe_in.vcf.gz {in} && bcftools index -t -f isafe_in.vcf.gz && isafe --format vcf --input isafe_in.vcf.gz --region {set.analysedRegion} --output isafe_out && { head -n 1 isafe_out.iSAFE.out; tail -n +2 isafe_out.iSAFE.out | LC_ALL=C sort -t \"$(printf '\\t')\" -k2,2gr; } > {out}",
    license: "BSD-3-Clause",
    language: "Python",
    homepage: "https://github.com/alek0991/iSAFE",
    citation: "Akbari A. et al. (2018) Identifying the favored mutation in a positive selective sweep. Nature Methods 15(4):279-282.",
    popularity: 45,
  },
  {
    id: "authentict",
    name: "AuthentiCT",
    dataTypes: ["DNA"],
    category: "Quality control",
    summary: "Estimates how much modern DNA contaminates an ancient sample.",
    description:
      "Ancient DNA carries a typical damage: cytosines turned into thymines, in groups near the ends of the fragments. AuthentiCT looks at how that damage is spread along each fragment and estimates the share of fragments that are too intact to be old. It needs a single-stranded library, and aligned reads with the MD tag. The line contam of the result is the estimate, between 0 and 1, with its standard error. Below about 5 per cent, that error is as large as the estimate.",
    inputs: ["bam"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda authentict \"numdifftools<0.9.42\" \"numpy<1.24\" samtools",
      docker: "docker pull quay.io/biocontainers/authentict:<tag>",
      source: "https://github.com/StephanePeyregne/AuthentiCT",
    },
    command:
      "samtools view -h -F 4 {in} > authentict_in.sam && AuthentiCT deam2cont -s 5000 -o authentict_out.txt authentict_in.sam && awk 'BEGIN { OFS = \"\\t\"; print \"parameter\", \"estimate\", \"standard_error\" } NF == 3 && $1 ~ /^(e|rss|lo|lss|lds|rds|contam|o|o2)$/ { print $1, $2, $3 }' authentict_out.txt > {out} && rm -f authentict_in.sam",
    license: "GPL3",
    language: "Python",
    homepage: "https://github.com/StephanePeyregne/AuthentiCT",
    citation: "Peyrégne S. & Peter B.M. (2020) AuthentiCT: a model of ancient DNA damage to estimate the proportion of present-day DNA contamination. Genome Biology 21(1):246.",
    popularity: 34,
  },
  {
    id: "wally",
    name: "Wally",
    dataTypes: ["DNA"],
    category: "Visualisation",
    summary: "Draws the reads aligned to a region, with their methylation.",
    description:
      "Wally makes a picture of a region of the genome with each read on its own line, like a genome browser, but from the command line, which suits a report or a long list of regions. The step colours the CpGs of reads that carry methylation marks, red when methylated and blue when not. Other reads are drawn with their differences to the reference.",
    inputs: ["bam"],
    outputs: ["png"],
    reportOnly: true,
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda wally samtools",
      docker: "docker pull quay.io/biocontainers/wally:<tag>",
      source: "https://github.com/tobiasrausch/wally",
    },
    settings: [{ setting: ANALYSED_REGION, text: "{value}" }],
    command:
      "samtools index {in} && samtools faidx {ref} && rm -rf wally_out && mkdir wally_out && WALLY_BAM=$(realpath {in}) && WALLY_REF=$(realpath {ref}) && ( cd wally_out && wally region -m 5mC -r {set.analysedRegion} -g \"$WALLY_REF\" \"$WALLY_BAM\" ) && cp wally_out/*.png {out}",
    license: "BSD-3-Clause",
    language: "C++",
    homepage: "https://github.com/tobiasrausch/wally",
    citation: "Rausch T. et al. (2023) Long-read sequencing of diagnosis and post-therapy medulloblastoma reveals complex rearrangement patterns and epigenetic signatures. Cell Genomics 3(4):100281.",
    popularity: 55,
  },
  {
    id: "quasirecomb",
    name: "QuasiRecomb",
    dataTypes: ["DNA", "RNA"],
    category: "Variant calling",
    summary: "Rebuilds the virus variants mixed in one patient.",
    description:
      "A virus such as HIV lives in a patient as a crowd of close variants. QuasiRecomb reads the mutations that sit on the same reads, or on the same pair, and rebuilds the sequence and the share of each variant. Keep the region close to the length of the fragments. The step fixes the number of variants to the value you give and ignores recombination: give one or two more than you expect, the spare ones come out below 1 per cent.",
    inputs: ["bam"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda quasirecomb samtools",
      docker: "docker pull quay.io/biocontainers/quasirecomb:<tag>",
      source: "https://github.com/cbg-ethz/QuasiRecomb",
    },
    settings: [{ setting: ANALYSED_REGION, text: "{value}" }, { setting: STRAIN_COUNT, text: "{value}" }],
    command:
      "samtools index {in} && rm -rf quasirecomb_out && mkdir quasirecomb_out && QR_REGION={set.analysedRegion} && samtools view -b -o quasirecomb_in.bam {in} \"$QR_REGION\" && samtools index quasirecomb_in.bam && quasirecomb -i quasirecomb_in.bam -o quasirecomb_out -r \"${QR_REGION##*:}\" -K {set.strainCount} -m 1 -t 5 -noRecomb && cp quasirecomb_out/quasispecies.fasta {out} && rm -f quasirecomb_in.bam quasirecomb_in.bam.bai",
    license: "GPL-3.0",
    language: "Java",
    homepage: "https://github.com/cbg-ethz/QuasiRecomb",
    citation: "Töpfer A. et al. (2013) Probabilistic Inference of Viral Quasispecies Subject to Recombination. Journal of Computational Biology 20(2):113-123.",
    popularity: 93,
  },
  {
    id: "commet",
    name: "Commet",
    dataTypes: ["Metagenomics"],
    category: "Comparative genomics",
    summary: "Says what share of the reads two metagenomes have in common.",
    description:
      "Commet compares samples read by read, without any reference: a read counts as shared when it holds at least two stretches of 33 bases found in the other sample. The table gives the percentage of shared reads for each pair of samples. Pictures and the list of shared reads are in the folder commet_out. Compare samples read to a similar depth.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda commet",
      docker: "docker pull quay.io/biocontainers/commet:<tag>",
      source: "https://github.com/pierrepeterlongo/commet",
    },
    command:
      "rm -rf commet_out && awk -F'\\t' 'NR > 1 && $3 != \"\" { print $1 \":\" $3 }' {in} > commet_list.txt && Commet.py -o commet_out -k 33 -t 2 commet_list.txt && cut -d';' -f1- commet_out/matrix_normalized.csv | tr ';' '\\t' | sed '1s/^/sample/' > {out}",
    license: "AGPL-3.0-or-later",
    language: "C++, Python",
    homepage: "https://colibread.inria.fr/software/commet/",
    citation: "Maillet N. et al. (2014) Commet: Comparing and combining multiple metagenomic datasets. IEEE International Conference on Bioinformatics and Biomedicine, 94-98.",
    popularity: 22,
  },
  {
    id: "takeabreak",
    name: "TakeABreak",
    dataTypes: ["DNA"],
    category: "Structural variants",
    summary: "Finds inversions from the reads alone, without a reference.",
    description:
      "An inversion is a stretch of DNA turned the other way round. TakeABreak looks for the mark it leaves in the graph of the k-mers of the reads, so it needs neither a reference genome nor an assembly. It sees inversions present on only one copy of the genome, or in only some of the samples. For each one it writes four short sequences, on each side of the two breakpoints. Inversions lying in repeated regions are missed.",
    inputs: ["fastq"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda takeabreak",
      docker: "docker pull quay.io/biocontainers/takeabreak:<tag>",
      source: "https://github.com/GATB/TakeABreak",
    },
    command:
      "TakeABreak -in {in} -out takeabreak_out -nb-cores {threads} && cp takeabreak_out.fasta {out}",
    pairedCommand:
      "TakeABreak -in {in1},{in2} -out takeabreak_out -nb-cores {threads} && cp takeabreak_out.fasta {out}",
    license: "GNU Affero General Public License",
    language: "C++",
    homepage: "http://colibread.inria.fr/software/takeabreak/",
    citation: "Lemaitre C. et al. (2014) Mapping-Free and Assembly-Free Discovery of Inversion Breakpoints from Raw NGS Reads. Algorithms for Computational Biology, 119-130.",
    popularity: 9,
  },
  {
    id: "illustrate",
    name: "Illustrate",
    dataTypes: ["Structure"],
    category: "Visualisation",
    summary: "Draws a molecule in the flat, outlined style of textbooks.",
    description:
      "Illustrate turns a structure into a simple picture, with flat colours, soft shadows and black outlines, in the style of the Molecule of the Month of the Protein Data Bank. The step gives each chain its own colour, draws the ligands in red, and leaves out water and hydrogens. The file illustrate.inp holds the instructions: change it to turn the molecule or to choose other colours.",
    inputs: ["pdb"],
    outputs: ["png"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda illustrate python",
      docker: "docker pull quay.io/biocontainers/illustrate:<tag>",
      source: "https://github.com/ccsb-scripps/Illustrate",
    },
    command:
      "python3 draw_structure.py {in} {out}",
    script: { name: "draw_structure.py", code: `
# Writes the instructions Illustrate expects, one colour for each chain, runs it and turns
# its picture into a PNG file.
import struct
import subprocess
import sys
import zlib

COLOURS = [(0.45, 0.65, 0.90), (0.95, 0.60, 0.45), (0.55, 0.80, 0.55), (0.80, 0.65, 0.90),
           (0.95, 0.80, 0.40), (0.50, 0.80, 0.80), (0.95, 0.60, 0.75), (0.70, 0.70, 0.70)]
atoms = [line for line in open(sys.argv[1]) if line.startswith(("ATOM", "HETATM"))]
atoms = [line for line in atoms if line[17:20] != "HOH"]
if not atoms:
    sys.exit("There is no atom in this PDB file.")
with open("illustrate_in.pdb", "w") as handle:
    handle.writelines(atoms)
spans = [[float(line[a:b]) for line in atoms] for a, b in ((30, 38), (38, 46), (46, 54))]
size = max(max(axis) - min(axis) for axis in spans) + 10
scale = min(12.0, 1500 / size)
rows = ["read", "illustrate_in.pdb",
        "ATOM  -H-------- 0,9999, 0.5,0.5,0.5, 0.0", "ATOM  H--------- 0,9999, 0.5,0.5,0.5, 0.0"]
chains = list(dict.fromkeys(line[21] for line in atoms))
for number, chain in enumerate(chains):
    colour = COLOURS[number % len(COLOURS)]
    paler = tuple(min(1.0, value + 0.12) for value in colour)
    name = chain if chain != " " else "-"
    rows.append("ATOM  -C-------%s 0,9999, %.2f,%.2f,%.2f, 1.6" % ((name,) + paler))
    rows.append("ATOM  ---------%s 0,9999, %.2f,%.2f,%.2f, 1.5" % ((name,) + colour))
rows += ["HETATM---------- 0,9999, 0.90,0.25,0.25, 1.6", "END", "center", "auto",
         "trans", "0.,0.,0.", "scale", "%.2f" % scale, "wor",
         "1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0", "1,0.0023,2.0,1.0,0.2", "-30,-30",
         "illustrate", "3.0,10.0,4,0.0,5.0", "3.0,10.0", "3.0,8.0,6000.",
         "calculate", "illustrate.pnm"]
with open("illustrate.inp", "w") as handle:
    handle.write("\\n".join(rows) + "\\n")
subprocess.run(["illustrate"], stdin=open("illustrate.inp"), check=True)

words = open("illustrate.pnm").read().split()
if words[0] != "P3":
    sys.exit("Illustrate did not write the picture that was expected.")
width, height = int(words[1]), int(words[2])
values = bytes(int(word) for word in words[4:4 + 3 * width * height])
lines = b"".join(b"\\0" + values[row * 3 * width:(row + 1) * 3 * width] for row in range(height))


def chunk(kind, data):
    return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))


with open(sys.argv[2], "wb") as handle:
    handle.write(b"\\x89PNG\\r\\n\\x1a\\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 2, 0, 0, 0))
                 + chunk(b"IDAT", zlib.compress(lines)) + chunk(b"IEND", b""))
` },
    license: "Apache-2.0",
    language: "Fortran",
    homepage: "https://github.com/ccsb-scripps/Illustrate",
    citation: "Goodsell D.S. et al. (2019) Illustrate: Software for Biomolecular Illustration. Structure 27(11):1716-1720.",
    popularity: 32,
  },
  {
    id: "suchtree",
    name: "SuchTree",
    dataTypes: ["DNA", "Proteins"],
    category: "Phylogenetics",
    summary: "Measures the distance between all the leaves of a tree.",
    description:
      "SuchTree is a Python library made for very large trees. The step uses it to add up the branch lengths between every two leaves and writes the result as a square table, which tools that compare a tree with other data ask for. The table grows with the square of the number of leaves: 10,000 leaves make a file of about 900 MB.",
    inputs: ["newick"],
    outputs: ["distance-matrix"],
    install: {
      conda: "conda install -c conda-forge -c bioconda suchtree",
      docker: "docker pull quay.io/biocontainers/suchtree:<tag>",
      source: "https://github.com/ryneches/SuchTree",
    },
    command:
      "python3 tree_distances.py {in} > {out}",
    script: { name: "tree_distances.py", code: `
# Writes the distance along the branches between every two leaves of a tree.
import sys

from SuchTree import SuchTree

tree = SuchTree(sys.argv[1])
names = sorted(tree.leaves)
print(";" + ";".join(names))
for first in names:
    pairs = [(first, second) for second in names]
    values = tree.distances_by_name(pairs)
    cells = ["0.000000" if a == b else f"{value:.6f}" for (a, b), value in zip(pairs, values)]
    print(first + ";" + ";".join(cells))
` },
    license: "BSD",
    language: "Python, Cython",
    homepage: "https://github.com/ryneches/SuchTree",
    citation: "Neches R.Y. & Scott C. (2018) SuchTree: Fast, thread-safe computations with phylogenetic trees. Journal of Open Source Software 3(27):678.",
    popularity: 0,
  },
  {
    id: "inmoose",
    name: "InMoose",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Removes the differences between batches from RNA-seq counts.",
    description:
      "Samples prepared on different days differ for reasons that have nothing to do with the biology. InMoose brings to Python the ComBat-seq method, which removes those differences and gives back whole counts. Give a table of raw counts and a sample sheet with the columns sample, batch and, if you have it, condition. Every condition should appear in every batch, or the two effects cannot be told apart. For a differential test, it is better to give the batch to the test itself.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["expression-matrix"],
    extraInputs: [{ label: "Sample sheet with the batch of each sample", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda inmoose",
      docker: "docker pull quay.io/biocontainers/inmoose:<tag>",
      source: "https://github.com/epigenelabs/inmoose",
    },
    command:
      "python3 correct_batches.py {in} {ref} {out}",
    script: { name: "correct_batches.py", code: `
# Removes the differences between batches from a table of raw counts, with InMoose.
# The sample sheet needs the columns sample and batch. A column condition, when there is
# one, tells InMoose which differences are wanted, so that it keeps them.
import sys

import pandas as pd
from inmoose.pycombat import pycombat_seq

separator = "," if open(sys.argv[1]).readline().count(",") > 1 else "\\t"
counts = pd.read_csv(sys.argv[1], sep=separator, index_col=0)
sheet = pd.read_csv(sys.argv[2], sep="\\t", dtype=str).set_index("sample")
if "batch" not in sheet.columns:
    sys.exit("The sample sheet needs a column named batch.")
missing = [name for name in counts.columns if name not in sheet.index]
if missing:
    sys.exit("These samples are not in the sample sheet: " + ", ".join(missing))
sheet = sheet.loc[counts.columns]
sizes = sheet["batch"].value_counts()
if len(sizes) < 2 or sizes.min() < 2:
    sys.exit("InMoose needs at least two batches, with two samples in each.")
expressed = counts.sum(axis=1) > 0
wanted = None
if "condition" in sheet.columns and sheet["condition"].nunique() > 1:
    wanted = pd.DataFrame({"condition": sheet["condition"].values})
corrected = pycombat_seq(counts[expressed].astype(int), sheet["batch"].tolist(), covar_mod=wanted)
result = counts.copy()
result.loc[expressed] = pd.DataFrame(corrected).values
result.astype(int).to_csv(sys.argv[3], sep="\\t")
` },
    license: "GPL-3.0-or-later",
    language: "Python",
    homepage: "https://github.com/epigenelabs/inmoose",
    citation: "Behdenna A. et al. (2023) pyComBat, a Python tool for batch effects correction in high-throughput molecular data using empirical Bayes methods. BMC Bioinformatics 24(1):459.",
    popularity: 30,
  },
  {
    id: "gene-tidy",
    name: "gene-tidy",
    dataTypes: ["DNA", "RNA", "Proteins"],
    category: "Format conversion",
    summary: "Brings a column of human gene names to their current official names.",
    description:
      "gene-tidy reads a table with human gene names, old names, or Ensembl, Entrez, HGNC and UniProt numbers, and gives for each one the current name and the other numbers. It spots names that a spreadsheet turned into dates, such as 1-Mar. It works offline with a copy of the HGNC list dated 2026-06-20. Rows it cannot settle are in the folder gene_tidy_out, in ambiguous_rows.csv and failed_rows.csv.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda gene-tidy",
      docker: "docker pull quay.io/biocontainers/gene-tidy:<tag>",
      source: "https://github.com/MargoSolo/gene-tidy",
    },
    command:
      "cp {in} gene_tidy_in.tsv && gene-tidy gene_tidy_in.tsv -o gene_tidy_out && python3 -c 'import csv, sys; csv.writer(sys.stdout, delimiter=\"\\t\", lineterminator=\"\\n\").writerows(csv.reader(open(\"gene_tidy_out/clean_table.csv\", newline=\"\")))' > {out}",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/MargoSolo/gene-tidy",
    citation: "No article: cite the archived software, Zenodo, doi:10.5281/zenodo.22285392.",
    popularity: 0,
  },
  {
    id: "ldsc",
    name: "LDSC",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Measures the share of a trait explained by all the common variants.",
    description:
      "A genome-wide association study gives one score per variant. LDSC compares those scores with the number of neighbours each variant carries along: real heritability makes the scores grow with that number, while a bias of the study raises every score at once. The step reads the genotypes you give, counts the neighbours in windows of 1,000 kb, then estimates the heritability on the scale the trait was measured on. The summary statistics need the columns SNP, A1, A2, N and Z. The reference genotypes must come from the same population as the study, and a thousand people are a minimum.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference genotypes of the same population", formats: ["vcf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda ldsc plink",
      docker: "docker pull quay.io/biocontainers/ldsc:<tag>",
      source: "https://github.com/bulik/ldsc",
    },
    command:
      "plink --vcf {ref} --make-bed --double-id --allow-extra-chr --out ldsc_ref > plink.log && ldsc.py --bfile ldsc_ref --l2 --ld-wind-kb 1000 --out ldsc_ref --yes-really > ldsc_l2.log 2>&1 && ldsc.py --h2 {in} --ref-ld ldsc_ref --w-ld ldsc_ref --out ldsc_h2 > /dev/null 2>&1 && awk -F\": \" 'BEGIN { OFS = \"\\t\"; print \"measure\", \"value\", \"standard_error\" } $1 ~ /^(Total Observed scale h2|Lambda GC|Mean Chi\\^2|Intercept|Ratio)$/ { value = $2; error = \"\"; if (match(value, / \\(/)) { error = substr(value, RSTART + 2); sub(/\\)$/, \"\", error); value = substr(value, 1, RSTART - 1) } print $1, value, error }' ldsc_h2.log > {out}",
    license: "GPL-3.0",
    language: "Python",
    homepage: "https://github.com/bulik/ldsc",
    citation: "Bulik-Sullivan B.K. et al. (2015) LD Score regression distinguishes confounding from polygenicity in genome-wide association studies. Nature Genetics 47(3):291-295.",
    popularity: 2932,
  },
  {
    id: "rappas",
    name: "RAPPAS",
    dataTypes: ["DNA", "Metagenomics"],
    category: "Phylogenetics",
    summary: "Hangs new sequences on a reference tree without aligning them.",
    description:
      "RAPPAS first turns the reference alignment and its tree into a collection of k-mers, each one with the branches it suits. Placing a sequence then only means reading its k-mers, so the queries are never aligned and millions of reads can be placed. The step builds the collection with PhyML, places the queries, and writes a jplace file: for each query the branches it could hang from, each with a weight. Building the collection is the long part, and the tree must be the one the alignment was built from.",
    inputs: ["fasta"],
    outputs: ["jplace"],
    extraInputs: [{ label: "Reference alignment", formats: ["msa", "fasta"] }, { label: "Reference tree", formats: ["newick"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda rappas phyml \"openjdk<22\"",
      docker: "docker pull quay.io/biocontainers/rappas:<tag>",
      source: "https://github.com/phylo42/RAPPAS",
    },
    command:
      "rm -rf rappas_db rappas_out && mkdir -p rappas_db rappas_out && rappas -p b -s nucl -b \"$(command -v phyml)\" -w rappas_db -r {ref} -t {annot} --use_unrooted && rappas -p p -d rappas_db/DB*.union -q {in} -w rappas_out && cp rappas_out/placements_*.jplace {out}",
    license: "GPL3",
    language: "Java",
    homepage: "http://www.atgc-montpellier.fr/RAPPAS/",
    citation: "Linard B. et al. (2019) Rapid alignment-free phylogenetic identification of metagenomic sequences. Bioinformatics 35(18):3303-3312.",
    popularity: 29,
  },
  {
    id: "ngsep",
    name: "NGSEP",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Calls the variants of one sample, from reads of any kind.",
    description:
      "NGSEP gathers in one program what a variant study needs: it calls substitutions and short insertions and deletions from an alignment, and also looks for repeats and copy number changes. It was written for crops and reads whatever protocol gave the reads, whole genomes as well as the reduced representations used in plant breeding. The step calls the variants of a single sample. Give the same reference the reads were aligned to.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda ngsep \"openjdk=17\" samtools",
      docker: "docker pull quay.io/biocontainers/ngsep:<tag>",
      source: "https://github.com/NGSEP/NGSEPcore",
    },
    command:
      "samtools index -@ {threads} {in} && samtools faidx {ref} && ngsep SingleSampleVariantsDetector -r {ref} -i {in} -sampleId {sample} -o ngsep_out && cp ngsep_out.vcf {out}",
    license: "GPL-3",
    language: "Java",
    homepage: "http://ngsep.sf.net",
    citation: "Tello D. et al. (2019) NGSEP3: accurate variant calling across species and sequencing protocols. Bioinformatics 35(22):4716-4723.",
    popularity: 48,
  },
  {
    id: "sccaller",
    name: "SCcaller",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Calls the variants of a single cell, despite the uneven amplification.",
    description:
      "The DNA of one cell has to be copied before sequencing, and the two copies of a chromosome are never copied equally well, so a real heterozygous position can look homozygous and an error can look like a variant. SCcaller learns that imbalance along the genome from positions already known to be heterozygous, then judges every other position against it. Give those known positions as a VCF, from the bulk sample of the same person. The result holds every variant of the cell, judged against that imbalance. Saying which ones are somatic, that is present in this cell alone, asks for the alignment of the bulk sample as well, which this step does not pass, so the column SO is not written.",
    inputs: ["bam"],
    outputs: ["vcf"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }, { label: "Heterozygous positions of the bulk sample", formats: ["vcf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda sccaller samtools",
      docker: "docker pull quay.io/biocontainers/sccaller:<tag>",
      source: "https://github.com/biosinodx/SCcaller/",
    },
    command:
      "samtools index -@ {threads} {in} && samtools faidx {ref} && sccaller -b {in} -f {ref} -s {annot} -t hsnp -n {threads} -o {out}",
    license: "GPL-3",
    language: "Python",
    homepage: "https://github.com/biosinodx/SCcaller/",
    citation: "Dong X. et al. (2017) Accurate identification of single-nucleotide variants in whole-genome-amplified single cells. Nature Methods 14(5):491-493.",
    popularity: 153,
  },
  {
    id: "vadr",
    name: "VADR",
    dataTypes: ["DNA", "RNA"],
    category: "Genome annotation",
    summary: "Annotates viral genomes and checks them as GenBank would.",
    description:
      "VADR aligns each sequence to the reference model of its virus, carries the annotation of the reference over to it, then raises an alert for everything that looks wrong: a coding sequence whose length is not a multiple of three, a stop codon in the middle of a gene, a region too different from the model. GenBank uses it to accept or refuse a submission, so running it first shows what would be refused. The package ships the SARS-CoV-2 model only; the models of the other viruses are built with v-build.pl or downloaded from the NCBI.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda vadr",
      docker: "docker pull quay.io/biocontainers/vadr:<tag>",
      source: "https://github.com/ncbi/vadr",
    },
    command:
      "for FILE in \"$CONDA_PREFIX\"/etc/conda/activate.d/perl-bio-easel.sh \"$CONDA_PREFIX\"/etc/conda/activate.d/sequip-perl5lib.sh \"$CONDA_PREFIX\"/etc/conda/activate.d/vadr.sh; do . \"$FILE\"; done && rm -rf vadr_out && cp {in} vadr_in.fa && v-annotate.pl -f --split --cpu {threads} --glsearch -s -r --mkey sarscov2 vadr_in.fa vadr_out && python3 vadr_table.py vadr_out {out}",
    script: { name: "vadr_table.py", code: `
# Gathers the per-sequence summary and the alerts of VADR into one table.
import csv
import glob
import os
import sys

folder = sys.argv[1]


def rows(path):
    for line in open(path):
        if not line.startswith("#"):
            fields = line.split()
            if fields:
                yield fields


summary = glob.glob(os.path.join(folder, "*.vadr.sqa"))
if not summary:
    sys.exit("VADR wrote no summary file in " + folder)
alerts = {}
for fields in rows(summary[0].replace(".sqa", ".alt")):
    # index, sequence, model, feature type, feature name, feature index, code, fail, description...
    alerts.setdefault(fields[1], []).append(fields[6] + ("" if fields[7] == "yes" else " (not fatal)"))
with open(sys.argv[2], "w", newline="") as handle:
    writer = csv.writer(handle, delimiter="\\t", lineterminator="\\n")
    writer.writerow(["sequence", "length", "verdict", "model", "group", "subgroup", "features", "alerts"])
    for fields in rows(summary[0]):
        name = fields[1]
        marks = alerts.get(name, [])
        if fields[-1] != "-":
            marks = marks + [fields[-1].split("(")[0]]
        writer.writerow([name, fields[2], fields[3].lower(), fields[5], fields[6], fields[7],
                         fields[8] if fields[8] != "-" else "0", ", ".join(sorted(set(marks)))])
` },
    license: "Public domain",
    language: "Perl",
    homepage: "https://github.com/nawrockie/vadr",
    citation: "Schäffer A.A. et al. (2020) VADR: validation and annotation of virus sequence submissions to GenBank. BMC Bioinformatics 21(1):211.",
    popularity: 51,
  },
  {
    id: "rnasamba",
    name: "RNAsamba",
    dataTypes: ["RNA"],
    category: "Gene finding",
    summary: "Says whether an RNA codes for a protein.",
    description:
      "RNAsamba reads a transcript twice, as letters and as the protein its longest open reading frame would give, and a neural network trained on known transcripts turns the two readings into one score between 0 and 1. It was made to sort the transcripts of an assembly into coding and long non-coding. The step uses the model trained on full-length human and mouse transcripts, so a fragment, or a species far from a vertebrate, is less well judged.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda rnasamba \"h5py<3\"",
      docker: "docker pull quay.io/biocontainers/rnasamba:<tag>",
      source: "https://rnasamba.lge.ibi.unicamp.br/",
    },
    prepare: "get_database rnasamba rnasamba_model download https://raw.githubusercontent.com/apcamargo/RNAsamba/master/data/full_length_weights.hdf5",
    command:
      "rnasamba classify {out} {in} {shared}rnasamba_model/full_length_weights.hdf5",
    license: "GPL-3",
    language: "Python",
    homepage: "https://rnasamba.lge.ibi.unicamp.br/",
    citation: "Camargo A.P. et al. (2020) RNAsamba: neural network-based assessment of the protein-coding potential of RNA sequences. NAR Genomics and Bioinformatics 2(1):lqz024.",
    popularity: 64,
  },
  {
    id: "pybdei",
    name: "PyBDEI",
    dataTypes: ["DNA", "RNA"],
    category: "Phylogenetics",
    summary: "Estimates how fast an epidemic spread, from a tree of its cases.",
    description:
      "A tree built from the sequences of an epidemic keeps the trace of its spread. PyBDEI fits to that tree a birth-death model with an exposed state, where someone infected is not infectious at once: it gives the time to become infectious, the time one stays infectious, the reproduction number, and a confidence interval for each. The tree must be rooted and dated, in time units. One of the parameters has to be fixed: the step fixes the share of the cases that were sequenced.",
    inputs: ["newick"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda pybdei",
      docker: "docker pull quay.io/biocontainers/pybdei:<tag>",
      source: "https://github.com/evolbioinfo/BDEI",
    },
    settings: [{ setting: SAMPLING_PROBABILITY, text: "{value}" }],
    command:
      "bdei_infer --nwk {in} --p {set.samplingProbability} -c 100 -t {threads} --log {out}",
    license: "LGPL-2.1-or-later",
    language: "Python, C++",
    homepage: "https://github.com/evolbioinfo/BDEI",
    citation: "Zhukova A. et al. (2023) Fast and Accurate Maximum-Likelihood Estimation of Multi-Type Birth-Death Epidemiological Models from Phylogenetic Trees. Systematic Biology 72(6):1387-1402.",
    popularity: 0,
  },
  {
    id: "mapdia",
    name: "mapDIA",
    dataTypes: ["Proteins"],
    category: "Differential expression",
    summary: "Finds the proteins that change, from the fragments measured in DIA.",
    description:
      "In data-independent acquisition every peptide is measured through several of its fragments, and the fragments of one peptide should move together. mapDIA uses that: it drops the fragments that disagree with the others, normalises the samples, then tests each protein with a model that works with few replicates. The result gives a fold change, a score and an estimated share of errors for each protein. Give a table with the columns Protein, Peptide and Fragment and then one column per sample, and a sample sheet that tells the conditions apart. Each condition is compared with the first one of the sheet.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the condition of each sample", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda mapdia",
      docker: "docker pull quay.io/biocontainers/mapdia:<tag>",
      source: "http://sourceforge.net/projects/mapdia/",
    },
    command:
      "python3 mapdia_input.py {in} {ref} mapdia_in.txt mapdia_data.tsv && mapDIA mapdia_in.txt && cp analysis_output.txt {out}",
    script: { name: "mapdia_input.py", code: `
# Writes the table and the parameter file that mapDIA reads, from a table of fragment
# intensities and a sample sheet. Usage: mapdia_input.py table sheet parameters data
import csv
import sys

KEYS = ("Protein", "Peptide", "Fragment")
table = list(csv.reader(open(sys.argv[1]), delimiter="\\t"))
header = table[0]
if header[:3] != list(KEYS):
    sys.exit("The first three columns must be " + ", ".join(KEYS) + ", then one column per sample.")
sheet = list(csv.DictReader(open(sys.argv[2]), delimiter="\\t"))
if not sheet or "sample" not in sheet[0] or "condition" not in sheet[0]:
    sys.exit("The sample sheet needs the columns sample and condition.")
missing = [row["sample"] for row in sheet if row["sample"] not in header]
if missing:
    sys.exit("These samples are not among the columns of the table: " + ", ".join(missing))
conditions = list(dict.fromkeys(row["condition"] for row in sheet))
if len(conditions) < 2:
    sys.exit("mapDIA compares conditions: the sheet holds only " + conditions[0] + ".")
order, sizes = [], []
for condition in conditions:
    names = [row["sample"] for row in sheet if row["condition"] == condition]
    order += names
    sizes.append(len(names))
if min(sizes) < 2:
    sys.exit("Every condition needs at least two samples: " + str(dict(zip(conditions, sizes))))
columns = [header.index(name) for name in order]
with open(sys.argv[4], "w", newline="") as handle:
    writer = csv.writer(handle, delimiter="\\t", lineterminator="\\n")
    writer.writerow(list(KEYS) + order)
    for row in table[1:]:
        if row:
            writer.writerow(row[:3] + [row[index] for index in columns])
# Each condition is compared with the first one, which mapDIA writes as the denominator.
contrast = ["-" if column == row else ("0" if row == 0 and column > 0 else ("1" if column == 0 and row > 0 else "0"))
            for row in range(len(conditions)) for column in range(len(conditions))]
lines = ["FILE=" + sys.argv[4], "LEVEL=3", "EXPERIMENTAL_DESIGN=IndependentDesign",
         "LABELS=" + " ".join(conditions), "SIZE=" + " ".join(str(size) for size in sizes),
         "NORMALIZATION=tis", "MIN_CORREL=0.2", "MIN_OBS=" + " ".join("2" for _ in sizes),
         "MIN_FRAG_PER_PEP=3", "MAX_FRAG_PER_PEP=5", "MIN_PEP_PER_PROT=1", "SDF=2",
         "MIN_DE=0.01", "MAX_DE=0.99", "CONTRAST="]
for row in range(len(conditions)):
    lines.append(" ".join(contrast[row * len(conditions):(row + 1) * len(conditions)]))
open(sys.argv[3], "w").write("\\n".join(lines) + "\\n")
` },
    license: "GPL-3.0",
    language: "C++",
    homepage: "http://sourceforge.net/projects/mapdia/.",
    citation: "Teo G. et al. (2015) mapDIA: Preprocessing and statistical analysis of quantitative proteomics data from data independent acquisition mass spectrometry. Journal of Proteomics 129:108-120.",
    popularity: 115,
  },
  {
    id: "moff",
    name: "moFF",
    dataTypes: ["Proteins"],
    category: "Quantification",
    summary: "Measures how much of each identified peptide was there, from the MS1 signal.",
    description:
      "A search engine says which peptide a spectrum holds, not how much of it there was. moFF goes back to the MS1 scans, draws the signal of the peptide around the time it was identified, and measures the area of its peak. It also writes the noise and the signal-to-noise ratio of each peak, which is what tells a real measurement from a guess. The step measures the peptides of one run, without matching them between runs. Keep the mzML file, because the intensities are read from it and not from the table.",
    inputs: ["mzml"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Identified spectra of this run", formats: ["identified-spectra", "tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda moff",
      docker: "docker pull quay.io/biocontainers/moff:<tag>",
      source: "https://github.com/compomics/moFF",
    },
    settings: [{ setting: QUANT_TOLERANCE, text: "{value}" }],
    command:
      "python3 moff_prepare.py {ref} moff_list.txt && rm -rf moff_out && moff_all.py --tsv_list moff_list.txt --raw_list {in} --mbr off --tol {set.quantTolerance} --loc_out moff_out --peptide_summary > moff.log 2>&1 && cp moff_out/moff_list_moff_result.txt {out}",
    script: { name: "moff_prepare.py", code: `
# Turns a table of identified spectra into the peptide list moFF asks for.
import csv
import sys

PROTON = 1.00727646
rows = list(csv.DictReader(open(sys.argv[1]), delimiter="\\t"))
if not rows or "peptide" not in rows[0]:
    sys.exit("The table of identified spectra is empty or has no peptide column.")
with open(sys.argv[2], "w", newline="") as handle:
    writer = csv.writer(handle, delimiter="\\t", lineterminator="\\n")
    writer.writerow(["prot", "peptide", "mod_peptide", "rt", "mz", "mass", "charge"])
    kept = 0
    for row in rows:
        if row.get("decoy") in ("1", "true", "TRUE"):
            continue
        charge = int(float(row["charge"]))
        mass = float(row["mass"])
        bare = "".join(letter for letter in row["peptide"] if letter.isalpha())
        writer.writerow([row.get("protein") or "NA", bare, "NH2-" + bare + "-COOH",
                         "%.2f" % float(row["retention_time"]), "%.5f" % ((mass + charge * PROTON) / charge),
                         "%.5f" % (mass + PROTON), charge])
        kept += 1
if not kept:
    sys.exit("Every line of the table is a decoy.")
` },
    license: "Apache 2.0",
    language: "Python",
    homepage: "https://github.com/compomics/moFF",
    citation: "Argentini A. et al. (2016) moFF: a robust and automated approach to extract peptide ion intensities. Nature Methods 13(12):964-966.",
    popularity: 36,
  },
  {
    id: "comparems2",
    name: "compareMS2",
    dataTypes: ["Proteins"],
    category: "Comparative genomics",
    summary: "Measures how close two samples are, from their spectra alone.",
    description:
      "compareMS2 compares the MS/MS spectra of two samples directly, without identifying any peptide: two spectra of the same mass are compared peak by peak, and the share of the spectra of one sample that find a near twin in the other becomes a distance. It serves to tell species apart, to check that a sample is what it should be, or to build a tree of samples. The step compares every two samples of the run and writes a square table of distances. Compare samples measured with the same method, since the method changes the spectra.",
    inputs: ["mzml"],
    outputs: ["distance-matrix"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda comparems2 python",
      docker: "docker pull quay.io/biocontainers/comparems2:<tag>",
      source: "https://github.com/524D/compareMS2",
    },
    command:
      "python3 compare_samples.py {in} {out}",
    script: { name: "compare_samples.py", code: `
# Compares every two samples with compareMS2 and writes the distances as a square table.
# A distance of 0 means that the samples share all their spectra, 1 that they share none.
import base64
import csv
import re
import struct
import subprocess
import sys

sheet = list(csv.DictReader(open(sys.argv[1]), delimiter="\\t"))
files = {}
for row in sheet:
    paths = [row[column] for column in row if column.startswith("file") and row[column]]
    if paths:
        files[row["sample"]] = paths[0]
if len(files) < 2:
    sys.exit("The sample sheet must name at least two samples with their mzML files.")


def to_mgf(path, name):
    """compareMS2 reads MGF. It splits the TITLE line on blanks, so the title needs one."""
    text = open(path).read()
    written = 0
    with open(name + ".mgf", "w") as handle:
        for number, block in enumerate(re.findall(r"<spectrum [\\s\\S]*?</spectrum>", text)):
            if 'name="ms level" value="2"' not in block:
                continue
            mass = re.search(r'name="selected ion m/z" value="([^"]+)"', block)
            charge = re.search(r'name="charge state" value="([^"]+)"', block)
            if not mass:
                continue
            arrays = []
            for chunk in re.findall(r"<binaryDataArray[\\s\\S]*?</binaryDataArray>", block):
                raw = base64.b64decode(re.search(r"<binary>([\\s\\S]*?)</binary>", chunk).group(1) or "")
                if "zlib compression" in chunk:
                    import zlib
                    raw = zlib.decompress(raw)
                width = 4 if "32-bit float" in chunk else 8
                arrays.append(struct.unpack("<%d%s" % (len(raw) // width, "f" if width == 4 else "d"), raw))
            if len(arrays) < 2 or not arrays[0]:
                continue
            handle.write("BEGIN IONS\\nTITLE= %s.%d\\nPEPMASS=%s\\nCHARGE=%s+\\n" %
                         (name, number + 1, mass.group(1), charge.group(1) if charge else "2"))
            for one, two in zip(arrays[0], arrays[1]):
                handle.write("%.4f %.1f\\n" % (one, two))
            handle.write("END IONS\\n")
            written += 1
    if not written:
        sys.exit("No MS2 spectrum was read from " + path + ": are the spectra centroided?")
    return written


names = sorted(files)
for name in names:
    print(name, to_mgf(files[name], name), "MS2 spectra", flush=True)
shared = {}
for first in names:
    for second in names:
        if first < second:
            out = "comparems2_%s_%s.txt" % (first, second)
            subprocess.run(["compareMS2", "-1", first + ".mgf", "-2", second + ".mgf", "-o", out], check=True)
            values = dict(line.split("\\t")[:2] for line in open(out) if line.count("\\t") == 1)
            shared[(first, second)] = shared[(second, first)] = float(values["fraction_gt80"])
with open(sys.argv[2], "w") as handle:
    handle.write(";" + ";".join(names) + "\\n")
    for first in names:
        cells = ["0.000000" if first == second else "%.6f" % (1 - shared[(first, second)]) for second in names]
        handle.write(first + ";" + ";".join(cells) + "\\n")
` },
    license: "GPL3",
    language: "C",
    homepage: "https://github.com/524D/compareMS2",
    citation: "Marissen R. et al. (2023) compareMS2 2.0: An Improved Software for Comparing Tandem Mass Spectrometry Datasets. Journal of Proteome Research 22(2):514-519.",
    popularity: 0,
  },
  {
    id: "nexcision",
    name: "NEXCISION",
    dataTypes: ["DNA"],
    category: "Sequence processing",
    summary: "Removes the positions of chosen regions from a NEXUS alignment.",
    description:
      "A tree built from the variants of a bacterium is misled by the regions that came from another strain, by phages and by repeats. NEXCISION takes the NEXUS matrix written by a variant caller, where every column carries its position, and removes the columns that fall in the regions you give. It writes how many positions each region took away and a report with the checksums of the files, so that the same run can be shown to give the same result. The positions of the matrix must be the coordinates of the reference the regions are given on.",
    inputs: ["nexus"],
    outputs: ["nexus"],
    extraInputs: [{ label: "Regions to remove", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda nexcision",
      docker: "docker pull quay.io/biocontainers/nexcision:<tag>",
      source: "https://github.com/RhysWhite/nexcision",
    },
    command:
      "awk 'BEGIN { OFS = \"\\t\" } !/^(#|track|browser)/ && NF >= 3 { print $2 + 1, $3 }' {annot} > nexcise_regions.txt && nexcise {in} nexcise_regions.txt -o {out} --counts nexcise_counts.tsv --report nexcise_report.json --force",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/RhysWhite/nexcision",
    citation: "White R.T. (2026) NEXCISION: exact, validated, and scalable excision of genomic regions from phylogenomic alignments. Microbial Genomics 12(12):001926.",
    popularity: 0,
  },
  {
    id: "emblmygff3",
    name: "EMBLmyGFF3",
    dataTypes: ["DNA"],
    category: "Format conversion",
    summary: "Turns an annotated genome into the file the ENA asks for.",
    description:
      "A genome is annotated as GFF3 and a FASTA, but the European Nucleotide Archive takes neither: it wants an EMBL flat file, with its own feature names and the qualifiers it requires. EMBLmyGFF3 does that conversion, keeping the parent and child links of the genes, and refuses a file whose required information is missing instead of writing something the archive would reject. Fill in the species, the strain and the genetic code of the organism. The accession and the description stay as XXX: the archive fills them in when the project is registered.",
    inputs: ["gff3"],
    outputs: ["embl-flat"],
    extraInputs: [{ label: "Genome sequence", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda emblmygff3 \"python=3.10\"",
      docker: "docker pull quay.io/biocontainers/emblmygff3:<tag>",
      source: "https://github.com/NBISweden/EMBLmyGFF3",
    },
    settings: [{ setting: SUBMISSION_PROJECT, text: " --project_id {value}" }, { setting: SUBMITTED_SPECIES, text: " --species \"{value}\"" }, { setting: SUBMITTED_STRAIN, text: " --strain \"{value}\"" }, { setting: TAXONOMIC_DIVISION, text: " --taxonomy {value}" }, { setting: GENETIC_CODE, text: { "0": " --transl_table 1", "11": " --transl_table 11", "2": " --transl_table 2", "5": " --transl_table 5", "4": " --transl_table 4" } }],
    command:
      "EMBLmyGFF3 {in} {ref} --topology linear --molecule_type \"genomic DNA\" --data_class STD --locus_tag PIPEOMICS --rg \"Unknown\" --no_progress -o {out}{set.submissionProject}{set.submittedSpecies}{set.submittedStrain}{set.taxonomicDivision}{set.geneticCode}",
    license: "GPL-3.0-or-later",
    language: "Python",
    homepage: "https://github.com/NBISweden/EMBLmyGFF3",
    citation: "Norling M. et al. (2018) EMBLmyGFF3: a converter facilitating genome annotation submission to European Nucleotide Archive. BMC Research Notes 11(1):584.",
    popularity: 8,
  },
  {
    id: "gracer",
    name: "GRACER",
    dataTypes: ["Proteins"],
    category: "Sequence processing",
    summary: "Numbers antibody and T-cell receptor sequences, and cuts out their loops.",
    description:
      "Two antibodies are compared position by position only once their positions have been named the same way, which is what a numbering scheme does. GRACER aligns each sequence to profiles of the IG, TCR, VHH and VNAR genes, numbers it under the scheme you choose, names its closest germline genes, and writes the framework regions and the three loops in their own columns, in the AIRR table format. The germline database is downloaded from IMGT the first time the pipeline runs. Give protein sequences, one per chain.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda gracer",
      docker: "docker pull quay.io/biocontainers/gracer:<tag>",
      source: "https://github.com/alchemab/gracer",
    },
    prepare: "gracer db build --preset antibody --preset tcr --force > gracer_db.log 2>&1",
    settings: [{ setting: NUMBERING_SCHEME, text: "{value}" }],
    command:
      "gracer annotate {in} -o {out} -r -a -s {set.numberingScheme}",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/alchemab/gracer",
    citation: "Gaspariūnas A. et al. (2026) GRACER: fast, reproducible HMM-based numbering of antibody and T-cell receptor sequences. bioRxiv, doi:10.64898/2026.11.30.770188.",
    popularity: 0,
  },
  {
    id: "deeplc",
    name: "DeepLC",
    dataTypes: ["Proteins"],
    category: "Quantification",
    summary: "Predicts when a peptide leaves the column, even with an unseen modification.",
    description:
      "DeepLC guesses the retention time of a peptide from its sequence, and it is the only predictor that handles a modification it was never trained on, because it reads a modified residue as the chemical change it carries rather than as a name. The prediction serves to rescue identifications, to build a spectral library, or to check a result: a peptide found far from its predicted time is suspect. The step calibrates the general model on peptides of your own run whose time is known, then predicts the others. Give both files as CSV with the columns seq and modifications, and the calibration file with a third column tr, the measured time in seconds.",
    inputs: ["csv"],
    outputs: ["csv"],
    extraInputs: [{ label: "Peptides with their measured retention time, for the calibration", formats: ["csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda \"python=3.10\" deeplc",
      docker: "docker pull quay.io/biocontainers/python=3.10:<tag>",
      source: "https://github.com/compomics/DeepLC",
    },
    command:
      "deeplc --file_pred {in} --file_cal {ref} --file_pred_out {out} --n_threads {threads}",
    license: "Apache-2.0",
    language: "Python",
    homepage: "http://compomics.github.io/projects/DeepLC",
    citation: "Bouwmeester R. et al. (2021) DeepLC can predict retention times for peptides that carry as-yet unseen modifications. Nature Methods 18(11):1363-1369.",
    popularity: 0,
  },
  {
    id: "polystest",
    name: "PolySTest",
    dataTypes: ["Proteins"],
    category: "Differential expression",
    summary: "Finds what changes between conditions, missing values included.",
    description:
      "A quantitative experiment often leaves holes: a protein measured in one condition and not in the other. Dropping those rows loses the clearest changes, and filling them invents data. PolySTest adds a test of its own for the missing values and merges it with the usual tests, so a protein seen only in one condition is judged on that very fact. The result gives, for each feature, the fold change and the share of errors of PolySTest and of five other tests side by side. Give a table with one row per feature and one column per sample, and a sample sheet with the columns sample and condition. Every condition must have the same number of samples. The test works on the log scale; raw intensities are turned into log2 by the step.",
    inputs: ["csv", "tsv", "expression-matrix"],
    outputs: ["csv"],
    extraInputs: [{ label: "Sample sheet with the condition of each sample", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda polystest \"r-base=4.3\"",
      docker: "docker pull quay.io/biocontainers/polystest:<tag>",
      source: "https://bioconductor.org/packages/PolySTest",
    },
    settings: [{ setting: NORMALISATION, text: "{value}" }],
    command:
      "python3 polystest_prepare.py {in} {ref} polystest.yml polystest_in.csv polystest_res.csv {set.normalisation} && Rscript \"$CONDA_PREFIX\"/bin/runPolySTestCLI.R polystest.yml && cp polystest_res.csv {out}",
    script: { name: "polystest_prepare.py", code: `
# Writes the table and the parameter file that PolySTest reads, from a table of
# quantities and a sample sheet.
# Usage: polystest_prepare.py table sheet parameters table_out result_out normalisation
import csv
import math
import sys

table_path, sheet_path, par_path, data_path, result_path, normalisation = sys.argv[1:7]
delimiter = "\\t" if table_path.endswith((".tsv", ".txt")) else ","
rows = list(csv.reader(open(table_path), delimiter=delimiter))
if len(rows) < 3:
    sys.exit("The table of quantities holds no data.")
header = rows[0]
sheet = list(csv.DictReader(open(sheet_path), delimiter="\\t"))
if not sheet or "sample" not in sheet[0] or "condition" not in sheet[0]:
    sys.exit("The sample sheet needs the columns sample and condition.")
missing = [row["sample"] for row in sheet if row["sample"] not in header]
if missing:
    sys.exit("These samples are not among the columns of the table: " + ", ".join(missing))
conditions = list(dict.fromkeys(row["condition"] for row in sheet))
if len(conditions) < 2:
    sys.exit("PolySTest compares conditions: the sheet holds only " + conditions[0] + ".")
groups = {c: [row["sample"] for row in sheet if row["condition"] == c] for c in conditions}
sizes = {c: len(groups[c]) for c in conditions}
if len(set(sizes.values())) != 1:
    sys.exit("PolySTest needs the same number of samples in every condition, and the sheet gives " + str(sizes) + ".")
if min(sizes.values()) < 2:
    sys.exit("Every condition needs at least two samples.")
order = [name for c in conditions for name in groups[c]]
columns = [header.index(name) for name in order]

values = []
for row in rows[1:]:
    if row:
        values += [row[i] for i in columns]
numbers = [float(v) for v in values if v not in ("", "NA", "NaN")]
# PolySTest works on the log scale. Raw intensities are turned into log2 here.
to_log = bool(numbers) and min(numbers) >= 0 and max(numbers) > 1000
if to_log:
    print("The quantities look like raw intensities, so they are turned into log2.")

def cell(value):
    if value in ("", "NA", "NaN"):
        return "NA"
    number = float(value)
    if not to_log:
        return "%.6f" % number
    return "NA" if number <= 0 else "%.6f" % math.log2(number)

with open(data_path, "w", newline="") as handle:
    writer = csv.writer(handle, lineterminator="\\n")
    writer.writerow([header[0]] + order)
    for row in rows[1:]:
        if row:
            writer.writerow([row[0]] + [cell(row[i]) for i in columns])

lines = ["numreps: %d" % sizes[conditions[0]],
         "numcond: %d" % len(conditions),
         "normalization: %s" % normalisation,
         "paired: false",
         "refcond: 0",
         "firstquantcol: 2",
         "rep_grouped: false",
         'csvfile: "%s"' % data_path,
         'delim: ","',
         'decimal: "."',
         "header: true",
         'outfile: "%s"' % result_path,
         "threads: 1"]
open(par_path, "w").write("\\n".join(lines) + "\\n")
print("conditions:", ", ".join("%s (%d)" % (c, sizes[c]) for c in conditions))
` },
    license: "GPL (>=2)",
    language: "R",
    homepage: "https://bioconductor.org/packages/PolySTest",
    citation: "Schwämmle V. et al. (2020) PolySTest: Robust Statistical Testing of Proteomics Data with Missing Values Improves Detection of Biologically Relevant Features. Molecular & Cellular Proteomics 19(8):1396-1408.",
    popularity: 0,
  },
  {
    id: "vsclust",
    name: "VSClust",
    dataTypes: ["Proteins", "RNA"],
    category: "Clustering",
    summary: "Groups features by the shape of their profile, weighing how noisy each one is.",
    description:
      "Clustering a quantitative experiment usually treats every feature alike, so a noisy one drags a group towards it. VSClust uses the replicates: a feature whose replicates disagree weighs less in the grouping than one measured tightly. It is fuzzy clustering, so each feature also gets the strength of its membership, and the step keeps the number of groups that fits best among those it tries. Give a table with one row per feature and one column per sample, and a sample sheet with the columns sample and condition. Every condition needs the same number of replicates, at least two. Two shapes that differ only by a factor or an offset end up in the same group, because the profiles are centred and scaled first.",
    inputs: ["csv", "tsv", "expression-matrix"],
    outputs: ["csv"],
    extraInputs: [{ label: "Sample sheet with the condition of each sample", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda vsclust",
      docker: "docker pull quay.io/biocontainers/vsclust:<tag>",
      source: "https://bioconductor.org/packages/vsclust",
    },
    settings: [{ setting: MAX_CLUSTERS, text: "{value}" }],
    command:
      "Rscript vsclust_run.R {in} {ref} {set.maxClusters} {out}",
    script: { name: "vsclust_run.R", code: `
# Groups the features of a table of quantities by the shape of their profile.
# Usage: vsclust_run.R table sheet maxClusters out
suppressMessages({library(vsclust); library(matrixStats)})
a <- commandArgs(trailingOnly = TRUE)
tablePath <- a[1]; sheetPath <- a[2]; maxk <- as.integer(a[3]); outPath <- a[4]
sep <- if (grepl("\\\\.(tsv|txt)$", tablePath)) "\\t" else ","
d <- read.delim(tablePath, sep = sep, row.names = 1, check.names = FALSE)
sheet <- read.delim(sheetPath, sep = "\\t", check.names = FALSE)
if (!all(c("sample", "condition") %in% colnames(sheet)))
  stop("The sample sheet needs the columns sample and condition.")
missing <- setdiff(sheet$sample, colnames(d))
if (length(missing)) stop(paste("Samples missing from the table:", paste(missing, collapse = ", ")))
conds <- unique(as.character(sheet$condition))
sizes <- sapply(conds, function(c) sum(sheet$condition == c))
if (length(unique(sizes)) != 1)
  stop("VSClust needs the same number of replicates in every condition.")
nrep <- sizes[[1]]; ncond <- length(conds)
# VSClust reads the columns replicate by replicate: all conditions of replicate 1,
# then all conditions of replicate 2. The sheet is grouped by condition, so reorder.
ordered <- unlist(lapply(seq_len(nrep), function(r)
  sapply(conds, function(c) as.character(sheet$sample[sheet$condition == c])[r])))
dat <- as.matrix(d[, ordered])
mode(dat) <- "numeric"
if (min(dat, na.rm = TRUE) >= 0 && max(dat, na.rm = TRUE) > 1000) {
  cat("The quantities look like raw intensities, so they are turned into log2.\\n")
  dat[dat <= 0] <- NA
  dat <- log2(dat)
}
prep <- PrepareForVSClust(dat, NumReps = nrep, NumCond = ncond, isPaired = FALSE, isStat = TRUE)
est <- estimClustNum(prep$dat, maxClust = maxk, cores = 2)
best <- optimalClustNum(est)
cl <- runClustWrapper(prep$dat, NClust = best, VSClust = TRUE, cores = 2)
cc <- cl$Bestcl$cluster
mm <- as.matrix(cl$Bestcl$membership)
res <- data.frame(feature = names(cc), cluster = as.integer(cc),
                  membership = round(apply(mm, 1, max), 4))
write.csv(res, outPath, row.names = FALSE)
cat("clusters:", best, " features:", nrow(res), "\\n")
` },
    license: "GPL (>=2)",
    language: "R",
    homepage: "http://computproteomics.bmb.sdu.dk/app_direct/VSClust/",
    citation: "Schwämmle V. and Jensen O.N. (2018) VSClust: feature-based variance-sensitive clustering of omics data. Bioinformatics 34(17):2965-2972.",
    popularity: 27,
  },
  {
    id: "spec2vec",
    name: "Spec2Vec",
    dataTypes: ["Proteins"],
    category: "Mass spectrometry",
    summary: "Scores how alike two spectra are, by learning which peaks go together.",
    description:
      "Comparing two fragment spectra peak by peak misses molecules that break differently but share a structure. Spec2Vec borrows a trick from text: it treats each peak as a word and each spectrum as a sentence, learns on a large collection which peaks keep company, and then compares the spectra through what it learned. The step learns on the reference spectra you give and then, for every spectrum of the query file, lists its five closest neighbours among the queries. The model is only as good as the collection it learned on: a few hundred spectra give weak scores, a library of tens of thousands gives the behaviour described in the paper.",
    inputs: ["mgf"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference spectra to learn from", formats: ["mgf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda spec2vec",
      docker: "docker pull quay.io/biocontainers/spec2vec:<tag>",
      source: "https://github.com/iomega/spec2vec",
    },
    settings: [{ setting: TRAINING_ROUNDS, text: "{value}" }],
    command:
      "python3 spec2vec_search.py {in} {ref} {set.trainingRounds} {out}",
    script: { name: "spec2vec_search.py", code: `
# Learns a Spec2Vec model on a set of reference spectra, then gives for each spectrum
# of the query file its closest neighbours among the queries.
# Usage: spec2vec_search.py query.mgf reference.mgf rounds out.tsv
import sys
from matchms.importing import load_from_mgf
from matchms.filtering import default_filters, normalize_intensities, select_by_relative_intensity
from matchms import calculate_scores
from spec2vec import SpectrumDocument, Spec2Vec
from spec2vec.model_building import train_new_word2vec_model

query_path, reference_path, rounds, out_path = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4]
TOP = 5


def clean(spectrum):
    spectrum = default_filters(spectrum)
    spectrum = normalize_intensities(spectrum)
    return select_by_relative_intensity(spectrum, intensity_from=0.01)


def read(path):
    spectra = [clean(s) for s in load_from_mgf(path)]
    return [s for s in spectra if s is not None and len(s.peaks) > 4]


reference = read(reference_path)
if len(reference) < 50:
    sys.exit("Spec2Vec learns from a collection of spectra, and %d is far too few." % len(reference))
model = train_new_word2vec_model([SpectrumDocument(s, n_decimals=2) for s in reference],
                                 iterations=[rounds], filename=None, vector_size=300,
                                 workers=2, progress_logger=False)
queries = read(query_path)
if not queries:
    sys.exit("No usable spectrum in " + query_path)
measure = Spec2Vec(model=model, intensity_weighting_power=0.5, allowed_missing_percentage=100.0)
scores = calculate_scores(queries, queries, measure, is_symmetric=True).to_array()
names = [s.get("title") or s.get("scans") or ("spectrum %d" % (i + 1)) for i, s in enumerate(queries)]
with open(out_path, "w") as handle:
    handle.write("query\\tmatch\\tscore\\trank\\n")
    for i, name in enumerate(names):
        row = sorted(((scores[i][j], names[j]) for j in range(len(names)) if j != i), reverse=True)
        for rank, (value, other) in enumerate(row[:TOP], 1):
            handle.write("%s\\t%s\\t%.4f\\t%d\\n" % (name, other, value, rank))
print("reference spectra %d, queries %d" % (len(reference), len(queries)))
` },
    license: "Apache-2.0",
    language: "Python",
    homepage: "https://github.com/iomega/spec2vec",
    citation: "Huber F. et al. (2021) Spec2Vec: Improved mass spectral similarity scoring through learning of structural relationships. PLoS Computational Biology 17(2):e1008724.",
    popularity: 0,
  },
  {
    id: "riborex",
    name: "Riborex",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Finds the genes whose translation changes, not just their transcription.",
    description:
      "Ribosome profiling counts the fragments protected by ribosomes, which measures translation, while RNA-seq measures how much message is there. A gene can be translated more without being transcribed more, and only the two together show it. Riborex fits the two sets of counts in a single model, with the engines of DESeq2 or edgeR, which makes it fast and lets it use what those engines already do well. Give two tables of counts, one for the RNA and one for the ribosome fragments, with the same genes in rows, and a sample sheet with two conditions. The result gives, per gene, the change in translation on the log2 scale and the share of errors.",
    inputs: ["expression-matrix", "tsv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Ribosome profiling counts for the same genes", formats: ["expression-matrix", "tsv"] }, { label: "Sample sheet with the condition of each sample", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda riborex \"libgfortran=3\"",
      docker: "docker pull quay.io/biocontainers/riborex:<tag>",
      source: "https://github.com/smithlabcode/riborex",
    },
    settings: [{ setting: COUNT_TEST_ENGINE, text: "{value}" }],
    command:
      "Rscript riborex_te.R {in} {ref} {annot} {set.countTestEngine} {out}",
    script: { name: "riborex_te.R", code: `
# Finds the genes whose translation changes, from RNA-seq and ribosome profiling counts.
# Usage: riborex_te.R rna_counts rpf_counts sheet engine out
suppressMessages(library(riborex))
a <- commandArgs(trailingOnly = TRUE)
rnaPath <- a[1]; rpfPath <- a[2]; sheetPath <- a[3]; engine <- a[4]; outPath <- a[5]
readTable <- function(p) {
  sep <- if (grepl("\\\\.csv$", p)) "," else "\\t"
  read.delim(p, sep = sep, row.names = 1, check.names = FALSE)
}
rna <- readTable(rnaPath); rpf <- readTable(rpfPath)
sheet <- read.delim(sheetPath, sep = "\\t", check.names = FALSE)
if (!all(c("sample", "condition") %in% colnames(sheet)))
  stop("The sample sheet needs the columns sample and condition.")
conds <- unique(as.character(sheet$condition))
if (length(conds) != 2) stop("Riborex compares two conditions, and the sheet holds ")
samples <- as.character(sheet$sample)
for (nm in c("RNA table", "ribosome table")) {
  tab <- if (nm == "RNA table") rna else rpf
  missing <- setdiff(samples, colnames(tab))
  if (length(missing)) stop(paste("Samples missing from the", nm, ":", paste(missing, collapse = ", ")))
}
ordered <- unlist(lapply(conds, function(c) samples[sheet$condition == c]))
rna <- rna[, ordered]; rpf <- rpf[, ordered]
common <- intersect(rownames(rna), rownames(rpf))
if (length(common) < 10) stop("The two tables share fewer than ten genes.")
rna <- round(rna[common, ]); rpf <- round(rpf[common, ])
cond <- factor(as.character(sheet$condition[match(ordered, samples)]), levels = conds)
res <- riborex(rna, rpf, cond, cond, engine = engine)
out <- data.frame(gene = rownames(res),
                  log2TranslationChange = res$log2FoldChange,
                  pvalue = res$pvalue, padj = res$padj)
out <- out[order(out$pvalue), ]
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("genes:", nrow(out), " padj<0.05:", sum(out$padj < 0.05, na.rm = TRUE), "\\n")
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://github.com/smithlabcode/riborex",
    citation: "Li W. et al. (2017) Riborex: fast and flexible identification of differential translation from Ribo-seq data. Bioinformatics 33(11):1735-1737.",
    popularity: 63,
  },
  {
    id: "pypints",
    name: "PINTS",
    dataTypes: ["RNA"],
    category: "Peak calling",
    summary: "Finds where transcription starts, from reads that caught it in the act.",
    description:
      "Assays such as PRO-cap or GRO-cap sequence the RNA a polymerase is still making, so the reads pile up where transcription starts. PINTS looks for those piles with a model of the local background, pairs the ones that face each other on the two strands, and writes three files: the pairs that look like a promoter, the pairs that look like an enhancer, and the peaks it could not pair. It needs the right assay to be named, because each protocol marks a different end of the read. The step writes the paired peaks; the other two files stay beside them in the folder of the run.",
    inputs: ["bam"],
    outputs: ["bed"],
    install: {
      conda: "conda install -c conda-forge -c bioconda pypints",
      docker: "docker pull quay.io/biocontainers/pypints:<tag>",
      source: "https://github.com/hyulab/PINTS",
    },
    settings: [{ setting: NASCENT_ASSAY, text: "{value}" }],
    command:
      "rm -rf pints_out && mkdir -p pints_out && pints_caller --bam-file {in} --exp-type {set.nascentAssay} --save-to pints_out --file-prefix sample --thread {threads} && cp pints_out/sample_1_bidirectional_peaks.bed {out}",
    license: "GPL-3.0-only",
    language: "Python",
    homepage: "https://github.com/hyulab/PINTS",
    citation: "Yao L. et al. (2022) A comparison of experimental assays and analytical methods for genome-wide identification of active enhancers. Nature Biotechnology 40(7):1056-1065.",
    popularity: 24,
  },
  {
    id: "ipyrad",
    name: "ipyrad",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Builds the loci shared by RAD-seq samples and calls their variants.",
    description:
      "Restriction-site associated sequencing reads the same short pieces of the genome in every sample, without needing a reference. ipyrad goes the whole way: it trims the reads, groups them into loci inside each sample, calls the consensus of each locus with its heterozygous positions, groups the loci across samples, then writes the alignment and the variants. It is the usual first step of a study of populations or of close species. Give a sample sheet with one line per sample and its read files. The step reads paired reads of a double-digest protocol with the usual overhang TGCAG. Only the loci seen in enough samples are kept, so a sample with too few reads thins out the whole matrix.",
    inputs: ["fastq"],
    outputs: ["vcf"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda ipyrad \"python=3.11\" cutadapt vsearch \"muscle=3\" bedtools",
      docker: "docker pull quay.io/biocontainers/ipyrad:<tag>",
      source: "https://github.com/dereneaton/ipyrad",
    },
    settings: [{ setting: CLUSTER_IDENTITY, text: "{value}" }],
    command:
      "python3 ipyrad_run.py {in} pairddrad {set.clusterIdentity} {threads} {out}",
    script: { name: "ipyrad_run.py", code: `
# Assembles RAD-seq samples with ipyrad, from a sample sheet, and writes the variants.
# Usage: ipyrad_run.py sheet datatype identity threads out.vcf
import csv
import os
import shutil
import subprocess
import sys

sheet_path, datatype, identity, threads, out_path = sys.argv[1:6]
pairs = {}
with open(sheet_path) as handle:
    reader = csv.reader(handle, delimiter="\\t")
    header = next(reader)
    first = header.index("file") if "file" in header else len(header) - 1
    for fields in reader:
        if not fields or not fields[0]:
            continue
        files = [f for f in fields[first:] if f]
        if files:
            pairs[fields[0]] = files
if len(pairs) < 3:
    sys.exit("ipyrad builds the loci shared by the samples, so it needs at least three of them.")
paired = all(len(f) > 1 for f in pairs.values())
work = os.path.abspath("ipyrad_work")
reads = os.path.join(work, "reads")
shutil.rmtree(work, ignore_errors=True)
os.makedirs(reads)
for name, files in pairs.items():
    safe = "".join(c if c.isalnum() or c in "-_" else "_" for c in name)
    for number, path in enumerate(files[:2], 1):
        link = os.path.join(reads, "%s_R%d_.fastq%s" % (safe, number, ".gz" if path.endswith(".gz") else ""))
        os.symlink(os.path.abspath(path), link)
subprocess.run(["ipyrad", "-n", "run"], cwd=work, check=True, capture_output=True)
params = os.path.join(work, "params-run.txt")
lines = open(params).read().split("\\n")


def put(number, value):
    for i, line in enumerate(lines):
        if ("## [%d] " % number) in line:
            pad = line.index("##")
            lines[i] = value.ljust(pad) + line[pad:]
            return
    sys.exit("ipyrad did not write the parameter %d" % number)


put(1, work)
put(4, os.path.join(reads, "*_R*_.fastq*"))
put(7, datatype if paired else datatype.replace("pair", ""))
put(14, identity)
put(27, "p, s, l, v")
open(params, "w").write("\\n".join(lines))
run = subprocess.run(["ipyrad", "-p", params, "-s", "1234567", "-c", threads, "-f"],
                     cwd=work, capture_output=True, text=True)
print(run.stdout[-3000:])
if run.returncode or "Encountered an Error" in run.stdout:
    sys.exit(run.stdout[-2000:] + run.stderr[-2000:])
vcf = os.path.join(work, "run_outfiles", "run.vcf")
if not os.path.exists(vcf):
    sys.exit("ipyrad wrote no VCF in " + os.path.dirname(vcf))
shutil.copy(vcf, out_path)
stats = os.path.join(work, "run_outfiles", "run_stats.txt")
if os.path.exists(stats):
    print(open(stats).read()[:1500])
` },
    license: "GPL-3.0-only",
    language: "Python",
    homepage: "https://github.com/dereneaton/ipyrad/",
    citation: "Eaton D.A.R. and Overcast I. (2020) ipyrad: Interactive assembly and analysis of RADseq datasets. Bioinformatics 36(8):2592-2594.",
    popularity: 72,
  },
  {
    id: "finestructure",
    name: "fineSTRUCTURE",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Groups people by who shares long stretches of chromosome with whom.",
    description:
      "Two people of the same population share longer stretches of chromosome than two people from far apart. ChromoPainter paints each person's chromosomes with the pieces of the others, and fineSTRUCTURE then groups the people from that painting with a Markov chain, finding structure far finer than a principal component analysis. The step runs both, estimates the parameters of the painting on the data, and writes the group of each person. The genotypes must be phased, in the ChromoPainter phase format, with a recombination file giving the distance between neighbouring positions. The painting is the long part: it grows with the square of the number of people.",
    inputs: ["haplotype-phase"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Recombination distances between the positions", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda finestructure",
      docker: "docker pull quay.io/biocontainers/finestructure:<tag>",
      source: "https://people.maths.bris.ac.uk/~madjl/finestructure/",
    },
    settings: [{ setting: MCMC_GENERATIONS, text: "{value}" }],
    command:
      "fs chromopainter -g {in} -r {ref} -o painting -a 0 0 -in -iM -i 5 && fs finestructure -x {set.mcmcGenerations} -y {set.mcmcGenerations} -z 200 painting.chunkcounts.out mcmc.xml && python3 finestructure_groups.py mcmc.xml {out}",
    script: { name: "finestructure_groups.py", code: `
# Reads the last state of the fineSTRUCTURE chain and writes the group of each individual.
# Usage: finestructure_groups.py mcmc.xml out.tsv
import re
import sys

text = open(sys.argv[1]).read()
states = re.findall(r"<Pop>(.*?)</Pop>", text, re.S)
if not states:
    sys.exit("No population found in " + sys.argv[1] + ": the chain wrote nothing.")
last = states[-1].strip()
groups = re.findall(r"\\(([^)]*)\\)", last)
if not groups:
    sys.exit("The last state of the chain could not be read.")
with open(sys.argv[2], "w") as handle:
    handle.write("individual\\tgroup\\tgroup_size\\n")
    for number, group in enumerate(groups, 1):
        members = [m.strip() for m in group.split(",") if m.strip()]
        for member in members:
            handle.write("%s\\tgroup%d\\t%d\\n" % (member, number, len(members)))
print("groups: %d, individuals: %d" % (len(groups), sum(len(g.split(",")) for g in groups)))
` },
    license: "Free for non-commercial use only",
    language: "C++",
    homepage: "http://paintmychromosomes.com/",
    citation: "Lawson D.J. et al. (2012) Inference of Population Structure using Dense Haplotype Data. PLoS Genetics 8(1):e1002453.",
    popularity: 758,
  },
  {
    id: "plotsr",
    name: "plotsr",
    dataTypes: ["DNA"],
    category: "Comparative genomics",
    summary: "Draws the rearrangements between two assembled genomes.",
    description:
      "Two assemblies of the same species differ by more than substitutions: pieces are inverted, moved, duplicated or missing. plotsr draws those differences along the chromosomes, each kind in its own colour, which is the picture a comparison of genomes usually ends with. It draws what SyRI found, so the step aligns the two genomes with minimap2, runs SyRI, then draws. Both genomes must be assembled to whole chromosomes and their chromosomes must bear the same names, otherwise SyRI refuses to compare them.",
    inputs: ["fasta"],
    outputs: ["png"],
    extraInputs: [{ label: "Reference genome to compare with", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda plotsr syri minimap2 samtools",
      docker: "docker pull quay.io/biocontainers/plotsr:<tag>",
      source: "https://github.com/schneebergerlab/plotsr",
    },
    command:
      "minimap2 -ax asm5 --eqx -t {threads} {ref} {in} | samtools sort -O BAM -o genomes.bam - && samtools index genomes.bam && syri -c genomes.bam -r {ref} -q {in} -F B --prefix pair_ && printf '%s\\tReference\\tlw:1.5\\n%s\\tQuery\\tlw:1.5\\n' {ref} {in} > genomes.txt && plotsr --sr pair_syri.out --genomes genomes.txt -o {out} -W 9 -H 4",
    license: "MIT",
    language: "Python",
    homepage: "https://github.com/schneebergerlab/plotsr",
    citation: "Goel M. and Schneeberger K. (2022) plotsr: visualizing structural similarities and rearrangements between multiple genomes. Bioinformatics 38(10):2922-2926.",
    popularity: 83,
  },
  {
    id: "jass",
    name: "JASS",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Tests several traits at once, to find what one trait alone misses.",
    description:
      "A variant with a small effect on three traits can stay below the threshold in each study and still be real. JASS combines the scores of several genome-wide association studies into one joint test, region by region, and gives the joint p-value next to the best single-trait p-value, so what the joint test adds is plain to see. Give a sample sheet with one line per study and its summary statistics, which must carry a chromosome, a position, an identifier and a Z score. The step treats the studies as independent, which is right for studies on different people and too optimistic for studies that share them. Its filter drops a lone extreme score with no neighbour to support it, so a simulation without linkage comes back empty.",
    inputs: ["tsv", "csv"],
    outputs: ["csv"],
    comparesSamples: true,
    ungrouped: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda jass \"pandas<2\" \"numpy=1.23\"",
      docker: "docker pull quay.io/biocontainers/jass:<tag>",
      source: "https://gitlab.pasteur.fr/statistical-genetics/jass",
    },
    command:
      "python3 jass_run.py {in} {out}",
    script: { name: "jass_run.py", code: `
# Combines several GWAS into one joint test with JASS, from a sample sheet.
# Each line of the sheet is one study, with its summary statistics file.
# Usage: jass_run.py sheet out.csv
import csv
import os
import shutil
import subprocess
import sys

sheet_path, out_path = sys.argv[1], sys.argv[2]
WINDOW = 2_000_000
studies = {}
with open(sheet_path) as handle:
    reader = csv.reader(handle, delimiter="\\t")
    header = next(reader)
    first = header.index("file") if "file" in header else len(header) - 1
    for fields in reader:
        if fields and fields[0] and len(fields) > first and fields[first]:
            studies[fields[0]] = fields[first]
if len(studies) < 2:
    sys.exit("JASS combines several studies: the sheet names %d." % len(studies))

work = os.path.abspath("jass_work")
shutil.rmtree(work, ignore_errors=True)
os.makedirs(work)
names, ends = [], {}
for study, path in studies.items():
    safe = "".join(c if c.isalnum() else "" for c in study).upper() or "STUDY"
    name = "z_SIM_" + safe
    while name in names:
        name += "X"
    names.append(name)
    rows_by_chrom = {}
    with open(path) as handle:
        reader = csv.reader(handle, delimiter="\\t")
        header = next(reader)
        lower = [h.lower() for h in header]
        need = {"chr": None, "pos": None, "snp": None, "a1": None, "a2": None, "z": None}
        for key, words in (("chr", ("chr", "chrom", "chromosome")), ("pos", ("pos", "position", "bp")),
                           ("snp", ("snp", "rsid", "snp_ids", "id", "variant")),
                           ("a1", ("a1", "ref", "a0", "allele1", "ref_allele")),
                           ("a2", ("a2", "alt", "allele2", "alt_allele")), ("z", ("z", "zscore", "z_score"))):
            for word in words:
                if word in lower:
                    need[key] = lower.index(word)
                    break
        missing = [k for k, v in need.items() if v is None and k not in ("a1", "a2")]
        if missing:
            sys.exit("The file of %s needs the columns %s. It has: %s" %
                     (study, ", ".join(missing), ", ".join(header)))
        for fields in reader:
            if not fields:
                continue
            chrom = fields[need["chr"]].replace("chr", "")
            pos = int(float(fields[need["pos"]]))
            line = "%s\\t%d\\t%s\\t%s\\t%s\\n" % (
                fields[need["snp"]], pos,
                fields[need["a1"]] if need["a1"] is not None else "A",
                fields[need["a2"]] if need["a2"] is not None else "G",
                fields[need["z"]])
            rows_by_chrom.setdefault(chrom, []).append(line)
            ends[chrom] = max(ends.get(chrom, 0), pos)
    for chrom, lines in rows_by_chrom.items():
        with open(os.path.join(work, "%s_chr%s.txt" % (name, chrom)), "w") as handle:
            handle.write("rsID\\tpos\\tA0\\tA1\\tZ\\n")
            handle.writelines(lines)

with open(os.path.join(work, "regions.txt"), "w") as handle:
    handle.write("chr\\tstart\\tstop\\n")
    for chrom in sorted(ends, key=lambda c: (len(c), c)):
        start = 0
        while start < ends[chrom]:
            handle.write("chr%s\\t%d\\t%d\\n" % (chrom, start + 1, min(start + WINDOW, ends[chrom] + 1)))
            start += WINDOW
columns = ["Consortium", "Outcome", "FullName", "Type", "Reference", "ReferenceLink",
           "dataLink", "internalDataLink", "Nsample", "Ncase", "Ncontrol"]
with open(os.path.join(work, "summary.csv"), "w") as handle:
    handle.write("\\t".join(columns) + "\\n")
    for name, study in zip(names, studies):
        handle.write("\\t".join(["SIM", name.split("_", 2)[2], study, "quantitative",
                                "given by the user", "NA", "NA", "NA", "10000", "", ""]) + "\\n")
for which in ("cov.txt", "gencov.txt"):
    with open(os.path.join(work, which), "w") as handle:
        handle.write("\\t" + "\\t".join(names) + "\\n")
        for i, name in enumerate(names):
            handle.write(name + "\\t" + "\\t".join("1.0" if i == j else "0.0" for j in range(len(names))) + "\\n")

init = os.path.join(work, "init.hdf5")
run = subprocess.run(["jass", "create-inittable",
                      "--input-data-path", os.path.join(work, "z_SIM_*_chr*.txt"),
                      "--regions-map-path", os.path.join(work, "regions.txt"),
                      "--description-file-path", os.path.join(work, "summary.csv"),
                      "--init-covariance-path", os.path.join(work, "cov.txt"),
                      "--init-genetic-covariance-path", os.path.join(work, "gencov.txt"),
                      "--init-table-path", init], capture_output=True, text=True)
if run.returncode:
    sys.exit(run.stdout[-2000:] + run.stderr[-2000:])
run = subprocess.run(["jass", "create-worktable", "--init-table-path", init,
                      "--phenotypes"] + names +
                     ["--worktable-path", os.path.join(work, "work.hdf5"),
                      "--csv-file-path", out_path, "--omnibus"], capture_output=True, text=True)
if run.returncode:
    sys.exit(run.stdout[-2000:] + run.stderr[-2000:])
print("studies:", ", ".join(studies))
print(run.stdout[-500:])
` },
    license: "MIT",
    language: "Python",
    homepage: "http://statistical-genetics.pages.pasteur.fr/jass/",
    citation: "Julienne H. et al. (2020) JASS: command line and web interface for the joint analysis of GWAS results. NAR Genomics and Bioinformatics 2(1):lqaa003.",
    popularity: 10,
  },
  {
    id: "meneco",
    name: "Meneco",
    dataTypes: ["DNA"],
    category: "Metabolic modelling",
    summary: "Says which reactions are missing from a metabolic network.",
    description:
      "A metabolic network drawn from a genome always has holes, and a hole shows as a compound the model cannot make. Meneco asks the question as a topological one: which smallest set of reactions, taken from a reference network, makes the targets producible from the seeds. It answers with the reactions that are in every solution, those of one smallest solution, and the ones that could replace them, which is more honest than a single filled network. It does not balance any flux, so a completion still has to be checked with a model that does. Name the seeds and the targets with the identifiers of your own network.",
    inputs: ["sbml"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reactions that may be added, as a reference network", formats: ["sbml"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda meneco",
      docker: "docker pull quay.io/biocontainers/meneco:<tag>",
      source: "https://github.com/bioasp/meneco",
    },
    settings: [{ setting: SEED_COMPOUNDS, text: "{value}" }, { setting: TARGET_COMPOUNDS, text: "{value}" }],
    command:
      "python3 meneco_run.py {in} {ref} \"{set.seedCompounds}\" \"{set.targetCompounds}\" {out}",
    script: { name: "meneco_run.py", code: `
# Completes a metabolic network with Meneco: writes the seeds and the targets as SBML,
# asks for the smallest set of reactions that makes the targets producible, and writes it.
# Usage: meneco_run.py draft.sbml repair.sbml "seeds" "targets" out.tsv
import re
import subprocess
import sys

draft, repair, seed_text, target_text, out_path = sys.argv[1:6]


def names(text):
    return [n.strip() for n in re.split(r"[,;\\s]+", text) if n.strip()]


def sbml(path, species):
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<sbml xmlns="http://www.sbml.org/sbml/level2/version1" level="2" version="1">',
             '<model id="set" name="set">',
             '<listOfCompartments><compartment id="c" name="cell"/></listOfCompartments>',
             '<listOfSpecies>']
    for name in species:
        lines.append('<species id="%s" name="%s" compartment="c"/>' % (name, name))
    lines += ['</listOfSpecies>', '</model>', '</sbml>']
    open(path, "w").write("\\n".join(lines) + "\\n")


seeds, targets = names(seed_text), names(target_text)
if not seeds or not targets:
    sys.exit("Meneco needs at least one seed and one target metabolite, written as in the network.")
known = set(re.findall(r'<species[^>]*\\bid="([^"]+)"', open(draft).read()))
unknown = [n for n in seeds + targets if known and n not in known]
if unknown:
    print("These metabolites are not in the draft network, which is allowed but often a mistake: "
          + ", ".join(unknown))
sbml("meneco_seeds.sbml", seeds)
sbml("meneco_targets.sbml", targets)
run = subprocess.run(["meneco.py", "-d", draft, "-s", "meneco_seeds.sbml",
                      "-t", "meneco_targets.sbml", "-r", repair, "--enumerate"],
                     stdout=subprocess.PIPE, stderr=subprocess.PIPE, universal_newlines=True)
print(run.stdout[-4000:])
if run.returncode:
    sys.exit(run.stderr[-2000:])
text = run.stdout
blocks = {}
for title in ("unproducible targets", "essential reactions", "Computing one minimal completion",
              "union of reactions", "common reactions"):
    index = text.find(title)
    if index >= 0:
        chunk = text[index:].split("\\n\\n")[0]
        blocks[title] = re.findall(r'"([^"]+)"', chunk)
with open(out_path, "w") as handle:
    handle.write("reaction\\trole\\n")
    for reaction in blocks.get("Computing one minimal completion", []):
        role = "essential" if reaction in blocks.get("essential reactions", []) else "one minimal completion"
        handle.write("%s\\t%s\\n" % (reaction, role))
    for reaction in blocks.get("union of reactions", []):
        if reaction not in blocks.get("Computing one minimal completion", []):
            handle.write("%s\\tin another completion\\n" % reaction)
missing = blocks.get("unproducible targets", [])
print("unproducible targets in the draft: %d" % len(missing))
` },
    license: "GPLv3+",
    language: "Python",
    homepage: "https://bioasp.github.io/meneco/",
    citation: "Prigent S. et al. (2017) Meneco, a Topology-Based Gap-Filling Tool Applicable to Degraded Genome-Wide Metabolic Networks. PLoS Computational Biology 13(1):e1005276.",
    popularity: 30,
  },
  {
    id: "bakta",
    name: "Bakta",
    dataTypes: ["DNA"],
    category: "Genome annotation",
    summary: "Annotates a bacterial genome against a database of known proteins.",
    description:
      "Bakta annotates a bacterial genome, a plasmid or a metagenome-assembled genome, and it does it without aligning: every predicted protein is hashed and looked up in a database of proteins whose name has already been settled, so two laboratories annotating the same genome get the same names. What the hash does not find goes to the usual searches. It also finds the RNA genes, the CRISPR arrays, the small open reading frames and the origins of replication, and writes GFF3, GenBank, EMBL and a table. The step uses the light database, which is smaller and finds fewer products than the full one.",
    inputs: ["fasta"],
    outputs: ["gff3", "tsv", "genbank", "embl-flat"],
    install: {
      conda: "conda install -c conda-forge -c bioconda \"bakta=1.11.0\" \"ncbi-amrfinderplus=4.0.3\"",
      docker: "docker pull quay.io/biocontainers/bakta=1.11.0:<tag>",
      source: "https://github.com/oschwengers/bakta",
    },
    prepare: "get_database bakta bakta_db download https://zenodo.org/record/14916843/files/db-light.tar.xz",
    command:
      "rm -rf bakta_out && bakta --db {shared}bakta_db/db-light --output bakta_out --prefix sample --threads {threads} --skip-plot --force {in}",
    outputFiles: { gff3: "bakta_out/sample.gff3", tsv: "bakta_out/sample.tsv", genbank: "bakta_out/sample.gbff", "embl-flat": "bakta_out/sample.embl" },
    license: "GPL-3.0-or-later",
    language: "Python",
    homepage: "https://github.com/oschwengers/bakta",
    citation: "Schwengers O. et al. (2021) Bakta: rapid and standardized annotation of bacterial genomes via alignment-free sequence identification. Microbial Genomics 7(11):000685.",
    popularity: 0,
  },
  {
    id: "variancepartition",
    name: "variancePartition",
    dataTypes: ["RNA", "Proteins"],
    category: "Differential expression",
    summary: "Says how much of each gene's variation comes from each part of the design.",
    description:
      "An experiment usually holds several sources of variation at once: the donor, the tissue, the batch, the treatment. variancePartition fits a mixed model per gene and splits its variation between those sources, so you can see what the experiment is really measuring before testing anything. A gene whose variation is mostly batch is a warning; a gene whose variation is mostly donor cannot carry a treatment effect. Give a table with one row per gene and one column per sample, and a sample sheet whose other columns are the factors to weigh. Raw counts are turned into log2 counts per million by the step.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with one column per factor", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-variancepartition",
      docker: "docker pull quay.io/biocontainers/bioconductor-variancepartition:<tag>",
      source: "https://bioconductor.org/packages/variancePartition",
    },
    command:
      "Rscript variancepartition_run.R {in} {ref} {out}",
    script: { name: "variancepartition_run.R", code: `
# Measures how much of each gene's variation comes from each column of the sample sheet.
# Usage: variancepartition_run.R table sheet out
suppressMessages({library(variancePartition); library(BiocParallel)})
a <- commandArgs(trailingOnly = TRUE)
tablePath <- a[1]; sheetPath <- a[2]; outPath <- a[3]
sep <- if (grepl("\\\\.(tsv|txt)$", tablePath)) "\\t" else ","
d <- read.delim(tablePath, sep = sep, row.names = 1, check.names = FALSE)
sheet <- read.delim(sheetPath, sep = "\\t", check.names = FALSE)
if (!"sample" %in% colnames(sheet)) stop("The sample sheet needs a sample column.")
missing <- setdiff(sheet$sample, colnames(d))
if (length(missing)) stop(paste("Samples missing from the table:", paste(missing, collapse = ", ")))
dat <- as.matrix(d[, as.character(sheet$sample)])
mode(dat) <- "numeric"
if (min(dat, na.rm = TRUE) >= 0 && max(dat, na.rm = TRUE) > 1000) {
  cat("The values look like counts, so they are turned into log2 counts per million.\\n")
  lib <- colSums(dat); lib[lib == 0] <- 1
  dat <- log2(t(t(dat) / lib) * 1e6 + 1)
}
info <- as.data.frame(sheet[, setdiff(colnames(sheet), "sample"), drop = FALSE])
rownames(info) <- as.character(sheet$sample)
keep <- names(info)[sapply(info, function(x) length(unique(x)) > 1 && length(unique(x)) < nrow(info))]
if (!length(keep)) stop("No column of the sample sheet holds more than one group.")
cat("Factors read from the sheet:", paste(keep, collapse = ", "), "\\n")
for (k in keep) info[[k]] <- factor(info[[k]])
form <- as.formula(paste("~", paste(sprintf("(1|%s)", keep), collapse = " + ")))
vp <- fitExtractVarPartModel(dat, form, info, BPPARAM = SerialParam())
res <- as.data.frame(sortCols(vp))
res <- cbind(gene = rownames(res), round(res, 5))
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Genes measured:", nrow(res), "\\n")
for (k in c(keep, "Residuals")) if (k %in% colnames(res))
  cat(sprintf("  %s: median share %.3f\\n", k, median(res[[k]])))
` },
    license: "GPL-2",
    language: "R",
    homepage: "https://bioconductor.org/packages/variancePartition",
    citation: "Hoffman G.E. and Schadt E.E. (2016) variancePartition: interpreting drivers of variation in complex gene expression studies. BMC Bioinformatics 17:483.",
    popularity: 0,
  },
  {
    id: "mixomics",
    name: "mixOmics",
    dataTypes: ["RNA", "Proteins"],
    category: "Clustering",
    summary: "Finds the features of two tables that separate the groups together.",
    description:
      "When the same samples are measured twice, by RNA and by protein for instance, looking at each table on its own misses what the two agree on. mixOmics fits both tables at once and keeps, on each component, a short list of features of each table that together separate the groups. The short list is the point: it is what a biologist can check at the bench. Give one table per block, with one row per sample and one column per feature, and a sample sheet whose second column holds the group of each sample. The second block is optional: with one table the step runs sparse PLS-DA instead.",
    inputs: ["tsv", "csv", "expression-matrix"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the group of each sample", formats: ["tsv"] }, { label: "Second block measured on the same samples", formats: ["tsv", "csv", "expression-matrix"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-mixomics",
      docker: "docker pull quay.io/biocontainers/bioconductor-mixomics:<tag>",
      source: "https://bioconductor.org/packages/mixOmics",
    },
    settings: [{ setting: COMPONENTS, text: "{value}" }, { setting: FEATURES_KEPT, text: "{value}" }],
    command:
      "Rscript mixomics_run.R {in} {ref} {set.components} {set.featuresKept} {out} {annot}",
    script: { name: "mixomics_run.R", code: `
# Finds the features of two tables that separate the sample groups together.
# Usage: mixomics_run.R block1 sheet components keep out [block2]
suppressMessages(library(mixOmics))
a <- commandArgs(trailingOnly = TRUE)
p1 <- a[1]; sheetPath <- a[2]; ncomp <- as.integer(a[3]); keepn <- as.integer(a[4]); outPath <- a[5]
p2 <- if (length(a) >= 6 && nzchar(a[6]) && file.exists(a[6])) a[6] else NA
readTable <- function(p) {
  sep <- if (grepl("\\\\.(tsv|txt)$", p)) "\\t" else ","
  m <- as.matrix(read.delim(p, sep = sep, check.names = FALSE))
  mode(m) <- "numeric"; m
}
sheet <- read.delim(sheetPath, sep = "\\t", check.names = FALSE)
grpCol <- setdiff(colnames(sheet), "sample")[1]
if (is.na(grpCol)) stop("The sample sheet needs a column of groups beside sample.")
y <- factor(as.character(sheet[[grpCol]]))
X1 <- readTable(p1)
if (nrow(X1) != length(y)) stop(sprintf("The first table has %d rows and the sheet %d samples.", nrow(X1), length(y)))
rownames(X1) <- as.character(sheet$sample)
blocks <- list(block1 = X1)
if (!is.na(p2)) {
  X2 <- readTable(p2)
  if (nrow(X2) != length(y)) stop("The second table does not have one row per sample.")
  rownames(X2) <- as.character(sheet$sample)
  blocks$block2 <- X2
}
keep <- lapply(blocks, function(b) rep(min(keepn, ncol(b)), ncomp))
if (length(blocks) == 1) {
  fit <- splsda(blocks[[1]], y, ncomp = ncomp, keepX = keep[[1]])
  loads <- list(block1 = selectVar(fit, comp = 1)$name)
  for (k in seq_len(ncomp)) loads[[paste0("block1_comp", k)]] <- selectVar(fit, comp = k)$name
} else {
  fit <- block.splsda(blocks, y, ncomp = ncomp, keepX = keep)
  loads <- list()
  for (b in names(blocks)) for (k in seq_len(ncomp))
    loads[[paste0(b, "_comp", k)]] <- selectVar(fit, block = b, comp = k)[[b]]$name
}
rows <- do.call(rbind, lapply(names(loads), function(n) {
  parts <- strsplit(n, "_comp")[[1]]
  data.frame(block = parts[1], component = parts[2], feature = loads[[n]])
}))
write.table(rows, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Features kept:", nrow(rows), "over", length(blocks), "table(s).\\n")
` },
    license: "GPL (>= 2)",
    language: "R",
    homepage: "https://bioconductor.org/packages/mixOmics",
    citation: "Rohart F. et al. (2017) mixOmics: an R package for 'omics feature selection and multiple data integration. PLoS Computational Biology 13(11):e1005752.",
    popularity: 0,
  },
  {
    id: "microbiomemarker",
    name: "microbiomeMarker",
    dataTypes: ["Metagenomics"],
    category: "Differential expression",
    summary: "Picks the taxa whose abundance separates two groups of samples.",
    description:
      "Finding which bacteria differ between two groups is done in a dozen ways, and the answers rarely agree, because a microbiome table is compositional: when one taxon rises, every other share falls. microbiomeMarker puts the usual methods behind one interface, with the same input and the same output, so that two of them can be run on the same table and compared. The step reports, for each taxon kept, the group it is enriched in, the size of the effect and the corrected p value. Give a table of counts with one row per taxon, a sample sheet whose second column holds the group, and, when you have it, a taxonomy table.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the group of each sample", formats: ["tsv"] }, { label: "Taxonomy of each taxon", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-microbiomemarker",
      docker: "docker pull quay.io/biocontainers/bioconductor-microbiomemarker:<tag>",
      source: "https://www.bioconductor.org/packages/microbiomeMarker",
    },
    settings: [{ setting: MARKER_METHOD, text: "{value}" }],
    command:
      "Rscript microbiomemarker_run.R {in} {ref} {set.markerMethod} {out} {annot}",
    script: { name: "microbiomemarker_run.R", code: `
# Finds the taxa whose abundance differs between the groups of the sample sheet.
# Usage: microbiomemarker_run.R counts sheet method out [taxonomy]
suppressMessages({library(microbiomeMarker); library(phyloseq)})
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; sheetPath <- a[2]; method <- a[3]; outPath <- a[4]
taxPath <- if (length(a) >= 5 && nzchar(a[5]) && file.exists(a[5])) a[5] else NA
sep <- if (grepl("\\\\.(tsv|txt)$", countPath)) "\\t" else ","
cnt <- read.delim(countPath, sep = sep, row.names = 1, check.names = FALSE)
cnt <- as.matrix(cnt); mode(cnt) <- "numeric"
sheet <- read.delim(sheetPath, sep = "\\t", check.names = FALSE)
if (!"sample" %in% colnames(sheet)) stop("The sample sheet needs a sample column.")
grpCol <- setdiff(colnames(sheet), "sample")[1]
if (is.na(grpCol)) stop("The sample sheet needs a column of groups beside sample.")
missing <- setdiff(sheet$sample, colnames(cnt))
if (length(missing)) stop(paste("Samples missing from the table:", paste(missing, collapse = ", ")))
cnt <- cnt[, as.character(sheet$sample)]
meta <- data.frame(group = factor(as.character(sheet[[grpCol]])))
rownames(meta) <- as.character(sheet$sample)
if (nlevels(meta$group) != 2) stop("This step compares exactly two groups.")
args <- list(otu_table(cnt, taxa_are_rows = TRUE), sample_data(meta))
if (!is.na(taxPath)) {
  tx <- read.delim(taxPath, sep = "\\t", row.names = 1, check.names = FALSE)
  tx <- tx[rownames(cnt), , drop = FALSE]
  tx$Species <- rownames(tx)
  args[[length(args) + 1]] <- tax_table(as.matrix(tx))
}
ps <- do.call(phyloseq, args)
res <- switch(method,
  "lefse" = run_lefse(ps, group = "group", norm = "CPM", kw_cutoff = 0.05,
                      lda_cutoff = 2, taxa_rank = "none"),
  "aldex" = run_aldex(ps, group = "group", taxa_rank = "none"),
  "deseq2" = run_deseq2(ps, group = "group", taxa_rank = "none"),
  "edger" = run_edger(ps, group = "group", taxa_rank = "none"),
  stop(paste("Unknown method:", method)))
tab <- marker_table(res)
# marker_table extends data.frame but refuses to be subset down to nothing,
# so rebuild a plain data frame column by column before writing it.
mk <- as.data.frame(lapply(seq_len(ncol(tab)), function(i) tab[[i]]),
                    col.names = colnames(tab), stringsAsFactors = FALSE)
if (!nrow(mk)) {
  cat("No taxon passed the thresholds.\\n")
  write.table(data.frame(), outPath, sep = "\\t", quote = FALSE)
} else {
  write.table(mk, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
  cat("Taxa reported:", nrow(mk), "\\n")
  print(utils::head(mk, 5))
}
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://www.bioconductor.org/packages/microbiomeMarker",
    citation: "Cao Y. et al. (2022) microbiomeMarker: an R/Bioconductor package for microbiome marker identification and visualization. Bioinformatics 38(16):4027-4029.",
    popularity: 132,
  },
  {
    id: "mutational",
    name: "MutationalPatterns",
    dataTypes: ["DNA"],
    category: "Variant annotation",
    summary: "Counts the 96 mutation types of a sample and fits known signatures to them.",
    description:
      "Every process that damages DNA leaves its own pattern: which base changed, into what, and what sits on either side. Counting the 96 possible types of a sample gives that pattern, and comparing it with signatures already described says which processes were at work. MutationalPatterns does both, from a VCF and a reference genome. The step writes the 96 counts, and, when a table of signatures is given, the share of mutations each signature explains. The reference genome package has to be the one the variants were called against, and it has to be installed beside the tool.",
    inputs: ["vcf"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Table of signatures to fit, 96 rows", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-mutationalpatterns bioconductor-bsgenome.hsapiens.ucsc.hg38",
      docker: "docker pull quay.io/biocontainers/bioconductor-mutationalpatterns:<tag>",
      source: "https://bioconductor.org/packages/MutationalPatterns",
    },
    settings: [{ setting: GENOME_PACKAGE, text: "{value}" }],
    command:
      "Rscript mutationalpatterns_run.R {in} {set.genomePackage} {out} {ref}",
    script: { name: "mutationalpatterns_run.R", code: `
# Counts the 96 mutation types of a VCF and, when signatures are given, the share of each.
# Usage: mutationalpatterns_run.R vcf genomePackage out [signatures.tsv]
suppressMessages({library(MutationalPatterns); library(GenomicRanges)})
a <- commandArgs(trailingOnly = TRUE)
vcfPath <- a[1]; genomePkg <- a[2]; outPath <- a[3]
sigPath <- if (length(a) >= 4 && nzchar(a[4]) && file.exists(a[4])) a[4] else NA
if (!requireNamespace(genomePkg, quietly = TRUE))
  stop(paste("The reference genome package", genomePkg, "is not installed."))
suppressMessages(library(genomePkg, character.only = TRUE))
gr <- read_vcfs_as_granges(vcfPath, "sample", genomePkg, type = "snv")
cat("Single base substitutions read:", length(gr[[1]]), "\\n")
mat <- mut_matrix(vcf_list = gr, ref_genome = genomePkg)
out <- data.frame(mutation_type = rownames(mat), count = as.integer(mat[, 1]))
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
top <- out[order(-out$count), ][1:5, ]
cat("Most frequent types:\\n"); print(top, row.names = FALSE)
if (!is.na(sigPath)) {
  sigs <- as.matrix(read.delim(sigPath, row.names = 1, check.names = FALSE))
  common <- intersect(rownames(mat), rownames(sigs))
  if (length(common) < 96) cat("Warning: only", length(common), "of the 96 types are in the signature table.\\n")
  fit <- fit_to_signatures(mat[common, , drop = FALSE], sigs[common, , drop = FALSE])
  contrib <- fit$contribution[, 1]
  share <- contrib / sum(contrib)
  sharePath <- sub("\\\\.(tsv|txt)$", "", outPath)
  write.table(data.frame(signature = names(share), mutations = round(contrib, 1),
                         share = round(share, 4)),
              paste0(sharePath, "_signatures.tsv"), sep = "\\t", quote = FALSE, row.names = FALSE)
  cat("Share of each signature:\\n")
  for (s in names(share)) cat(sprintf("  %s: %.3f\\n", s, share[[s]]))
}
` },
    license: "MIT",
    language: "R",
    homepage: "https://bioconductor.org/packages/MutationalPatterns",
    citation: "Manders F. et al. (2022) MutationalPatterns: the one stop shop for the analysis of mutational processes. BMC Genomics 23:134.",
    popularity: 212,
  },
  {
    id: "dmrcaller",
    name: "DMRcaller",
    dataTypes: ["DNA"],
    category: "Methylation",
    summary: "Finds the regions whose methylation differs between two conditions.",
    description:
      "A single cytosine rarely tells much, because its depth is small and its level moves on its own. What matters is a stretch of neighbouring cytosines that all move the same way. DMRcaller cuts the genome into bins, compares the methylation of the two conditions in each bin, keeps the bins that pass the tests and merges the neighbours into regions. It works in the CG context like the animal tools, and also in CHG and CHH, which plants need. Give a sample sheet with the columns sample, condition and file, each file being a cytosine report; the replicates of a condition are pooled.",
    inputs: ["cytosine-report"],
    outputs: ["tsv"],
    comparesSamples: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-dmrcaller",
      docker: "docker pull quay.io/biocontainers/bioconductor-dmrcaller:<tag>",
      source: "https://bioconductor.org/packages/DMRcaller",
    },
    settings: [{ setting: METHYLATION_CONTEXT, text: "{value}" }, { setting: METHYLATION_BIN, text: "{value}" }],
    command:
      "Rscript dmrcaller_run.R {in} {set.methylationContext} {set.methylationBin} {out}",
    script: { name: "dmrcaller_run.R", code: `
# Compares the methylation of two conditions and reports the differentially methylated regions.
# Usage: dmrcaller_run.R sheet context binSize out
# The sheet holds the columns sample, condition and file (a Bismark CX report).
suppressMessages({library(DMRcaller); library(GenomicRanges)})
a <- commandArgs(trailingOnly = TRUE)
sheetPath <- a[1]; context <- a[2]; binSize <- as.integer(a[3]); outPath <- a[4]
sheet <- read.delim(sheetPath, sep = "\\t", check.names = FALSE)
for (col in c("sample", "condition", "file"))
  if (!col %in% colnames(sheet)) stop(paste("The sample sheet needs the column", col))
conds <- unique(as.character(sheet$condition))
if (length(conds) != 2) stop("This step compares exactly two conditions.")
pool <- function(files) {
  gr <- lapply(files, function(f) readBismark(f))
  if (length(gr) == 1) gr[[1]] else poolMethylationDatasets(GRangesList(gr))
}
a1 <- pool(as.character(sheet$file[sheet$condition == conds[1]]))
a2 <- pool(as.character(sheet$file[sheet$condition == conds[2]]))
cat("Cytosines read:", length(a1), "and", length(a2), "\\n")
dmrs <- computeDMRs(a1, a2, context = context, method = "bins", binSize = binSize,
                    test = "score", pValueThreshold = 0.01, minCytosinesCount = 4,
                    minProportionDifference = 0.2, minGap = 200, minSize = 500,
                    minReadsPerCytosine = 4, cores = 1)
if (!length(dmrs)) {
  cat("No region passed the thresholds.\\n")
  write.table(data.frame(), outPath, sep = "\\t", quote = FALSE)
} else {
  df <- data.frame(chrom = as.character(seqnames(dmrs)), start = start(dmrs), end = end(dmrs),
                   cytosines = dmrs$cytosinesCount, difference = round(dmrs$proportion2 - dmrs$proportion1, 4),
                   direction = ifelse(dmrs$proportion2 > dmrs$proportion1, "hyper", "hypo"),
                   pValue = signif(dmrs$pValue, 3))
  write.table(df, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
  cat("Regions reported:", nrow(df), "in the", context, "context.\\n")
  print(utils::head(df[order(df$pValue), ], 5), row.names = FALSE)
}
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://bioconductor.org/packages/DMRcaller",
    citation: "Catoni M. et al. (2018) DMRcaller: a versatile R/Bioconductor package for detection and visualization of differentially methylated regions in CpG and non-CpG contexts. Nucleic Acids Research 46(19):e114.",
    popularity: 0,
  },
  {
    id: "epialleler",
    name: "epialleleR",
    dataTypes: ["DNA"],
    category: "Methylation",
    summary: "Reads the methylation of each molecule, not only the average of each site.",
    description:
      "Averaging the reads at a cytosine hides how the methylation is spread: ten half-methylated molecules and five fully methylated ones among ten give the same average, and only the second case is an epimutation. epialleleR reads each aligned read as a whole, counts how many of its cytosines are methylated, and calls the read methylated when that share passes a threshold. The step writes the usual report per cytosine and the frequency of methylated epialleles, which is what finds a rare methylated clone in a mixture. The BAM has to come from a bisulfite mapper, with the methylation call string Bismark writes.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Regions to report on", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-epialleler",
      docker: "docker pull quay.io/biocontainers/bioconductor-epialleler:<tag>",
      source: "http://bioconductor.org/packages/epialleleR/",
    },
    settings: [{ setting: EPIALLELE_THRESHOLD, text: "{value}" }],
    command:
      "Rscript epialleler_run.R {in} {set.epialleleThreshold} {out} {annot}",
    script: { name: "epialleler_run.R", code: `
# Reads the methylation of each cytosine and the share of reads that carry a
# methylated epiallele, from a BAM aligned by a bisulfite mapper (Bismark tags).
# Usage: epialleler_run.R bam threshold out [regions.bed]
suppressMessages(library(epialleleR))
a <- commandArgs(trailingOnly = TRUE)
bamPath <- a[1]; thr <- as.numeric(a[2]); outPath <- a[3]
bedPath <- if (length(a) >= 4 && nzchar(a[4]) && file.exists(a[4])) a[4] else NA
cyt <- generateCytosineReport(bamPath, threshold.reads = FALSE, report.context = "CG")
cyt <- cyt[!is.na(cyt$meth) & (cyt$meth + cyt$unmeth) > 0, ]
df <- data.frame(chrom = as.character(cyt$rname), position = cyt$pos,
                 context = as.character(cyt$context),
                 methylated = cyt$meth, unmethylated = cyt$unmeth)
df$level <- round(df$methylated / (df$methylated + df$unmethylated), 4)
write.table(df, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Cytosines reported:", nrow(df), "\\n")
cat("Average methylation:", round(sum(df$methylated) / sum(df$methylated + df$unmethylated), 4), "\\n")
# frequence des epialleles (VEF) : par cytosine, la part des lectures dont la
# proportion de CpG methylees passe le seuil
hyper <- generateCytosineReport(bamPath, threshold.reads = TRUE, threshold.context = "CG",
                                min.context.beta = thr, report.context = "CG")
hyper <- hyper[!is.na(hyper$meth) & (hyper$meth + hyper$unmeth) > 0, ]
if (nrow(hyper)) {
  share <- sum(hyper$meth) / sum(hyper$meth + hyper$unmeth)
  cat("Average epiallele frequency at the threshold of", thr, ":", round(share, 4), "\\n")
  write.table(data.frame(threshold = thr, average_epiallele_frequency = round(share, 4)),
              sub("\\\\.(tsv|txt)$", "_epialleles.tsv", outPath), sep = "\\t",
              quote = FALSE, row.names = FALSE)
}
if (!is.na(bedPath)) {
  bed <- generateBedReport(bamPath, bed = bedPath, report.type = "VEF",
                           threshold.reads = TRUE, min.context.beta = thr)
  write.table(as.data.frame(bed), sub("\\\\.(tsv|txt)$", "_regions.tsv", outPath),
              sep = "\\t", quote = FALSE, row.names = FALSE)
  cat("Regions reported:", nrow(as.data.frame(bed)), "\\n")
}
` },
    license: "Artistic-2.0",
    language: "R",
    homepage: "http://bioconductor.org/packages/epialleleR/",
    citation: "Nikolaienko O. et al. (2022) epialleleR: an R/Bioconductor package for sensitive allele-specific methylation analysis in NGS data. GigaScience 12:giad087.",
    popularity: 24,
  },
  {
    id: "aneufinder",
    name: "AneuFinder",
    dataTypes: ["DNA"],
    category: "Structural variants",
    summary: "Reads the number of copies of each part of the genome of one cell.",
    description:
      "A single cell is sequenced shallowly, so its copy number cannot be read from the depth at one position; it has to come from the number of reads falling in wide bins. AneuFinder counts the reads per bin, finds where the count jumps, and gives each segment a whole number of copies, which is what a karyotype is. It was written for single cells and tolerates the uneven coverage they give. The step reports the segments with their number of copies and the count of each bin. Give an aligned BAM of one cell and choose a bin wide enough for the number of reads it holds.",
    inputs: ["bam"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-aneufinder",
      docker: "docker pull quay.io/biocontainers/bioconductor-aneufinder:<tag>",
      source: "http://bioconductor.org/packages/release/bioc/html/AneuFinder.html",
    },
    settings: [{ setting: CNV_BIN, text: "{value}" }],
    command:
      "Rscript aneufinder_run.R {in} {set.cnvBin} {out}",
    script: { name: "aneufinder_run.R", code: `
# Finds the copy number of each part of the genome from the reads of a single cell.
# Usage: aneufinder_run.R bam binSize out [blacklist.bed]
suppressMessages({library(AneuFinder); library(GenomicRanges)})
a <- commandArgs(trailingOnly = TRUE)
# A size can be written 200k or 2M, so read the suffix.
readSize <- function(x) {
  x <- trimws(x)
  mult <- c(k = 1e3, K = 1e3, m = 1e6, M = 1e6, g = 1e9, G = 1e9)
  last <- substr(x, nchar(x), nchar(x))
  if (last %in% names(mult)) round(as.numeric(substr(x, 1, nchar(x) - 1)) * mult[[last]])
  else round(as.numeric(x))
}
bamPath <- a[1]; binSize <- readSize(a[2]); outPath <- a[3]
work <- file.path(dirname(outPath), "aneufinder_work")
dir.create(work, showWarnings = FALSE, recursive = TRUE)
bins <- binReads(bamPath, assembly = NULL, binsizes = binSize, chromosomes = NULL,
                 pairedEndReads = FALSE)
cat("Bins of", binSize, "bases:", length(bins[[1]]), "\\n")
model <- findCNVs(bins[[1]], eps = 0.01, max.time = 300, method = "edivisive")
seg <- model$segments
df <- data.frame(chrom = as.character(seqnames(seg)), start = start(seg), end = end(seg),
                 copies = as.integer(sub("-somy", "", as.character(seg$state))),
                 state = as.character(seg$state))
write.table(df, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Segments found:", nrow(df), "\\n")
print(df, row.names = FALSE)
binsOut <- sub("\\\\.(tsv|txt)$", "_bins.tsv", outPath)
b <- model$bins
write.table(data.frame(chrom = as.character(seqnames(b)), start = start(b), end = end(b),
                       reads = b$counts, state = as.character(b$state)),
            binsOut, sep = "\\t", quote = FALSE, row.names = FALSE)
` },
    license: "Artistic-2.0",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/AneuFinder.html",
    citation: "Bakker B. et al. (2016) Single-cell sequencing reveals karyotype heterogeneity in murine and human malignancies. Genome Biology 17:115.",
    popularity: 70,
  },
  {
    id: "bamsignals",
    name: "bamsignals",
    dataTypes: ["DNA", "RNA"],
    category: "Genome arithmetic",
    summary: "Counts the reads of a BAM in each region, without writing a coverage file.",
    description:
      "Many analyses need nothing more than the number of reads in each region, or their profile along it, and writing a whole coverage track to get there wastes time and disk. bamsignals reads the indexed BAM directly and gives the count of every region, which is what a count table, a quality check or a quick comparison between regions needs. The counts are exact: a read is counted where its start falls, as the samtools count does. Give an indexed BAM and a BED whose fourth column names the regions; the step also writes the number of reads per kilobase.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Regions to count in", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-bamsignals",
      docker: "docker pull quay.io/biocontainers/bioconductor-bamsignals:<tag>",
      source: "https://bioconductor.org/packages/bamsignals",
    },
    command:
      "Rscript bamsignals_run.R {in} {annot} {out}",
    script: { name: "bamsignals_run.R", code: `
# Counts the reads of a BAM in each region, and their profile along it.
# Usage: bamsignals_run.R bam regions.bed out [minMapq]
suppressMessages({library(bamsignals); library(GenomicRanges)})
a <- commandArgs(trailingOnly = TRUE)
bamPath <- a[1]; bedPath <- a[2]; outPath <- a[3]
mapq <- if (length(a) >= 4 && nzchar(a[4])) as.integer(a[4]) else 0
d <- read.delim(bedPath, header = FALSE, comment.char = "#")
gr <- GRanges(as.character(d[[1]]), IRanges(d[[2]] + 1, d[[3]]))
names(gr) <- if (ncol(d) >= 4) as.character(d[[4]]) else paste0("region", seq_along(gr))
if (ncol(d) >= 6) GenomicRanges::strand(gr) <- as.character(d[[6]])
cat("Regions read:", length(gr), "\\n")
counts <- bamCount(bamPath, gr, mapqual = mapq, verbose = FALSE)
df <- data.frame(region = names(gr), chrom = as.character(seqnames(gr)),
                 start = start(gr) - 1, end = end(gr), reads = as.integer(counts))
df$reads_per_kb <- round(df$reads / ((df$end - df$start) / 1000), 3)
write.table(df, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Reads counted:", sum(df$reads), "over", nrow(df), "regions.\\n")
print(utils::head(df, 5), row.names = FALSE)
` },
    license: "GPL-2",
    language: "R",
    homepage: "https://bioconductor.org/packages/bamsignals",
    citation: "Mammana A. and Helmuth J. (2025) bamsignals: extract read count signals from bam files. Bioconductor package.",
    popularity: 0,
  },
  {
    id: "ccrepe",
    name: "ccrepe",
    dataTypes: ["Metagenomics"],
    category: "Functional analysis",
    summary: "Finds the taxa that really covary, despite the compositional effect.",
    description:
      "In a microbiome table every column adds up to one, so when one taxon rises every other share falls: a plain correlation finds pairs that move together only because of that constraint. ccrepe compares the correlation of each pair with what renormalised, permuted data of the same shape would give, and keeps only what stands out from it. The step reports every pair with its similarity, its p value and its corrected q value. Give a table with one row per taxon and one column per sample; shares and counts both work, since the step renormalises the columns itself.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-ccrepe",
      docker: "docker pull quay.io/biocontainers/bioconductor-ccrepe:<tag>",
      source: "https://bioconductor.org/packages/ccrepe",
    },
    settings: [{ setting: PERMUTATIONS, text: "{value}" }],
    command:
      "Rscript ccrepe_run.R {in} {set.permutations} {out}",
    script: { name: "ccrepe_run.R", code: `
# Finds the pairs of taxa that really covary, despite the compositional effect.
# Usage: ccrepe_run.R table iterations out
suppressMessages(library(ccrepe))
a <- commandArgs(trailingOnly = TRUE)
tablePath <- a[1]; iters <- as.integer(a[2]); outPath <- a[3]
sep <- if (grepl("\\\\.(tsv|txt)$", tablePath)) "\\t" else ","
d <- read.delim(tablePath, sep = sep, row.names = 1, check.names = FALSE)
m <- t(as.matrix(d)); mode(m) <- "numeric"     # ccrepe reads samples in rows
cat("Samples:", nrow(m), " features:", ncol(m), "\\n")
rs <- rowSums(m, na.rm = TRUE)
if (max(rs) > 1.5) {
  cat("The rows do not add up to one, so the table is turned into shares.\\n")
  m <- m / rs
}
res <- ccrepe(x = m, sim.score = cor, iterations = iters, min.subj = 5, verbose = FALSE)
idx <- which(upper.tri(res$sim.score), arr.ind = TRUE)
df <- data.frame(feature1 = colnames(m)[idx[, 1]], feature2 = colnames(m)[idx[, 2]],
                 similarity = round(res$sim.score[idx], 4),
                 p_value = signif(res$p.values[idx], 4),
                 q_value = signif(res$q.values[idx], 4))
df <- df[!is.na(df$q_value), ]
df <- df[order(df$q_value, df$p_value), ]
write.table(df, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Pairs tested:", nrow(df), " under q = 0.05:", sum(df$q_value < 0.05), "\\n")
print(utils::head(df, 5), row.names = FALSE)
` },
    license: "MIT",
    language: "R",
    homepage: "https://bioconductor.org/packages/ccrepe",
    citation: "Schwager E. et al. (2024) ccrepe: compositionality corrected by permutation and renormalization. Bioconductor package.",
    popularity: 0,
  },
  {
    id: "rgreat",
    name: "rGREAT",
    dataTypes: ["DNA"],
    category: "Functional analysis",
    summary: "Tests which gene sets are enriched near a list of regions.",
    description:
      "A list of peaks says nothing by itself; what it means comes from the genes they sit near. Testing that properly is not a matter of counting genes, because a long gene catches more peaks than a short one: the test has to weigh each gene by the share of the genome it governs. rGREAT does that locally, with the regions, the gene starts and the gene sets you give it, so nothing leaves the machine. The step reports, per gene set, the share of the genome it covers, the number of regions that hit it, the enrichment and the corrected p value.",
    inputs: ["bed"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Gene sets to test", formats: ["gmt"] }, { label: "Start of each gene, name in the fourth column and strand in the sixth", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-rgreat",
      docker: "docker pull quay.io/biocontainers/bioconductor-rgreat:<tag>",
      source: "https://bioconductor.org/packages/rGREAT",
    },
    settings: [{ setting: GENE_EXTENSION, text: "{value}" }],
    command:
      "Rscript rgreat_run.R {in} {ref} {annot} {out} {set.geneExtension}",
    script: { name: "rgreat_run.R", code: `
# Tests which gene sets are enriched near a list of regions, without any web service.
# Usage: rgreat_run.R regions.bed geneSets.gmt tss.bed out [extension]
suppressMessages({library(rGREAT); library(GenomicRanges)})
a <- commandArgs(trailingOnly = TRUE)
regPath <- a[1]; gmtPath <- a[2]; tssPath <- a[3]; outPath <- a[4]
# A size can be written 200k or 2M, so read the suffix.
readSize <- function(x) {
  x <- trimws(x)
  mult <- c(k = 1e3, K = 1e3, m = 1e6, M = 1e6, g = 1e9, G = 1e9)
  last <- substr(x, nchar(x), nchar(x))
  if (last %in% names(mult)) round(as.numeric(substr(x, 1, nchar(x) - 1)) * mult[[last]])
  else round(as.numeric(x))
}
ext <- if (length(a) >= 5 && nzchar(a[5])) readSize(a[5]) else 50000
sizePath <- if (length(a) >= 6 && nzchar(a[6]) && file.exists(a[6])) a[6] else NA
readBed <- function(p) {
  d <- read.delim(p, header = FALSE, comment.char = "#")
  gr <- GRanges(as.character(d[[1]]), IRanges(d[[2]] + 1, d[[3]]))
  if (ncol(d) >= 4) names(gr) <- as.character(d[[4]])
  # rGREAT wants a real strand on the TSS, so take column 6 when it is there.
  if (ncol(d) >= 6) GenomicRanges::strand(gr) <- as.character(d[[6]])
  gr
}
reg <- readBed(regPath)
tss <- readBed(tssPath)
if (is.null(names(tss))) stop("The TSS file needs the gene name in its fourth column.")
# rGREAT reads the gene name in the meta column gene_id.
GenomicRanges::mcols(tss)$gene_id <- names(tss)
if (!is.na(sizePath)) {
  sz <- read.delim(sizePath, header = FALSE)
  v <- setNames(as.numeric(sz[[2]]), as.character(sz[[1]]))
  common <- intersect(names(v), GenomeInfoDb::seqlevels(tss))
  GenomeInfoDb::seqlengths(tss)[common] <- v[common]
}
sets <- lapply(strsplit(readLines(gmtPath), "\\t"), function(x) x[-(1:2)])
names(sets) <- sapply(strsplit(readLines(gmtPath), "\\t"), function(x) x[1])
sets <- sets[sapply(sets, length) > 0]
cat("Regions:", length(reg), " genes:", length(tss), " gene sets:", length(sets), "\\n")
res <- great(reg, sets, tss, extend_from = "TSS",
             basal_upstream = 5000, basal_downstream = 1000, extension = ext,
             # exclude = NULL keeps the step offline: the default asks UCSC for the
             # list of assembly gaps.
             exclude = NULL, verbose = FALSE)
tb <- getEnrichmentTable(res)
write.table(tb, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Gene sets tested:", nrow(tb), "\\n")
print(utils::head(tb[, c("id", "genome_fraction", "observed_region_hits", "fold_enrichment", "p_adjust")], 5),
      row.names = FALSE)
` },
    license: "MIT + file LICENSE",
    language: "R",
    homepage: "https://bioconductor.org/packages/rGREAT",
    citation: "Gu Z. and Hubschmann D. (2023) rGREAT: an R/Bioconductor package for functional enrichment on genomic regions. Bioinformatics 39(1):btac745.",
    popularity: 0,
  },
  {
    id: "immunedeconv",
    name: "immunedeconv",
    dataTypes: ["RNA"],
    category: "Quantification",
    summary: "Estimates the share of each immune cell type in a bulk sample.",
    description:
      "A piece of tissue read by RNA-seq mixes the messages of every cell it held. Several methods undo that mixture, each with its own reference profiles and its own output: some give shares that add up to one and can be compared between cell types, others give scores that can only be compared between samples. immunedeconv runs them through one interface with one input, which is the only honest way to see how much a conclusion depends on the method chosen. Give a table of expression in TPM with gene symbols in the first column, and read the result as the methods intend.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda r-immunedeconv",
      docker: "docker pull quay.io/biocontainers/r-immunedeconv:<tag>",
      source: "https://github.com/grst/immune_deconvolution_benchmark",
    },
    settings: [{ setting: DECONV_METHOD, text: "{value}" }],
    command:
      "Rscript immunedeconv_run.R {in} {set.deconvMethod} {out}",
    script: { name: "immunedeconv_run.R", code: `
# Estimates the share of each immune cell type in every sample of an expression table.
# Usage: immunedeconv_run.R table method out
suppressMessages(library(immunedeconv))
a <- commandArgs(trailingOnly = TRUE)
tablePath <- a[1]; method <- a[2]; outPath <- a[3]
sep <- if (grepl("\\\\.(tsv|txt)$", tablePath)) "\\t" else ","
d <- read.delim(tablePath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
cat("Genes:", nrow(m), " samples:", ncol(m), " method:", method, "\\n")
res <- deconvolute(m, method)
res <- as.data.frame(res)
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Cell types reported:", nrow(res), "\\n")
num <- res[, -1, drop = FALSE]
cat("Average share of each cell type:\\n")
for (i in seq_len(nrow(res)))
  cat(sprintf("  %s: %.4f\\n", res[[1]][i], mean(as.numeric(num[i, ]))))
` },
    license: "BSD-3-Clause",
    language: "R",
    homepage: "https://github.com/grst/immune_deconvolution_benchmark",
    citation: "Sturm G. et al. (2019) Comprehensive evaluation of transcriptome-based cell-type quantification methods for immuno-oncology. Bioinformatics 35(14):i436-i445.",
    popularity: 100,
  },
  {
    id: "pwmenrich",
    name: "PWMEnrich",
    dataTypes: ["DNA"],
    category: "Motif discovery",
    summary: "Tells whether a binding site is over-represented in a set of sequences.",
    description:
      "Scanning sequences for a motif always finds hits, because a short pattern turns up by chance; the question is whether there are more of them than the sequences would give on their own. PWMEnrich answers it by first learning, on a background set, how the score of that motif is distributed, and then scoring the sequences of interest against that. The step gives a p value for the whole set and one per sequence, so a list of peaks can be sorted by how well it carries the site. Give the matrix with one line per base, in the order A, C, G, T, and a background set of sequences; without one the step shuffles the input, which is a weaker control.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Position weight matrix of the site", formats: ["pwm-matrix"] }, { label: "Background sequences", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-pwmenrich",
      docker: "docker pull quay.io/biocontainers/bioconductor-pwmenrich:<tag>",
      source: "https://bioconductor.org/packages/PWMEnrich",
    },
    command:
      "Rscript pwmenrich_run.R {in} {ref} {out} {annot}",
    script: { name: "pwmenrich_run.R", code: `
# Tells whether a binding site is over-represented in a set of sequences.
# Usage: pwmenrich_run.R sequences.fa matrix out [background.fa]
suppressMessages({library(PWMEnrich); library(Biostrings)})
a <- commandArgs(trailingOnly = TRUE)
seqPath <- a[1]; matPath <- a[2]; outPath <- a[3]
bgPath <- if (length(a) >= 4 && nzchar(a[4]) && file.exists(a[4])) a[4] else NA
seqs <- readDNAStringSet(seqPath)
cat("Sequences read:", length(seqs), "\\n")
m <- as.matrix(read.table(matPath))
if (nrow(m) != 4) stop("The matrix needs one line per base, in the order A, C, G, T.")
rownames(m) <- c("A", "C", "G", "T")
# toPWM turns the counts into a weight matrix and keeps the name of the motif.
pwm <- toPWM(list(motif = m), ids = "motif", targets = "motif")[[1]]
if (!is.na(bgPath)) {
  bg <- readDNAStringSet(bgPath)
  cat("Background sequences:", length(bg), "\\n")
} else {
  cat("No background given, so the sequences themselves are shuffled to make one.\\n")
  bg <- DNAStringSet(sapply(as.character(seqs), function(s)
    paste(sample(strsplit(s, "")[[1]]), collapse = "")))
}
bgModel <- makeBackground(list(pwm), bg.seq = bg, type = "logn", algorithm = "human",
                          verbose = FALSE)
res <- motifEnrichment(seqs, bgModel, verbose = FALSE)
grp <- groupReport(res)
seqScores <- data.frame(sequence = names(seqs),
                        raw_score = as.numeric(res$sequence.nobg[, 1]),
                        p_value = signif(as.numeric(res$sequence.bg[, 1]), 4))
seqScores <- seqScores[order(seqScores$p_value), ]
write.table(seqScores, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Group p-value for the whole set:", signif(grp$p.value[1], 4), "\\n")
cat("Sequences under p = 0.01:", sum(seqScores$p_value < 0.01), "\\n")
write.table(data.frame(motif = "motif", group_p_value = signif(grp$p.value[1], 4),
                       sequences_below_0.01 = sum(seqScores$p_value < 0.01),
                       sequences = nrow(seqScores)),
            sub("\\\\.(tsv|txt)$", "_summary.tsv", outPath), sep = "\\t",
            quote = FALSE, row.names = FALSE)
` },
    license: "LGPL (>= 2)",
    language: "R",
    homepage: "https://bioconductor.org/packages/PWMEnrich",
    citation: "Stojnic R. and Diez D. (2015) PWMEnrich: PWM enrichment analysis. Bioconductor package.",
    popularity: 0,
  },
  {
    id: "podkat",
    name: "podkat",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Tests whether the rare variants of each region go with a trait.",
    description:
      "A rare variant is seen in too few people to be tested on its own, so the test has to gather the variants of a region and ask whether the region as a whole goes with the trait. podkat does that with a kernel test, which does not mind that some variants raise the trait and others lower it. Give a VCF of the variants and a table with one line per sample: the first column holds the sample name, as written in the VCF, and the next one the trait. Regions can be supplied as a BED, otherwise the genome is cut into equal windows.",
    inputs: ["vcf", "bcf"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Trait of each sample", formats: ["tsv", "csv"] }, { label: "Regions to test", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-podkat",
      docker: "docker pull quay.io/biocontainers/bioconductor-podkat:<tag>",
      source: "https://bioconductor.org/packages/podkat",
    },
    settings: [{ setting: RARE_WINDOW, text: "{value}" }],
    command:
      "Rscript podkat_run.R {in} {ref} {set.rareWindow} {out} {annot}",
    script: { name: "podkat_run.R", code: `
# Tests, window by window, whether the rare variants of a region go with the trait.
# Usage: podkat_run.R vcf phenotype windowSize out [regions.bed]
suppressMessages({library(podkat); library(GenomicRanges); library(Rsamtools)})
a <- commandArgs(trailingOnly = TRUE)
vcfPath <- a[1]; phenoPath <- a[2]; winSize <- a[3]; outPath <- a[4]
bedPath <- if (length(a) >= 5 && nzchar(a[5]) && file.exists(a[5])) a[5] else NA
readSize <- function(x) {
  x <- trimws(x); mult <- c(k = 1e3, K = 1e3, m = 1e6, M = 1e6)
  last <- substr(x, nchar(x), nchar(x))
  if (last %in% names(mult)) round(as.numeric(substr(x, 1, nchar(x) - 1)) * mult[[last]])
  else round(as.numeric(x))
}
win <- readSize(winSize)
pheno <- read.delim(phenoPath, sep = "\\t", check.names = FALSE)
if (ncol(pheno) < 2) stop("The phenotype file needs a sample column and a trait column.")
names(pheno)[1:2] <- c("sample", "trait")
# the VCF has to be compressed and indexed to be read window by window
gz <- paste0(basename(vcfPath), ".bgz")
if (!grepl("\\\\.(gz|bgz)$", vcfPath)) {
  bgzip(vcfPath, dest = gz, overwrite = TRUE)
} else {
  file.copy(vcfPath, gz, overwrite = TRUE)
}
indexTabix(gz, format = "vcf")
tf <- TabixFile(gz)
z <- readGenotypeMatrix(tf)
cat("Variants read:", ncol(z), " samples:", nrow(z), "\\n")
keep <- intersect(rownames(z), as.character(pheno$sample))
if (length(keep) < 10) stop("Fewer than ten samples are both in the VCF and in the phenotype file.")
pheno <- pheno[match(keep, pheno$sample), ]
z <- z[keep, ]
if (!is.na(bedPath)) {
  d <- read.delim(bedPath, header = FALSE, comment.char = "#")
  windows <- GRanges(as.character(d[[1]]), IRanges(d[[2]] + 1, d[[3]]))
  if (ncol(d) >= 4) names(windows) <- as.character(d[[4]])
} else {
  sq <- seqinfo(tf)
  windows <- partitionRegions(GRanges(seqnames(sq), IRanges(1, seqlengths(sq))),
                              width = win, overlap = 0)
}
cat("Windows tested:", length(windows), "\\n")
# podkat matches the samples by the row names of the phenotype table.
rownames(pheno) <- as.character(pheno$sample)
model <- nullModel(trait ~ 1, pheno)
res <- assocTest(z, model, windows)
res <- p.adjust(res, method = "BH")
# the result is a GRanges: its columns hold the p value of each window
tb <- as.data.frame(res)
tb <- cbind(window = rownames(tb), tb)
names(tb)[names(tb) == "p.value"] <- "p_value"
if ("p.value.adj" %in% names(tb)) names(tb)[names(tb) == "p.value.adj"] <- "p_adjusted"
if (!"p_adjusted" %in% names(tb)) tb$p_adjusted <- stats::p.adjust(tb$p_value, method = "BH")
tb <- tb[!is.na(tb$p_value), ]
tb <- tb[order(tb$p_value), ]
write.table(tb, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Windows with a p value:", nrow(tb), " under 0.05 after correction:",
    sum(tb$p_adjusted < 0.05, na.rm = TRUE), "\\n")
print(utils::head(tb, 5), row.names = FALSE)
` },
    license: "GPL (>= 2)",
    language: "R",
    homepage: "https://bioconductor.org/packages/podkat",
    citation: "Bodenhofer U. (2025) podkat: an R package for association testing involving rare and private variants. Bioconductor package.",
    popularity: 0,
  },
  {
    id: "pics",
    name: "PICS",
    dataTypes: ["DNA"],
    category: "Peak calling",
    summary: "Finds the enriched regions of a ChIP experiment and the site inside each.",
    description:
      "PICS reads the reads of both strands as what they are, the two ends of fragments that surrounded the same site, and fits where that site sat and how wide the fragments were. The position it reports is therefore the binding site itself rather than the middle of a pile of reads. With a control library it also estimates the false discovery rate by swapping the two files, which gives a score threshold instead of a bare ranking. Give the aligned reads of the experiment, and the control as the second input.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Control reads", formats: ["bam"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-pics",
      docker: "docker pull quay.io/biocontainers/bioconductor-pics:<tag>",
      source: "https://bioconductor.org/packages/PICS",
    },
    command:
      "Rscript pics_run.R {in} {out} {ref}",
    script: { name: "pics_run.R", code: `
# Finds the enriched regions of a ChIP experiment and the position of the site inside each.
# Usage: pics_run.R chip.bam out [control.bam]
suppressMessages({library(PICS); library(GenomicAlignments); library(GenomicRanges)})
a <- commandArgs(trailingOnly = TRUE)
chipPath <- a[1]; outPath <- a[2]
controlPath <- if (length(a) >= 3 && nzchar(a[3]) && file.exists(a[3])) a[3] else NA
readBamAsGR <- function(p) {
  ga <- readGAlignments(p)
  gr <- granges(ga)
  GenomicRanges::mcols(gr) <- NULL
  gr
}
chip <- readBamAsGR(chipPath)
cat("ChIP reads:", length(chip), "\\n")
control <- if (!is.na(controlPath)) readBamAsGR(controlPath) else NULL
if (!is.null(control)) cat("Control reads:", length(control), "\\n")
seg <- segmentPICS(chip, dataC = control, minReads = 5, maxLregion = 1200,
                   minLregion = 80, jitter = TRUE)
cat("Candidate regions:", length(seg@List), "\\n")
pics <- PICS(seg, nCores = 1)
# The score alone says nothing about the share of errors. PICS reads that share
# by running the same search with the two files swapped, which gives a score
# threshold: above it, this many regions would be found in the control alone.
threshold <- 0
if (!is.null(control)) {
  segRev <- segmentPICS(control, dataC = chip, minReads = 5, maxLregion = 1200,
                        minLregion = 80, jitter = TRUE)
  picsRev <- PICS(segRev, nCores = 1)
  fdr <- PICS::picsFDR(pics, picsRev)
  ok <- fdr[fdr[, "FDR"] <= 0.05, , drop = FALSE]
  threshold <- if (nrow(ok)) min(ok[, "score"]) else Inf
  cat("Score threshold for 5 % of errors:", round(threshold, 3), "\\n")
}
# GenomicRanges brings its own score(), so name the one of PICS.
gr <- PICS::makeGRangesOutput(pics, type = "fixed", length = 200,
                              filter = list(score = c(threshold, Inf), delta = c(0, Inf),
                                            se = c(0, Inf), sigmaSqF = c(0, Inf),
                                            sigmaSqR = c(0, Inf)))
df <- data.frame(chrom = as.character(GenomicRanges::seqnames(gr)),
                 start = GenomicRanges::start(gr), end = GenomicRanges::end(gr),
                 site = round((GenomicRanges::start(gr) + GenomicRanges::end(gr)) / 2),
                 score = round(GenomicRanges::mcols(gr)$score, 3))
df <- df[order(-df$score), ]
write.table(df, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Binding sites reported:", nrow(df), "\\n")
print(utils::head(df, 5), row.names = FALSE)
` },
    license: "Artistic-2.0",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/PICS.html",
    citation: "Zhang X. et al. (2011) PICS: Probabilistic Inference for ChIP-seq. Biometrics 67(1):151-163.",
    popularity: 49,
  },
  {
    id: "diffhic",
    name: "diffHic",
    dataTypes: ["DNA"],
    category: "Genome arithmetic",
    summary: "Finds the pairs of regions whose contacts change between two conditions.",
    description:
      "A Hi-C experiment counts how often two parts of the genome were found together. diffHic treats those counts the way a count model treats reads on a gene, so a change in contact is tested with the same statistics as a change in expression, replicate by replicate. Give a table with one line per pair of bins, the two bin numbers then one column of counts per sample, a sample sheet that says which condition each sample belongs to, and the BED of the bins so that the result comes out as coordinates.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the condition of each sample", formats: ["tsv", "csv"] }, { label: "Bins of the contact table", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-diffhic",
      docker: "docker pull quay.io/biocontainers/bioconductor-diffhic:<tag>",
      source: "https://bioconductor.org/packages/diffHic",
    },
    command:
      "Rscript diffhic_run.R {in} {ref} {annot} {out}",
    script: { name: "diffhic_run.R", code: `
# Finds the pairs of regions whose contacts change between two conditions.
# Usage: diffhic_run.R contacts sheet bins.bed out
# contacts: one line per pair of bins, columns bin1, bin2 then one column per sample.
suppressMessages({library(diffHic); library(InteractionSet); library(edgeR); library(GenomicRanges)})
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; sheetPath <- a[2]; binPath <- a[3]; outPath <- a[4]
cnt <- read.delim(countPath, sep = "\\t", check.names = FALSE)
for (col in c("bin1", "bin2")) if (!col %in% colnames(cnt))
  stop("The table of contacts needs the columns bin1 and bin2.")
sheet <- read.delim(sheetPath, sep = "\\t", check.names = FALSE)
if (!"sample" %in% colnames(sheet)) stop("The sample sheet needs a sample column.")
grpCol <- setdiff(colnames(sheet), "sample")[1]
if (is.na(grpCol)) stop("The sample sheet needs a column of conditions beside sample.")
missing <- setdiff(sheet$sample, colnames(cnt))
if (length(missing)) stop(paste("Samples missing from the table:", paste(missing, collapse = ", ")))
m <- as.matrix(cnt[, as.character(sheet$sample)]); mode(m) <- "numeric"
d <- read.delim(binPath, header = FALSE, comment.char = "#")
regions <- GRanges(as.character(d[[1]]), IRanges(d[[2]] + 1, d[[3]]))
gi <- GInteractions(as.integer(cnt$bin1), as.integer(cnt$bin2), regions, mode = "reverse")
data <- InteractionSet(list(counts = m), gi,
                       colData = data.frame(totals = colSums(m)))
cat("Pairs read:", nrow(data), " samples:", ncol(data), "\\n")
keep <- filterDirect(data)$abundances > aveLogCPM(5, lib.size = mean(colSums(m)))
cat("Pairs kept after filtering:", sum(keep), "\\n")
data <- data[keep, ]
design <- model.matrix(~ factor(sheet[[grpCol]]))
# diffHic hands the counts to edgeR; the library sizes are the total contacts.
y <- DGEList(assay(data), lib.size = colSums(m))
y <- calcNormFactors(y)
y <- estimateDisp(y, design)
fit <- glmQLFit(y, design, robust = TRUE)
res <- glmQLFTest(fit, coef = 2)
tb <- topTags(res, n = nrow(y))$table
an <- anchors(data)
out <- data.frame(bin1 = as.character(seqnames(an$first)), start1 = start(an$first) - 1,
                  end1 = end(an$first), bin2 = as.character(seqnames(an$second)),
                  start2 = start(an$second) - 1, end2 = end(an$second))
out <- cbind(out[as.integer(rownames(tb)), ], logFC = round(tb$logFC, 4),
             pValue = signif(tb$PValue, 4), fdr = signif(tb$FDR, 4))
# coordinates are written as plain integers, never in scientific notation
for (col in c("start1", "end1", "start2", "end2")) {
  out[[col]] <- format(as.integer(out[[col]]), scientific = FALSE, trim = TRUE)
}
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Pairs under an FDR of 0.05:", sum(out$fdr < 0.05), "\\n")
print(utils::head(out, 5), row.names = FALSE)
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://bioconductor.org/packages/diffHic",
    citation: "Lun A.T.L. and Smyth G.K. (2015) diffHic: a Bioconductor package to detect differential genomic interactions in Hi-C data. BMC Bioinformatics 16:258.",
    popularity: 0,
  },
  {
    id: "traser",
    name: "traseR",
    dataTypes: ["DNA"],
    category: "Functional analysis",
    summary: "Tells which traits the published association signals in a set of regions belong to.",
    description:
      "Once a set of regions is in hand, from peaks, from selection or from a screen, the question is whether published genetic associations fall in them more often than chance. traseR carries the catalogue of trait-associated variants and tests every trait and every trait class against the regions given. Give a BED of the regions; the result lists the traits by p value, with the number of variants of that trait found inside and the enrichment.",
    inputs: ["bed"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-traser",
      docker: "docker pull quay.io/biocontainers/bioconductor-traser:<tag>",
      source: "https://bioconductor.org/packages/traseR",
    },
    settings: [{ setting: TRAIT_TEST, text: "{value}" }],
    command:
      "Rscript traser_run.R {in} {set.traitTest} {out}",
    script: { name: "traser_run.R", code: `
# Tells which traits the published association signals in a set of regions belong to.
# Usage: traser_run.R regions.bed test out
suppressMessages({library(traseR); library(GenomicRanges)})
a <- commandArgs(trailingOnly = TRUE)
bedPath <- a[1]; test <- a[2]; outPath <- a[3]
d <- read.delim(bedPath, header = FALSE, comment.char = "#")
reg <- GRanges(as.character(d[[1]]), IRanges(d[[2]] + 1, d[[3]]))
cat("Regions read:", length(reg), "\\n")
data(taSNP, package = "traseR", envir = environment())
snps <- get("taSNP", envir = environment())
cat("Trait-associated variants in the catalogue:", length(snps), "\\n")
res <- traseR(snpdb = snps, region = reg, test.method = test, rankby = "pvalue")
tb <- as.data.frame(res$tb1)
tb <- tb[order(tb$p.value), ]
names(tb)[names(tb) == "p.value"] <- "p_value"
write.table(tb, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Traits reported:", nrow(tb), "\\n")
print(utils::head(tb[, intersect(c("Trait", "taSNP.hits", "odds.ratio", "p_value"), names(tb))], 5),
      row.names = FALSE)
cls <- as.data.frame(res$tb2)
if (nrow(cls)) {
  write.table(cls[order(cls$p.value), ], sub("\\\\.(tsv|txt)$", "_classes.tsv", outPath),
              sep = "\\t", quote = FALSE, row.names = FALSE)
}
` },
    license: "GPL",
    language: "R",
    homepage: "https://bioconductor.org/packages/traseR",
    citation: "Chen L. and Qin Z.S. (2016) traseR: an R package for performing trait-associated SNP enrichment analysis in genomic intervals. Bioinformatics 32(8):1214-1216.",
    popularity: 0,
  },
  {
    id: "motifstack",
    name: "motifStack",
    dataTypes: ["DNA", "Proteins"],
    category: "Motif discovery",
    summary: "Draws a stack of sequence logos, aligned and ordered by how alike the motifs are.",
    description:
      "A list of matrices is hard to read and a list of logos is hardly better, because nothing says which motifs are versions of the same thing. motifStack aligns the motifs, measures the distance between them, orders them by that distance and draws the logos one under the other, so a family stands out at a glance. Give the matrices, one file each or one folder, and you get the figure plus the table of distances and the order the tool chose.",
    inputs: ["pwm-matrix"],
    outputs: ["png"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-motifstack",
      docker: "docker pull quay.io/biocontainers/bioconductor-motifstack:<tag>",
      source: "https://bioconductor.org/packages/motifStack",
    },
    command:
      "Rscript motifstack_run.R {in} {out}",
    script: { name: "motifstack_run.R", code: `
# Draws a stack of sequence logos, aligned and ordered by how alike the motifs are.
# Usage: motifstack_run.R matrixFolderOrFile out [more.pwm ...]
suppressMessages({library(motifStack); library(grid)})
a <- commandArgs(trailingOnly = TRUE)
outPath <- a[2]
paths <- c(a[1], if (length(a) > 2) a[-(1:2)] else character(0))
paths <- paths[nzchar(paths) & file.exists(paths)]
files <- unlist(lapply(paths, function(p)
  if (dir.exists(p)) list.files(p, pattern = "\\\\.(pwm|pfm|mat|txt)$", full.names = TRUE) else p))
files <- unique(files)
if (length(files) < 2) stop("Give at least two matrices, or a folder holding them.")
cat("Matrices read:", length(files), "\\n")
pcms <- lapply(files, function(f) {
  m <- as.matrix(read.table(f))
  if (nrow(m) != 4) stop(paste("The matrix", basename(f), "needs one line per base, A C G T."))
  rownames(m) <- c("A", "C", "G", "T")
  new("pcm", mat = m, name = sub("\\\\.[^.]+$", "", basename(f)))
})
names(pcms) <- sapply(pcms, function(p) p@name)
# the distance between motifs, as the alignment of their matrices gives it
d <- matalign(pcms)
hc <- motifHclust(d, method = "average")
order_names <- hc$labels[hc$order]
png(outPath, width = 1200, height = 200 * length(pcms), res = 150)
motifStack(pcms[hc$labels], layout = "tree")
dev.off()
tsv <- sub("\\\\.(png|svg|pdf)$", "", outPath)
write.table(data.frame(order = seq_along(order_names), motif = order_names),
            paste0(tsv, "_order.tsv"), sep = "\\t", quote = FALSE, row.names = FALSE)
dd <- as.data.frame(d)
write.table(dd, paste0(tsv, "_distances.tsv"), sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Order of the motifs in the figure:", paste(order_names, collapse = ", "), "\\n")
` },
    license: "GPL (>= 2)",
    language: "R",
    homepage: "https://bioconductor.org/packages/motifStack",
    citation: "Ou J. et al. (2018) motifStack for the analysis of transcription factor binding site evolution. Nature Methods 15(1):8-9.",
    popularity: 0,
  },
  {
    id: "destiny",
    name: "destiny",
    dataTypes: ["RNA"],
    category: "Single cell",
    summary: "Places the cells along a trajectory with a diffusion map.",
    description:
      "When cells are caught in the middle of a change, what matters is their order along that change rather than the group they fall in. A diffusion map builds that order: cells are connected to their neighbours and the first components of the result follow the paths through the data, which is why they bend with a trajectory instead of cutting it in pieces. destiny also gives the pseudotime of each cell from a chosen starting cell. Give a table of counts with the genes in rows and the cells in columns.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-destiny",
      docker: "docker pull quay.io/biocontainers/bioconductor-destiny:<tag>",
      source: "https://bioconductor.org/packages/destiny",
    },
    settings: [{ setting: COMPONENTS, text: "{value}" }],
    command:
      "Rscript destiny_run.R {in} {set.components} {out}",
    script: { name: "destiny_run.R", code: `
# Places the cells along a trajectory with a diffusion map.
# Usage: destiny_run.R counts components out [cells.tsv]
suppressMessages({library(destiny); library(Biobase)})
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; ncomp <- as.integer(a[2]); outPath <- a[3]
sep <- if (grepl("\\\\.(tsv|txt)$", countPath)) "\\t" else ","
d <- read.delim(countPath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
cat("Genes:", nrow(m), " cells:", ncol(m), "\\n")
if (max(m, na.rm = TRUE) > 50) {
  cat("The values look like counts, so each cell is scaled to its total and logged.\\n")
  tot <- colSums(m); tot[tot == 0] <- 1
  m <- log2(t(t(m) / tot) * 1e4 + 1)
}
# the cells go in rows for destiny
x <- t(m)
dm <- DiffusionMap(x, n_eigs = max(ncomp, 2), verbose = FALSE)
ev <- as.data.frame(eigenvectors(dm)[, seq_len(ncomp), drop = FALSE])
names(ev) <- paste0("DC", seq_len(ncomp))
dpt <- DPT(dm)
res <- data.frame(cell = colnames(m), ev, pseudotime = round(dpt$dpt, 5))
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Cells placed:", nrow(res), "\\n")
cat("Eigenvalues:", paste(round(eigenvalues(dm)[seq_len(ncomp)], 4), collapse = ", "), "\\n")
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://bioconductor.org/packages/destiny",
    citation: "Angerer P. et al. (2016) destiny: diffusion maps for large-scale single-cell data in R. Bioinformatics 32(8):1241-1243.",
    popularity: 0,
  },
  {
    id: "baynorm",
    name: "bayNorm",
    dataTypes: ["RNA"],
    category: "Single cell",
    summary: "Normalises single-cell counts by asking what each cell probably held before capture.",
    description:
      "Most of the molecules of a cell never reach the library, and dividing by the total only rescales what was kept. bayNorm instead models the capture: it estimates how much of each cell was sampled, fits the spread of every gene across the cells, and returns the number of molecules the cell most likely carried. Zeros that come from a shallow cell are filled in, zeros that come from a silent gene are not. Give a table of raw counts, genes in rows and cells in columns, and the mean capture efficiency of the protocol.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-baynorm",
      docker: "docker pull quay.io/biocontainers/bioconductor-baynorm:<tag>",
      source: "https://bioconductor.org/packages/bayNorm",
    },
    settings: [{ setting: CAPTURE_EFFICIENCY, text: "{value}" }],
    command:
      "Rscript baynorm_run.R {in} {set.captureEfficiency} {out}",
    script: { name: "baynorm_run.R", code: `
# Normalises single-cell counts by asking what each cell probably held before capture.
# Usage: baynorm_run.R counts captureEfficiency out
suppressMessages(library(bayNorm))
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; beta <- as.numeric(a[2]); outPath <- a[3]
sep <- if (grepl("\\\\.(tsv|txt)$", countPath)) "\\t" else ","
d <- read.delim(countPath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "integer"
cat("Genes:", nrow(m), " cells:", ncol(m), "\\n")
if (is.na(beta) || beta <= 0 || beta >= 1) stop("The mean capture efficiency has to sit between 0 and 1.")
# the capture efficiency of each cell is drawn from its total count, around the mean given
betas <- BetaFun(Data = m, MeanBETA = beta)$BETA
res <- bayNorm(Data = m, BETA_vec = betas, mean_version = TRUE, mode_version = FALSE,
               S = 20, verbose = FALSE, parallel = FALSE)
# with mean_version the result is the matrix Bay_out; the array version holds the draws
out <- if (!is.null(res$Bay_out)) res$Bay_out else res$Bay_array
if (length(dim(out)) == 3) out <- apply(out, c(1, 2), mean)
out <- as.matrix(out)
mode(out) <- "numeric"
df <- data.frame(gene = rownames(out), round(out, 4), check.names = FALSE)
write.table(df, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Normalised values written for", nrow(df), "genes.\\n")
cat("Capture efficiency used: mean", beta, "range",
    paste(round(range(betas), 4), collapse = " to "), "\\n")
` },
    license: "GPL (>= 2)",
    language: "R",
    homepage: "https://bioconductor.org/packages/bayNorm",
    citation: "Tang W. et al. (2020) bayNorm: Bayesian gene expression recovery, imputation and normalization for single-cell RNA-sequencing data. Bioinformatics 36(4):1174-1181.",
    popularity: 0,
  },
  {
    id: "switchbox",
    name: "switchBox",
    dataTypes: ["RNA", "Proteins"],
    category: "Clustering",
    summary: "Builds a classifier from a handful of gene pairs and tells how well it does.",
    description:
      "A classifier that compares two genes inside the same sample needs no normalisation and no batch correction, because only the order of the two values counts. switchBox picks the pairs whose order flips best between the two groups and votes with them. The result is a few lines that a person can read and that another laboratory can use on its own platform. Give a table of values, features in rows and samples in columns, and a sample sheet with the group of each sample and a set column marked train or test.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the group of each sample and a set column", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-switchbox",
      docker: "docker pull quay.io/biocontainers/bioconductor-switchbox:<tag>",
      source: "https://bioconductor.org/packages/switchBox",
    },
    settings: [{ setting: GENE_PAIRS, text: "{value}" }],
    command:
      "Rscript switchbox_run.R {in} {ref} {set.genePairs} {out}",
    script: { name: "switchbox_run.R", code: `
# Builds a classifier from a handful of gene pairs and tells how well it does.
# Usage: switchbox_run.R table sheet pairs out
suppressMessages(library(switchBox))
a <- commandArgs(trailingOnly = TRUE)
tablePath <- a[1]; sheetPath <- a[2]; npairs <- as.integer(a[3]); outPath <- a[4]
sep <- if (grepl("\\\\.(tsv|txt)$", tablePath)) "\\t" else ","
d <- read.delim(tablePath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
sheet <- read.delim(sheetPath, sep = "\\t", check.names = FALSE)
if (!"sample" %in% colnames(sheet)) stop("The sample sheet needs a sample column.")
grpCol <- setdiff(colnames(sheet), c("sample", "set"))[1]
if (is.na(grpCol)) stop("The sample sheet needs a column of groups beside sample.")
missing <- setdiff(sheet$sample, colnames(m))
if (length(missing)) stop(paste("Samples missing from the table:", paste(missing, collapse = ", ")))
y <- factor(as.character(sheet[[grpCol]]))
if (nlevels(y) != 2) stop("This classifier separates exactly two groups.")
set <- if ("set" %in% colnames(sheet)) as.character(sheet$set) else rep("train", nrow(sheet))
train <- as.character(sheet$sample[set != "test"])
test <- as.character(sheet$sample[set == "test"])
cat("Training samples:", length(train), " test samples:", length(test), "\\n")
classifier <- SWAP.Train.KTSP(m[, train, drop = FALSE], y[set != "test"], krange = npairs)
pairs <- as.data.frame(classifier$TSPs)
names(pairs) <- c("gene1", "gene2")
pairs$score <- round(classifier$score, 4)
write.table(pairs, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Pairs kept:", nrow(pairs), "\\n")
print(pairs, row.names = FALSE)
report <- function(names_, truth) {
  if (!length(names_)) return(NULL)
  pred <- SWAP.KTSP.Classify(m[, names_, drop = FALSE], classifier)
  ok <- sum(pred == truth)
  data.frame(set = NA, samples = length(names_), correct = ok,
             share = round(ok / length(names_), 4))
}
rows <- rbind(cbind(set = "train", report(train, y[set != "test"])[, -1, drop = FALSE]),
              if (length(test)) cbind(set = "test", report(test, y[set == "test"])[, -1, drop = FALSE]))
write.table(rows, sub("\\\\.(tsv|txt)$", "_accuracy.tsv", outPath), sep = "\\t",
            quote = FALSE, row.names = FALSE)
print(rows, row.names = FALSE)
` },
    license: "GPL-2",
    language: "R",
    homepage: "https://bioconductor.org/packages/switchBox",
    citation: "Afsari B. et al. (2015) switchBox: an R package for k-Top Scoring Pairs classifier development. Bioinformatics 31(2):273-274.",
    popularity: 0,
  },
  {
    id: "bbcanalyzer",
    name: "BBCAnalyzer",
    dataTypes: ["DNA"],
    category: "Variant calling",
    summary: "Counts, at every base of the target regions, how many reads carry each base.",
    description:
      "A caller answers yes or no, and when the answer is doubtful there is nothing left to look at. BBCAnalyzer goes back to the reads and writes, for every position of the regions given, how many reads read an A, a C, a G, a T, a deletion or an insertion, with their base qualities. It is what tells apart a position nobody covered from a position everybody covered with the reference base, and it shows the share of reads carrying a variant. Give the aligned reads and a file of the positions to look at.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Positions to count", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-bbcanalyzer",
      docker: "docker pull quay.io/biocontainers/bioconductor-bbcanalyzer:<tag>",
      source: "https://bioconductor.org/packages/BBCAnalyzer",
    },
    settings: [{ setting: GENOME_PACKAGE, text: "{value}" }],
    command:
      "Rscript bbcanalyzer_run.R {in} {annot} {set.genomePackage} {out}",
    script: { name: "bbcanalyzer_run.R", code: `
# Counts, at every base of the target regions, how many reads carry each base.
# Usage: bbcanalyzer_run.R bam targets.bed reference.fasta out
suppressMessages({library(BBCAnalyzer); library(GenomicRanges); library(Rsamtools)})
a <- commandArgs(trailingOnly = TRUE)
bamPath <- a[1]; bedPath <- a[2]; genomePkg <- a[3]; outPath <- a[4]
if (!requireNamespace(genomePkg, quietly = TRUE))
  stop(paste("The reference genome package", genomePkg, "is not installed."))
suppressMessages(library(genomePkg, character.only = TRUE))
ref <- get(genomePkg)
work <- file.path(getwd(), "bbc_work")
dir.create(work, showWarnings = FALSE)
# BBCAnalyzer reads its input from folders, so lay the files out as it expects
sampleName <- sub("\\\\.bam$", "", basename(bamPath))
# it looks for <folder>/<sample name>.bam, and for an index named <sample name>.bai.
# It also reads the reference base as chr + the name written in the target file, while
# it reads the BAM with that name as it stands, so the BAM header must carry the bare
# name (I, 1) and the genome package the prefixed one (chrI, chr1).
target <- file.path(work, paste0(sampleName, ".bam"))
header <- system2("samtools", c("view", "-H", shQuote(bamPath)), stdout = TRUE)
if (any(grepl("SN:chr", header))) {
  cat("The BAM names its chromosomes chr..., so a copy with the bare names is made.\\n")
  hdr <- file.path(work, "header.sam")
  writeLines(sub("SN:chr", "SN:", header), hdr)
  system2("samtools", c("reheader", shQuote(hdr), shQuote(bamPath)), stdout = target)
  indexBam(target)
  file.copy(paste0(target, ".bai"), file.path(work, paste0(sampleName, ".bai")), overwrite = TRUE)
} else {
  file.copy(bamPath, target, overwrite = TRUE)
}
if (!file.exists(paste0(target, ".bai"))) {
  idx <- indexBam(target)
  file.copy(idx, file.path(work, paste0(sampleName, ".bai")), overwrite = TRUE)
}
d <- read.delim(bedPath, header = FALSE, comment.char = "#")
# BBCAnalyzer puts "chr" in front of the name itself, so take it off here
chroms <- sub("^chr", "", as.character(d[[1]]))
targets <- data.frame(chr = chroms, start = d[[2]] + 1, end = d[[3]])
write.table(targets, file.path(work, "targetRegions.txt"), sep = "\\t",
            quote = FALSE, row.names = FALSE, col.names = FALSE)
writeLines(sampleName, file.path(work, "sampleNames.txt"))
res <- analyzeBases(sample_names = file.path(work, "sampleNames.txt"),
                    bam_input = work,
                    target_regions = file.path(work, "targetRegions.txt"),
                    vcf_input = "", output = work, output_pictures = "",
                    known_file = "", genome = ref,
                    MQ_threshold = 20, BQ_threshold = 13, frequency_threshold = 0.01,
                    qual_lower_bound = 58, qual_upper_bound = 63,
                    marks = c(0.01), relative = TRUE, per_sample = TRUE)
# the third element holds the count of each base at each position
df <- as.data.frame(res[[3]][[1]])
names(df) <- sub("^Ins_", "insertion_", names(df))
for (col in setdiff(names(df), c("chr", "pos", "ref"))) df[[col]][is.na(df[[col]])] <- 0
write.table(df, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Positions reported:", nrow(df), "\\n")
print(utils::head(df, 5), row.names = FALSE)
` },
    license: "LGPL-3",
    language: "R",
    homepage: "https://bioconductor.org/packages/BBCAnalyzer",
    citation: "Sandmann S. et al. (2017) BBCAnalyzer: a visual approach to facilitate variant calling. PLoS ONE 12(3):e0174168.",
    popularity: 0,
  },
  {
    id: "genomicinteractions",
    name: "GenomicInteractions",
    dataTypes: ["DNA"],
    category: "Peak annotation",
    summary: "Says what each end of every interaction touches, and summarises the whole set.",
    description:
      "A list of contacts says little until each end is placed on the genome: a contact between two promoters is not the same thing as a contact between a promoter and a far-away region. GenomicInteractions annotates both ends with the features given, counts how many interactions fall in each category, and writes the detail interaction by interaction. Give the pairs as a BEDPE and the features, usually promoters, as a BED whose fourth column holds their names.",
    inputs: ["bedpe"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Features to annotate the ends with", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-genomicinteractions",
      docker: "docker pull quay.io/biocontainers/bioconductor-genomicinteractions:<tag>",
      source: "https://bioconductor.org/packages/GenomicInteractions",
    },
    command:
      "Rscript genomicinteractions_run.R {in} {annot} {out}",
    script: { name: "genomicinteractions_run.R", code: `
# Says what each end of every interaction touches, and summarises the whole set.
# Usage: genomicinteractions_run.R interactions.bedpe annotation.bed out
suppressMessages({library(GenomicInteractions); library(GenomicRanges)})
a <- commandArgs(trailingOnly = TRUE)
pairPath <- a[1]; annPath <- a[2]; outPath <- a[3]
p <- read.delim(pairPath, header = FALSE, comment.char = "#")
if (ncol(p) < 6) stop("The interaction file needs at least six columns, three per end.")
anchorOne <- GRanges(as.character(p[[1]]), IRanges(p[[2]] + 1, p[[3]]))
anchorTwo <- GRanges(as.character(p[[4]]), IRanges(p[[5]] + 1, p[[6]]))
counts <- if (ncol(p) >= 8) as.numeric(p[[8]]) else rep(1, nrow(p))
gi <- GenomicInteractions(anchorOne, anchorTwo, counts = counts)
cat("Interactions read:", length(gi), "\\n")
d <- read.delim(annPath, header = FALSE, comment.char = "#")
features <- GRanges(as.character(d[[1]]), IRanges(d[[2]] + 1, d[[3]]))
names(features) <- if (ncol(d) >= 4) as.character(d[[4]]) else paste0("feature", seq_along(features))
cat("Annotated features:", length(features), "\\n")
annotateInteractions(gi, list(promoter = features))
cl <- categoriseInteractions(gi)
write.table(cl, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Categories found:\\n")
print(cl, row.names = FALSE)
det <- data.frame(chrom1 = as.character(seqnames(anchorOne(gi))),
                  start1 = start(anchorOne(gi)) - 1, end1 = end(anchorOne(gi)),
                  chrom2 = as.character(seqnames(anchorTwo(gi))),
                  start2 = start(anchorTwo(gi)) - 1, end2 = end(anchorTwo(gi)),
                  counts = interactionCounts(gi),
                  category = isInteractionType(gi, "promoter", "promoter"))
names(det)[ncol(det)] <- "promoter_promoter"
det$promoter_distal <- isInteractionType(gi, "promoter", "distal")
det$distal_distal <- isInteractionType(gi, "distal", "distal")
write.table(det, sub("\\\\.(tsv|txt)$", "_interactions.tsv", outPath), sep = "\\t",
            quote = FALSE, row.names = FALSE)
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://bioconductor.org/packages/GenomicInteractions",
    citation: "Harmston N. et al. (2015) GenomicInteractions: an R/Bioconductor package for manipulating and investigating chromatin interaction data. BMC Genomics 16:963.",
    popularity: 0,
  },
  {
    id: "metacoder",
    name: "metacoder",
    dataTypes: ["Metagenomics"],
    category: "Taxonomic profiling",
    summary: "Turns a taxonomy table into a tree and sums the reads of every rank.",
    description:
      "A table of taxa holds a tree that nothing in the table shows: every lineage is a path, and the reads of a genus also belong to its family, its order and its phylum. metacoder parses the lineages, adds up the reads of every node, and draws the whole taxonomy as a tree whose branches carry those numbers. Give a table whose first column names each row, one column named taxonomy holds the lineage separated by semicolons, and the other columns hold the reads of each sample.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda r-metacoder",
      docker: "docker pull quay.io/biocontainers/r-metacoder:<tag>",
      source: "https://github.com/grunwaldlab/metacoder",
    },
    command:
      "Rscript metacoder_run.R {in} {out} tree.png",
    script: { name: "metacoder_run.R", code: `
# Turns a taxonomy table into a tree and sums the reads of every rank.
# Usage: metacoder_run.R abundance out [figure.png]
suppressMessages(library(metacoder))
a <- commandArgs(trailingOnly = TRUE)
tablePath <- a[1]; outPath <- a[2]
figPath <- if (length(a) >= 3 && nzchar(a[3])) a[3] else NA
sep <- if (grepl("\\\\.(tsv|txt)$", tablePath)) "\\t" else ","
d <- read.delim(tablePath, sep = sep, check.names = FALSE)
taxCol <- intersect(c("taxonomy", "Taxonomy", "lineage", "taxon"), colnames(d))[1]
if (is.na(taxCol)) stop("The table needs a taxonomy column holding the lineage of each row.")
idCol <- colnames(d)[1]
sampleCols <- setdiff(colnames(d), c(idCol, taxCol))
cat("Rows:", nrow(d), " samples:", length(sampleCols), "\\n")
obj <- parse_tax_data(d, class_cols = taxCol, class_sep = ";")
obj$data$counts <- calc_taxon_abund(obj, "tax_data", cols = sampleCols)
tot <- rowSums(obj$data$counts[, sampleCols, drop = FALSE])
res <- data.frame(taxon_id = obj$data$counts$taxon_id,
                  taxon = taxon_names(obj)[obj$data$counts$taxon_id],
                  rank = vapply(obj$data$counts$taxon_id,
                                function(i) length(strsplit(obj$taxon_ids()[[1]], "")[[1]]) * 0, numeric(1)),
                  reads = tot)
res$rank <- vapply(res$taxon_id, function(i) length(obj$supertaxa(i, value = "taxon_ids",
                                                                  include_input = TRUE)[[1]]), numeric(1))
res <- res[order(res$rank, -res$reads), ]
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Taxa in the tree:", nrow(res), "\\n")
print(utils::head(res[res$rank == 2, ], 6), row.names = FALSE)
if (!is.na(figPath)) {
  set.seed(1)
  p <- heat_tree(obj, node_label = taxon_names, node_size = tot, node_color = tot,
                 layout = "davidson-harel", initial_layout = "reingold-tilford")
  ggplot2::ggsave(figPath, p, width = 8, height = 8, dpi = 150)
  cat("Figure written to", figPath, "\\n")
}
` },
    license: "MIT",
    language: "R",
    homepage: "https://github.com/grunwaldlab/metacoder",
    citation: "Foster Z.S.L. et al. (2017) Metacoder: an R package for visualization and manipulation of community taxonomic diversity data. PLoS Computational Biology 13(2):e1005404.",
    popularity: 474,
  },
  {
    id: "basics",
    name: "BASiCS",
    dataTypes: ["RNA"],
    category: "Single cell",
    summary: "Separates the cell-to-cell noise of a gene from its mean level.",
    description:
      "Two genes expressed at the same average level can behave very differently: one steady in every cell, the other switched high in a few and off in the rest. BASiCS fits both the mean and the spread of every gene at once, and uses the spike-in controls to tell technical noise from real variability. The residual overdispersion it reports is what is left once the usual link between mean and variance is taken out, so it can be compared between genes of different levels. Give the raw counts with the spike-in rows kept in, and the number of molecules of each spike-in.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Molecules of each spike-in", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-basics",
      docker: "docker pull quay.io/biocontainers/bioconductor-basics:<tag>",
      source: "https://bioconductor.org/packages/BASiCS",
    },
    settings: [{ setting: MCMC_ITERATIONS, text: "{value}" }],
    command:
      "Rscript basics_run.R {in} {ref} {set.mcmcIterations} {out}",
    script: { name: "basics_run.R", code: `
# Separates the cell-to-cell noise of a gene from its mean level, using spike-ins.
# Usage: basics_run.R counts spikes.tsv iterations out
suppressMessages({library(BASiCS); library(SingleCellExperiment)})
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; spikePath <- a[2]; iterations <- a[3]; outPath <- a[4]
readSize <- function(x) {
  x <- trimws(x); mult <- c(k = 1e3, K = 1e3, m = 1e6, M = 1e6)
  last <- substr(x, nchar(x), nchar(x))
  if (last %in% names(mult)) round(as.numeric(substr(x, 1, nchar(x) - 1)) * mult[[last]])
  else round(as.numeric(x))
}
n <- readSize(iterations)
sep <- if (grepl("\\\\.(tsv|txt)$", countPath)) "\\t" else ","
d <- read.delim(countPath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "integer"
cat("Rows:", nrow(m), " cells:", ncol(m), "\\n")
spikeTable <- NULL
if (length(a) >= 2 && nzchar(spikePath) && file.exists(spikePath)) {
  s <- read.delim(spikePath, sep = "\\t", check.names = FALSE)
  if (ncol(s) < 2) stop("The spike-in file needs a name column and a column of molecules.")
  spikeTable <- data.frame(name = as.character(s[[1]]), molecules = as.numeric(s[[2]]))
  spikeTable <- spikeTable[spikeTable$name %in% rownames(m), ]
}
if (is.null(spikeTable) || nrow(spikeTable) < 2) {
  stop("BASiCS needs the spike-ins and the number of molecules added to each cell.")
}
isSpike <- rownames(m) %in% spikeTable$name
cat("Spike-ins found:", sum(isSpike), "\\n")
sce <- SingleCellExperiment(assays = list(counts = m[!isSpike, , drop = FALSE]))
altExp(sce, "spike-ins") <- SummarizedExperiment(
  assays = list(counts = m[isSpike, , drop = FALSE]))
rowData(altExp(sce, "spike-ins")) <- spikeTable[match(rownames(altExp(sce, "spike-ins")),
                                                      spikeTable$name), ]
set.seed(1)
# the chain is short on purpose: a real study runs far more iterations
fit <- BASiCS_MCMC(sce, N = n, Thin = max(2, round(n / 100)), Burn = max(2, round(n / 2)),
                   WithSpikes = TRUE, Regression = TRUE, PrintProgress = FALSE)
sum <- Summary(fit)
mu <- displaySummaryBASiCS(sum, "mu")
delta <- displaySummaryBASiCS(sum, "delta")
epsilon <- displaySummaryBASiCS(sum, "epsilon")
res <- data.frame(gene = rownames(mu), mean = round(mu[, 1], 4),
                  overdispersion = round(delta[, 1], 4),
                  residual_overdispersion = round(epsilon[, 1], 4))
res <- res[order(-res$residual_overdispersion), ]
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Genes summarised:", nrow(res), "\\n")
print(utils::head(res, 5), row.names = FALSE)
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://bioconductor.org/packages/BASiCS",
    citation: "Vallejos C.A. et al. (2015) BASiCS: Bayesian analysis of single-cell sequencing data. PLoS Computational Biology 11(6):e1004333.",
    popularity: 236,
  },
  {
    id: "fateid",
    name: "FateID",
    dataTypes: ["RNA"],
    category: "Single cell",
    summary: "Says, for every cell, which of the mature fates it is already leaning towards.",
    description:
      "In a tissue that keeps renewing itself, the interesting cells are the ones that have not committed yet. FateID works backwards from the mature groups: it trains a classifier on the cells that are clearly one fate or the other, then asks of every earlier cell how much it already looks like each of them. The result is a probability per fate and per cell, which can be read along a trajectory. Give a table of counts and the cluster of each cell; the largest cluster is taken as the starting population and the others as the fates.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Cluster of each cell", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda r-fateid",
      docker: "docker pull quay.io/biocontainers/r-fateid:<tag>",
      source: "https://github.com/dgrun/FateID",
    },
    command:
      "Rscript fateid_run.R {in} {ref} {out}",
    script: { name: "fateid_run.R", code: `
# Says, for every cell, which of the mature fates it is already leaning towards.
# Usage: fateid_run.R counts clusters.tsv out
suppressMessages(library(FateID))
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; clusterPath <- a[2]; outPath <- a[3]
sep <- if (grepl("\\\\.(tsv|txt)$", countPath)) "\\t" else ","
d <- read.delim(countPath, sep = sep, row.names = 1, check.names = FALSE)
x <- as.data.frame(d)
cl <- read.delim(clusterPath, sep = "\\t", check.names = FALSE)
if (ncol(cl) < 2) stop("The cluster file needs a cell column and a cluster column.")
names(cl)[1:2] <- c("cell", "cluster")
cl <- cl[match(colnames(x), as.character(cl$cell)), ]
if (any(is.na(cl$cluster))) stop("Every cell of the table needs a cluster.")
y <- as.numeric(factor(cl$cluster))
names(y) <- colnames(x)
levels <- levels(factor(cl$cluster))
cat("Cells:", ncol(x), " clusters:", length(levels), "\\n")
# the mature fates are the clusters holding the fewest cells in common with the rest:
# here every cluster but the largest one is treated as a target
sizes <- table(y)
targets <- as.numeric(names(sizes)[names(sizes) != names(which.max(sizes))])
cat("Target clusters:", paste(levels[targets], collapse = ", "), "\\n")
set.seed(1)
fb <- fateBias(x, y, targets, minnr = 5, minnrh = 10, nbfactor = 5, use.dist = FALSE,
               seed = 1, nbtree = 100)
p <- as.data.frame(fb$probs)
res <- data.frame(cell = rownames(p), cluster = levels[y[rownames(p)]])
for (t in targets) {
  res[[paste0("towards_", levels[t])]] <- round(p[[paste0("t", t)]], 4)
}
res$leaning <- levels[targets][apply(p[, paste0("t", targets), drop = FALSE], 1, which.max)]
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Cells with a fate bias:", nrow(res), "\\n")
print(utils::head(res, 5), row.names = FALSE)
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://github.com/dgrun/FateID",
    citation: "Herman J.S. et al. (2018) FateID infers cell fate bias in multipotent progenitors from single-cell RNA-seq data. Nature Methods 15(5):379-386.",
    popularity: 216,
  },
  {
    id: "sartools",
    name: "SARTools",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Runs the whole differential expression analysis the way a laboratory would.",
    description:
      "SARTools wraps DESeq2 and edgeR in the sequence a careful analysis follows: it checks the counts, normalises them, fits the model, and reports every gene with its fold change and its corrected p value. Using it rather than calling the engine directly means the same steps, in the same order, for every experiment, which is what makes two analyses comparable. Give a table of raw counts, genes in rows and samples in columns, and a sample sheet holding exactly two conditions.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the condition of each sample", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda r-sartools",
      docker: "docker pull quay.io/biocontainers/r-sartools:<tag>",
      source: "https://github.com/PF2-pasteur-fr/SARTools",
    },
    settings: [{ setting: COUNT_TEST_ENGINE, text: "{value}" }],
    command:
      "Rscript sartools_run.R {in} {ref} {set.countTestEngine} {out}",
    script: { name: "sartools_run.R", code: `
# Runs the whole differential expression analysis and writes the report of the run.
# Usage: sartools_run.R counts sheet.tsv engine out
suppressMessages(library(SARTools))
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; sheetPath <- a[2]; engine <- tolower(a[3]); outPath <- a[4]
sep <- if (grepl("\\\\.(tsv|txt)$", countPath)) "\\t" else ","
d <- read.delim(countPath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "integer"
sheet <- read.delim(sheetPath, sep = "\\t", check.names = FALSE)
if (!"sample" %in% colnames(sheet)) stop("The sample sheet needs a sample column.")
grpCol <- setdiff(colnames(sheet), c("sample", "file"))[1]
if (is.na(grpCol)) stop("The sample sheet needs a column of conditions beside sample.")
sheet <- sheet[match(colnames(m), as.character(sheet$sample)), ]
if (any(is.na(sheet[[grpCol]]))) stop("Every sample of the table needs a condition.")
cat("Genes:", nrow(m), " samples:", ncol(m), "\\n")
# SARTools reads one count file per sample, so the table is written out that way
dir.create("sartools_counts", showWarnings = FALSE)
for (s in colnames(m)) {
  write.table(data.frame(rownames(m), m[, s]), file.path("sartools_counts", paste0(s, ".txt")),
              sep = "\\t", quote = FALSE, row.names = FALSE, col.names = FALSE)
}
target <- data.frame(label = colnames(m), files = paste0(colnames(m), ".txt"),
                     group = factor(as.character(sheet[[grpCol]])))
write.table(target, "sartools_target.txt", sep = "\\t", quote = FALSE, row.names = FALSE)
conditions <- levels(target$group)
if (length(conditions) != 2) stop("The sheet has to hold exactly two conditions.")
reference <- conditions[1]
cat("Conditions:", paste(conditions, collapse = " against "), "; reference", reference, "\\n")
counts <- loadCountData(target = target, rawDir = "sartools_counts", skip = 0,
                        featuresToRemove = NULL)
# edgeRD is edgeR with the dispersion estimated gene by gene
if (engine %in% c("edger", "edgerd")) {
  out <- run.edgeR(counts = counts, target = target, varInt = "group",
                   condRef = reference, cpmCutoff = 1, normalizationMethod = "TMM",
                   pAdjustMethod = "BH")
  # with export = FALSE the function returns one table per comparison, and nothing else
  tables <- exportResults.edgeR(out, group = target$group, counts = counts, alpha = 0.05,
                                export = FALSE)
} else {
  # run.DESeq2 takes no reference argument: it uses the first level of the factor
  out <- run.DESeq2(counts = counts, target = target, varInt = "group",
                    fitType = "parametric", cooksCutoff = TRUE,
                    independentFiltering = TRUE, alpha = 0.05, pAdjustMethod = "BH",
                    locfunc = "median")
  tables <- exportResults.DESeq2(out, group = target$group, alpha = 0.05,
                                 export = FALSE)
}
tb <- as.data.frame(tables[[1]])
# the identifier sits in an Id column, not in the row names
res <- data.frame(gene = if ("Id" %in% colnames(tb)) as.character(tb$Id) else rownames(tb),
                  baseMean = round(tb$baseMean, 3),
                  log2FoldChange = round(tb$log2FoldChange, 4),
                  pValue = signif(tb$pvalue, 4), fdr = signif(tb$padj, 4))
res <- res[order(res$fdr, na.last = TRUE), ]
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Genes under an FDR of 0.05:", sum(res$fdr < 0.05, na.rm = TRUE), "\\n")
print(utils::head(res, 5), row.names = FALSE)
` },
    license: "GPL-2.0-or-later",
    language: "R",
    homepage: "https://github.com/PF2-pasteur-fr/SARTools",
    citation: "Varet H. et al. (2016) SARTools: a DESeq2- and edgeR-based R pipeline for comprehensive differential analysis of RNA-seq data. PLoS ONE 11(6):e0157022.",
    popularity: 202,
  },
  {
    id: "erccdashboard",
    name: "erccdashboard",
    dataTypes: ["RNA"],
    category: "Quality control",
    summary: "Measures what the spike-in controls say about the sensitivity of the experiment.",
    description:
      "The spike-in controls are added to every sample at known amounts and in known ratios between the two mixes, so they are the only part of an experiment whose answer is known in advance. erccdashboard reads them and says what the experiment could actually see: the ratio it recovers between the two mixes, how well it separates a true change from no change at each ratio, and the smallest count at which a change of a given size starts being detected. Give a table of counts whose spike-in rows are named ERCC- and a sample sheet with two conditions.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the mix of each sample", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-erccdashboard",
      docker: "docker pull quay.io/biocontainers/bioconductor-erccdashboard:<tag>",
      source: "https://bioconductor.org/packages/erccdashboard",
    },
    command:
      "Rscript erccdashboard_run.R {in} {ref} {out}",
    script: { name: "erccdashboard_run.R", code: `
# Measures what the spike-in controls say about the sensitivity of the experiment.
# Usage: erccdashboard_run.R counts sheet.tsv out
suppressMessages(library(erccdashboard))
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; sheetPath <- a[2]; outPath <- a[3]
sep <- if (grepl("\\\\.(tsv|txt)$", countPath)) "\\t" else ","
d <- read.delim(countPath, sep = sep, check.names = FALSE)
names(d)[1] <- "Feature"
spikes <- grepl("^ERCC-", d$Feature)
if (sum(spikes) < 20) stop("The table holds no ERCC spike-in rows (names starting with ERCC-).")
cat("Rows:", nrow(d), " spike-in rows:", sum(spikes), "\\n")
sheet <- read.delim(sheetPath, sep = "\\t", check.names = FALSE)
if (!"sample" %in% colnames(sheet)) stop("The sample sheet needs a sample column.")
grpCol <- setdiff(colnames(sheet), c("sample", "file"))[1]
if (is.na(grpCol)) stop("The sample sheet needs a column of conditions beside sample.")
sheet <- sheet[match(setdiff(colnames(d), "Feature"), as.character(sheet$sample)), ]
conditions <- unique(as.character(sheet[[grpCol]]))
if (length(conditions) != 2) stop("The sheet has to hold exactly two conditions.")
# the package names the samples after the two mixes it compares
mixA <- conditions[1]; mixB <- conditions[2]
newNames <- c("Feature")
counters <- c(0, 0)
for (i in seq_len(nrow(sheet))) {
  if (as.character(sheet[[grpCol]][i]) == mixA) {
    counters[1] <- counters[1] + 1
    newNames <- c(newNames, paste0(mixA, "_", counters[1]))
  } else {
    counters[2] <- counters[2] + 1
    newNames <- c(newNames, paste0(mixB, "_", counters[2]))
  }
}
names(d) <- newNames
cat("Conditions:", mixA, "against", mixB, "\\n")
# geneExprTest keeps its p values in files named after the root, and reuses them:
# an old run would otherwise be read back instead of this one
for (f in list.files(".", pattern = "^ercc\\\\.", full.names = TRUE)) file.remove(f)
exDat <- initDat(datType = "count", isNorm = FALSE, exTable = d,
                 filenameRoot = "ercc", sample1Name = mixA, sample2Name = mixB,
                 erccmix = "RatioPair", erccdilution = 1, spikeVol = 1,
                 totalRNAmass = 1, choseFDR = 0.05)
exDat <- est_r_m(exDat)
exDat <- dynRangePlot(exDat)
exDat <- geneExprTest(exDat)
exDat <- erccROC(exDat)
exDat <- estLODR(exDat, kind = "ERCC", prob = 0.9)
res <- data.frame(measure = character(), value = character())
add <- function(k, v) res[nrow(res) + 1, ] <<- c(k, as.character(v))
add("spike-in rows", sum(spikes))
add("mixture ratio estimated (r_m)", round(2 ^ exDat$Results$r_m.res$r_m.mn, 4))
auc <- exDat$Results$AUCdat
for (i in seq_len(nrow(auc))) add(paste("AUC for a true ratio of", auc$Ratio[i]), paste0(round(auc$AUC[i], 4), " (", auc$Detected[i], " of ", auc$Spiked[i], " detected)"))
# the table of the smallest count detected is kept under a name that varies by version
lodr <- NULL
for (n in names(exDat$Results)) {
  v <- exDat$Results[[n]]
  if (is.data.frame(v) && "Ratio" %in% colnames(v) &&
      any(grepl("LODR|Estimate", colnames(v)))) lodr <- v
}
if (!is.null(lodr)) {
  col <- grep("LODR|Estimate", colnames(lodr), value = TRUE)[1]
  for (i in seq_len(nrow(lodr))) {
    add(paste("smallest count detected for a ratio of", lodr$Ratio[i]), lodr[[col]][i])
  }
}
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
print(res, row.names = FALSE)
` },
    license: "GPL (>=2)",
    language: "R",
    homepage: "https://bioconductor.org/packages/erccdashboard",
    citation: "Munro S.A. et al. (2014) Assessing technical performance in differential gene expression experiments with external spike-in RNA control ratio mixtures. Nature Communications 5:5125.",
    popularity: 114,
  },
  {
    id: "dnashaper",
    name: "DNAshapeR",
    dataTypes: ["DNA"],
    category: "Sequence processing",
    summary: "Predicts the shape of the double helix along every sequence given.",
    description:
      "Two sequences can carry the same letters in different order and present a very different surface to a protein. DNAshapeR predicts, base by base, the width of the minor groove, the twist and roll between the bases, the propeller twist and the electrostatic potential, from the tables built on molecular simulations. Those values explain binding that the letters alone miss, and they can be fed to a model as features. Give the sequences in a FASTA, usually the peaks of an experiment widened to a fixed size.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-dnashaper",
      docker: "docker pull quay.io/biocontainers/bioconductor-dnashaper:<tag>",
      source: "https://bioconductor.org/packages/DNAshapeR",
    },
    command:
      "Rscript dnashaper_run.R {in} {out}",
    script: { name: "dnashaper_run.R", code: `
# Predicts the shape of the double helix along every sequence given.
# Usage: dnashaper_run.R sequences.fa out
suppressMessages(library(DNAshapeR))
a <- commandArgs(trailingOnly = TRUE)
faPath <- a[1]; outPath <- a[2]
# the tool writes one file per feature beside the FASTA, so it works on a copy
work <- file.path(getwd(), "dnashape_input.fa")
file.copy(faPath, work, overwrite = TRUE)
pred <- getShape(work)
features <- names(pred)
cat("Features predicted:", paste(features, collapse = ", "), "\\n")
# the matrices are numbered, so the names are read back from the FASTA itself
fa <- readLines(work)
names <- sub("^>", "", fa[grepl("^>", fa)])
if (length(names) != nrow(pred[[1]])) names <- as.character(seq_len(nrow(pred[[1]])))
rows <- list()
for (f in features) {
  m <- pred[[f]]
  rows[[f]] <- rowMeans(m, na.rm = TRUE)
}
res <- data.frame(sequence = names)
for (f in features) res[[f]] <- round(rows[[f]], 4)
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
# the value of every position is written too, so a region can be looked at on its own
long <- NULL
for (f in features) {
  m <- pred[[f]]
  long <- rbind(long, data.frame(sequence = rep(names, ncol(m)),
                                 position = rep(seq_len(ncol(m)), each = nrow(m)),
                                 feature = f, value = round(as.vector(m), 4)))
}
write.table(long, sub("\\\\.(tsv|txt)$", "_positions.tsv", outPath), sep = "\\t",
            quote = FALSE, row.names = FALSE)
cat("Sequences:", nrow(res), "\\n")
print(utils::head(res, 4), row.names = FALSE)
` },
    license: "GPL-2",
    language: "R",
    homepage: "https://bioconductor.org/packages/DNAshapeR",
    citation: "Chiu T.-P. et al. (2016) DNAshapeR: an R/Bioconductor package for DNA shape prediction and feature encoding. Bioinformatics 32(8):1211-1213.",
    popularity: 157,
  },
  {
    id: "hicrep",
    name: "hicrep",
    dataTypes: ["DNA"],
    category: "Genome arithmetic",
    summary: "Says how alike two contact maps are, which is what tells a replicate from another condition.",
    description:
      "A plain correlation between two Hi-C maps is almost always high, because both are dominated by the fact that near regions touch more often. hicrep compares the two maps distance by distance, smooths them first, and weighs each distance by how much signal it carries. The number it gives behaves like a correlation but separates replicates of the same sample from maps of different conditions, which a plain correlation does not. Give the two maps as tables of pairs, with the chromosome, the two positions and the count.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Second contact map", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-hicrep",
      docker: "docker pull quay.io/biocontainers/bioconductor-hicrep:<tag>",
      source: "https://bioconductor.org/packages/hicrep",
    },
    settings: [{ setting: BIN_RESOLUTION, text: "{value}" }, { setting: CONTACT_DISTANCE, text: "{value}" }],
    command:
      "Rscript hicrep_run.R {in} {ref} {set.binResolution} {set.contactDistance} {out}",
    script: { name: "hicrep_run.R", code: `
# Says how alike two contact maps are, which is what tells a replicate from another condition.
# Usage: hicrep_run.R first.tsv second.tsv resolution maxDistance out
suppressMessages(library(hicrep))
a <- commandArgs(trailingOnly = TRUE)
firstPath <- a[1]; secondPath <- a[2]; resolution <- a[3]; maxDist <- a[4]; outPath <- a[5]
readSize <- function(x) {
  x <- trimws(x); mult <- c(k = 1e3, K = 1e3, m = 1e6, M = 1e6)
  last <- substr(x, nchar(x), nchar(x))
  if (last %in% names(mult)) round(as.numeric(substr(x, 1, nchar(x) - 1)) * mult[[last]])
  else round(as.numeric(x))
}
resol <- readSize(resolution); maxD <- readSize(maxDist)
# hicrep reads three BED columns followed by the square matrix, so a list of pairs
# has to be spread out first
dense <- function(path) {
  d <- read.delim(path, header = TRUE, check.names = FALSE)
  if (ncol(d) < 4) stop("A contact file needs a chromosome, two positions and a count.")
  names(d)[1:4] <- c("chrom", "start1", "start2", "count")
  chrom <- as.character(d$chrom[1])
  n <- max(d$start1, d$start2) / resol + 1
  m <- matrix(0, n, n)
  i <- d$start1 / resol + 1
  j <- d$start2 / resol + 1
  m[cbind(i, j)] <- d$count
  m[cbind(j, i)] <- d$count
  cbind(data.frame(chrom = chrom, start = (seq_len(n) - 1) * resol,
                   end = seq_len(n) * resol), as.data.frame(m))
}
one <- dense(firstPath)
two <- dense(secondPath)
if (nrow(one) != nrow(two)) stop("The two maps have to hold the same bins.")
cat("Bins:", nrow(one), " resolution:", resol, " distance looked at:", maxD, "\\n")
h <- htrain(one, two, resol = resol, max = maxD, range = 0:5)
cat("Smoothing chosen:", h, "\\n")
pre <- prep(one, two, resol = resol, h = h, max = maxD)
scc <- get.scc(pre, resol = resol, max = maxD)
res <- data.frame(measure = c("smoothing", "stratum-adjusted correlation", "standard deviation"),
                  value = c(h, round(scc$scc, 4), round(scc$std, 4)))
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
print(res, row.names = FALSE)
` },
    license: "GPL-2.0-or-later",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/hicrep.html",
    citation: "Yang T. et al. (2017) HiCRep: assessing the reproducibility of Hi-C data using a stratum-adjusted correlation coefficient. Genome Research 27(11):1939-1949.",
    popularity: 272,
  },
  {
    id: "customprodb",
    name: "customProDB",
    dataTypes: ["DNA", "Proteins"],
    category: "Peptide identification",
    summary: "Writes the protein database that matches the variants of this very sample.",
    description:
      "A search engine can only find a peptide that is written in the database it is given, so a peptide carrying a variant of the sample is invisible against the reference proteome. customProDB takes the variants called on that sample, places them back on the coding sequences, translates what changes, and writes a FASTA where the variant proteins sit beside the reference ones. Give the variants as a VCF and the folder of annotation tables built for the genome they were called against.",
    inputs: ["vcf", "bcf"],
    outputs: ["fasta"],
    extraInputs: [{ label: "Folder of annotation tables", formats: ["tsv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-customprodb",
      docker: "docker pull quay.io/biocontainers/bioconductor-customprodb:<tag>",
      source: "https://bioconductor.org/packages/customProDB",
    },
    command:
      "Rscript customprodb_run.R {in} {ref} {out}",
    script: { name: "customprodb_run.R", code: `
# Writes the protein database that matches the variants of this very sample.
# Usage: customprodb_run.R variants.vcf annotationFolder out
suppressMessages({library(customProDB); library(GenomicRanges)})
a <- commandArgs(trailingOnly = TRUE)
vcfPath <- a[1]; annoDir <- a[2]; outPath <- a[3]
if (!dir.exists(annoDir)) {
  stop("The annotation folder has to hold exon_anno.RData, ids.RData, procodingseq.RData and proseq.RData.")
}
need <- c("exon_anno.RData", "ids.RData", "procodingseq.RData", "proseq.RData")
missing <- need[!file.exists(file.path(annoDir, need))]
if (length(missing)) stop(paste("The annotation folder is missing", paste(missing, collapse = ", ")))
for (f in need) load(file.path(annoDir, f))
cat("Transcripts in the annotation:", nrow(ids), "\\n")
vcf <- InputVcf(vcfPath)
sampleName <- names(vcf)[1]
cat("Variants read for", sampleName, ":", length(vcf[[1]]), "\\n")
v <- vcf[[1]]
index <- which(values(v)[["INDEL"]] == TRUE)
snv <- v[-index]
if (length(index) == 0) snv <- v
cat("Substitutions:", length(snv), " insertions and deletions:", length(index), "\\n")
post <- Positionincoding(snv, exon)
written <- 0
if (!is.null(post) && nrow(post) > 0) {
  txlist <- unique(post[, "txid"])
  cat("Transcripts touched:", length(txlist), "\\n")
  coding <- procodingseq[procodingseq[, "tx_id"] %in% txlist, ]
  mtab <- aaVariation(post, coding)
  OutputVarproseq(mtab, proteinseq, outPath, ids, lablersid = FALSE,
                  RPKM = NULL, filter = FALSE)
  fa <- readLines(outPath)
  written <- sum(grepl("^>", fa))
  cat("Protein entries written:", written, "\\n")
  summary <- data.frame(measure = c("variants read", "substitutions", "transcripts touched",
                                    "amino acid changes", "protein entries written"),
                        value = c(length(v), length(snv), length(txlist),
                                  sum(mtab$vartype == "non-synonymous", na.rm = TRUE), written))
} else {
  summary <- data.frame(measure = "variants in coding regions", value = 0)
}
write.table(summary, sub("\\\\.(fasta|fa)$", "_summary.tsv", outPath), sep = "\\t",
            quote = FALSE, row.names = FALSE)
print(summary, row.names = FALSE)
` },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/customProDB",
    citation: "Wang X. and Zhang B. (2013) customProDB: an R package to generate customized protein databases from RNA-Seq data for proteomics search. Bioinformatics 29(24):3235-3237.",
    popularity: 140,
  },
  {
    id: "globalancova",
    name: "GlobalAncova",
    dataTypes: ["RNA", "Proteins"],
    category: "Functional analysis",
    summary: "Tests whole gene sets at once, instead of testing every gene on its own.",
    description:
      "Testing thousands of genes and then asking which pathways the significant ones belong to loses the sets whose genes each move a little. GlobalAncova turns the question round: it asks of a set, as a whole, whether the group explains any of its expression, in a single linear model. A set of fifty genes that all shift slightly can come out significant while none of its genes would on its own. Give a table of expression, a sample sheet with the groups, and the sets as a GMT file.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the group of each sample", formats: ["tsv", "csv"] }, { label: "Gene sets", formats: ["gmt"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-globalancova",
      docker: "docker pull quay.io/biocontainers/bioconductor-globalancova:<tag>",
      source: "https://bioconductor.org/packages/GlobalAncova",
    },
    command:
      "Rscript globalancova_run.R {in} {ref} {annot} {out}",
    script: { name: "globalancova_run.R", code: `
# Tests whole gene sets at once, instead of testing every gene on its own.
# Usage: globalancova_run.R counts sheet.tsv sets.gmt out
suppressMessages(library(GlobalAncova))
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; sheetPath <- a[2]; setPath <- a[3]; outPath <- a[4]
sep <- if (grepl("\\\\.(tsv|txt)$", countPath)) "\\t" else ","
d <- read.delim(countPath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
if (max(m, na.rm = TRUE) > 50) {
  cat("The values look like counts, so each column is scaled to its total and logged.\\n")
  tot <- colSums(m); tot[tot == 0] <- 1
  m <- log2(t(t(m) / tot) * mean(tot) + 1)
}
sheet <- read.delim(sheetPath, sep = "\\t", check.names = FALSE)
if (!"sample" %in% colnames(sheet)) stop("The sample sheet needs a sample column.")
grpCol <- setdiff(colnames(sheet), c("sample", "file"))[1]
if (is.na(grpCol)) stop("The sample sheet needs a column of groups beside sample.")
sheet <- sheet[match(colnames(m), as.character(sheet$sample)), ]
group <- factor(as.character(sheet[[grpCol]]))
cat("Genes:", nrow(m), " samples:", ncol(m), " groups:", paste(levels(group), collapse = ", "), "\\n")
lines <- strsplit(readLines(setPath), "\\t")
sets <- list()
for (l in lines) {
  if (length(l) < 3) next
  genes <- intersect(l[-c(1, 2)], rownames(m))
  if (length(genes) >= 2) sets[[l[1]]] <- genes
}
if (!length(sets)) stop("None of the gene sets holds two genes of the table.")
cat("Gene sets tested:", length(sets), "\\n")
pheno <- data.frame(group = group)
res <- GlobalAncova(xx = m, group = group, test.genes = sets, method = "approx",
                    perm = 1000)
out <- data.frame(set = rownames(res), genes = vapply(sets[rownames(res)], length, 1L),
                  statistic = round(res[, "F.value"], 4),
                  pValue = signif(res[, "p.approx"], 4))
out <- out[order(out$pValue), ]
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
print(out, row.names = FALSE)
` },
    license: "GPL-2.0-or-later",
    language: "R",
    homepage: "https://bioconductor.org/packages/GlobalAncova",
    citation: "Hummel M. et al. (2008) GlobalANCOVA: exploration and assessment of gene group effects. Bioinformatics 24(1):78-85.",
    popularity: 94,
  },
  {
    id: "rtn",
    name: "RTN",
    dataTypes: ["RNA"],
    category: "Pathway analysis",
    summary: "Builds the network of a set of regulators and the targets they drive.",
    description:
      "A transcription factor leaves its mark in the data as a group of genes that move with it across the samples. RTN measures that association for every regulator given, keeps what survives permutation and resampling, and then drops the targets that two regulators only seem to share because they explain each other, which is what makes the result a network rather than a list of correlations. Give a table of expression over many samples, the more the steadier, and the list of regulators to test.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "List of regulators", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-rtn",
      docker: "docker pull quay.io/biocontainers/bioconductor-rtn:<tag>",
      source: "https://bioconductor.org/packages/RTN",
    },
    settings: [{ setting: PERMUTATIONS, text: "{value}" }],
    command:
      "Rscript rtn_run.R {in} {ref} {set.permutations} {out}",
    script: { name: "rtn_run.R", code: `
# Builds the network of a set of regulators and the targets they drive.
# Usage: rtn_run.R expression regulators.txt permutations out
suppressMessages({library(RTN); library(snow)})
a <- commandArgs(trailingOnly = TRUE)
exprPath <- a[1]; regPath <- a[2]; permutations <- a[3]; outPath <- a[4]
readSize <- function(x) {
  x <- trimws(x); mult <- c(k = 1e3, K = 1e3, m = 1e6, M = 1e6)
  last <- substr(x, nchar(x), nchar(x))
  if (last %in% names(mult)) round(as.numeric(substr(x, 1, nchar(x) - 1)) * mult[[last]])
  else round(as.numeric(x))
}
nperm <- readSize(permutations)
sep <- if (grepl("\\\\.(tsv|txt)$", exprPath)) "\\t" else ","
d <- read.delim(exprPath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
if (max(m, na.rm = TRUE) > 50) {
  cat("The values look like counts, so each column is scaled to its total and logged.\\n")
  tot <- colSums(m); tot[tot == 0] <- 1
  m <- log2(t(t(m) / tot) * mean(tot) + 1)
}
regulators <- trimws(readLines(regPath))
regulators <- intersect(regulators[nzchar(regulators)], rownames(m))
if (!length(regulators)) stop("None of the regulators given is a row of the table.")
cat("Genes:", nrow(m), " samples:", ncol(m), " regulators:", length(regulators), "\\n")
rowAnnotation <- data.frame(PROBEID = rownames(m), SYMBOL = rownames(m),
                            stringsAsFactors = FALSE)
rtni <- tni.constructor(expData = m, regulatoryElements = regulators,
                        rowAnnotation = rowAnnotation)
rtni <- tni.permutation(rtni, nPermutations = nperm, pValueCutoff = 0.01, verbose = FALSE)
rtni <- tni.bootstrap(rtni, nBootstraps = 50, verbose = FALSE)
# the three-way filter drops a target that two regulators explain through each other
rtni <- tni.dpi.filter(rtni, verbose = FALSE)
net <- tni.get(rtni, what = "refregulons")
edges <- tni.get(rtni, what = "tnet")
rows <- NULL
for (r in names(net)) {
  for (t in net[[r]]) {
    rows <- rbind(rows, data.frame(regulator = r, target = t,
                                   strength = round(edges[t, r], 4)))
  }
}
if (is.null(rows)) rows <- data.frame(regulator = character(), target = character(),
                                      strength = numeric())
rows <- rows[order(rows$regulator, -abs(rows$strength)), ]
write.table(rows, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Edges kept:", nrow(rows), "\\n")
print(table(rows$regulator))
` },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/RTN",
    citation: "Fletcher M.N.C. et al. (2013) Master regulators of FGFR2 signalling and breast cancer risk. Nature Communications 4:2464.",
    popularity: 211,
  },
  {
    id: "readqpcr",
    name: "ReadqPCR",
    dataTypes: ["RNA"],
    category: "Quantification",
    summary: "Reads a qPCR plate and gathers the replicates of every sample and target.",
    description:
      "A qPCR run comes out of the machine as a long list of wells, with the technical replicates of each sample and target spread through it. ReadqPCR reads that list into one object, keeps the replicates together, and gives the cycle of every well back in order, so the averaging and the spread of the replicates can be seen before anything is normalised. Give a table with three columns: the sample, the target and the cycle of each well.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-readqpcr",
      docker: "docker pull quay.io/biocontainers/bioconductor-readqpcr:<tag>",
      source: "https://bioconductor.org/packages/ReadqPCR",
    },
    command:
      "Rscript readqpcr_run.R {in} {out}",
    script: { name: "readqpcr_run.R", code: `
# Reads a qPCR plate and gathers the replicates of every sample and target.
# Usage: readqpcr_run.R plate out
suppressMessages({library(ReadqPCR); library(Biobase)})
a <- commandArgs(trailingOnly = TRUE)
platePath <- a[1]; outPath <- a[2]
# the reader wants the three columns Sample, Detector and Ct, in that order
head <- strsplit(readLines(platePath, n = 1), "\\t")[[1]]
if (length(head) < 3) stop("The plate file needs the columns Sample, Detector and Ct.")
work <- file.path(getwd(), "qpcr_plate.txt")
d <- read.delim(platePath, sep = "\\t", check.names = FALSE)
names(d)[1:3] <- c("Sample", "Detector", "Cq")
write.table(d[, 1:3], work, sep = "\\t", quote = FALSE, row.names = FALSE)
set <- read.qPCR(work)
cat("Samples:", length(sampleNames(set)), " targets:", length(featureNames(set)), "\\n")
m <- exprs(set)
res <- NULL
for (g in rownames(m)) {
  for (s in colnames(m)) {
    v <- m[g, s]
    # a technical replicate becomes its own row named target_TechReps.N
    res <- rbind(res, data.frame(target = sub("_TechReps\\\\.[0-9]+$", "", g),
                                 sample = s, cycles = round(v, 3)))
  }
}
# the replicates of a well sit side by side in the object, so they are averaged here
agg <- aggregate(cycles ~ target + sample, data = res, FUN = function(x) c(mean(x), sd(x), length(x)))
out <- data.frame(target = agg$target, sample = agg$sample,
                  mean_cycles = round(agg$cycles[, 1], 3),
                  sd_cycles = round(agg$cycles[, 2], 3),
                  replicates = agg$cycles[, 3])
out <- out[order(out$target, out$sample), ]
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Rows written:", nrow(out), "\\n")
print(utils::head(out, 5), row.names = FALSE)
` },
    license: "LGPL-3",
    language: "R",
    homepage: "https://bioconductor.org/packages/ReadqPCR",
    citation: "Perkins J.R. et al. (2012) ReadqPCR and NormqPCR: R packages for the reading, quality checking and normalisation of RT-qPCR quantification cycle (Cq) data. BMC Genomics 13:296.",
    popularity: 215,
  },
  {
    id: "opossom",
    name: "oposSOM",
    dataTypes: ["RNA", "Proteins"],
    category: "Clustering",
    summary: "Draws every sample as a map of its expression, and names the regions that stand out.",
    description:
      "oposSOM trains a self-organising map on the genes, so that genes behaving alike end up next to each other, and then paints every sample on that same grid. Two samples of the same kind give the same picture, and a group of genes switched on together shows up as a bright patch, which the tool reports as a spot with the list of its genes. It is a way of looking at a whole experiment at once before testing anything. Give a table of expression and, if there are groups, the group of each sample.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Group of each sample", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-opossom",
      docker: "docker pull quay.io/biocontainers/bioconductor-opossom:<tag>",
      source: "https://bioconductor.org/packages/oposSOM",
    },
    settings: [{ setting: SOM_GRID, text: "{value}" }],
    command:
      "Rscript opossom_run.R {in} {ref} {set.somGrid} {out}",
    script: { name: "opossom_run.R", code: `
# Draws every sample as a map of its expression, and names the regions that stand out.
# Usage: opossom_run.R expression groups.tsv gridSize out
suppressMessages(library(oposSOM))
a <- commandArgs(trailingOnly = TRUE)
exprPath <- a[1]; groupPath <- a[2]; gridSize <- a[3]; outPath <- a[4]
sep <- if (grepl("\\\\.(tsv|txt)$", exprPath)) "\\t" else ","
d <- read.delim(exprPath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
if (max(m, na.rm = TRUE) > 50) {
  cat("The values look like counts, so each column is scaled to its total and logged.\\n")
  tot <- colSums(m); tot[tot == 0] <- 1
  m <- log2(t(t(m) / tot) * mean(tot) + 1)
}
grid <- as.integer(gridSize)
if (is.na(grid) || grid < 5) stop("The grid has to be at least 5 by 5.")
cat("Genes:", nrow(m), " samples:", ncol(m), " grid:", grid, "by", grid, "\\n")
env <- opossom.new(list(dataset.name = "pipeline", dim.1stLvlSom = grid,
                        activated.modules = list(reporting = FALSE, primary.analysis = TRUE,
                                                 sample.similarity.analysis = TRUE,
                                                 geneset.analysis = FALSE,
                                                 psf.analysis = FALSE,
                                                 group.analysis = TRUE,
                                                 difference.analysis = FALSE)))
env$indata <- m
if (nzchar(groupPath) && file.exists(groupPath)) {
  sheet <- read.delim(groupPath, sep = "\\t", check.names = FALSE)
  if (ncol(sheet) >= 2) {
    sheet <- sheet[match(colnames(m), as.character(sheet[[1]])), ]
    groups <- as.character(sheet[[2]])
    names(groups) <- colnames(m)
    env$group.labels <- groups
    cat("Groups:", paste(unique(groups), collapse = ", "), "\\n")
  }
}
opossom.run(env)
# every sample becomes a point of the map: the metagenes are what the modules are made of
meta <- env$metadata
# the metagenes carry no names, so they are numbered as they sit on the grid
res <- data.frame(metagene = if (!is.null(rownames(meta))) rownames(meta)
                             else paste0("M", seq_len(nrow(meta))))
for (s in colnames(meta)) res[[s]] <- round(meta[, s], 4)
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Metagenes:", nrow(meta), " samples placed:", ncol(meta), "\\n")
spots <- env$spot.list.overexpression$spots
if (length(spots)) {
  info <- data.frame(spot = names(spots),
                     metagenes = vapply(spots, function(x) length(x$metagenes), 1L),
                     genes = vapply(spots, function(x) length(x$genes), 1L))
  write.table(info, sub("\\\\.(tsv|txt)$", "_spots.tsv", outPath), sep = "\\t",
              quote = FALSE, row.names = FALSE)
  genes <- NULL
  for (n in names(spots)) {
    g <- spots[[n]]$genes
    genes <- rbind(genes, data.frame(spot = n, gene = as.character(g)))
  }
  write.table(genes, sub("\\\\.(tsv|txt)$", "_spot_genes.tsv", outPath), sep = "\\t",
              quote = FALSE, row.names = FALSE)
  cat("Over-expression spots found:", nrow(info), "\\n")
  print(info, row.names = FALSE)
}
` },
    license: "GPL-2.0-or-later",
    language: "R",
    homepage: "https://bioconductor.org/packages/oposSOM",
    citation: "Loffler-Wirth H. et al. (2015) oposSOM: R-package for high-dimensional portraying of genome-wide expression landscapes on Bioconductor. Bioinformatics 31(19):3225-3227.",
    popularity: 96,
  },
  {
    id: "quasr",
    name: "QuasR",
    dataTypes: ["DNA", "RNA"],
    category: "Read alignment",
    summary: "Aligns the reads of every sample and counts them over the regions given.",
    description:
      "QuasR builds its own index of the genome, aligns the reads of each sample of the pipeline, and counts how many fall in each region of a BED file. Everything stays inside R, so the same run gives the alignment, the share of reads that aligned and the table of counts, without a separate aligner and counter. It is a comfortable way of answering a question of the kind 'how many reads fall on these places', for a handful of samples. Give the genome as FASTA and the regions as BED.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    comparesSamples: true,
    ungrouped: true,
    extraInputs: [{ label: "Genome", formats: ["fasta"] }, { label: "Regions to count", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-quasr",
      docker: "docker pull quay.io/biocontainers/bioconductor-quasr:<tag>",
      source: "https://bioconductor.org/packages/QuasR",
    },
    command:
      "Rscript quasr_run.R {in} {ref} {annot} {out}",
    script: { name: "quasr_run.R", code: `
# Aligns the reads of every sample and counts them over the regions given.
# Usage: quasr_run.R samples.txt genome.fasta regions.bed out
suppressMessages({library(QuasR); library(GenomicRanges); library(BiocParallel)})
a <- commandArgs(trailingOnly = TRUE)
samplePath <- a[1]; genomePath <- a[2]; regionPath <- a[3]; outPath <- a[4]
sheet <- read.delim(samplePath, sep = "\\t", check.names = FALSE)
# the sheet of the pipeline names its columns sample, condition and file
if (all(c("sample", "file") %in% colnames(sheet))) {
  sheet <- data.frame(FileName = sheet$file, SampleName = sheet$sample)
}
if (!all(c("FileName", "SampleName") %in% colnames(sheet))) {
  stop("The sample sheet needs a sample column and a file column.")
}
cat("Samples:", nrow(sheet), "\\n")
# the aligner writes its index and its BAM files beside the genome, so it works on a copy
work <- file.path(getwd(), "quasr_genome.fa")
file.copy(genomePath, work, overwrite = TRUE)
local <- data.frame(FileName = normalizePath(as.character(sheet$FileName)),
                    SampleName = as.character(sheet$SampleName))
write.table(local, "quasr_samples.txt", sep = "\\t", quote = FALSE, row.names = FALSE)
proj <- qAlign("quasr_samples.txt", work, clObj = NULL)
stats <- alignmentStats(proj)
cat("Alignment rates:\\n")
print(stats)
d <- read.delim(regionPath, header = FALSE, comment.char = "#")
regions <- GRanges(as.character(d[[1]]), IRanges(d[[2]] + 1, d[[3]]))
names(regions) <- if (ncol(d) >= 4) as.character(d[[4]]) else paste0("region", seq_along(regions))
cat("Regions counted:", length(regions), "\\n")
counts <- qCount(proj, regions)
res <- data.frame(region = rownames(counts), width = counts[, "width"])
for (s in setdiff(colnames(counts), "width")) res[[s]] <- counts[, s]
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
mapped <- data.frame(sample = rownames(stats), mapped = stats[, "mapped"],
                     unmapped = stats[, "unmapped"])
write.table(mapped, sub("\\\\.(tsv|txt)$", "_alignment.tsv", outPath), sep = "\\t",
            quote = FALSE, row.names = FALSE)
print(res, row.names = FALSE)
` },
    license: "GPL-2",
    language: "R",
    homepage: "https://bioconductor.org/packages/Rbowtie",
    citation: "Gaidatzis D. et al. (2015) QuasR: quantification and annotation of short reads in R. Bioinformatics 31(7):1130-1132.",
    popularity: 339,
  },
  {
    id: "bumphunter",
    name: "bumphunter",
    dataTypes: ["DNA"],
    category: "Methylation",
    summary: "Finds the stretches of a genome that differ between two groups.",
    description:
      "bumphunter works on a table of values measured at known positions, most often methylation levels, and looks for runs of neighbouring positions that all move the same way between two groups. A region found that way is judged against the regions found in permuted data, which is what makes a long quiet stretch of small differences count for more than a single noisy point. Give the table with the positions in its first columns, and a sheet with the group of each sample.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the group of each sample", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-bumphunter",
      docker: "docker pull quay.io/biocontainers/bioconductor-bumphunter:<tag>",
      source: "https://bioconductor.org/packages/bumphunter",
    },
    settings: [{ setting: PERMUTATIONS, text: "{value}" }],
    command:
      "Rscript bumphunter_run.R {in} {ref} {set.permutations} {out}",
    script: { name: "bumphunter_run.R", code: `
# Finds the stretches of neighbouring positions that differ between two groups.
# Usage: bumphunter_run.R values sheet.tsv permutations out
suppressMessages(library(bumphunter))
a <- commandArgs(trailingOnly = TRUE)
valuePath <- a[1]; sheetPath <- a[2]; permutations <- a[3]; outPath <- a[4]
nperm <- round(as.numeric(permutations))
if (is.na(nperm)) stop("The number of permutations has to be a number.")
sep <- if (grepl("\\\\.(tsv|txt)$", valuePath)) "\\t" else ","
d <- read.delim(valuePath, sep = sep, check.names = FALSE)
posCol <- colnames(d)[1]
pos <- as.integer(d[[posCol]])
chrom <- if ("chromosome" %in% colnames(d)) as.character(d$chromosome) else rep("chr1", nrow(d))
m <- as.matrix(d[, setdiff(colnames(d), c(posCol, "chromosome")), drop = FALSE])
mode(m) <- "numeric"
sheet <- read.delim(sheetPath, sep = "\\t", check.names = FALSE)
if (!"sample" %in% colnames(sheet)) stop("The sample sheet needs a sample column.")
grpCol <- setdiff(colnames(sheet), c("sample", "file"))[1]
if (is.na(grpCol)) stop("The sample sheet needs a column of groups beside sample.")
sheet <- sheet[match(colnames(m), as.character(sheet$sample)), ]
group <- factor(as.character(sheet[[grpCol]]))
if (nlevels(group) != 2) stop("The sheet has to hold exactly two groups.")
cat("Positions:", nrow(m), " samples:", ncol(m), " groups:",
    paste(levels(group), collapse = " against "), "\\n")
design <- model.matrix(~ group)
# the permutations run on one core unless doParallel is installed beside the package
if (requireNamespace("doParallel", quietly = TRUE)) {
  doParallel::registerDoParallel(cores = max(1, as.integer(Sys.getenv("THREADS", "1"))))
}
res <- bumphunter(m, design = design, chr = chrom, pos = pos, cluster = NULL,
                  cutoff = 0.1, nullMethod = "permutation", B = nperm,
                  type = "Beta", verbose = FALSE)
tb <- res$table
if (is.null(tb) || !nrow(tb)) stop("No region passed the cut-off given.")
out <- data.frame(chrom = tb$chr, start = tb$start, end = tb$end,
                  positions = tb$L, meanDifference = round(tb$value, 4),
                  area = round(tb$area, 4))
if ("p.valueArea" %in% colnames(tb)) out$pValue <- signif(tb$p.valueArea, 4)
if ("fwerArea" %in% colnames(tb)) out$familywise <- signif(tb$fwerArea, 4)
out <- out[order(-abs(out$area)), ]
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Regions reported:", nrow(out), "\\n")
print(utils::head(out, 6), row.names = FALSE)
` },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/bumphunter",
    citation: "Jaffe A.E. et al. (2012) Bump hunting to identify differentially methylated regions in epigenetic epidemiology studies. International Journal of Epidemiology 41(1):200-209.",
    popularity: 712,
  },
  {
    id: "epidish",
    name: "EpiDISH",
    dataTypes: ["DNA"],
    category: "Methylation",
    summary: "Reads the share of each cell type in a sample from its methylation.",
    description:
      "A blood or tissue sample is a mixture of cell types, and much of what looks like a difference in methylation between two samples is only a difference in that mixture. EpiDISH compares the methylation of the sample with a reference panel of probes whose level is known in each cell type, and reports the share of every type. Those shares can then be used to correct a later test, or read on their own as a measure of the composition. Give the beta values with the probe identifiers as row names.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-epidish",
      docker: "docker pull quay.io/biocontainers/bioconductor-epidish:<tag>",
      source: "https://bioconductor.org/packages/EpiDISH",
    },
    settings: [{ setting: CELL_REFERENCE, text: "{value}" }, { setting: DECONV_ALGORITHM, text: "{value}" }],
    command:
      "Rscript epidish_run.R {in} {set.cellReference} {set.deconvAlgorithm} {out}",
    script: { name: "epidish_run.R", code: `
# Works out how much of each cell type a methylation sample is made of.
# Usage: epidish_run.R beta reference method out
suppressMessages(library(EpiDISH))
a <- commandArgs(trailingOnly = TRUE)
betaPath <- a[1]; reference <- a[2]; method <- a[3]; outPath <- a[4]
sep <- if (grepl("\\\\.(tsv|txt)$", betaPath)) "\\t" else ","
d <- read.delim(betaPath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
cat("Probes:", nrow(m), " samples:", ncol(m), "\\n")
known <- c("centDHSbloodDMC.m", "centBloodSub.m", "centEpiFibIC.m", "centEpiFibFatIC.m",
           "cent12CT.m", "cent12CT450k.m", "centUniLIFE.m")
ref <- NULL
if (reference %in% known) {
  data(list = reference, package = "EpiDISH", envir = environment())
  ref <- get(reference, envir = environment())
} else if (nzchar(reference) && file.exists(reference)) {
  r <- read.delim(reference, sep = "\\t", row.names = 1, check.names = FALSE)
  ref <- as.matrix(r); mode(ref) <- "numeric"
} else {
  stop(paste("The reference has to be a file or one of:", paste(known, collapse = ", ")))
}
cat("Reference:", reference, "with", ncol(ref), "cell types and", nrow(ref), "probes\\n")
shared <- intersect(rownames(m), rownames(ref))
cat("Probes shared with the reference:", length(shared), "\\n")
if (length(shared) < 20) stop("Fewer than twenty probes are shared with the reference.")
res <- epidish(beta.m = m, ref.m = ref, method = method)
est <- res$estF
out <- data.frame(sample = rownames(est))
for (ct in colnames(est)) out[[ct]] <- round(est[, ct], 4)
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Samples estimated:", nrow(out), "\\n")
print(utils::head(out, 4), row.names = FALSE)
` },
    license: "GPL-2.0",
    language: "R",
    homepage: "https://www.biosino.org/EpiDISH/",
    citation: "Teschendorff A.E. et al. (2017) A comparison of reference-based algorithms for correcting cell-type heterogeneity in Epigenome-Wide Association Studies. BMC Bioinformatics 18:105.",
    popularity: 535,
  },
  {
    id: "aucell",
    name: "AUCell",
    dataTypes: ["RNA"],
    category: "Single cell",
    summary: "Says, cell by cell, whether a set of genes is switched on.",
    description:
      "AUCell ranks the genes of each cell by how much they are expressed and then measures how far up that ranking the genes of a set sit. The score is an area under the recovery curve, so it does not depend on the depth of the cell, and a threshold read from the shape of the scores splits the cells into those where the set is on and those where it is not. It is the step that turns a list of marker genes, or the targets of a regulator, into a label per cell. Give the counts and the sets in GMT.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Gene sets", formats: ["gmt"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-aucell",
      docker: "docker pull quay.io/biocontainers/bioconductor-aucell:<tag>",
      source: "https://bioconductor.org/packages/AUCell",
    },
    command:
      "Rscript aucell_run.R {in} {ref} {out}",
    script: { name: "aucell_run.R", code: `
# Says, cell by cell, which gene sets are switched on.
# Usage: aucell_run.R counts sets.gmt out
suppressMessages({library(AUCell); library(GSEABase)})
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; setPath <- a[2]; outPath <- a[3]
sep <- if (grepl("\\\\.(tsv|txt)$", countPath)) "\\t" else ","
d <- read.delim(countPath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
cat("Genes:", nrow(m), " cells:", ncol(m), "\\n")
lines <- strsplit(readLines(setPath), "\\t")
sets <- list()
for (l in lines) {
  if (length(l) < 3) next
  genes <- intersect(l[-c(1, 2)], rownames(m))
  if (length(genes) >= 2) sets[[l[1]]] <- genes
}
if (!length(sets)) stop("None of the gene sets holds two genes of the table.")
cat("Gene sets:", length(sets), "\\n")
collection <- GeneSetCollection(lapply(names(sets),
                                       function(n) GeneSet(sets[[n]], setName = n)))
# every cell is ranked on its own, so no normalisation between cells is needed
rankings <- AUCell_buildRankings(m, plotStats = FALSE, verbose = FALSE)
auc <- AUCell_calcAUC(collection, rankings, verbose = FALSE)
scores <- getAUC(auc)
res <- data.frame(cell = colnames(scores))
for (n in rownames(scores)) res[[n]] <- round(scores[n, ], 4)
assign <- AUCell_exploreThresholds(auc, plotHist = FALSE, assignCells = TRUE,
                                   verbose = FALSE)
res$assigned <- vapply(res$cell, function(c) {
  on <- names(which(vapply(names(assign), function(n) c %in% assign[[n]]$assignment,
                           logical(1))))
  if (length(on)) paste(on, collapse = ",") else "none"
}, character(1))
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Cells scored:", nrow(res), "\\n")
print(table(res$assigned))
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://bioconductor.org/packages/AUCell",
    citation: "Aibar S. et al. (2017) SCENIC: single-cell regulatory network inference and clustering. Nature Methods 14(11):1083-1086.",
    popularity: 6726,
  },
  {
    id: "progeny",
    name: "progeny",
    dataTypes: ["RNA"],
    category: "Pathway analysis",
    summary: "Scores the activity of fourteen signalling pathways from the genes they switch on.",
    description:
      "The genes of a pathway are often not the ones that change when the pathway is active: what changes is the set of genes it switches on downstream. PROGENy was built by measuring, over hundreds of published perturbation experiments, which genes respond to each of fourteen pathways, and it scores a sample against those footprints. The scores are scaled across the samples given, so they compare samples with each other rather than pathways within one sample. Give a table of expression with gene symbols as row names.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-progeny",
      docker: "docker pull quay.io/biocontainers/bioconductor-progeny:<tag>",
      source: "https://bioconductor.org/packages/progeny",
    },
    settings: [{ setting: ORGANISM, text: "{value}" }, { setting: PATHWAY_GENES, text: "{value}" }],
    command:
      "Rscript progeny_run.R {in} {set.organism} {set.pathwayGenes} {out}",
    script: { name: "progeny_run.R", code: `
# Reads the activity of the signalling pathways from the genes they switch on.
# Usage: progeny_run.R expression organism topGenes out
suppressMessages(library(progeny))
a <- commandArgs(trailingOnly = TRUE)
exprPath <- a[1]; organism <- a[2]; topGenes <- a[3]; outPath <- a[4]
# the model of the package exists for two species only
species <- c(human = "Human", mouse = "Mouse", Human = "Human", Mouse = "Mouse")
if (!organism %in% names(species)) {
  stop("The model of this tool is built for human or mouse only.")
}
organism <- species[[organism]]
top <- round(as.numeric(topGenes))
if (is.na(top)) stop("The number of genes per pathway has to be a number.")
sep <- if (grepl("\\\\.(tsv|txt)$", exprPath)) "\\t" else ","
d <- read.delim(exprPath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
if (max(m, na.rm = TRUE) > 50) {
  cat("The values look like counts, so each column is scaled to its total and logged.\\n")
  tot <- colSums(m); tot[tot == 0] <- 1
  m <- log2(t(t(m) / tot) * mean(tot) + 1)
}
cat("Genes:", nrow(m), " samples:", ncol(m), "\\n")
# the model holds the genes a pathway changes, measured on real perturbations
res <- progeny(m, scale = TRUE, organism = organism, top = top, perm = 1)
out <- data.frame(sample = rownames(res))
for (p in colnames(res)) out[[p]] <- round(res[, p], 4)
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Pathways scored:", ncol(res), "\\n")
print(utils::head(out[, 1:min(6, ncol(out))], 4), row.names = FALSE)
` },
    license: "Apache-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/progeny",
    citation: "Schubert M. et al. (2018) Perturbation-response genes reveal signaling footprints in cancer gene expression. Nature Communications 9:20.",
    popularity: 1249,
  },
  {
    id: "decoupler",
    name: "decoupleR",
    dataTypes: ["RNA"],
    category: "Pathway analysis",
    summary: "Scores the activity of the regulators of a network from the expression of their targets.",
    description:
      "decoupleR takes a network of sources and targets, which can be transcription factors and their genes, pathways and their footprints, or any other list, and scores every source in every sample from the behaviour of its targets. Several ways of scoring are offered: the linear model fits all the sources at once, which separates sources that share targets, while the simpler methods fit them one by one. Give a table of expression and a network with a source column, a target column and, if there is one, a weight column.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Network of sources and targets", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-decoupler",
      docker: "docker pull quay.io/biocontainers/bioconductor-decoupler:<tag>",
      source: "https://bioconductor.org/packages/decoupleR",
    },
    settings: [{ setting: ACTIVITY_METHOD, text: "{value}" }],
    command:
      "Rscript decoupler_run.R {in} {ref} {set.activityMethod} {out}",
    script: { name: "decoupler_run.R", code: `
# Reads the activity of each regulator or pathway of a network from the expression.
# Usage: decoupler_run.R expression network.tsv method out
suppressMessages({library(decoupleR); library(tibble)})
a <- commandArgs(trailingOnly = TRUE)
exprPath <- a[1]; netPath <- a[2]; method <- tolower(a[3]); outPath <- a[4]
sep <- if (grepl("\\\\.(tsv|txt)$", exprPath)) "\\t" else ","
d <- read.delim(exprPath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
if (max(m, na.rm = TRUE) > 50) {
  cat("The values look like counts, so each column is scaled to its total and logged.\\n")
  tot <- colSums(m); tot[tot == 0] <- 1
  m <- log2(t(t(m) / tot) * mean(tot) + 1)
}
net <- read.delim(netPath, sep = "\\t", check.names = FALSE)
if (ncol(net) < 2) stop("The network needs a source column and a target column.")
names(net)[1:2] <- c("source", "target")
if (ncol(net) >= 3) names(net)[3] <- "mor" else net$mor <- 1
net <- net[net$target %in% rownames(m), ]
if (!nrow(net)) stop("None of the targets of the network is a row of the table.")
cat("Genes:", nrow(m), " samples:", ncol(m), " sources:", length(unique(net$source)),
    " edges kept:", nrow(net), "\\n")
res <- switch(method,
  "mlm" = run_mlm(m, net, .source = "source", .target = "target", .mor = "mor", minsize = 5),
  "ulm" = run_ulm(m, net, .source = "source", .target = "target", .mor = "mor", minsize = 5),
  "wsum" = run_wsum(m, net, .source = "source", .target = "target", .mor = "mor", minsize = 5),
  "viper" = run_viper(m, net, .source = "source", .target = "target", .mor = "mor", minsize = 5),
  "ora" = run_ora(m, net, .source = "source", .target = "target", minsize = 5),
  stop("The method has to be one of mlm, ulm, wsum, viper or ora."))
res <- as.data.frame(res)
keep <- if ("statistic" %in% colnames(res)) unique(res$statistic) else NA
if (length(keep) > 1) res <- res[res$statistic == tail(keep, 1), ]
out <- data.frame(source = res$source, sample = res$condition,
                  score = round(res$score, 4))
if ("p_value" %in% colnames(res)) out$pValue <- signif(res$p_value, 4)
out <- out[order(out$sample, -abs(out$score)), ]
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Rows written:", nrow(out), "\\n")
print(utils::head(out, 5), row.names = FALSE)
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://bioconductor.org/packages/decoupleR",
    citation: "Badia-i-Mompel P. et al. (2022) decoupleR: ensemble of computational methods to infer biological activities from omics data. Bioinformatics Advances 2(1):vbac016.",
    popularity: 1488,
  },
  {
    id: "spp",
    name: "SPP",
    dataTypes: ["DNA"],
    category: "Peak calling",
    summary: "Finds the binding sites of a ChIP experiment from the shift between the two strands.",
    description:
      "Reads from a ChIP experiment pile up on both sides of a binding site, those of one strand to its left and those of the other to its right. SPP measures that shift to learn the fragment length of the library, then scores each position with it and keeps the positions that stand out from the control. The same measurement is what the quality figures of ENCODE are built on. Give the aligned reads and, if you have one, the input control.",
    inputs: ["bam"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda r-spp",
      docker: "docker pull quay.io/biocontainers/r-spp:<tag>",
      source: "https://github.com/kundajelab/phantompeakqualtools",
    },
    settings: [{ setting: CONTROL, text: " {control}" }, { setting: MAX_P, text: "{value}" }],
    command:
      "Rscript spp_run.R {in} {set.maxP} {out}{set.control}",
    script: { name: "spp_run.R", code: `
# Finds the binding sites of a ChIP experiment from the shift between the two strands.
# Usage: spp_run.R chip.bam fdr out [control.bam]
suppressMessages(library(spp))
a <- commandArgs(trailingOnly = TRUE)
chipPath <- a[1]; fdrWanted <- a[2]; outPath <- a[3]
controlPath <- if (length(a) >= 4) a[4] else ""
fdr <- as.numeric(fdrWanted)
if (is.na(fdr) || fdr <= 0 || fdr >= 1) stop("The false discovery rate has to sit between 0 and 1.")
chip <- read.bam.tags(chipPath)
control <- if (nzchar(controlPath) && file.exists(controlPath)) read.bam.tags(controlPath) else NULL
cat("Reads of the experiment:", sum(vapply(chip$tags, length, 1L)), "\\n")
if (!is.null(control)) cat("Reads of the control:", sum(vapply(control$tags, length, 1L)), "\\n")
# the width of the fragments is read from the shift between the two strands
binding <- get.binding.characteristics(chip, srange = c(50, 500), bin = 5)
cat("Fragment size read from the data:", binding$peak$x, "\\n")
chipTags <- select.informative.tags(chip, binding)
controlTags <- if (is.null(control)) NULL else select.informative.tags(control, binding)
detection <- find.binding.positions(signal.data = chipTags, control.data = controlTags,
                                    fdr = fdr, whs = binding$whs)
cat("Positions found:", sum(vapply(detection$npl, function(x) nrow(x), 1L)), "\\n")
rows <- NULL
for (chrom in names(detection$npl)) {
  tb <- detection$npl[[chrom]]
  if (!nrow(tb)) next
  rows <- rbind(rows, data.frame(chrom = chrom, position = tb$x,
                                 enrichment = round(tb$enr, 4),
                                 score = round(tb$y, 4), fdr = signif(tb$fdr, 4)))
}
if (is.null(rows)) stop("No position passed the false discovery rate given.")
rows <- rows[order(-rows$score), ]
write.table(rows, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
print(utils::head(rows, 5), row.names = FALSE)
` },
    license: "GPL-2",
    language: "R",
    homepage: "https://sites.google.com/a/brown.edu/bioinformatics-in-biomed/spp-r-from-chip-seq",
    citation: "Kharchenko P.V. et al. (2008) Design and analysis of ChIP-seq experiments for DNA-binding proteins. Nature Biotechnology 26(12):1351-1359.",
    popularity: 1005,
  },
  {
    id: "exomepeak",
    name: "exomePeak",
    dataTypes: ["RNA"],
    category: "Peak calling",
    summary: "Finds the methylated sites of an RNA from a MeRIP experiment.",
    description:
      "In a MeRIP experiment an antibody pulls down the pieces of RNA that carry a methylated base, and the sites show up as places where those reads pile up above the untreated sample. exomePeak walks along the transcripts of an annotation, which keeps the windows inside the exons rather than across introns, and tests every window of the pulled-down sample against the untreated one. Give the aligned reads of the pull-down, the annotation as GTF and the untreated sample as the control.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Annotation of the genes", formats: ["gtf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-exomepeak",
      docker: "docker pull quay.io/biocontainers/bioconductor-exomepeak:<tag>",
      source: "https://bioconductor.org/packages/3.11/bioc/html/exomePeak.html",
    },
    settings: [{ setting: CONTROL, text: " {control}" }, { setting: FRAGMENT_LENGTH, text: "{value}" }],
    command:
      "Rscript exomepeak_run.R {in} {annot} {set.fragment} {out}{set.control}",
    script: { name: "exomepeak_run.R", code: `
# Finds the methylated sites of an RNA from a MeRIP experiment.
# Usage: exomepeak_run.R ip.bam annotation.gtf fragment out [input.bam]
suppressMessages(library(exomePeak))
a <- commandArgs(trailingOnly = TRUE)
ipPath <- a[1]; gtfPath <- a[2]; fragmentWanted <- a[3]; outPath <- a[4]
inputPath <- if (length(a) >= 5) a[5] else ""
fragment <- round(as.numeric(fragmentWanted))
if (is.na(fragment) || fragment < 20) stop("The fragment length has to be a number of 20 or more.")
if (!file.exists(gtfPath)) stop("An annotation in GTF is needed to read the transcripts.")
hasInput <- nzchar(inputPath) && file.exists(inputPath)
cat("Experiment:", basename(ipPath), " control:", if (hasInput) basename(inputPath) else "none",
    "\\n")
dir <- file.path(dirname(outPath), "exomepeak_work")
unlink(dir, recursive = TRUE)
res <- exomepeak(GENE_ANNO_GTF = gtfPath, IP_BAM = ipPath,
                 INPUT_BAM = if (hasInput) inputPath else character(0),
                 OUTPUT_DIR = dirname(outPath), EXPERIMENT_NAME = "exomepeak_work",
                 FRAGMENT_LENGTH = fragment)
peakFile <- file.path(dir, "peak.xls")
if (!file.exists(peakFile)) stop("The tool wrote no peak table.")
tb <- read.delim(peakFile, sep = "\\t", check.names = FALSE)
cat("Sites found:", nrow(tb), "\\n")
keep <- c("chr", "chromStart", "chromEnd", "name", "strand", "lg.p", "lg.fdr", "fold_enrchment")
keep <- keep[keep %in% colnames(tb)]
out <- tb[, keep]
names(out)[names(out) == "chromStart"] <- "start"
names(out)[names(out) == "chromEnd"] <- "end"
names(out)[names(out) == "name"] <- "gene"
names(out)[names(out) == "lg.p"] <- "logPValue"
names(out)[names(out) == "lg.fdr"] <- "logFdr"
names(out)[names(out) == "fold_enrchment"] <- "enrichment"
if ("logFdr" %in% colnames(out)) out <- out[order(out$logFdr), ]
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
print(utils::head(out, 5), row.names = FALSE)
` },
    license: "GPL-2",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/exomePeak.html",
    citation: "Meng J. et al. (2014) A protocol for RNA methylation differential analysis with MeRIP-Seq data and exomePeak R/Bioconductor package. Methods 69(3):274-281.",
    popularity: 380,
  },
  {
    id: "copywriter",
    name: "CopywriteR",
    dataTypes: ["DNA"],
    category: "Structural variants",
    summary: "Reads the copy number of a genome from the reads that fall outside the capture.",
    description:
      "A targeted or exome library also carries reads that landed nowhere near the capture, spread thinly over the whole genome. CopywriteR counts those reads in wide bins, corrects them for GC content and mappability, compares the sample with a control and cuts the result into segments of equal copy number. It gives a copy number profile of the whole genome out of a targeted experiment, without any extra sequencing. Give the aligned reads, the build they were aligned to and a matched normal as the control.",
    inputs: ["bam"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-copywriter libgfortran4",
      docker: "docker pull quay.io/biocontainers/bioconductor-copywriter:<tag>",
      source: "https://bioconductor.org/packages/3.11/bioc/html/CopywriteR.html",
    },
    settings: [{ setting: CONTROL, text: " {control}" }, { setting: REFERENCE_BUILD, text: "{value}" }, { setting: OFF_TARGET_BIN, text: "{value}" }],
    command:
      "Rscript copywriter_run.R {in} {set.referenceBuild} {set.offTargetBin} {out}{set.control}",
    script: { name: "copywriter_run.R", code: `
# Reads the copy number of a genome from the reads that fall outside the capture.
# Usage: copywriter_run.R sample.bam referenceGenome binSize out [control.bam]
suppressMessages({library(CopywriteR); library(BiocParallel)})
a <- commandArgs(trailingOnly = TRUE)
samplePath <- normalizePath(a[1]); refGenome <- a[2]; binWanted <- a[3]; outPath <- a[4]
controlPath <- if (length(a) >= 5) a[5] else ""
readSize <- function(x) {
  x <- trimws(tolower(x))
  mult <- c(k = 1e3, m = 1e6, g = 1e9)
  unit <- substr(x, nchar(x), nchar(x))
  if (unit %in% names(mult)) round(as.numeric(substr(x, 1, nchar(x) - 1)) * mult[[unit]])
  else round(as.numeric(x))
}
binSize <- readSize(binWanted)
if (is.na(binSize) || binSize < 1e4) stop("The bin size has to be 10k or more.")
hasControl <- nzchar(controlPath) && file.exists(controlPath)
work <- file.path(dirname(outPath), "copywriter_work")
unlink(work, recursive = TRUE)
dir.create(work, showWarnings = FALSE)
ref <- file.path(work, "reference")
dir.create(ref, recursive = TRUE, showWarnings = FALSE)
# the helper files hold the GC content and the mappability of each bin
preCopywriteR(output.folder = ref, bin.size = binSize, ref.genome = refGenome)
refFolder <- list.files(ref, pattern = paste0("^", refGenome), full.names = TRUE)[1]
if (is.na(refFolder)) stop("No helper file was built for this reference genome.")
control <- if (hasControl) normalizePath(controlPath) else normalizePath(samplePath)
if (!hasControl) cat("No control was given, so the sample is compared with itself.\\n")
# the control has to be analysed as well, otherwise the plotting step refuses it
pairs <- data.frame(samples = samplePath, controls = control, stringsAsFactors = FALSE)
if (hasControl) {
  pairs <- data.frame(samples = c(samplePath, control), controls = c(control, control),
                      stringsAsFactors = FALSE)
}
dest <- file.path(work, "out")
dir.create(dest, recursive = TRUE, showWarnings = FALSE)
CopywriteR(sample.control = pairs, destination.folder = dest,
           reference.folder = refFolder, bp.param = SerialParam())
# the segments themselves are written by the plotting step of the tool
plotCNA(destination.folder = dest)
segFile <- file.path(dest, "CNAprofiles", "segment.Rdata")
if (!file.exists(segFile)) stop("The tool wrote no segment file.")
load(segFile)
seg <- segment.CNA.object$output
names(seg)[names(seg) == "ID"] <- "comparison"
names(seg)[names(seg) == "chrom"] <- "chromosome"
names(seg)[names(seg) == "loc.start"] <- "start"
names(seg)[names(seg) == "loc.end"] <- "end"
names(seg)[names(seg) == "num.mark"] <- "bins"
names(seg)[names(seg) == "seg.mean"] <- "log2Ratio"
seg$log2Ratio <- round(seg$log2Ratio, 4)
write.table(seg, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Segments written:", nrow(seg), "\\n")
print(utils::head(seg, 6), row.names = FALSE)
` },
    license: "GPL-2",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/CopywriteR.html",
    citation: "Kuilman T. et al. (2015) CopywriteR: DNA copy number detection from off-target sequence data. Genome Biology 16:49.",
    popularity: 222,
  },
  {
    id: "saigegds",
    name: "SAIGEgds",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Tests every variant against a trait, with the relatedness of the samples taken out.",
    description:
      "In a sample where some people are related, or where cases are far rarer than controls, an ordinary test gives too many false hits. SAIGEgds fits a mixed model once on the whole genotype, which absorbs that structure, and then tests each variant against the trait with a saddlepoint approximation that keeps the p values honest even for a rare variant. Give the genotypes as VCF and a table with the trait, plus at least one covariate such as age, sex or a principal component.",
    inputs: ["vcf"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Trait and covariates of each sample", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-saigegds",
      docker: "docker pull quay.io/biocontainers/bioconductor-saigegds:<tag>",
      source: "https://bioconductor.org/packages/SAIGEgds",
    },
    command:
      "Rscript saigegds_run.R {in} {annot} {out}",
    script: { name: "saigegds_run.R", code: `
# Tests every variant against a trait while holding the relatedness of the samples.
# Usage: saigegds_run.R variants.vcf phenotype.tsv out
suppressMessages({library(SAIGEgds); library(SeqArray)})
a <- commandArgs(trailingOnly = TRUE)
vcfPath <- a[1]; phenoPath <- a[2]; outPath <- a[3]
gds <- file.path(getwd(), "saige_genotypes.gds")
seqVCF2GDS(vcfPath, gds, storage.option = "LZMA_RA", verbose = FALSE)
f <- seqOpen(gds)
samples <- seqGetData(f, "sample.id")
cat("Samples:", length(samples), " variants:", length(seqGetData(f, "variant.id")), "\\n")
pheno <- read.delim(phenoPath, sep = "\\t", check.names = FALSE)
if (ncol(pheno) < 3) {
  stop("The phenotype file needs a sample column, a trait column and at least one covariate: the model cannot be fitted on the intercept alone.")
}
names(pheno)[1:2] <- c("sample", "trait")
covariates <- colnames(pheno)[-(1:2)]
pheno <- pheno[match(samples, as.character(pheno$sample)), ]
if (any(is.na(pheno$trait))) stop("Every sample of the genotypes needs a trait.")
pheno$sample <- as.character(pheno$sample)
binary <- all(pheno$trait %in% c(0, 1))
cat("Trait read as", if (binary) "cases and controls" else "a number", "\\n")
cat("Covariates:", paste(covariates, collapse = ", "), "\\n")
# the kinship matrix comes from the genotypes themselves
set.seed(1)
form <- as.formula(paste("trait ~", paste(covariates, collapse = " + ")))
fit <- seqFitNullGLMM_SPA(form, data = pheno, gdsfile = f,
                          trait.type = if (binary) "binary" else "quantitative",
                          sample.col = "sample", verbose = FALSE)
res <- seqAssocGLMM_SPA(f, fit, maf = 0.01, verbose = FALSE)
seqClose(f)
# the result names its columns rs.id, AF.alt and pval
out <- data.frame(variant = as.character(res$rs.id), chrom = res$chr, position = res$pos,
                  frequency = round(res$AF.alt, 4), beta = round(res$beta, 4),
                  pValue = signif(res$pval, 4))
out$fdr <- signif(p.adjust(out$pValue, method = "BH"), 4)
out <- out[order(out$pValue), ]
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Variants tested:", nrow(out), " under an FDR of 0.05:", sum(out$fdr < 0.05), "\\n")
print(utils::head(out, 6), row.names = FALSE)
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://bioconductor.org/packages/SeqArray",
    citation: "Zheng X. and Davis J.W. (2021) SAIGEgds - an efficient statistical tool for large-scale PheWAS with mixed models. Bioinformatics 37(5):728-730.",
    popularity: 36,
  },
  {
    id: "r-qtl",
    name: "R/qtl",
    dataTypes: ["DNA"],
    category: "Genetic mapping",
    summary: "Finds the places on a genome that carry a trait, in an experimental cross.",
    description:
      "R/qtl scans the markers of a cross for the places where the genotype goes with the trait, and reports a LOD score along each chromosome. The threshold that a peak has to clear is read from the data itself by shuffling the trait between the individuals, which is what keeps a whole-genome scan from finding peaks everywhere. Give the cross as a CSV in the format of the package, with the markers in columns and one line per individual.",
    inputs: ["csv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda r-qtl",
      source: "https://rqtl.org/",
    },
    settings: [{ setting: CROSS_TYPE, text: "{value}" }, { setting: PERMUTATIONS, text: "{value}" }],
    command:
      "Rscript rqtl_run.R {in} {set.crossType} {set.permutations} {out}",
    script: { name: "rqtl_run.R", code: `
# Scans the genome for the places where a marker goes with the trait.
# Usage: rqtl_run.R cross.csv crossType permutations out
suppressMessages(library(qtl))
a <- commandArgs(trailingOnly = TRUE)
crossPath <- a[1]; crossType <- a[2]; permutations <- a[3]; outPath <- a[4]
nperm <- round(as.numeric(permutations))
if (is.na(nperm)) stop("The number of permutations has to be a number.")
cross <- read.cross("csv", file = crossPath, genotypes = c("A", "H", "B"),
                    crosstype = crossType, estimate.map = FALSE)
cross <- jittermap(cross)
cat("Individuals:", nind(cross), " markers:", totmar(cross),
    " chromosomes:", nchr(cross), "\\n")
cross <- calc.genoprob(cross, step = 1, error.prob = 0.01)
scan <- scanone(cross, pheno.col = 1, method = "hk")
set.seed(1)
perm <- scanone(cross, pheno.col = 1, method = "hk", n.perm = nperm, verbose = FALSE)
cutoff <- summary(perm, alpha = 0.05)[1]
cat("Threshold at 5 % from", nperm, "permutations:", round(cutoff, 3), "\\n")
peaks <- summary(scan, threshold = cutoff)
out <- data.frame(marker = rownames(scan), chromosome = scan$chr,
                  position_cM = round(scan$pos, 2), lod = round(scan$lod, 4))
out$overThreshold <- out$lod >= cutoff
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
if (nrow(peaks)) {
  top <- data.frame(marker = rownames(peaks), chromosome = peaks$chr,
                    position_cM = round(peaks$pos, 2), lod = round(peaks$lod, 4),
                    threshold = round(cutoff, 3))
  write.table(top, sub("\\\\.(tsv|txt)$", "_peaks.tsv", outPath), sep = "\\t",
              quote = FALSE, row.names = FALSE)
  cat("Peaks over the threshold:", nrow(top), "\\n")
  print(top, row.names = FALSE)
} else {
  cat("No position passed the threshold.\\n")
}
` },
    license: "GPL-3",
    language: "R",
    homepage: "http://www.rqtl.org/",
    citation: "Broman K.W. et al. (2003) R/qtl: QTL mapping in experimental crosses. Bioinformatics 19(7):889-890.",
    popularity: 3754,
  },
  {
    id: "bitseq",
    name: "BitSeq",
    dataTypes: ["RNA"],
    category: "Transcript quantification",
    summary: "Shares the reads out between the transcripts of a gene, and says how sure it is.",
    description:
      "When two transcripts of a gene differ by one exon, many reads fit both, and any count given to one of them is a guess. BitSeq samples from the whole range of splits that agree with the reads, so each transcript comes with a spread as well as a level. The alignments have to be made against the transcript sequences, not the genome, and they have to keep the secondary hits: a read that fits three transcripts has to be aligned to all three.",
    inputs: ["sam", "bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Transcript sequences", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-bitseq",
      docker: "docker pull quay.io/biocontainers/bioconductor-bitseq:<tag>",
      source: "https://bioconductor.org/packages/BitSeq",
    },
    command:
      "Rscript bitseq_run.R {in} {ref} {out}",
    script: { name: "bitseq_run.R", code: `
# Shares the reads between the transcripts they could have come from.
# Usage: bitseq_run.R alignments.sam transcripts.fasta out
suppressMessages(library(BitSeq))
a <- commandArgs(trailingOnly = TRUE)
alignPath <- a[1]; txPath <- a[2]; outPath <- a[3]
set.seed(1)
# a read that fits several transcripts is not counted once each: the model shares it out
res <- getExpression(alignPath, txPath, outPrefix = "bitseq", type = "RPKM",
                     log = FALSE, seed = 1L)
exp <- as.matrix(res$exp)
names <- rownames(exp)
if (is.null(names)) {
  fa <- readLines(txPath)
  names <- sub("^>", "", sub(" .*$", "", fa[grepl("^>", fa)]))
}
out <- data.frame(transcript = names, rpkm = round(exp[, 1], 4))
if (!is.null(res$counts)) {
  counts <- as.matrix(res$counts)
  out$reads <- round(counts[, 1], 2)
}
out <- out[order(-out$rpkm), ]
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Transcripts quantified:", nrow(out), "\\n")
print(utils::head(out, 6), row.names = FALSE)
` },
    license: "Artistic-2.0 + file LICENSE",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/BitSeq.html",
    citation: "Glaus P. et al. (2012) Identifying differentially expressed transcripts from RNA-seq data with biological variation. Bioinformatics 28(13):1721-1728.",
    popularity: 241,
  },
  {
    id: "sleuth",
    name: "sleuth",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Tests every transcript between two conditions, with the uncertainty of the sharing of the reads included.",
    description:
      "When a read could have come from several transcripts of the same gene, the quantifier has to share it, and that sharing is a guess. sleuth measures how much that guess wavers, by quantifying each sample several times over bootstrap samples of its reads, and then separates that technical wavering from the biological difference between the conditions. A transcript whose reads are easy to assign is therefore judged on little evidence of noise, and one that shares its reads with its neighbours has to move further to count. This step quantifies the samples with kallisto itself, so give the reads and the transcripts as FASTA.",
    inputs: ["fastq"],
    outputs: ["tsv"],
    comparesSamples: true,
    extraInputs: [{ label: "Transcripts", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda r-sleuth kallisto",
      docker: "docker pull quay.io/biocontainers/r-sleuth:<tag>",
      source: "https://pachterlab.github.io/sleuth/",
    },
    settings: [{ setting: BOOTSTRAPS, text: "{value}" }],
    command:
      "Rscript sleuth_run.R {in} {ref} {set.bootstraps} {out}",
    script: { name: "sleuth_run.R", code: `
# Tests every transcript between two conditions, with the uncertainty of the sharing included.
# Usage: sleuth_run.R samples.tsv transcripts.fasta bootstraps out
suppressMessages({library(sleuth); library(dplyr)})
a <- commandArgs(trailingOnly = TRUE)
samplePath <- a[1]; txPath <- a[2]; bootWanted <- a[3]; outPath <- a[4]
boot <- round(as.numeric(bootWanted))
if (is.na(boot) || boot < 10) stop("At least ten bootstrap samples are needed.")
sheet <- read.delim(samplePath, sep = "\\t", check.names = FALSE)
names(sheet)[1:2] <- c("sample", "condition")
if (length(unique(sheet$condition)) != 2) stop("Two conditions are needed, no more.")
if (!"file" %in% colnames(sheet) && !"path" %in% colnames(sheet)) {
  stop("The sample sheet needs a column with the reads of each sample.")
}
if (!file.exists(txPath)) stop("The transcript sequences are needed, as FASTA.")
cat("Samples:", nrow(sheet), " conditions:", paste(unique(sheet$condition), collapse = ", "), "\\n")
# the uncertainty of the sharing is measured by quantifying each sample several times
if (!"path" %in% colnames(sheet)) {
  index <- "sleuth_kallisto.idx"
  if (!file.exists(index)) {
    stopifnot(system2("kallisto", c("index", "-i", index, shQuote(txPath))) == 0)
  }
  sheet$path <- file.path(getwd(), paste0("sleuth_", sheet$sample))
  for (i in seq_len(nrow(sheet))) {
    if (file.exists(file.path(sheet$path[i], "abundance.h5"))) next
    reads <- unlist(strsplit(as.character(sheet$file[i]), "[,;] *"))
    args <- c("quant", "-i", index, "-o", shQuote(sheet$path[i]), "-b", boot)
    if (length(reads) == 1) args <- c(args, "--single", "-l", "200", "-s", "30")
    stopifnot(system2("kallisto", c(args, shQuote(reads))) == 0)
  }
}
missing <- sheet$path[!file.exists(file.path(sheet$path, "abundance.h5"))]
if (length(missing)) stop(paste("No abundance.h5 in:", paste(missing, collapse = ", ")))
so <- sleuth_prep(sheet[, c("sample", "condition", "path")], extra_bootstrap_summary = TRUE,
                  num_cores = 1)
# the full model holds the condition, the reduced one does not: the test compares the two
so <- sleuth_fit(so, ~condition, "full")
so <- sleuth_fit(so, ~1, "reduced")
so <- sleuth_lrt(so, "reduced", "full")
res <- sleuth_results(so, "reduced:full", "lrt", show_all = FALSE)
second <- tail(sort(unique(as.character(sheet$condition))), 1)
beta <- tryCatch({
  so2 <- sleuth_wt(so, paste0("condition", second), "full")
  sleuth_results(so2, paste0("condition", second), "wt", show_all = FALSE)
}, error = function(e) NULL)
out <- data.frame(transcript = res$target_id, pValue = signif(res$pval, 4),
                  qValue = signif(res$qval, 4))
if (!is.null(beta)) {
  out$log2Fold <- round(beta$b[match(out$transcript, beta$target_id)] / log(2), 4)
}
out <- out[order(out$qValue), ]
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Transcripts tested:", nrow(out), " under a q of 0.05:", sum(out$qValue < 0.05, na.rm = TRUE),
    "\\n")
print(utils::head(out, 5), row.names = FALSE)
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://pachterlab.github.io/sleuth/",
    citation: "Pimentel H., Bray N.L., Puente S., Melsted P. and Pachter L. (2017) Differential analysis of RNA-seq incorporating quantification uncertainty. Nature Methods 14(7):687-690.",
    popularity: 1521,
  },
  {
    id: "harmony-r",
    name: "Harmony",
    dataTypes: ["RNA"],
    category: "Single cell",
    summary: "Brings the cells of several batches together without flattening the differences between cell types.",
    description:
      "Cells of the same type measured on two days or in two laboratories land in two clouds, and any clustering then finds the batches instead of the biology. Harmony works on the embedding, usually the first components of a PCA: it clusters the cells softly, measures how far each batch sits from the centre of each cluster, and moves the cells back, over and over, until the batches overlap. Because the correction is read inside clusters, a cell type present in one batch only is not pulled onto another type. Give the embedding with one line per cell and a table that says which batch each cell comes from.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Table with the batch of each cell", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda r-harmony",
      docker: "docker pull quay.io/biocontainers/r-harmony:<tag>",
      source: "https://github.com/immunogenomics/harmony",
    },
    settings: [{ setting: EMBEDDING_DIMENSIONS, text: "{value}" }],
    command:
      "Rscript harmony_run.R {in} {ref} {set.embeddingDimensions} {out}",
    script: { name: "harmony_run.R", code: `
# Lines up the cells of several batches, so that the same cell type overlaps between them.
# Usage: harmony_run.R embedding.tsv cells.tsv dimensions out
suppressMessages(library(harmony))
a <- commandArgs(trailingOnly = TRUE)
embedPath <- a[1]; cellPath <- a[2]; dimsWanted <- a[3]; outPath <- a[4]
dims <- round(as.numeric(dimsWanted))
if (is.na(dims) || dims < 2) stop("The number of dimensions has to be 2 or more.")
sep <- function(p) if (grepl("\\\\.(tsv|txt)$", p)) "\\t" else ","
d <- read.delim(embedPath, sep = sep(embedPath), row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
if (!file.exists(cellPath)) stop("A table giving the batch of each cell is needed.")
meta <- read.delim(cellPath, sep = sep(cellPath), check.names = FALSE)
names(meta)[1] <- "cell"
rownames(meta) <- meta$cell
column <- intersect(c("batch", "sample", "dataset", "run"), colnames(meta))
if (!length(column)) stop("The table needs a batch column.")
column <- column[1]
shared <- intersect(rownames(m), rownames(meta))
if (length(shared) < 2) stop("The cells of the two tables do not match.")
m <- m[shared, , drop = FALSE]
meta <- meta[shared, , drop = FALSE]
if (ncol(m) > dims) m <- m[, seq_len(dims), drop = FALSE]
cat("Cells:", nrow(m), " dimensions:", ncol(m), " batches:",
    length(unique(meta[[column]])), "\\n")
res <- RunHarmony(m, meta, column, verbose = FALSE)
out <- data.frame(cell = rownames(res))
for (i in seq_len(ncol(res))) out[[paste0("H", i)]] <- round(res[, i], 4)
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Dimensions written:", ncol(res), "\\n")
print(utils::head(out[, 1:min(5, ncol(out))], 3), row.names = FALSE)
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://github.com/immunogenomics/harmony",
    citation: "Korsunsky I., Millard N., Fan J., Slowikowski K., Zhang F., Wei K., Baglaenko Y., Brenner M., Loh P. and Raychaudhuri S. (2019) Fast, sensitive and accurate integration of single-cell data with Harmony. Nature Methods 16(12):1289-1296.",
    popularity: 11441,
  },
  {
    id: "stdeconvolve",
    name: "STdeconvolve",
    dataTypes: ["RNA"],
    category: "Single cell",
    summary: "Shares each spot of a spatial experiment between cell types, without a reference.",
    description:
      "A spot of a spatial transcriptomics slide holds several cells, often of different types, and the usual way of telling them apart is to compare the spot with a reference of pure types. STdeconvolve needs no such reference: it treats the spots as documents and the cell types as topics, and fits both the share of each type in every spot and the genes that mark each type at the same time. What comes out is a table of shares per spot plus, for each type, the genes it is recognised by, which can then be read against what is known of the tissue. Give the counts with the genes as rows and the spots as columns.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-stdeconvolve",
      docker: "docker pull quay.io/biocontainers/bioconductor-stdeconvolve:<tag>",
      source: "https://bioconductor.org/packages/STdeconvolve",
    },
    settings: [{ setting: CELL_TYPE_COUNT, text: "{value}" }],
    command:
      "Rscript stdeconvolve_run.R {in} {set.cellTypeCount} {out}",
    script: { name: "stdeconvolve_run.R", code: `
# Reads the mixture of cell types of every spot, without a reference.
# Usage: stdeconvolve_run.R counts cellTypes out
suppressMessages({library(STdeconvolve); library(Matrix)})
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; typesWanted <- a[2]; outPath <- a[3]
types <- round(as.numeric(typesWanted))
if (is.na(types) || types < 2) stop("The number of cell types has to be 2 or more.")
sep <- if (grepl("\\\\.(tsv|txt)$", countPath)) "\\t" else ","
d <- read.delim(countPath, sep = sep, row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
cat("Genes:", nrow(m), " spots:", ncol(m), "\\n")
# only the genes that vary between spots carry information about the mixture
counts <- cleanCounts(as(m, "sparseMatrix"), min.lib.size = 100, verbose = FALSE)
corpus <- restrictCorpus(counts, removeAbove = 1.0, removeBelow = 0.05, plot = FALSE,
                         verbose = FALSE)
if (nrow(corpus) < types * 5) {
  # with few genes the variance fit finds nothing: fall back on the most variable ones
  cat("No gene stands out of the variance fit, so the most variable genes are used instead.\\n")
  dense <- as.matrix(counts)
  ratio <- apply(dense, 1, var) / pmax(rowMeans(dense), 1e-9)
  keep <- names(sort(ratio, decreasing = TRUE))[seq_len(min(1000, nrow(dense)))]
  corpus <- counts[keep, , drop = FALSE]
}
cat("Genes kept:", nrow(corpus), "\\n")
models <- fitLDA(t(as.matrix(corpus)), Ks = types, verbose = FALSE, plot = FALSE)
res <- getBetaTheta(models$models[[as.character(types)]], perc.filt = 0, verbose = FALSE)
theta <- res$theta
out <- data.frame(spot = rownames(theta))
for (i in seq_len(ncol(theta))) out[[paste0("type", i)]] <- round(theta[, i], 4)
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
# the genes each type is built on are written beside the shares
beta <- res$beta
top <- apply(beta, 1, function(x) paste(names(sort(x, decreasing = TRUE))[1:20], collapse = ","))
write.table(data.frame(type = paste0("type", seq_along(top)), topGenes = top),
            sub("\\\\.(tsv|txt)$", "_genes.tsv", outPath), sep = "\\t", quote = FALSE,
            row.names = FALSE)
cat("Spots written:", nrow(out), "\\n")
print(utils::head(out, 3), row.names = FALSE)
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://github.com/JEFworks-Lab/STdeconvolve",
    citation: "Miller B.F., Huang F., Atta L., Sahoo A. and Fan J. (2022) Reference-free cell type deconvolution of multi-cellular pixel-resolution spatially resolved transcriptomics data. Nature Communications 13:2339.",
    popularity: 243,
  },
  {
    id: "cohcap",
    name: "COHCAP",
    dataTypes: ["DNA"],
    category: "Methylation",
    summary: "Finds the CpG islands whose methylation differs between two groups, site by site then island by island.",
    description:
      "COHCAP works in two steps: it first tests every site on its own, asking it to be clearly unmethylated in one group and clearly methylated in the other, and then keeps an island only when enough of its sites agree. That order is what makes it conservative, because a single strong site cannot carry an island and a drifting average cannot either. It fits array data, where the sites are known in advance, and it needs the annotation that says which island and which gene each site belongs to. Give the beta values, a sheet with the group of each sample and that annotation.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the group of each sample", formats: ["tsv", "csv"] }, { label: "Annotation of the sites", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-cohcap bioconductor-cohcapanno",
      docker: "docker pull quay.io/biocontainers/bioconductor-cohcap:<tag>",
      source: "https://bioconductor.org/packages/COHCAP",
    },
    settings: [{ setting: DELTA_BETA, text: "{value}" }],
    command:
      "Rscript cohcap_run.R {in} {ref} {annot} {set.deltaBeta} {out}",
    script: { name: "cohcap_run.R", code: `
# Finds the methylation islands that differ between two groups.
# Usage: cohcap_run.R beta.txt samples.txt annotation.txt deltaBeta out
suppressMessages(library(COHCAP))
a <- commandArgs(trailingOnly = TRUE)
betaPath <- a[1]; samplePath <- a[2]; annotPath <- a[3]; deltaWanted <- a[4]; outPath <- a[5]
delta <- as.numeric(deltaWanted)
if (is.na(delta) || delta <= 0 || delta >= 1) stop("The change in beta has to sit between 0 and 1.")
if (!file.exists(annotPath)) {
  stop("An annotation is needed: SiteID, Chr, Loc, Gene and Island, one line per site.")
}
sheet <- read.delim(samplePath, header = FALSE, sep = "\\t")
if (ncol(sheet) < 2) stop("The sample file needs the name and the group of each sample.")
groups <- unique(as.character(sheet[[2]]))
if (length(groups) != 2) stop("Two groups are needed, no more.")
cat("Samples:", nrow(sheet), " groups:", paste(groups, collapse = ", "), "\\n")
work <- file.path(getwd(), "cohcap_work")
dir.create(work, showWarnings = FALSE)
# the sites are first attached to their island, then tested one by one
annotated <- COHCAP.annotate(betaPath, "cohcap", work, platform = "custom",
                             annotation.file = annotPath, output.format = "txt")
# the first group of the sample file is the one the other is compared with
sites <- COHCAP.site(samplePath, annotated, "cohcap", work, delta.beta.cutoff = delta,
                     pvalue.cutoff = 0.05, fdr.cutoff = 0.05, plot.heatmap = FALSE,
                     create.wig = "none", output.format = "txt", ref = groups[1])
cat("Sites kept:", nrow(sites), "\\n")
islands <- COHCAP.avg.by.island(samplePath, sites, annotated, "cohcap", work,
                                delta.beta.cutoff = delta, pvalue.cutoff = 0.05,
                                fdr.cutoff = 0.05, plot.box = FALSE, plot.heatmap = FALSE,
                                output.format = "txt", ref = groups[1])
# the result holds the beta table and the statistics side by side: only the statistics are kept
stats <- islands$filtered.island.stats
if (is.null(stats)) stats <- as.data.frame(islands)
stats <- as.data.frame(stats)
names(stats) <- sub("^filtered\\\\.island\\\\.stats\\\\.", "", names(stats))
names(stats) <- gsub("\\\\.", "_", names(stats))
write.table(stats, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
islands <- stats
cat("Islands written:", nrow(islands), "\\n")
print(utils::head(islands, 5), row.names = FALSE)
cat("A site counts only if it moves from under the unmethylated cut-off to over the",
    "methylated one, so a change that stays in the middle is left out.\\n")
` },
    license: "GPL-3",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/COHCAP.html",
    citation: "Warden C.D., Lee H., Tompkins J.D., Li X., Wang C., Riggs A.D., Yu H., Jove R. and Yuan Y.-C. (2013) COHCAP: an integrative genomic pipeline for single-nucleotide resolution DNA methylation analysis. Nucleic Acids Research 41(11):e117.",
    popularity: 120,
  },
  {
    id: "arrmnormalization",
    name: "ARRmNormalization",
    dataTypes: ["DNA"],
    category: "Methylation",
    summary: "Evens out a methylation array, using the control probes of each chip.",
    description:
      "On a methylation array the level read for a probe depends on the chip it sat on, on its place on that chip and on the chemistry of the probe itself. ARRmNormalization fits those effects with a robust regression on the control probes, which measure the background and the staining rather than the sample, and takes them out of the beta values. It is a correction of the technical side only: the difference between the two probe designs of the array stays, so a method that needs the designs to agree has to follow. Give the beta values and the two tables of control probes, green and red.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Green control probes", formats: ["tsv", "csv"] }, { label: "Red control probes", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-arrmnormalization",
      docker: "docker pull quay.io/biocontainers/bioconductor-arrmnormalization:<tag>",
      source: "https://bioconductor.org/packages/ARRmNormalization",
    },
    command:
      "Rscript arrm_run.R {in} {ref} {annot} {out}",
    script: { name: "arrm_run.R", code: `
# Normalises the beta values of a 450k array, chip and position effects included.
# Usage: arrm_run.R beta.tsv green_controls.tsv red_controls.tsv out
suppressMessages(library(ARRmNormalization))
a <- commandArgs(trailingOnly = TRUE)
betaPath <- a[1]; greenPath <- a[2]; redPath <- a[3]; outPath <- a[4]
sep <- function(p) if (grepl("\\\\.(tsv|txt)$", p)) "\\t" else ","
read <- function(p) {
  d <- read.delim(p, sep = sep(p), row.names = 1, check.names = FALSE)
  m <- as.matrix(d); mode(m) <- "numeric"; m
}
betas <- read(betaPath)
data(ProbesType)
if (nrow(betas) != nrow(ProbesType)) {
  stop(paste("This tool reads a whole 450k array:", nrow(ProbesType),
             "probes are expected and the table holds", nrow(betas), "."))
}
if (all(rownames(betas) %in% ProbesType$Probe_Name)) {
  betas <- betas[match(ProbesType$Probe_Name, rownames(betas)), , drop = FALSE]
} else {
  cat("The rows carry no probe name, so they are taken in the order of the manifest.\\n")
}
if (!file.exists(greenPath) || !file.exists(redPath)) {
  stop("The intensities of the control probes are needed, green and red.")
}
green <- read(greenPath); red <- read(redPath)
samples <- colnames(betas)
# the chip and the place on the chip are read from the name of each sample
parts <- strsplit(samples, "_")
chip <- vapply(parts, function(x) x[1], "")
position <- vapply(parts, function(x) if (length(x) > 1) x[2] else "R01C01", "")
if (length(unique(position)) < 2) {
  stop("The sample names have to end in the place on the chip, such as 5621146023_R01C01.")
}
cat("Probes:", nrow(betas), " samples:", ncol(betas), " chips:", length(unique(chip)), "\\n")
background <- getBackground(green, red)
# the tool reads the chip and the place itself from the names, as chip_RxxCyy
design <- getDesignInfo(sampleNames = samples)
normalised <- normalizeARRm(betaMatrix = betas, designInfo = design,
                            backgroundInfo = background)
rownames(normalised) <- rownames(betas)
colnames(normalised) <- samples
write.table(data.frame(Probe = rownames(normalised), round(normalised, 5), check.names = FALSE),
            outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
before <- apply(betas, 2, mean, na.rm = TRUE)
after <- apply(normalised, 2, mean, na.rm = TRUE)
cat("Spread of the sample means, before:", round(sd(before), 5),
    " after:", round(sd(after), 5), "\\n")
# the manifest names three designs: type I read in green, type I read in red, and type II
typeOne <- grepl("^I ", as.character(ProbesType$Design_Type))
cat("Difference between the two probe designs, before:",
    round(mean(betas[typeOne, ], na.rm = TRUE) - mean(betas[!typeOne, ], na.rm = TRUE), 5),
    " after:",
    round(mean(normalised[typeOne, ], na.rm = TRUE) -
          mean(normalised[!typeOne, ], na.rm = TRUE), 5), "\\n")
` },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/ARRmNormalization",
    citation: "Fortin J.-P., Greenwood C.M.T. and Labbe A. (2014) ARRmNormalization: adaptive robust regression normalization for Illumina methylation data. Bioconductor package version 1.50.0.",
    popularity: 0,
  },
  {
    id: "clipper",
    name: "clipper",
    dataTypes: ["RNA"],
    category: "Pathway analysis",
    summary: "Finds, inside a pathway, the stretch of genes that differs between two groups.",
    description:
      "Telling whether a whole pathway moves is one question; saying which part of it moves is another. clipper uses the shape of the pathway, as a graph of genes and the links between them, and tests the pathway first as a whole, then cuts it into cliques and walks along the graph to find the longest run of cliques that keeps differing between the two groups. The answer is therefore a piece of the pathway, with its genes, rather than a score for the pathway. Give a table of expression, a sheet with the group of each sample and the pathway as a list of links.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the group of each sample", formats: ["tsv", "csv"] }, { label: "Links of the pathway", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-clipper bioconductor-graphite",
      docker: "docker pull quay.io/biocontainers/bioconductor-clipper:<tag>",
      source: "https://bioconductor.org/packages/clipper",
    },
    settings: [{ setting: PATHWAY_TEST, text: "{value}" }],
    command:
      "Rscript clipper_run.R {in} {ref} {annot} {set.pathwayTest} {out}",
    script: { name: "clipper_run.R", code: `
# Finds which part of a pathway carries the difference between two groups.
# Usage: clipper_run.R expression sheet.tsv network.tsv testOn out
suppressMessages({library(clipper); library(graph)})
a <- commandArgs(trailingOnly = TRUE)
exprPath <- a[1]; sheetPath <- a[2]; netPath <- a[3]; testOn <- tolower(a[4]); outPath <- a[5]
if (!testOn %in% c("mean", "variance")) stop("The test is on the mean or on the variance.")
sep <- function(p) if (grepl("\\\\.(tsv|txt)$", p)) "\\t" else ","
d <- read.delim(exprPath, sep = sep(exprPath), row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
if (max(m, na.rm = TRUE) > 50) {
  cat("The values look like counts, so they are scaled to the library and logged.\\n")
  tot <- colSums(m); tot[tot == 0] <- 1
  m <- log2(t(t(m) / tot) * mean(tot) + 1)
}
if (!file.exists(sheetPath)) stop("A sheet giving the group of each sample is needed.")
sheet <- read.delim(sheetPath, sep = sep(sheetPath), check.names = FALSE)
names(sheet)[1:2] <- c("sample", "group")
sheet <- sheet[match(colnames(m), sheet$sample), ]
if (anyNA(sheet$sample)) stop("The sheet does not name every column of the table.")
groups <- unique(as.character(sheet$group))
if (length(groups) != 2) stop("Two groups are needed, no more.")
classes <- ifelse(as.character(sheet$group) == groups[1], 1, 2)
if (!file.exists(netPath)) stop("The pathway is needed, as a table of two columns: from and to.")
net <- read.delim(netPath, sep = sep(netPath), check.names = FALSE)
names(net)[1:2] <- c("from", "to")
nodes <- unique(c(as.character(net$from), as.character(net$to)))
nodes <- intersect(nodes, rownames(m))
net <- net[net$from %in% nodes & net$to %in% nodes, ]
if (nrow(net) < 2) stop("None of the genes of the pathway is a row of the table.")
g <- graphNEL(nodes = nodes, edgemode = "directed")
for (i in seq_len(nrow(net))) {
  g <- addEdge(as.character(net$from[i]), as.character(net$to[i]), g)
}
cat("Genes:", nrow(m), " samples:", ncol(m), " nodes of the pathway:", length(nodes),
    " edges:", nrow(net), "\\n")
res <- easyClip(m[nodes, , drop = FALSE], classes, g, method = testOn, pathThr = 0.05)
res <- as.data.frame(res)
if (!nrow(res)) stop("No part of the pathway came out of the test.")
names(res) <- gsub("[ .]+", "_", names(res))
names(res)[names(res) == "lenght"] <- "length"
# the lists of cliques and of every edge of the pathway are left out, they are not readable
keep <- intersect(c("startIdx", "endIdx", "maxIdx", "length", "maxScore", "aScore",
                    "activation", "impact", "involvedGenes"), names(res))
res <- res[, keep, drop = FALSE]
write.table(res, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Parts written:", nrow(res), "\\n")
print(utils::head(res, 5), row.names = FALSE)
` },
    license: "AGPL-3",
    language: "R",
    homepage: "http://www.bioconductor.org/packages/release/bioc/html/clipper.html",
    citation: "Martini P., Sales G., Massa M.S., Chiogna M. and Romualdi C. (2013) Along signal paths: an empirical gene set approach exploiting pathway topology. Nucleic Acids Research 41(1):e19.",
    popularity: 139,
  },
  {
    id: "htsanalyzer",
    name: "HTSanalyzeR",
    dataTypes: ["RNA"],
    category: "Functional analysis",
    summary: "Scores gene sets against a ranked list of genes, by enrichment and by over-representation.",
    description:
      "HTSanalyzeR takes one number per gene, which can be the score of a screen or a fold change, and asks of every gene set whether its genes sit higher in that ranking than chance allows. It runs the two usual tests side by side: the permutation-based enrichment score, which reads the whole ranking, and the hypergeometric test on the genes that pass a threshold. Reading both is the point, because a set can be spread evenly over the top half and pass one but not the other. The list has to be sorted from the highest score to the lowest. Note that Bioconductor retired this package after release 3.10, while Bioconda still ships it.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Gene sets", formats: ["gmt"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-htsanalyzer",
      docker: "docker pull quay.io/biocontainers/bioconductor-htsanalyzer:<tag>",
      source: "https://bioconductor.org/packages/3.10/bioc/html/HTSanalyzeR.html",
    },
    settings: [{ setting: PERMUTATIONS, text: "{value}" }],
    command:
      "Rscript htsanalyzer_run.R {in} {ref} {set.permutations} {out}",
    script: { name: "htsanalyzer_run.R", code: `
# Looks for the gene sets that the scores of an experiment single out.
# Usage: htsanalyzer_run.R scores.tsv sets.gmt permutations out
suppressMessages({library(HTSanalyzeR); library(GSEABase)})
a <- commandArgs(trailingOnly = TRUE)
scorePath <- a[1]; setPath <- a[2]; permWanted <- a[3]; outPath <- a[4]
perm <- round(as.numeric(permWanted))
if (is.na(perm) || perm < 50) stop("At least fifty permutations are needed.")
sep <- if (grepl("\\\\.(tsv|txt)$", scorePath)) "\\t" else ","
d <- read.delim(scorePath, sep = sep, check.names = FALSE)
if (ncol(d) < 2) stop("The table needs a gene column and a score column.")
scores <- as.numeric(d[[2]])
names(scores) <- as.character(d[[1]])
scores <- scores[!is.na(scores)]
# the enrichment walks down the list in the order given, so it has to be sorted first
scores <- sort(scores, decreasing = TRUE)
if (!file.exists(setPath)) stop("The gene sets are needed, in GMT.")
lines <- strsplit(readLines(setPath), "\\t")
sets <- lapply(lines, function(x) x[-c(1, 2)])
names(sets) <- vapply(lines, function(x) x[1], "")
sets <- lapply(sets, function(x) intersect(x, names(scores)))
sets <- sets[vapply(sets, length, 1L) >= 5]
if (!length(sets)) stop("None of the gene sets shares five genes with the table.")
cat("Genes:", length(scores), " sets kept:", length(sets), "\\n")
gsca <- new("GSCA", listOfGeneSetCollections = list(sets = sets), geneList = scores,
            hits = names(scores)[abs(scores) > quantile(abs(scores), 0.95)])
# the preprocessing step only translates identifiers between databases, which is not needed here
gsca <- analyze(gsca, para = list(pValueCutoff = 0.05, pAdjustMethod = "BH",
                                  nPermutations = perm, minGeneSetSize = 5,
                                  exponent = 1), verbose = FALSE)
res <- gsca@result$GSEA.results$sets
if (is.null(res)) stop("The tool wrote no result for these sets.")
res <- as.data.frame(res)
out <- data.frame(set = rownames(res))
for (col in colnames(res)) out[[gsub("[ .]+", "_", col)]] <- signif(res[[col]], 5)
over <- gsca@result$HyperGeo.results$sets
if (!is.null(over)) {
  over <- as.data.frame(over)
  out$overlapPValue <- signif(over[match(out$set, rownames(over)), "Pvalue"], 5)
}
pcol <- if ("Pvalue" %in% names(out)) "Pvalue" else names(out)[2]
out <- out[order(out[[pcol]], -abs(out[[2]])), ]
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Sets written:", nrow(out), "\\n")
print(utils::head(out, 5), row.names = FALSE)
` },
    license: "Artistic-2.0",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/HTSanalyzeR.html",
    citation: "Wang X., Terfve C., Rose J.C. and Markowetz F. (2011) HTSanalyzeR: an R/Bioconductor package for integrated network analysis of high-throughput screens. Bioinformatics 27(6):879-880.",
    popularity: 135,
  },
  {
    id: "rjmcmcnucleosomes",
    name: "RJMCMCNucleosomes",
    dataTypes: ["DNA"],
    category: "Peak calling",
    summary: "Reads the positions of the nucleosomes from the reads of an MNase experiment.",
    description:
      "After digestion with MNase the reads come in piles, one pile per nucleosome, and the question is how many nucleosomes lie under a pile and where their centres are. RJMCMCNucleosomes samples both at once with a reversible jump chain, which lets the number of nucleosomes change from step to step instead of being fixed in advance, so two nucleosomes that overlap can be separated. It works on single reads with their strands, not on merged fragments, and it cuts the chromosome in stretches of at most 1,500 bases. Give the aligned reads.",
    inputs: ["bam"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-rjmcmcnucleosomes gsl=2.5",
      docker: "docker pull quay.io/biocontainers/bioconductor-rjmcmcnucleosomes:<tag>",
      source: "https://bioconductor.org/packages/RJMCMCNucleosomes",
    },
    settings: [{ setting: NUCLEOSOME_ITERATIONS, text: "{value}" }],
    command:
      "Rscript rjmcmc_run.R {in} {set.nucleosomeIterations} {out}",
    script: { name: "rjmcmc_run.R", code: `
# Reads the positions of the nucleosomes from paired reads of an MNase experiment.
# Usage: rjmcmc_run.R pairs.bam iterations out
suppressMessages({library(RJMCMCNucleosomes); library(GenomicAlignments); library(GenomicRanges)})
a <- commandArgs(trailingOnly = TRUE)
bamPath <- a[1]; iterWanted <- a[2]; outPath <- a[3]
# a size setting arrives as text, such as "50k"
readSize <- function(x) {
  x <- trimws(tolower(x))
  mult <- c(k = 1e3, m = 1e6)
  unit <- substr(x, nchar(x), nchar(x))
  if (unit %in% names(mult)) as.numeric(substr(x, 1, nchar(x) - 1)) * mult[[unit]] else as.numeric(x)
}
iterations <- round(readSize(iterWanted))
if (is.na(iterations) || iterations < 1000) stop("At least a thousand iterations are needed.")
# the model reads the two strands apart, so the reads are kept as they are, not merged
frags <- granges(readGAlignments(bamPath))
if (!length(frags)) stop("No read was found in this file.")
cat("Reads:", length(frags), " chromosomes:", length(unique(as.character(seqnames(frags)))), "\\n")
cat("Median read:", median(width(frags)), "bases\\n")
rows <- NULL
for (chrom in unique(as.character(seqnames(frags)))) {
  here <- frags[as.character(seqnames(frags)) == chrom]
  reads <- GRanges(seqnames = chrom, ranges = ranges(here), strand = strand(here))
  # the chromosome is cut into stretches of its own, so that each is read on its own
  res <- rjmcmcCHR(reads, seqName = chrom, zeta = 147, delta = 50, maxLength = 1500,
                   nbrIterations = iterations, kMax = 30,
                   lambda = 3, minInterval = 146, maxInterval = 292, minReads = 5,
                   vSeed = 1919, nbCores = 1, dirOut = file.path(getwd(), "rjmcmc_work"),
                   saveAsRDS = FALSE, saveSEG = FALSE)
  # what comes back is either the object of the chain or the positions themselves
  mu <- if (inherits(res, "GRanges")) res else res$mu
  if (is.null(mu) || !length(mu)) next
  tidy <- NULL
  if (inherits(res, "rjmcmcNucleosomes") || inherits(res, "rjmcmcNucleosomesMerge")) {
    tidy <- tryCatch(postTreatment(reads, chrom, res, 74L, max(end(reads)) + 1000),
                     error = function(e) NULL)
  }
  centres <- if (!is.null(tidy) && length(tidy)) sort(as.numeric(start(tidy)))
             else sort(as.numeric(if (inherits(mu, "GRanges")) start(mu) else mu))
  rows <- rbind(rows, data.frame(chromosome = chrom, centre = round(centres)))
}
if (is.null(rows)) stop("The chain found no nucleosome.")
write.table(rows, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Nucleosomes written:", nrow(rows), "\\n")
print(utils::head(rows, 5), row.names = FALSE)
` },
    license: "Artistic-2.0",
    language: "R",
    homepage: "https://bioconductor.org/packages/nucleoSim",
    citation: "Samb R., Khadraoui K., Belleau P., Deschenes A., Lakhal-Chaieb L. and Bourque G. (2015) Using informative multinomial-Dirichlet prior in a t-mixture with reversible jump estimation of nucleosome positions for genome-wide profiling. Statistical Applications in Genetics and Molecular Biology 14(6):517-532.",
    popularity: 76,
  },
  {
    id: "metagene",
    name: "metagene",
    dataTypes: ["DNA", "RNA"],
    category: "Visualisation",
    summary: "Draws the average profile of the reads of each group over a set of regions.",
    description:
      "A set of regions, such as the promoters bound by a factor, is easier to read as one average profile than as thousands of separate pictures. metagene cuts every region in the same number of bins, counts the reads of each sample in each bin, scales them by the depth of the sample, and averages the samples of a group with a bootstrap interval around the curve. Groups are kept apart, so a treated profile and a control profile can be put side by side. Give the aligned reads of the samples and the regions as BED.",
    inputs: ["bam"],
    outputs: ["tsv"],
    comparesSamples: true,
    extraInputs: [{ label: "Regions", formats: ["bed"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-metagene",
      docker: "docker pull quay.io/biocontainers/bioconductor-metagene:<tag>",
      source: "https://bioconductor.org/packages/3.17/bioc/html/metagene.html",
    },
    settings: [{ setting: PROFILE_BINS, text: "{value}" }],
    command:
      "Rscript metagene_run.R {in} {ref} {set.profileBins} {out}",
    script: { name: "metagene_run.R", code: `
# Draws the average profile of the reads over a set of regions.
# Usage: metagene_run.R samples.tsv regions.bed bins out
suppressMessages({library(metagene); library(GenomicRanges)})
a <- commandArgs(trailingOnly = TRUE)
samplePath <- a[1]; regionPath <- a[2]; binWanted <- a[3]; outPath <- a[4]
bins <- round(as.numeric(binWanted))
if (is.na(bins) || bins < 10) stop("At least ten bins are needed across a region.")
if (!file.exists(regionPath)) stop("The regions are needed, as a BED file.")
sheet <- read.delim(samplePath, sep = "\\t", check.names = FALSE)
names(sheet)[1:2] <- c("sample", "condition")
if (!"file" %in% colnames(sheet)) stop("The sheet needs the file of each sample.")
files <- normalizePath(as.character(sheet$file))
names(files) <- as.character(sheet$sample)
d <- read.delim(regionPath, header = FALSE, comment.char = "#")
regions <- GRanges(as.character(d[[1]]), IRanges(d[[2]] + 1, d[[3]]))
names(regions) <- if (ncol(d) >= 4) as.character(d[[4]]) else paste0("region", seq_along(regions))
cat("Samples:", length(files), " regions:", length(regions), " bins:", bins, "\\n")
# one design column per group, so that the samples of a group are drawn as one line
design <- data.frame(Samples = files)
for (group in unique(as.character(sheet$condition))) {
  design[[group]] <- as.integer(as.character(sheet$condition) == group)
}
mg <- metagene$new(regions = GRangesList(given = regions), bam_files = files, verbose = FALSE,
                   force_seqlevels = TRUE)
# the table is built first, with the design and the bins, then the summary of it
mg$produce_table(design = design, bin_count = bins)
mg$produce_data_frame(alpha = 0.05, sample_count = 200)
df <- mg$get_data_frame()
out <- data.frame(group = df$group, bin = df$bin, value = round(df$value, 4),
                  lower = round(df$qinf, 4), upper = round(df$qsup, 4))
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Rows written:", nrow(out), "\\n")
middle <- out[out$bin == round(bins / 2), ]
print(middle, row.names = FALSE)
` },
    license: "Artistic-2.0 | file LICENSE",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/metagene.html",
    citation: "Joly Beauparlant C., Lamaze F.C., Deschenes A., Samb R., Lemacon A., Belleau P., Bilodeau S. and Droit A. (2016) metagene profiles analyses reveal regulatory element's factor-specific recruitment patterns. PLoS Computational Biology 12(8):e1004751.",
    popularity: 14,
  },
  {
    id: "chipcomp",
    name: "ChIPComp",
    dataTypes: ["DNA"],
    category: "Peak calling",
    summary: "Compares the binding of two groups of ChIP samples over the peaks given.",
    description:
      "Comparing two ChIP experiments is not the same as calling peaks twice: what matters is whether the difference between the two groups is larger than the difference between samples of the same group, once the background of each sample is taken out. ChIPComp counts the reads of every sample in bins inside the peaks, uses the input control of each sample as that background, and fits a model over the samples that reports, for each peak, how far the groups differ and how sure that is. Give the aligned reads of the samples, the peaks as BED and an input control.",
    inputs: ["bam"],
    outputs: ["tsv"],
    comparesSamples: true,
    extraInputs: [{ label: "Peaks", formats: ["bed"] }, { label: "Input control", formats: ["bam"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-chipcomp",
      docker: "docker pull quay.io/biocontainers/bioconductor-chipcomp:<tag>",
      source: "https://bioconductor.org/packages/ChIPComp",
    },
    settings: [{ setting: BIN, text: "{value}" }],
    command:
      "Rscript chipcomp_run.R {in} {ref} {annot} {set.bin} {out}",
    script: { name: "chipcomp_run.R", code: `
# Compares the binding of two groups of ChIP samples, control included.
# Usage: chipcomp_run.R samples.tsv peaks.bed control.bam binSize out
suppressMessages({library(ChIPComp); library(GenomicRanges)})
a <- commandArgs(trailingOnly = TRUE)
samplePath <- a[1]; peakPath <- a[2]; controlPath <- a[3]; binWanted <- a[4]; outPath <- a[5]
readSize <- function(x) {
  x <- trimws(tolower(x))
  mult <- c(k = 1e3, m = 1e6)
  unit <- substr(x, nchar(x), nchar(x))
  if (unit %in% names(mult)) round(as.numeric(substr(x, 1, nchar(x) - 1)) * mult[[unit]])
  else round(as.numeric(x))
}
binSize <- readSize(binWanted)
if (is.na(binSize) || binSize < 50) stop("The bins have to be 50 bases or wider.")
if (!file.exists(peakPath)) stop("The peaks are needed, as a BED file.")
if (!file.exists(controlPath)) stop("An input control is needed: this tool always uses one.")
sheet <- read.delim(samplePath, sep = "\\t", check.names = FALSE)
names(sheet)[1:2] <- c("sample", "condition")
if (!"file" %in% colnames(sheet)) stop("The sheet needs the file of each sample.")
groups <- unique(as.character(sheet$condition))
if (length(groups) != 2) stop("Two conditions are needed, no more.")
cat("Samples:", nrow(sheet), " conditions:", paste(groups, collapse = ", "), "\\n")
conf <- data.frame(SampleID = seq_len(nrow(sheet)),
                   condition = factor(as.character(sheet$condition), levels = groups),
                   factor = factor(rep("mark", nrow(sheet))),
                   ipReads = normalizePath(as.character(sheet$file)),
                   ctReads = normalizePath(controlPath),
                   peaks = normalizePath(peakPath), stringsAsFactors = FALSE)
design <- as.data.frame(lapply(conf[, c("condition", "factor")], as.numeric)) - 1
design <- as.data.frame(model.matrix(~condition, design))
counts <- makeCountSet(conf, design, filetype = "bam", species = "other", binsize = binSize)
res <- ChIPComp(counts)
tb <- as.data.frame(res$db)
names(tb)[names(tb) == "chr"] <- "chromosome"
if ("pvalue.wald" %in% names(tb)) names(tb)[names(tb) == "pvalue.wald"] <- "pValue"
if ("pvalue" %in% names(tb)) names(tb)[names(tb) == "pvalue"] <- "pValue"
if ("odds.ratio" %in% names(tb)) names(tb)[names(tb) == "odds.ratio"] <- "oddsRatio"
if ("pValue" %in% names(tb)) {
  tb$fdr <- signif(p.adjust(tb$pValue, "BH"), 5)
  tb <- tb[order(tb$pValue), ]
}
names(tb) <- gsub("[ .]+", "_", names(tb))
write.table(tb, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Regions written:", nrow(tb), "\\n")
print(utils::head(tb, 5), row.names = FALSE)
` },
    license: "GPL",
    language: "R",
    homepage: "https://bioconductor.org/packages/ChIPComp",
    citation: "Chen L., Wang C., Qin Z.S. and Wu H. (2015) A novel statistical method for quantitative comparison of multiple ChIP-seq datasets. Bioinformatics 31(12):1889-1896.",
    popularity: 55,
  },
  {
    id: "alpine",
    name: "alpine",
    dataTypes: ["RNA"],
    category: "Quantification",
    summary: "Measures the bias of an RNA-seq library against the sequence of the fragments.",
    description:
      "A fragment of RNA is not sequenced as often as its neighbour just because it is there: how it was cut, how its ends read and how rich in GC it is all change its chances. alpine fits those effects on single-isoform genes, where the true abundance is not in question, and reports the curve that links the GC content of a fragment to how much it is favoured, along with the fragment lengths seen. That curve says whether a difference between two libraries can be explained by their chemistry. It needs a reference genome as a BSgenome package, not as FASTA. Give the aligned pairs and the annotation as GTF. Note that Bioconductor retired this package after release 3.17, while Bioconda still ships it.",
    inputs: ["bam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Annotation", formats: ["gtf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-alpine",
      docker: "docker pull quay.io/biocontainers/bioconductor-alpine:<tag>",
      source: "https://bioconductor.org/packages/3.17/bioc/html/alpine.html",
    },
    settings: [{ setting: GENOME_PACKAGE, text: "{value}" }],
    command:
      "Rscript alpine_run.R {in} {set.genomePackage} {ref} {out}",
    script: { name: "alpine_run.R", code: `
# Measures the bias of an RNA-seq library: fragment length, composition and position.
# Usage: alpine_run.R reads.bam genomePackage annotation.gtf out
suppressMessages({library(alpine); library(GenomicFeatures); library(Rsamtools)
                  library(GenomicAlignments)
                  library(GenomicRanges); library(splines)})
a <- commandArgs(trailingOnly = TRUE)
bamPath <- a[1]; genomePackage <- a[2]; gtfPath <- a[3]; outPath <- a[4]
# the length of the reads is read from the file itself
readlength <- as.integer(getReadLength(bamPath)[1])
if (is.na(readlength) || readlength < 25) stop("The reads of this file are too short to model.")
# the model reads the sequence from a genome package: a FASTA is not enough for it
if (!requireNamespace(genomePackage, quietly = TRUE)) {
  stop(paste("The genome package", genomePackage, "has to be installed beside the tool."))
}
if (!file.exists(gtfPath)) stop("An annotation in GTF is needed to find the transcripts.")
genome <- getExportedValue(genomePackage, genomePackage)
txdb <- suppressWarnings(makeTxDbFromGFF(gtfPath, format = "gtf"))
byTx <- exonsBy(txdb, by = "tx", use.names = TRUE)
perGene <- suppressMessages(transcriptsBy(txdb, by = "gene"))
single <- names(perGene)[vapply(perGene, length, 1L) == 1]
keep <- unlist(lapply(perGene[single], function(x) mcols(x)$tx_name))
byTx <- byTx[names(byTx) %in% keep]
widths <- sum(width(byTx))
byTx <- byTx[widths > 400]
if (length(byTx) < 2) stop("At least two genes of a single transcript are needed to fit the bias.")
if (length(byTx) > 30) byTx <- byTx[seq_len(30)]
cat("Transcripts used for the fit:", length(byTx), "\\n")
# the sizes of the fragments actually seen set the window the model is fitted on
pairs <- readGAlignmentPairs(bamPath)
if (!length(pairs)) stop("No read pair was found: the bias model needs paired reads.")
sizes <- width(granges(pairs))
minsize <- max(readlength, floor(quantile(sizes, 0.025)))
maxsize <- ceiling(quantile(sizes, 0.975))
cat("Fragments:", length(sizes), " median:", median(sizes), " window kept:", minsize, "-",
    maxsize, "\\n")
names(byTx) <- names(byTx)
geneNames <- names(byTx); names(geneNames) <- geneNames
fragtypes <- lapply(geneNames, function(g) {
  buildFragtypes(exons = byTx[[g]], genome = genome, readlength = readlength,
                 minsize = minsize, maxsize = maxsize, gc.str = FALSE, vlmm = FALSE)
})
models <- list("GC" = list(
  formula = paste("count ~ ns(gc, knots = gc.knots, Boundary.knots = gc.bk)",
                  "+ ns(relpos, knots = relpos.knots, Boundary.knots = relpos.bk) + gene"),
  offset = c("fraglen")))
fit <- fitBiasModels(genes = byTx, bam.file = bamPath, fragtypes = fragtypes, genome = genome,
                     models = models, readlength = readlength, minsize = minsize,
                     maxsize = maxsize, speedglm = FALSE)
# the fitted curve is read back on a grid of composition values
# the fitted coefficients sit in the summary of the model, one row per term
summ <- fit$summary$GC
if (is.null(summ)) stop("The fit wrote no summary for this model.")
coefs <- summ[, 1]
names(coefs) <- rownames(summ)
gc.knots <- fit$model.params$gc.knots
gc.bk <- fit$model.params$gc.bk
grid <- seq(0.2, 0.8, by = 0.02)
design <- ns(grid, knots = gc.knots, Boundary.knots = gc.bk)
gcCoefs <- coefs[grep("^ns\\\\(gc", names(coefs))]
value <- as.numeric(design %*% gcCoefs)
value <- value - mean(value)
out <- data.frame(gcContent = grid, logBias = round(value, 4),
                  bias = round(exp(value), 4))
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
lens <- fit$fraglen.density
if (!is.null(lens)) {
  write.table(data.frame(fragmentLength = round(lens$x), density = signif(lens$y, 5)),
              sub("\\\\.(tsv|txt)$", "_fragment_length.tsv", outPath), sep = "\\t",
              quote = FALSE, row.names = FALSE)
}
cat("Rows written:", nrow(out), "\\n")
print(out[seq(1, nrow(out), by = 5), ], row.names = FALSE)
` },
    license: "GPL-2.0-or-later",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/alpine.html",
    citation: "Love M.I., Hogenesch J.B. and Irizarry R.A. (2016) Modeling of RNA-seq fragment sequence bias reduces systematic errors in transcript abundance estimation. Nature Biotechnology 34(12):1287-1291.",
    popularity: 171,
  },
  {
    id: "msmstests",
    name: "msmsTests",
    dataTypes: ["Proteins"],
    category: "Mass spectrometry",
    summary: "Tests the proteins of a spectral counting experiment between two conditions.",
    description:
      "In spectral counting a protein is measured by how many spectra were assigned to it, which is a count, so the tests that fit are the ones built for counts. msmsTests offers three of them on the same data: the negative binomial of edgeR, which lets a protein vary more than chance between replicates, a plain Poisson test, which is stricter and finds more, and a quasi-likelihood test between the two. It also reports the change in size of each protein, so that a protein found only because it is abundant can be set aside. Give the counts with the proteins as rows and a sheet with the condition of each sample.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the condition of each sample", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-msmstests",
      docker: "docker pull quay.io/biocontainers/bioconductor-msmstests:<tag>",
      source: "https://bioconductor.org/packages/msmsTests",
    },
    settings: [{ setting: SPECTRAL_TEST, text: "{value}" }],
    command:
      "Rscript msmstests_run.R {in} {ref} {set.spectralTest} {out}",
    script: { name: "msmstests_run.R", code: `
# Tests the spectral counts of every protein between two conditions.
# Usage: msmstests_run.R counts.tsv sheet.tsv test out
suppressMessages({library(msmsTests); library(MSnbase)})
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; sheetPath <- a[2]; test <- tolower(a[3]); outPath <- a[4]
if (!test %in% c("edger", "poisson", "quasilikelihood")) {
  stop("The test is edger, poisson or quasilikelihood.")
}
sep <- function(p) if (grepl("\\\\.(tsv|txt)$", p)) "\\t" else ","
d <- read.delim(countPath, sep = sep(countPath), row.names = 1, check.names = FALSE)
m <- as.matrix(d); mode(m) <- "numeric"
if (!file.exists(sheetPath)) stop("A sheet giving the condition of each sample is needed.")
sheet <- read.delim(sheetPath, sep = sep(sheetPath), check.names = FALSE)
names(sheet)[1:2] <- c("sample", "condition")
sheet <- sheet[match(colnames(m), sheet$sample), ]
if (anyNA(sheet$sample)) stop("The sheet does not name every column of the table.")
groups <- unique(as.character(sheet$condition))
if (length(groups) != 2) stop("Two conditions are needed, no more.")
cat("Proteins:", nrow(m), " samples:", ncol(m), " conditions:",
    paste(groups, collapse = ", "), "\\n")
pheno <- data.frame(treat = factor(as.character(sheet$condition), levels = groups))
rownames(pheno) <- colnames(m)
msnset <- MSnSet(exprs = m, pData = pheno)
if (validObject(msnset) != TRUE) stop("The counts could not be read as a set of samples.")
# the total count of a sample is what the test divides by, not a scaling of the table
div <- colSums(m)
# the two models are given as formulas: one with the condition, one without
# the models are given as text, not as formula objects
alt <- "y ~ treat"
null <- "y ~ 1"
res <- switch(test,
  "edger" = msms.edgeR(msnset, alt, null, div = div, fnm = "treat"),
  "poisson" = msms.glm.pois(msnset, alt, null, div = div),
  "quasilikelihood" = msms.glm.qlll(msnset, alt, null, div = div))
res <- as.data.frame(res)
out <- data.frame(protein = rownames(res), log2Fold = round(res$LogFC, 4),
                  pValue = signif(res$p.value, 5))
out$fdr <- signif(p.adjust(out$pValue, "BH"), 5)
out <- out[order(out$pValue), ]
write.table(out, outPath, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("Proteins tested:", nrow(out), " under a false discovery rate of 5 %:",
    sum(out$fdr < 0.05, na.rm = TRUE), "\\n")
print(utils::head(out, 5), row.names = FALSE)
` },
    license: "GPL-2",
    language: "R",
    homepage: "https://bioconductor.org/packages/msmsTests",
    citation: "Gregori J., Villarreal L., Sanchez A., Baselga J. and Villanueva J. (2013) An effect size filter improves the reproducibility in spectral counting-based comparative proteomics. Journal of Proteomics 95:55-65.",
    popularity: 28,
  },
  {
    id: "gsea",
    name: "GSEA",
    dataTypes: ["RNA"],
    category: "Functional analysis",
    summary: "Asks whether the genes of a set sit higher in the ranking of a comparison than chance allows.",
    description:
      "GSEA ranks every gene by how differently it behaves between two groups of samples, then walks down that ranking and measures whether the genes of a set turn up near the top, or near the bottom, more than they would by chance. Because it reads the whole ranking, a set whose genes all move a little counts, where a test on a list of winners would miss it. The significance comes from permutations, either of the gene sets or of the sample labels, and the scores are normalised by set size so that sets of different sizes can be compared. This step writes the GCT and CLS files itself from a table of expression and a sheet of groups, and the gene sets come from the GMT you give; the MSigDB collections have terms of their own.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the group of each sample", formats: ["tsv", "csv"] }, { label: "Gene sets", formats: ["gmt"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda gsea openjdk",
      docker: "docker pull quay.io/biocontainers/gsea:<tag>",
      source: "https://www.gsea-msigdb.org/gsea/",
    },
    settings: [{ setting: PERMUTATIONS, text: "{value}" }],
    command:
      "bash gsea_run.sh {in} {ref} {annot} {set.permutations} {out}",
    script: { name: "gsea_run.sh", code: `
#!/usr/bin/env bash
# Runs GSEA on a table of expression, with the groups read from a sample sheet.
# Usage: gsea_run.sh expression.tsv samples.tsv sets.gmt permutations out.tsv
set -euo pipefail
EXPR=$1; SHEET=$2; SETS=$3; PERM=$4; OUT=$5
[ -s "$SHEET" ] || { echo "A sample sheet with the group of each sample is needed." >&2; exit 1; }
[ -s "$SETS" ] || { echo "Gene sets in GMT are needed." >&2; exit 1; }
WORK=$(mktemp -d gsea_work_XXXX)

# the table can be comma separated; GSEA reads tabs only
SEP=$(head -n 1 "$EXPR" | awk '{print (gsub(/,/,",") > gsub(/\\t/,"\\t")) ? "," : "\\t"}')
awk -v FS="$SEP" -v OFS='\\t' '{$1=$1; print}' "$EXPR" > "$WORK/expr.tsv"
awk -v FS="$SEP" -v OFS='\\t' '{$1=$1; print}' "$SHEET" > "$WORK/sheet.tsv"

# the sheet gives sample and condition; keep the samples that are columns of the table, in the order of the table
awk -F'\\t' 'NR==1{for(i=2;i<=NF;i++) print i"\\t"$i}' "$WORK/expr.tsv" > "$WORK/cols.tsv"
awk -F'\\t' 'NR>1 && $1!="" {g[$1]=$2} END{for(s in g) print s"\\t"g[s]}' "$WORK/sheet.tsv" > "$WORK/group.tsv"
join -t$'\\t' -1 2 -2 1 <(sort -k2,2 "$WORK/cols.tsv") <(sort -k1,1 "$WORK/group.tsv") \\
  | awk -F'\\t' '{print $2"\\t"$1"\\t"$3}' | sort -n > "$WORK/kept.tsv"
KEPT=$(wc -l < "$WORK/kept.tsv")
[ "$KEPT" -ge 4 ] || { echo "At least four samples of the table have to appear in the sheet (found $KEPT)." >&2; exit 1; }
CONDS=$(cut -f3 "$WORK/kept.tsv" | sort -u | wc -l)
[ "$CONDS" -eq 2 ] || { echo "Two conditions are needed, no more (found $CONDS)." >&2; exit 1; }
FIRST=$(head -n 1 "$WORK/kept.tsv" | cut -f3)
OTHER=$(cut -f3 "$WORK/kept.tsv" | sort -u | grep -v "^$FIRST$" | head -n 1)

# the GCT file: two header lines, then NAME, DESCRIPTION and one column per sample
GENES=$(( $(wc -l < "$WORK/expr.tsv") - 1 ))
{
  echo "#1.2"
  printf '%s\\t%s\\n' "$GENES" "$KEPT"
  printf 'NAME\\tDESCRIPTION'; cut -f2 "$WORK/kept.tsv" | while read -r s; do printf '\\t%s' "$s"; done; printf '\\n'
  cut -f1 "$WORK/kept.tsv" | paste -sd, - > "$WORK/idx.txt"
  awk -F'\\t' -v cols="$(cat "$WORK/idx.txt")" 'NR>1{n=split(cols,c,","); printf "%s\\tna", $1; for(i=1;i<=n;i++) printf "\\t%s", $(c[i]); printf "\\n"}' "$WORK/expr.tsv"
} > "$WORK/expr.gct"
{
  printf '%s 2 1\\n' "$KEPT"
  printf '# %s %s\\n' "$FIRST" "$OTHER"
  cut -f3 "$WORK/kept.tsv" | paste -sd' ' -
} > "$WORK/pheno.cls"
echo "Samples: $KEPT  genes: $GENES  conditions: $FIRST and $OTHER"

gsea-cli GSEA -res "$WORK/expr.gct" -cls "$WORK/pheno.cls#\${OTHER}_versus_\${FIRST}" -gmx "$SETS" \\
  -collapse No_Collapse -mode Max_probe -norm meandiv -nperm "$PERM" -permute gene_set \\
  -rnd_seed 2020 -scoring_scheme weighted -metric Signal2Noise -set_max 500 -set_min 10 \\
  -zip_report false -out "$WORK" -rpt_label step > "$WORK/gsea.log" 2>&1 || {
    tail -n 20 "$WORK/gsea.log" >&2; echo "GSEA stopped; its log is above." >&2; exit 1; }
RPT=$(ls -d "$WORK"/step.Gsea.* | head -n 1)

# both reports together, highest normalised score first
{
  printf 'set\\tsize\\thigherIn\\tes\\tnes\\tpValue\\tfdr\\tfwer\\n'
  for f in "$RPT"/gsea_report_for_*.tsv; do
    side=$(basename "$f" .tsv); side=\${side#gsea_report_for_}; side=\${side%%_*}
    awk -F'\\t' -v s="$side" 'NR>1 && $1!="" {printf "%s\\t%s\\t%s\\t%s\\t%s\\t%s\\t%s\\t%s\\n", $1, $4, s, $5, $6, $7, $8, $9}' "$f"
  done
} | { head -n 1; tail -n +2 | sort -t$'\\t' -k5,5gr; } > "$OUT"
echo "Sets scored: $(( $(wc -l < "$OUT") - 1 ))"
head -n 6 "$OUT"
rm -rf "$WORK"
` },
    license: "BSD-3-Clause",
    language: "Java",
    homepage: "http://www.broadinstitute.org/gsea/index.jsp",
    citation: "Subramanian A., Tamayo P., Mootha V.K., Mukherjee S., Ebert B.L., Gillette M.A., Paulovich A., Pomeroy S.L., Golub T.R., Lander E.S. and Mesirov J.P. (2005) Gene set enrichment analysis: a knowledge-based approach for interpreting genome-wide expression profiles. PNAS 102(43):15545-15550.",
    popularity: 23096,
  },
  {
    id: "pathfindr",
    name: "pathfindR",
    dataTypes: ["RNA"],
    category: "Pathway analysis",
    summary: "Looks for the gene sets enriched in the active parts of a network of interactions.",
    description:
      "A list of genes that changed says nothing about how they are connected. pathfindR takes that list, places it on a network of protein interactions, and searches for subnetworks whose genes changed together; the gene sets are then scored inside those subnetworks rather than over the whole list. A gene that changed little but links two that changed a lot can therefore bring its set out. The search is repeated several times and the share of runs that keep a set is reported with it, which is a simple measure of how solid the answer is. Give the genes with their change and their p-value, the network as a list of links, and the sets in GMT.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Network of interactions", formats: ["tsv", "csv", "network-abc"] }, { label: "Gene sets", formats: ["gmt"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda r-pathfindr",
      docker: "docker pull quay.io/biocontainers/r-pathfindr:<tag>",
      source: "https://github.com/egeulgen/pathfindR",
    },
    settings: [{ setting: MAX_P, text: "{value}" }],
    command:
      "Rscript pathfindr_run.R {in} {ref} {annot} {set.maxP} {out}",
    script: { name: "pathfindr_run.R", code: `
# Finds the gene sets enriched in the active parts of a network of interactions.
# Usage: pathfindr_run.R genes.tsv network.sif sets.gmt maxP out
suppressMessages(library(pathfindR))
a <- commandArgs(trailingOnly = TRUE)
genePath <- a[1]; pinPath <- a[2]; setPath <- a[3]; pWanted <- a[4]; outPath <- a[5]
maxP <- as.numeric(pWanted)
if (is.na(maxP) || maxP <= 0 || maxP > 1) stop("The threshold has to be a p-value between 0 and 1.")
if (!file.exists(pinPath)) stop("A network of interactions is needed, as a SIF file with one line per link.")
if (!file.exists(setPath)) stop("Gene sets are needed, in GMT.")

sep <- if (grepl(",", readLines(genePath, n = 1))) "," else "\\t"
g <- read.delim(genePath, sep = sep, check.names = FALSE)
if (ncol(g) < 3) stop("The table needs three columns: the gene, its change and its p-value.")
g <- g[, 1:3]; names(g) <- c("Gene.symbol", "logFC", "adj.P.Val")
g <- g[!is.na(g$adj.P.Val), ]
cat("Genes given:", nrow(g), " under the threshold:", sum(g$adj.P.Val < maxP), "\\n")
if (sum(g$adj.P.Val < maxP) < 10) stop("Fewer than ten genes pass the threshold: nothing can be scored.")

parts <- strsplit(readLines(setPath), "\\t")
parts <- parts[lengths(parts) > 2]
sets <- lapply(parts, function(p) p[-c(1, 2)]); names(sets) <- vapply(parts, \`[\`, "", 1)
desc <- vapply(parts, \`[\`, "", 2); names(desc) <- names(sets)
cat("Gene sets:", length(sets), "\\n")

work <- file.path(tempdir(), "pathfindr_out")
res <- run_pathfindR(g, gene_sets = "Custom", custom_genes = sets, custom_descriptions = desc,
                     pin_name_path = pinPath, convert2alias = FALSE, p_val_threshold = maxP,
                     plot_enrichment_chart = FALSE, list_active_snw_genes = TRUE, output_dir = work)
if (!is.data.frame(res) || !nrow(res)) stop("No gene set came out enriched in the active parts of the network.")
res <- res[order(res$lowest_p), ]
keep <- intersect(c("ID", "Term_Description", "Fold_Enrichment", "occurrence", "support",
                    "lowest_p", "highest_p", "Up_regulated", "Down_regulated"), colnames(res))
out <- res[, keep]
names(out)[names(out) == "ID"] <- "set"
write.table(out, outPath, sep = "\\t", row.names = FALSE, quote = FALSE)
cat("Sets enriched:", nrow(out), "\\n")
print(head(out[, intersect(c("set", "Fold_Enrichment", "lowest_p", "support"), colnames(out))], 10), row.names = FALSE)
` },
    license: "MIT",
    language: "R",
    homepage: "https://github.com/egeulgen/pathfindR",
    citation: "Ulgen E., Ozisik O. and Sezerman O.U. (2019) pathfindR: an R package for comprehensive identification of enriched pathways in omics data through active subnetworks. Frontiers in Genetics 10:858.",
    popularity: 230,
  },
  {
    id: "ptxqc",
    name: "PTXQC",
    dataTypes: ["Proteins"],
    category: "Quality control",
    summary: "Scores the quality of every run of a MaxQuant result and writes the report.",
    description:
      "A proteomics experiment fails in ways that the result tables show plainly once they are read the right way: a run that identified half as many peptides as its neighbours, a drift in the mass calibration, a retention time that moved, missed cleavages that pile up. PTXQC reads the tables MaxQuant writes, scores about fifteen such metrics for every run, and puts them in one report with a heat map, so that the odd run out is seen at a glance instead of being hunted for. Give the evidence table; the other tables beside it are read as well.",
    inputs: ["quant-report"],
    outputs: ["html"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda r-ptxqc",
      docker: "docker pull quay.io/biocontainers/r-ptxqc:<tag>",
      source: "https://github.com/cbielow/PTXQC",
    },
    command:
      "Rscript ptxqc_run.R {in} {out}",
    script: { name: "ptxqc_run.R", code: `
# Builds the quality report of a MaxQuant result folder.
# Usage: ptxqc_run.R evidence.txt out.html
suppressMessages(library(PTXQC))
a <- commandArgs(trailingOnly = TRUE)
evPath <- a[1]; outPath <- a[2]
if (!file.exists(evPath)) stop("The evidence table of MaxQuant is needed.")
src <- dirname(normalizePath(evPath))
work <- file.path(getwd(), "ptxqc_work", "txt")
dir.create(work, recursive = TRUE, showWarnings = FALSE)
# the tool writes beside the tables it reads, so it works on a copy
files <- list.files(src, pattern = "\\\\.txt$", full.names = TRUE)
if (!length(files)) stop("No table was found beside the evidence file.")
file.copy(files, work, overwrite = TRUE)
if (basename(evPath) != "evidence.txt") file.copy(evPath, file.path(work, "evidence.txt"), overwrite = TRUE)
cat("Tables read:", paste(basename(files), collapse = ", "), "\\n")

made <- createReport(work)
html <- grep("\\\\.html$", made, value = TRUE)
if (!length(html)) stop("The report was not written; see the log of the tool above.")
invisible(file.copy(html[1], outPath, overwrite = TRUE))

# the scores of every run, as the report shows them
heat <- grep("heatmap\\\\.txt$", made, value = TRUE)
if (length(heat)) {
  h <- read.delim(heat[1], check.names = FALSE)
  names(h) <- gsub("[~\\"\\\\\\\\]", " ", names(h)); names(h) <- trimws(gsub("\\\\[[0-9]+\\\\]", "", names(h)))
  write.table(h, sub("\\\\.html$", "_scores.tsv", outPath), sep = "\\t", row.names = FALSE, quote = FALSE)
  last <- ncol(h)
  cat("Runs:", nrow(h), "\\n")
  for (i in seq_len(nrow(h))) cat(" ", as.character(h[i, 1]), ":", round(as.numeric(h[i, last]), 4), "overall\\n")
}
` },
    license: "BSD-3-Clause",
    language: "R",
    homepage: "https://github.com/cbielow/PTXQC",
    citation: "Bielow C., Mastrobuoni G. and Kempa S. (2016) Proteomics quality control: quality control software for MaxQuant results. Journal of Proteome Research 15(3):777-787.",
    popularity: 126,
  },
  {
    id: "scbio",
    name: "scBio",
    dataTypes: ["RNA"],
    category: "Single cell",
    summary: "Follows how the abundance of each cell type moves between bulk samples, using single cells as the reference.",
    description:
      "Most deconvolution gives one share per cell type and sample. scBio works the other way round: it draws many small models over the cells of a reference, each from a neighbourhood of the single-cell space, and averages what they say, which gives a value per cell rather than per type. Those values are relative, centred on the average of the samples given, so they say how a population moves from sample to sample rather than what share it holds. That is the question most experiments actually ask. Give the bulk samples, the single-cell reference and the type of each cell.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Single-cell reference", formats: ["expression-matrix", "tsv", "csv"] }, { label: "Type of each cell", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda r-scbio",
      docker: "docker pull quay.io/biocontainers/r-scbio:<tag>",
      source: "https://github.com/amitfrish/scBio",
    },
    command:
      "Rscript scbio_run.R {in} {ref} {annot} {out}",
    script: { name: "scbio_run.R", code: `
# Reads the share of each cell type in bulk samples, from a single-cell reference.
# Usage: scbio_run.R bulk.tsv reference.tsv cells.tsv out
suppressMessages(library(scBio))
a <- commandArgs(trailingOnly = TRUE)
bulkPath <- a[1]; refPath <- a[2]; cellPath <- a[3]; outPath <- a[4]
if (!file.exists(refPath)) stop("A single-cell reference is needed, genes as rows and cells as columns.")
if (!file.exists(cellPath)) stop("A table that gives the type of each cell is needed.")
rd <- function(p) {
  sep <- if (grepl(",", readLines(p, n = 1))) "," else "\\t"
  as.matrix(read.delim(p, sep = sep, row.names = 1, check.names = FALSE))
}
bulk <- rd(bulkPath); sc <- rd(refPath)
cells <- read.delim(cellPath, check.names = FALSE)
if (ncol(cells) < 2) stop("The table of cells needs the cell and its type.")
names(cells)[1:2] <- c("cell", "type")
labels <- cells$type[match(colnames(sc), cells$cell)]
if (anyNA(labels)) stop("Some cells of the reference are missing from the table of types.")
shared <- intersect(rownames(bulk), rownames(sc))
if (length(shared) < 50) stop(paste("Only", length(shared), "genes are shared by the bulk samples and the reference."))
bulk <- bulk[shared, , drop = FALSE]; sc <- sc[shared, , drop = FALSE]
cat("Genes shared:", length(shared), " cells:", ncol(sc), " types:", length(unique(labels)),
    " bulk samples:", ncol(bulk), "\\n")

# the cells are placed in a space of two dimensions, which is what the method walks over
space <- prcomp(t(log2(sc + 1)), rank. = 2)$x
set.seed(2020)
res <- CPM(sc, labels, bulk, space, no_cores = 2, quantifyTypes = TRUE)
q <- res$cellTypePredictions
if (is.null(q)) stop("The tool returned no share per cell type.")
q <- as.matrix(q)
if (nrow(q) == ncol(bulk)) q <- t(q)
out <- data.frame(type = rownames(q), round(q, 5), check.names = FALSE)
write.table(out, outPath, sep = "\\t", row.names = FALSE, quote = FALSE)
cat("Shares written for", nrow(out), "types and", ncol(out) - 1, "samples\\n")
print(out[, seq_len(min(5, ncol(out)))], row.names = FALSE)
` },
    license: "GPL-2",
    language: "R",
    homepage: "https://github.com/amitfrish/scBio/blob/master/README.md",
    citation: "Frishberg A., Peshes-Yaloz N., Cohn O., Rosentul D., Steuerman Y., Valadarsky L., Yankovitz G., Mandelboim M., Iraqi F.A., Amit I., Mayo L., Bacharach E. and Gat-Viks I. (2019) Cell composition analysis of bulk genomics using single-cell data. Nature Methods 16(4):327-332.",
    popularity: 76,
  },
  {
    id: "spicyr",
    name: "spicyR",
    dataTypes: ["RNA", "Proteins"],
    category: "Single cell",
    summary: "Tests which pairs of cell types sit closer or further apart between two conditions.",
    description:
      "In an image of a tissue, what matters is often not how many cells of a type there are but where they sit: immune cells around a tumour and immune cells far from it tell different stories. spicyR measures, image by image, how much each pair of cell types is found together within a chosen radius, corrects for the shape of the image and the number of cells, and then tests that measure between the conditions with a mixed model that keeps the images of one subject together. Give one line per cell, with its image, its condition, its type and its coordinates.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-spicyr",
      docker: "docker pull quay.io/biocontainers/bioconductor-spicyr:<tag>",
      source: "https://bioconductor.org/packages/spicyR",
    },
    settings: [{ setting: NEIGHBOUR_RADIUS, text: "{value}" }],
    command:
      "Rscript spicyr_run.R {in} {set.neighbourRadius} {out}",
    script: { name: "spicyr_run.R", code: `
# Tests which pairs of cell types sit closer or further apart between two conditions.
# Usage: spicyr_run.R cells.tsv radius out
suppressMessages({library(spicyR); library(SingleCellExperiment); library(S4Vectors)})
a <- commandArgs(trailingOnly = TRUE)
cellPath <- a[1]; rWanted <- a[2]; outPath <- a[3]
radius <- as.numeric(rWanted)
if (is.na(radius) || radius < 5) stop("The radius has to be at least five units of the coordinates.")
sep <- if (grepl(",", readLines(cellPath, n = 1))) "," else "\\t"
cells <- read.delim(cellPath, sep = sep, check.names = FALSE)
need <- c("imageID", "condition", "cellType", "x", "y")
miss <- setdiff(need, colnames(cells))
if (length(miss)) stop(paste("The table needs these columns:", paste(miss, collapse = ", ")))
cells$imageID <- as.character(cells$imageID)
cells$cellType <- as.character(cells$cellType)
if (length(unique(cells$condition)) != 2) stop("Two conditions are needed, no more.")
cat("Images:", length(unique(cells$imageID)), " cells:", nrow(cells),
    " types:", paste(sort(unique(cells$cellType)), collapse = ", "), "\\n")

sce <- SingleCellExperiment(assays = list(counts = matrix(0, nrow = 1, ncol = nrow(cells),
                                                          dimnames = list("none", NULL))))
colData(sce) <- DataFrame(cells)
res <- spicy(sce, condition = "condition", imageID = "imageID", cellType = "cellType",
             spatialCoords = c("x", "y"), r = radius)
tab <- topPairs(res, n = Inf)
if (!nrow(tab)) stop("No pair of cell types could be tested.")
tab <- data.frame(pair = rownames(tab), tab, check.names = FALSE)
write.table(tab, outPath, sep = "\\t", row.names = FALSE, quote = FALSE)
cat("Pairs tested:", nrow(tab), "\\n")
print(head(tab, 6), row.names = FALSE)
` },
    license: "GPL-2.0-or-later",
    language: "R",
    homepage: "https://bioconductor.org/packages/spicyR",
    citation: "Canete N.P., Iyengar S.S., Ormerod J.T., Baharlou H., Harman A.N. and Patrick E. (2022) spicyR: spatial analysis of in situ cytometry data in R. Bioinformatics 38(11):3099-3105.",
    popularity: 62,
  },
  {
    id: "metaseqr",
    name: "metaseqR",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Runs several tests on the same counts and joins their p-values into one.",
    description:
      "Two methods given the same counts rarely return the same list, and which one is right depends on the data rather than on the method. metaseqR runs them side by side on one normalisation, then joins their p-values, by the Simes rule or another, so that a gene has to convince more than one test. The genes each method found alone are kept in the table, which is what makes the disagreement readable instead of hidden. Give the counts with the place and the type of every gene in the first columns, and a sheet with the condition of each sample. Note that Bioconductor retired this package after release 3.13 in favour of its second version, while Bioconda still ships it.",
    inputs: ["tsv", "csv", "expression-matrix"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the condition of each sample", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-metaseqr openssl=1.1",
      docker: "docker pull quay.io/biocontainers/bioconductor-metaseqr:<tag>",
      source: "https://bioconductor.org/packages/3.13/bioc/html/metaseqR.html",
    },
    settings: [{ setting: STAT_METHODS, text: "{value}" }],
    command:
      "Rscript metaseqr_run.R {in} {ref} {set.statMethods} {out}",
    script: { name: "metaseqr_run.R", code: `
# Tests the genes between two conditions with several methods at once and joins their p-values.
# Usage: metaseqr_run.R counts.tsv samples.tsv methods out
suppressMessages(library(metaseqR))
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; sheetPath <- a[2]; methods <- a[3]; outPath <- a[4]
if (!file.exists(sheetPath)) stop("A sample sheet with the condition of each sample is needed.")
stats <- strsplit(methods, ",")[[1]]
known <- c("deseq", "edger", "limma", "noiseq", "nbpseq", "bayseq", "dss")
if (!all(stats %in% known)) stop(paste("Methods have to be among:", paste(known, collapse = ", ")))
sep <- if (grepl(",", readLines(countPath, n = 1))) "," else "\\t"
counts <- read.delim(countPath, sep = sep, check.names = FALSE)
sheet <- read.delim(sheetPath, check.names = FALSE); names(sheet)[1:2] <- c("sample", "condition")
conds <- unique(sheet$condition)
if (length(conds) != 2) stop("Two conditions are needed, no more.")
samples <- intersect(sheet$sample, colnames(counts))
if (length(samples) < 4) stop("At least four samples of the table have to appear in the sheet.")
sampleList <- lapply(conds, function(k) sheet$sample[sheet$condition == k & sheet$sample %in% samples])
names(sampleList) <- conds
cat("Samples:", length(samples), " genes:", nrow(counts), " methods:", paste(stats, collapse = ", "), "\\n")

# metaseqR wants the gene, its place on the genome and its length in the first columns
need <- c("chromosome", "start", "end", "strand", "gene_name", "biotype", "gc_content")
if (!all(need %in% colnames(counts))) {
  stop(paste("The table needs these columns beside the counts:", paste(need, collapse = ", ")))
}
counts <- counts[, c(colnames(counts)[1], need, samples)]
names(counts)[1] <- "gene_id"
work <- file.path(getwd(), "metaseqr_work"); dir.create(work, showWarnings = FALSE)
res <- metaseqr(counts = counts, sample.list = sampleList, contrast = paste0(conds[2], "_vs_", conds[1]),
                annotation = "embedded", id.col = 1, name.col = 6, bt.col = 7, gc.col = 8,
                org = "hg19", count.type = "gene", normalization = "edger",
                statistics = stats, meta.p = if (length(stats) > 1) "simes" else "none",
                gene.filters = NULL, exon.filters = NULL, qc.plots = NULL, report = FALSE, export.where = work, out.list = TRUE,
                pcut = 1, restrict.cores = 0.4, verbose = FALSE)
tab <- res[[1]]
if (is.list(tab) && !is.data.frame(tab)) tab <- tab[[1]]
if (!is.data.frame(tab)) stop("The tool returned no table of genes.")
pcol <- grep("p-value|p_value|FDR|meta", colnames(tab), ignore.case = TRUE, value = TRUE)
cat("Columns returned:", paste(head(colnames(tab), 12), collapse = ", "), "\\n")
write.table(tab, outPath, sep = "\\t", row.names = FALSE, quote = FALSE)
cat("Genes written:", nrow(tab), " p-value columns:", paste(pcol, collapse = ", "), "\\n")
` },
    license: "GPL (>= 3)",
    language: "R",
    homepage: "https://www.bioconductor.org/packages/release/bioc/html/metaseqR.html",
    citation: "Moulos P. and Hatzis P. (2015) Systematic integration of RNA-Seq statistical algorithms for accurate detection of differential gene expression patterns. Nucleic Acids Research 43(4):e25.",
    popularity: 69,
  },
  {
    id: "beclear",
    name: "BEclear",
    dataTypes: ["DNA"],
    category: "Methylation",
    summary: "Finds the probes a batch has moved in a methylation table and puts them back.",
    description:
      "When samples are measured in several batches, some probes answer differently from one batch to the next while the rest are untouched. BEclear compares, probe by probe and batch by batch, the values of a batch with those of the others, sets aside the ones it judges moved, and fills them in again from the structure of the whole table by matrix factorisation. Only the values it flagged are changed, so a probe that behaved itself keeps its measurement. Give the beta values and a sheet with the batch of each sample.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the batch of each sample", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-beclear",
      docker: "docker pull quay.io/biocontainers/bioconductor-beclear:<tag>",
      source: "https://bioconductor.org/packages/BEclear",
    },
    command:
      "Rscript beclear_run.R {in} {ref} {out}",
    script: { name: "beclear_run.R", code: `
# Finds the probes a batch has moved in a methylation table, and puts them back.
# Usage: beclear_run.R beta.tsv samples.tsv out
suppressMessages({library(BEclear); library(BiocParallel)})
a <- commandArgs(trailingOnly = TRUE)
betaPath <- a[1]; sheetPath <- a[2]; outPath <- a[3]
if (!file.exists(sheetPath)) stop("A sample sheet with the batch of each sample is needed.")
sep <- if (grepl(",", readLines(betaPath, n = 1))) "," else "\\t"
beta <- as.matrix(read.delim(betaPath, sep = sep, row.names = 1, check.names = FALSE))
sheet <- read.delim(sheetPath, check.names = FALSE)
if (ncol(sheet) < 2) stop("The sheet needs the sample and its batch.")
names(sheet)[1:2] <- c("sample_id", "batch_id")
sheet <- sheet[sheet$sample_id %in% colnames(beta), ]
if (nrow(sheet) < 4) stop("At least four samples of the table have to appear in the sheet.")
beta <- beta[, sheet$sample_id, drop = FALSE]
if (length(unique(sheet$batch_id)) < 2) stop("At least two batches are needed.")
cat("Probes:", nrow(beta), " samples:", ncol(beta), " batches:", length(unique(sheet$batch_id)), "\\n")

register(SerialParam())
scores <- calcBatchEffects(data = beta, samples = sheet)
sum.o <- calcSummary(medians = scores$med, pvalues = scores$pval)
score <- calcScore(data = beta, samples = sheet, summary = sum.o)
cat("Score of the table:", score$BEscore, "\\n")
cleared <- clearBEgenes(beta, sheet, sum.o)
missing <- sum(is.na(cleared)) - sum(is.na(beta))
cat("Values set aside as moved by their batch:", missing, "\\n")
fixed <- imputeMissingData(cleared, rowBlockSize = 60, colBlockSize = 60, epochs = 50)
fixed <- replaceOutsideValues(fixed)
out <- data.frame(probe = rownames(fixed), round(fixed, 5), check.names = FALSE)
write.table(out, outPath, sep = "\\t", row.names = FALSE, quote = FALSE)
# how far the batches sit apart, before and after
gap <- function(m) {
  mn <- vapply(split(seq_len(ncol(m)), sheet$batch_id), function(i) mean(m[, i], na.rm = TRUE), 0)
  max(mn) - min(mn)
}
cat("Spread between the batch means:", round(gap(beta), 5), "->", round(gap(fixed), 5), "\\n")
cat("Probes written:", nrow(out), "\\n")
` },
    license: "GPL-3",
    language: "R",
    homepage: "https://bioconductor.org/packages/BEclear",
    citation: "Akulenko R., Merl M. and Helms V. (2016) BEclear: batch effect detection and adjustment in DNA methylation data. PLoS ONE 11(8):e0159921.",
    popularity: 37,
  },
  {
    id: "undo",
    name: "UNDO",
    dataTypes: ["RNA"],
    category: "Quantification",
    summary: "Separates two mixed sources from two mixtures, with no reference profile.",
    description:
      "A tumour sample is a mixture of tumour and healthy tissue, and the usual way of separating them is to know in advance what each looks like. UNDO does without: given two mixtures of the same two sources in different proportions, it finds the genes that belong almost entirely to one source, uses them to read the proportions, and then solves for the two pure profiles. Two mixtures are both the minimum and the maximum it takes, which is its limit and also why it needs nothing else. Give the two mixtures as two columns, on the scale of the measurement rather than in logarithm.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-undo",
      docker: "docker pull quay.io/biocontainers/bioconductor-undo:<tag>",
      source: "https://bioconductor.org/packages/UNDO",
    },
    command:
      "Rscript undo_run.R {in} {out}",
    script: { name: "undo_run.R", code: `
# Separates two mixed sources from two mixtures, without a reference.
# Usage: undo_run.R mixtures.tsv out
suppressMessages({library(UNDO); library(Biobase)})
a <- commandArgs(trailingOnly = TRUE)
mixPath <- a[1]; outPath <- a[2]
sep <- if (grepl(",", readLines(mixPath, n = 1))) "," else "\\t"
m <- as.matrix(read.delim(mixPath, sep = sep, row.names = 1, check.names = FALSE))
if (ncol(m) != 2) stop(paste("Exactly two mixtures are needed, one per column; this table holds", ncol(m)))
if (nrow(m) < 500) stop("At least five hundred genes are needed to find the markers of each source.")
if (min(m) < 0) stop("The table holds negative values; give it on the scale of the measurement, not in logarithm.")
cat("Genes:", nrow(m), " mixtures:", paste(colnames(m), collapse = ", "), "\\n")

es <- ExpressionSet(assayData = m)
res <- two_source_deconv(es, lowper = 0.4, highper = 0.1, epsilon1 = 0.01, epsilon2 = 0.01, return = 0)
A <- res$Estimated_Mixing_Matrix
if (is.null(A)) stop("The tool returned no mixing matrix.")
A <- as.matrix(A)
rownames(A) <- colnames(m); colnames(A) <- c("source_1", "source_2")
cat("Shares found:\\n"); print(round(A, 4))
pure <- res$Estimated_Pure_Sources
out <- data.frame(mixture = rownames(A), round(A, 5), check.names = FALSE)
write.table(out, outPath, sep = "\\t", row.names = FALSE, quote = FALSE)
if (!is.null(pure)) {
  p <- as.matrix(pure); rownames(p) <- rownames(m); colnames(p) <- c("source_1", "source_2")
  write.table(data.frame(gene = rownames(p), round(p, 4), check.names = FALSE),
              sub("\\\\.tsv$", "_sources.tsv", outPath), sep = "\\t", row.names = FALSE, quote = FALSE)
  cat("Pure profiles written for", nrow(p), "genes\\n")
}
` },
    license: "GPL-2",
    language: "R",
    homepage: "https://bioconductor.org/packages/UNDO",
    citation: "Wang N., Gong T., Clarke R., Chen L., Shih I.-M., Zhang Z., Levine D.A., Xuan J. and Wang Y. (2015) UNDO: a Bioconductor R package for unsupervised deconvolution of mixed gene expressions in tumor samples. Bioinformatics 31(1):137-139.",
    popularity: 68,
  },
  {
    id: "celltree",
    name: "cellTree",
    dataTypes: ["RNA"],
    category: "Single cell",
    summary: "Orders the cells along a tree, from the mixture of gene programmes each one expresses.",
    description:
      "cellTree borrows a method from text analysis: the cells are documents, the gene programmes are topics, and each cell is described as a mixture of a few programmes rather than by its thousands of counts. Cells whose mixtures resemble each other are then joined into a tree, whose backbone is the path the cells follow. Reading the programmes afterwards says what changes along that path, which a distance between cells alone does not. Give the counts with the genes as rows and the cells as columns.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-celltree",
      docker: "docker pull quay.io/biocontainers/bioconductor-celltree:<tag>",
      source: "https://bioconductor.org/packages/cellTree",
    },
    settings: [{ setting: GENE_PROGRAMMES, text: "{value}" }],
    command:
      "Rscript celltree_run.R {in} {set.geneProgrammes} {out}",
    script: { name: "celltree_run.R", code: `
# Orders the cells along a tree, from the mixture of gene programmes each one expresses.
# Usage: celltree_run.R counts.tsv topics out
suppressMessages({library(cellTree); library(igraph)})
a <- commandArgs(trailingOnly = TRUE)
countPath <- a[1]; kWanted <- a[2]; outPath <- a[3]
k <- round(as.numeric(kWanted))
if (is.na(k) || k < 2 || k > 30) stop("The number of programmes has to be between 2 and 30.")
sep <- if (grepl(",", readLines(countPath, n = 1))) "," else "\\t"
x <- as.matrix(read.delim(countPath, sep = sep, row.names = 1, check.names = FALSE))
if (ncol(x) < 20) stop("At least twenty cells are needed.")
cat("Genes:", nrow(x), " cells:", ncol(x), " programmes asked:", k, "\\n")

lda <- compute.lda(x, k.topics = k, method = "maptpx", log.scale = TRUE, sd.filter = FALSE)
tree <- compute.backbone.tree(lda, only.mst = FALSE)
# the ordering table of the package needs the backbone to fork; on a single path it
# stops, so the order is then read from the branches of the tree itself
ord <- try(cell.ordering.table(tree), silent = TRUE)
if (inherits(ord, "try-error") || (!is.data.frame(ord) && !is.matrix(ord))) {
  cat("The ordering table of the package could not be built (the backbone holds no fork);",
      "the order is read from the branches of the tree.\\n")
  branches <- igraph::graph_attr(tree, "ordered.branches")
  if (is.null(branches) || !length(branches)) stop("The tool returned no ordering of the cells.")
  root <- which(igraph::V(tree)$is.root)[1]
  dist <- igraph::distances(tree, v = root)[1, ]
  ord <- do.call(rbind, lapply(seq_along(branches), function(b) {
    v <- as.integer(branches[[b]])
    data.frame(cell = igraph::V(tree)$cell.name[v], branch = b, position = seq_along(v),
               distanceFromRoot = round(dist[v], 5), stringsAsFactors = FALSE)
  }))
} else {
  ord <- as.data.frame(ord)
  names(ord)[names(ord) == "cell.name"] <- "cell"
}
write.table(ord, outPath, sep = "\\t", row.names = FALSE, quote = FALSE)
# the weight of every programme in every cell
w <- lda$omega
if (!is.null(w)) {
  w <- as.matrix(w); rownames(w) <- colnames(x)
  colnames(w) <- paste0("programme_", seq_len(ncol(w)))
  write.table(data.frame(cell = rownames(w), round(w, 5), check.names = FALSE),
              sub("\\\\.tsv$", "_programmes.tsv", outPath), sep = "\\t", row.names = FALSE, quote = FALSE)
  cat("Programmes kept:", ncol(w), "\\n")
}
cat("Cells ordered:", nrow(ord), "\\n")
print(head(ord, 5), row.names = FALSE)
` },
    license: "Artistic-2.0",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/cellTree.html",
    citation: "duVerle D.A., Yotsukura S., Nomura S., Aburatani H. and Tsuda K. (2016) CellTree: an R/bioconductor package to infer the hierarchical structure of cell populations from single-cell RNA-seq data. BMC Bioinformatics 17:363.",
    popularity: 35,
  },
  {
    id: "roleswitch",
    name: "Roleswitch",
    dataTypes: ["RNA"],
    category: "RNA interactions",
    summary: "Weighs which miRNA really acts on which messenger, from the two levels measured together.",
    description:
      "A seed match says that a miRNA could bind a messenger, not that it does. Roleswitch takes the two measurements made on the same sample, the miRNAs and the messengers, and shares each miRNA between its candidate targets in proportion to how much of it there is and how low its targets sit, then shares each messenger between the miRNAs that could be holding it down, back and forth until the two agree. What comes out is a probability per pair, so a miRNA with many candidates but little expression no longer outweighs one that is abundant. Give the two tables and the matrix of seed matches.",
    inputs: ["tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Level of every miRNA", formats: ["tsv", "csv"] }, { label: "Matrix of seed matches", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-roleswitch",
      docker: "docker pull quay.io/biocontainers/bioconductor-roleswitch:<tag>",
      source: "https://bioconductor.org/packages/Roleswitch",
    },
    command:
      "Rscript roleswitch_run.R {in} {ref} {annot} {out}",
    script: { name: "roleswitch_run.R", code: `
# Weighs which miRNA really acts on which messenger, from the two levels and the seed matches.
# Usage: roleswitch_run.R mrna.tsv mirna.tsv seeds.tsv out
suppressMessages(library(Roleswitch))
a <- commandArgs(trailingOnly = TRUE)
mrnaPath <- a[1]; mirPath <- a[2]; seedPath <- a[3]; outPath <- a[4]
if (!file.exists(mirPath)) stop("The level of every miRNA is needed, as a table of two columns.")
if (!file.exists(seedPath)) stop("A matrix of seed matches is needed, messengers as rows and miRNAs as columns.")
rd <- function(p, m = FALSE) {
  sep <- if (grepl(",", readLines(p, n = 1))) "," else "\\t"
  d <- read.delim(p, sep = sep, row.names = 1, check.names = FALSE)
  if (m) as.matrix(d) else d
}
x <- rd(mrnaPath); z <- rd(mirPath); c.m <- rd(seedPath, TRUE)
x <- as.matrix(x[, 1, drop = FALSE]); z <- as.matrix(z[, 1, drop = FALSE])
shared <- intersect(rownames(x), rownames(c.m))
mirs <- intersect(rownames(z), colnames(c.m))
if (length(shared) < 20) stop("Fewer than twenty messengers are shared by the table and the seed matrix.")
if (length(mirs) < 2) stop("Fewer than two miRNAs are shared by the table and the seed matrix.")
x <- x[shared, , drop = FALSE]; c.m <- c.m[shared, mirs, drop = FALSE]; z <- z[mirs, , drop = FALSE]
cat("Messengers:", nrow(x), " miRNAs:", nrow(z), " seed matches:", sum(c.m > 0), "\\n")

res <- roleswitch(x, z, c.m, verbose = FALSE)
p.xz <- res$p.xz
if (is.null(p.xz)) stop("The tool returned no probability of interaction.")
p.xz <- as.matrix(p.xz)
# the strength of every miRNA is the total probability it carries over its targets
strength <- sort(colSums(p.xz), decreasing = TRUE)
write.table(data.frame(mirna = names(strength), totalProbability = round(strength, 5),
                       targets = as.integer(colSums(p.xz > 1e-3))[match(names(strength), colnames(p.xz))],
                       check.names = FALSE),
            outPath, sep = "\\t", row.names = FALSE, quote = FALSE)
pairs <- which(p.xz > 0, arr.ind = TRUE)
if (nrow(pairs)) {
  tab <- data.frame(mrna = rownames(p.xz)[pairs[, 1]], mirna = colnames(p.xz)[pairs[, 2]],
                    probability = round(p.xz[pairs], 6), check.names = FALSE)
  tab <- tab[order(-tab$probability), ]
  write.table(head(tab, 5000), sub("\\\\.tsv$", "_pairs.tsv", outPath), sep = "\\t", row.names = FALSE, quote = FALSE)
}
cat("miRNAs ranked:", length(strength), "\\n")
print(head(data.frame(mirna = names(strength), total = round(strength, 4)), 8), row.names = FALSE)
` },
    license: "GPL-2",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/Roleswitch.html",
    citation: "Li Y., Liang C., Wong K.-C., Luo J. and Zhang Z. (2014) Mirsynergy: detecting synergistic miRNA regulatory modules by overlapping neighbourhood expansion. Nucleic Acids Research 42(9):e76.",
    popularity: 32,
  },
  {
    id: "psea",
    name: "PSEA",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Tests the genes that change inside one cell type, when the mixture of types varies between samples.",
    description:
      "In a tissue the share of each cell type moves from sample to sample, and a gene can look changed only because its cell type became rarer. PSEA turns that around: the average of a few marker genes stands for the amount of each type present, those amounts become the terms of a regression, and a gene is then asked whether it answers differently inside one type between the two groups. The model with the extra term is kept only where it earns its place, so the answer is a short list of genes that really changed in that type. Give the expression, a sheet with the group of each sample and the markers of each type in GMT; the type tested is the first of the file.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Sample sheet with the group of each sample", formats: ["tsv", "csv"] }, { label: "Markers of each cell type", formats: ["gmt"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-psea",
      docker: "docker pull quay.io/biocontainers/bioconductor-psea:<tag>",
      source: "https://bioconductor.org/packages/PSEA",
    },
    command:
      "Rscript psea_run.R {in} {ref} {annot} {out}",
    script: { name: "psea_run.R", code: `
# Tests the genes that change inside one cell type, when the mixture of types varies between samples.
# Usage: psea_run.R expression.tsv samples.tsv markers.gmt out
suppressMessages(library(PSEA))
a <- commandArgs(trailingOnly = TRUE)
exprPath <- a[1]; sheetPath <- a[2]; markerPath <- a[3]; outPath <- a[4]
if (!file.exists(sheetPath)) stop("A sample sheet with the group of each sample is needed.")
if (!file.exists(markerPath)) stop("Marker genes of each cell type are needed, in GMT.")
sep <- if (grepl(",", readLines(exprPath, n = 1))) "," else "\\t"
x <- as.matrix(read.delim(exprPath, sep = sep, row.names = 1, check.names = FALSE))
sheet <- read.delim(sheetPath, check.names = FALSE); names(sheet)[1:2] <- c("sample", "group")
sheet <- sheet[sheet$sample %in% colnames(x), ]
if (nrow(sheet) < 6) stop("At least six samples of the table have to appear in the sheet.")
if (length(unique(sheet$group)) != 2) stop("Two groups are needed, no more.")
x <- x[, sheet$sample, drop = FALSE]
parts <- strsplit(readLines(markerPath), "\\t"); parts <- parts[lengths(parts) > 2]
marks <- lapply(parts, function(p) p[-c(1, 2)]); names(marks) <- vapply(parts, \`[\`, "", 1)
marks <- lapply(marks, function(g) intersect(g, rownames(x)))
marks <- marks[lengths(marks) >= 3]
if (length(marks) < 2) stop("At least two cell types with three markers each are needed.")
cat("Genes:", nrow(x), " samples:", ncol(x), " cell types:", paste(names(marks), collapse = ", "), "\\n")

# the reference signal of a type is the average of its markers, scaled to one
signals <- lapply(marks, function(g) marker(x, list(g)))
names(signals) <- names(marks)
group <- factor(sheet$group, levels = unique(sheet$group))
second <- as.numeric(group) - 1          # 0 for the first group, 1 for the second
first <- names(marks)[1]
# the model matrix: one column per cell type, plus the term that lets the first type
# answer differently in the second group
mm <- cbind(1, do.call(cbind, signals))
colnames(mm) <- c("intercept", names(marks))
changeCol <- paste0(first, ":group")
mm <- cbind(mm, signals[[first]] * second)
colnames(mm)[ncol(mm)] <- changeCol
base <- seq_len(ncol(mm) - 1)
# two candidate models are compared gene by gene: with and without that term
fitted <- lmfitst(t(x), mm, list(base, c(base, ncol(mm))), d = 2, lm = TRUE)
fits <- fitted[[2]]                      # the package names the terms by their column number
term <- as.character(ncol(mm))
pv <- pvalmat(fits, regressors = term)
cf <- coefmat(fits, regressors = term)
cat("Genes for which the model with the extra term was selected:", sum(!is.na(pv)), "of", nrow(x), "\\n")
out <- data.frame(gene = rownames(x), change = round(as.numeric(cf), 5), pValue = as.numeric(pv),
                  check.names = FALSE)
out$fdr <- p.adjust(out$pValue, "BH")
out <- out[order(out$pValue), ]
write.table(out, outPath, sep = "\\t", row.names = FALSE, quote = FALSE)
cat("Genes with a change inside", first, "under an FDR of 5 %:", sum(out$fdr < 0.05, na.rm = TRUE), "\\n")
print(head(out, 6), row.names = FALSE)
` },
    license: "Artistic-2.0",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/PSEA.html",
    citation: "Kuhn A., Thu D., Waldvogel H.J., Faull R.L.M. and Luthi-Carter R. (2011) Population-specific expression analysis (PSEA) reveals molecular changes in diseased brain. Nature Methods 8(11):945-947.",
    popularity: 207,
  },
  {
    id: "fourcseq",
    name: "FourCSeq",
    dataTypes: ["DNA"],
    category: "Peak calling",
    summary: "Finds the fragments that touch the viewpoint of a 4C experiment more in one group than the other.",
    description:
      "A 4C experiment asks what a chosen place of the genome touches, and its reads pile up at the ends of the restriction fragments, thickest near the viewpoint and thinning with distance. FourCSeq digests the reference in silico, counts the reads of every fragment, fits that fall-off with distance as the expected signal, and reads what stands above it; the comparison between two groups is then done on those counts with the model of DESeq2. Give the aligned reads of the samples, the reference genome, the primer that reads out of the viewpoint and the two restriction sites. Note that Bioconductor retired this package after release 3.12, while Bioconda still ships it.",
    inputs: ["bam"],
    outputs: ["tsv"],
    comparesSamples: true,
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-fourcseq",
      docker: "docker pull quay.io/biocontainers/bioconductor-fourcseq:<tag>",
      source: "https://bioconductor.org/packages/3.12/bioc/html/FourCSeq.html",
    },
    settings: [{ setting: VIEWPOINT_PRIMER, text: "{value}" }, { setting: FIRST_CUTTER, text: "{value}" }, { setting: SECOND_CUTTER, text: "{value}" }],
    command:
      "Rscript fourcseq_run.R {in} {ref} {set.viewpointPrimer} {set.firstCutter} {set.secondCutter} {out}",
    script: { name: "fourcseq_run.R", code: `
# Finds, in a 4C experiment, the fragments that touch the viewpoint more in one group than the other.
# Usage: fourcseq_run.R samples.tsv genome.fa primer cutter1 cutter2 out
suppressMessages({library(FourCSeq); library(SummarizedExperiment); library(S4Vectors)})
a <- commandArgs(trailingOnly = TRUE)
sheetPath <- a[1]; genomePath <- a[2]; primer <- toupper(trimws(a[3])); cutter <- toupper(trimws(a[4])); cutter2 <- toupper(trimws(a[5])); outPath <- a[6]
if (!file.exists(genomePath)) stop("The genome is needed, as a FASTA file.")
if (!grepl("^[ACGT]{10,}$", primer)) stop("The primer of the viewpoint is needed, at least ten bases of A, C, G and T.")
if (!grepl("^[ACGT]{4,}$", cutter)) stop("The sequence the first enzyme cuts is needed, such as GATC.")
if (!grepl("^[ACGT]{4,}$", cutter2)) stop("The sequence the second enzyme cuts is needed, such as CATG.")
sheet <- read.delim(sheetPath, check.names = FALSE)
names(sheet)[1:2] <- c("sample", "condition")
if (!"file" %in% colnames(sheet)) stop("The sheet needs the file of each sample.")
if (length(unique(sheet$condition)) != 2) stop("Two conditions are needed, no more.")
sheet <- sheet[file.exists(sheet$file), ]
if (nrow(sheet) < 4) stop("At least four samples with their aligned reads are needed.")
cat("Samples:", nrow(sheet), " conditions:", paste(unique(sheet$condition), collapse = ", "), "\\n")

work <- file.path(getwd(), "fourc_work"); dir.create(work, showWarnings = FALSE)
primerFile <- file.path(work, "primer.fa")
writeLines(c(">viewpoint", primer), primerFile)
bamDir <- file.path(work, "bam"); dir.create(bamDir, showWarnings = FALSE)
for (i in seq_len(nrow(sheet))) {
  file.copy(sheet$file[i], file.path(bamDir, paste0(sheet$sample[i], ".bam")), overwrite = TRUE)
  idx <- paste0(sheet$file[i], ".bai")
  if (file.exists(idx)) file.copy(idx, file.path(bamDir, paste0(sheet$sample[i], ".bam.bai")), overwrite = TRUE)
}
meta <- list(projectPath = work, fragmentDir = "fragments",
             referenceGenomeFile = normalizePath(genomePath),
             reSequence1 = cutter, reSequence2 = cutter2,
             primerFile = primerFile, bamFilePath = bamDir)
cd <- DataFrame(viewpoint = "viewpoint",
                condition = factor(sheet$condition, levels = unique(sheet$condition)),
                replicate = ave(seq_len(nrow(sheet)), sheet$condition, FUN = seq_along),
                bamFile = paste0(sheet$sample, ".bam"),
                sequencingPrimer = "first")
fc <- FourC(cd, meta)
fc <- addFragments(fc)
cat("Fragments of the digestion:", length(rowRanges(fc)), "\\n")
findViewpointFragments(fc)
fc <- addViewpointFrags(fc)
fc <- countFragmentOverlaps(fc, trim = 4, minMapq = 0)
fc <- combineFragEnds(fc)
total <- colSums(assay(fc, "counts"))
cat("Reads counted per sample:", paste(paste0(names(total), "=", total), collapse = ", "), "\\n")
fc <- smoothCounts(fc)
# the z-scores have to be computed first: they are what the comparison is normalised on
fcz <- getZScores(fc, minCount = 10)
cat("Fragments kept for the comparison:", length(rowRanges(fcz)), "\\n")
ref <- levels(colData(fcz)$condition)[1]
fcd <- getDifferences(fcz, referenceCondition = ref)
res <- getAllResults(fcd)
if (is.null(res) || !length(res)) stop("The tool returned no comparison between the conditions.")
gr <- rowRanges(fcd)
cols <- colnames(res)
tab <- data.frame(chromosome = as.character(seqnames(gr)), start = start(gr), end = end(gr),
                  as.data.frame(res), check.names = FALSE)
pcol <- grep("padj", colnames(tab), value = TRUE)[1]
if (!is.na(pcol)) tab <- tab[order(tab[[pcol]]), ]
write.table(tab, outPath, sep = "\\t", row.names = FALSE, quote = FALSE)
cat("Fragments compared:", nrow(tab), " columns:", paste(head(cols, 8), collapse = ", "), "\\n")
if (!is.na(pcol)) cat("Fragments under an adjusted p of 0.05:", sum(tab[[pcol]] < 0.05, na.rm = TRUE), "\\n")
print(head(tab[, c("chromosome", "start", "end", head(cols, 4))], 6), row.names = FALSE)
` },
    license: "GPL (>= 3)",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/FourCSeq.html",
    citation: "Klein F.A., Pakozdi T., Anders S., Ghavi-Helm Y., Furlong E.E.M. and Huber W. (2015) FourCSeq: analysis of 4C sequencing data. Bioinformatics 31(19):3085-3091.",
    popularity: 52,
  },
  {
    id: "scenic",
    name: "SCENIC",
    dataTypes: ["RNA"],
    category: "Single cell",
    summary: "Builds the network between transcription factors and their targets from single-cell expression.",
    description:
      "A regulator and the genes it drives move together from cell to cell, and single-cell data holds thousands of cells to read that from. SCENIC learns, for every gene, how well the expression of each transcription factor predicts it, by growing a forest of regression trees, and reports every factor-target pair with the weight the forest gave it. The pairs are ranked, not tested, so the answer is read from the top of the list: the strongest links are the ones to keep. This step runs that first stage, which needs nothing but the matrix and a list of factors; the motif enrichment of the later stages needs the ranking databases of the method, which are not public. Give one cell per line and one gene per column.",
    inputs: ["expression-matrix", "csv", "tsv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "List of transcription factors", formats: ["tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda pyscenic python=3.10",
      docker: "docker pull quay.io/biocontainers/pyscenic:<tag>",
      source: "https://github.com/aertslab/pySCENIC",
    },
    settings: [{ setting: NETWORK_METHOD, text: "{value}" }],
    command:
      "bash scenic_grn.sh {in} {ref} {set.networkMethod} {out}",
    script: { name: "scenic_grn.sh", code: `
#!/bin/bash
# Infers a regulatory network from a matrix of expression and a list of transcription factors.
# Usage: scenic_grn.sh <expression.csv> <transcription-factors.txt> <method> <output.tsv>
set -euo pipefail
EXPR="$1"; TFS="$2"; METHOD="$3"; OUT="$4"

# The matrix has one cell per line and one gene per column, the first column holding the name of the cell.
# A tab separated table is accepted as well and turned into the comma separated form the tool reads.
python3 - "$EXPR" expression_for_scenic.csv <<'PY'
import csv, sys
raw = open(sys.argv[1], newline="").read()
sep = "\\t" if raw.split("\\n")[0].count("\\t") > raw.split("\\n")[0].count(",") else ","
rows = [r for r in csv.reader(raw.splitlines(), delimiter=sep) if r and any(c.strip() for c in r)]
if len(rows) < 3 or len(rows[0]) < 3:
    sys.exit("The matrix needs at least two cells and two genes.")
csv.writer(open(sys.argv[2], "w")).writerows(rows)
print("cells:", len(rows) - 1, "genes:", len(rows[0]) - 1)
PY

# pyscenic grn goes through a dask scheduler that the version of arboreto shipped here no longer answers,
# so the multiprocessing entry point of the same package is used; it computes the very same network.
arboreto_with_multiprocessing.py expression_for_scenic.csv "$TFS" \\
  -m "$METHOD" --num_workers 4 --seed 777 -o adjacencies.tsv

python3 - adjacencies.tsv "$OUT" <<'PY'
import csv, sys
rows = list(csv.DictReader(open(sys.argv[1]), delimiter="\\t"))
rows.sort(key=lambda r: -float(r["importance"]))
with open(sys.argv[2], "w") as f:
    f.write("regulator\\ttarget\\timportance\\n")
    for r in rows:
        f.write("%s\\t%s\\t%s\\n" % (r["TF"], r["target"], r["importance"]))
print("links written:", len(rows))
PY
` },
    license: "GPL-3.0-or-later",
    language: "Python",
    homepage: "https://scenic.aertslab.org/",
    citation: "Aibar S., Gonzalez-Blas C.B., Moerman T., Huynh-Thu V.A., Imrichova H., Hulselmans G., Rambow F., Marine J.C., Geurts P., Aerts J., van den Oord J., Atak Z.K., Wouters J. and Aerts S. (2017) SCENIC: single-cell regulatory network inference and clustering. Nature Methods 14(11):1083-1086.",
    popularity: 6251,
  },
  {
    id: "profia",
    name: "proFIA",
    dataTypes: ["Proteins"],
    category: "Peak calling",
    summary: "Finds the compounds of a flow injection run and measures each one in every sample.",
    description:
      "Flow injection sends the sample straight into the spectrometer without a column, which is what makes a metabolomics run of a minute possible, and a run lasts a minute and every compound arrives at once, in one band that rises and falls as the injection passes. There is no retention time to separate anything, which is why the usual peak pickers find nothing: proFIA models the shape of the injection itself, keeps the ions whose signal follows that shape, and separates them from the solvent, which is present in every scan instead. Each compound then gets an area per sample and, with it, the ratio between its signal and the solvent. Give one sheet with the group of each run; the files are read from it.",
    inputs: ["mzml", "mzxml"],
    outputs: ["tsv"],
    comparesSamples: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-profia",
      docker: "docker pull quay.io/biocontainers/bioconductor-profia:<tag>",
      source: "https://bioconductor.org/packages/proFIA",
    },
    settings: [{ setting: MASS_TOLERANCE_PPM, text: "{value}" }],
    command:
      "Rscript profia_run.R {in} {set.massTolerancePpm} {out}",
    script: { name: "profia_run.R", code: `
# Finds the compounds of a flow injection run and measures each one in every sample.
# Usage: Rscript profia_run.R <samples.tsv> <ppm> <output.tsv>
suppressMessages(library(proFIA))
args <- commandArgs(trailingOnly = TRUE)
sheet <- args[1]; ppm <- as.numeric(args[2]); out <- args[3]

ss <- read.table(sheet, header = TRUE, sep = "\\t", stringsAsFactors = FALSE)
colnames(ss)[1:3] <- c("sample", "condition", "file")
# proFIAset reads a folder with one subfolder per group, so the files are placed that way.
root <- file.path(getwd(), "profia_input")
unlink(root, recursive = TRUE); dir.create(root)
for (i in seq_len(nrow(ss))) {
  dir.create(file.path(root, ss$condition[i]), showWarnings = FALSE)
  ext <- sub(".*\\\\.", "", basename(ss$file[i]))
  file.copy(normalizePath(ss$file[i]), file.path(root, ss$condition[i],
            paste0(ss$sample[i], ".", ext)))
}

# analyzeAcquisitionFIA ends with a plot that calls a version of ropls which no longer takes its arguments,
# so the three steps are run one after the other here.
ps <- proFIAset(root, ppm = ppm, parallel = FALSE, noiseEstimation = TRUE)
ps <- group.FIA(ps, ppmGroup = ppm / 2, fracGroup = 0.5, dmzGroup = 5e-4)
ps <- makeDataMatrix(ps, maxo = FALSE)
# The missing value imputation of the package counts the samples of each file instead of each group,
# so it stops on any experiment; the zeros are left as they are.
tab <- exportPeakTable(ps, mval = "zero")
write.table(tab, out, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("compounds:", nrow(tab), "samples:", nrow(ss), "\\n")
` },
    license: "CeCILL",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/proFIA.html",
    citation: "Delabriere A., Hohenester U.M., Colsch B., Junot C., Fenaille F. and Thevenot E.A. (2017) proFIA: a data preprocessing workflow for flow injection analysis coupled to high-resolution mass spectrometry. Bioinformatics 33(23):3767-3775.",
    popularity: 2315,
  },
  {
    id: "kmerfinder",
    name: "KmerFinder",
    dataTypes: ["Metagenomics", "DNA"],
    category: "Taxonomic classification",
    summary: "Says which of the given reference genomes a set of reads comes from.",
    description:
      "To name the species of an isolate, KmerFinder does not align anything: it counts how many of the sample's k-mers are found in each reference genome and scores the references by that count against what chance would give. It is fast enough to answer on raw reads, before any assembly, and it tells two close relatives apart as long as both are among the references. The public database of the method is not open, so this step builds its own from the references you give: the answer can only name a genome that is in that file, and a sample from a species you did not include will be reported as its nearest relative.",
    inputs: ["fastq", "fasta"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference genomes", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda kmerfinder kma",
      docker: "docker pull quay.io/biocontainers/kmerfinder:<tag>",
      source: "https://bitbucket.org/genomicepidemiology/kmerfinder",
    },
    settings: [{ setting: KMER, text: "{value}" }],
    command:
      "bash kmerfinder_run.sh {in} {ref} {set.kmer} {out}",
    script: { name: "kmerfinder_run.sh", code: `
#!/bin/bash
# Finds which of the given reference genomes the reads come from.
# Usage: kmerfinder_run.sh <reads.fastq|reads.fasta> <references.fasta> <kmer> <output.tsv>
set -euo pipefail
READS="$1"; REFS="$2"; K="$3"; OUT="$4"
mkdir -p kmerfinder_db
# The official database is not public, so the database is built here from the references given.
# Each reference must be one entry of the FASTA: its name is what the answer reports.
kma_index -i "$REFS" -o kmerfinder_db/db -k "$K" -Sparse -
# kmerfinder.py calls kma by sticking its name onto the path given, so the path has to end with a slash.
KMA_DIR="$(dirname "$(command -v kma)")/"
kmerfinder.py -i "$READS" -o kmerfinder_out -db kmerfinder_db/db -kp "$KMA_DIR"
# Without a taxonomy file the answer is written to results.spa.
if [ -s kmerfinder_out/results.spa ]; then
  cp kmerfinder_out/results.spa "$OUT"
elif [ -s kmerfinder_out/results.txt ]; then
  cp kmerfinder_out/results.txt "$OUT"
else
  echo "KmerFinder matched none of the references: check that the reads and the references are of the same kind." >&2
  exit 1
fi
head -3 "$OUT"
` },
    license: "APACHE-2.0",
    language: "Python",
    homepage: "http://cge.cbs.dtu.dk/services/KmerFinder-1.2/",
    citation: "Larsen M.V., Cosentino S., Lukjancenko O., Saputra D., Rasmussen S., Hasman H., Sicheritz-Ponten T., Aarestrup F.M., Ussery D.W. and Lund O. (2014) Benchmarking of methods for genomic taxonomy. Journal of Clinical Microbiology 52(5):1529-1539.",
    popularity: 369,
  },
  {
    id: "demuxlet",
    name: "demuxlet",
    dataTypes: ["RNA"],
    category: "Single cell",
    summary: "Tells which individual each cell of a pooled run comes from, and which droplets hold two.",
    description:
      "Pooling several people in one single-cell run costs less and removes the batch between them, but the cells come back mixed. demuxlet reads, for every cell, the bases its reads carry at the positions where the pooled people differ, and compares them with the genotypes of each person: the cell goes to the individual its alleles fit, and a droplet whose alleles fit a mixture of two is reported as a doublet. It needs no extra experiment, only a VCF of the people in the pool. Give the alignments with the cell barcode in the CB tag and the molecule in UB, as the common pipelines write them.",
    inputs: ["bam", "sam", "cram"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Genotypes of the pooled individuals", formats: ["vcf", "bcf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda demuxlet",
      docker: "docker pull quay.io/biocontainers/demuxlet:<tag>",
      source: "https://github.com/statgen/demuxlet",
    },
    settings: [{ setting: GENOTYPE_FIELD, text: "{value}" }],
    command:
      "bash demuxlet_run.sh {in} {ref} {set.genotypeField} {out}",
    script: { name: "demuxlet_run.sh", code: `
#!/bin/bash
# Tells which individual each cell of a pooled single-cell run comes from, and which cells are doublets.
# Usage: demuxlet_run.sh <alignments.bam> <genotypes.vcf> <field> <output.tsv>
set -euo pipefail
BAM="$1"; VCF="$2"; FIELD="$3"; OUT="$4"
[ -f "$BAM.bai" ] || samtools index "$BAM"
V="$VCF"
case "$VCF" in
  *.gz) ;;
  *) bgzip -c "$VCF" > genotypes.vcf.gz; V=genotypes.vcf.gz ;;
esac
[ -f "$V.tbi" ] || tabix -f -p vcf "$V"
# The barcode of each cell is read from the CB tag and the molecule from UB, as 10x writes them.
demuxlet --sam "$BAM" --vcf "$V" --field "$FIELD" --tag-group CB --tag-UMI UB --out demuxlet_out
cp demuxlet_out.best "$OUT"
awk -F'\\t' 'NR > 1 { n++; if ($6 ~ /^SNG/) s++; else if ($6 ~ /^DBL/) d++ }
  END { print "cells: " n ", assigned to one individual: " s ", doublets: " d }' "$OUT"
` },
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "https://github.com/statgen/demuxlet",
    citation: "Kang H.M., Subramaniam M., Targ S., Nguyen M., Maliskova L., McCarthy E., Wan E., Wong S., Byrnes L., Lanata C.M., Gate R.E., Mostafavi S., Marson A., Zaitlen N., Criswell L.A. and Ye C.J. (2018) Multiplexed droplet single-cell RNA-sequencing using natural genetic variation. Nature Biotechnology 36(1):89-94.",
    popularity: 199,
  },
  {
    id: "ngsutils",
    name: "NGSUtils",
    dataTypes: ["DNA", "RNA"],
    category: "Quality control",
    summary: "Reports the plain statistics of an alignment: reads, flags, fragment length and references.",
    description:
      "Before anything is concluded from an alignment it is worth knowing what is in it: how many reads it holds, how many of them mapped, how the flags are spread, how long the fragments were, and how the reads fell on the references. NGSUtils reads the file once and reports all of that. The numbers answer the questions a surprising result raises first, such as a library that was sequenced too shallowly, a pairing that went wrong, or a contig that took most of the reads. Only the first fragment of each pair is counted unless you ask for every fragment, so the numbers read as fragments rather than reads.",
    inputs: ["bam"],
    outputs: ["tsv"],
    reportOnly: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda ngsutils",
      docker: "docker pull quay.io/biocontainers/ngsutils:<tag>",
      source: "https://github.com/ngsutils/ngsutils",
    },
    settings: [{ setting: FRAGMENTS_COUNTED, text: "{value}" }],
    command:
      "bash ngsutils_stats.sh {in} {set.fragmentsCounted} {out}",
    script: { name: "ngsutils_stats.sh", code: `
#!/bin/bash
# Reports the simple statistics of an alignment file: reads, flags, fragment length and references.
# Usage: ngsutils_stats.sh <alignments.bam> <fragments> <output.txt>
set -euo pipefail
BAM="$1"; FRAGMENTS="$2"; OUT="$3"
[ -f "$BAM.bai" ] || samtools index "$BAM"
# bamutils is written for python 2, which its own environment provides; it must come first in the path.
export PATH="$(dirname "$(command -v bamutils)"):$PATH"
if [ "$FRAGMENTS" = "all" ]; then
  bamutils stats -all "$BAM" > "$OUT"
else
  # Without -all only the first fragment of each pair is counted, so a pair counts once.
  bamutils stats "$BAM" > "$OUT"
fi
head -6 "$OUT"
` },
    license: "BSD-3-Clause",
    language: "Python",
    homepage: "http://ngsutils.org",
    citation: "Breese M.R. and Liu Y. (2013) NGSUtils: a software suite for analyzing and manipulating next-generation sequencing datasets. Bioinformatics 29(4):494-496.",
    popularity: 126,
  },
  {
    id: "mhcflurry",
    name: "MHCflurry",
    dataTypes: ["Proteins"],
    category: "Protein feature prediction",
    summary: "Predicts how strongly each peptide binds the MHC class I allele given beside it.",
    description:
      "Which peptides of a protein a given person can present is the first question of any vaccine or neoantigen study, and measuring it is slow. MHCflurry predicts the binding affinity of a peptide to a class I allele with neural networks trained on the measurements and the mass spectrometry of the public databases, and adds two scores on top: how likely the peptide is to be cut out of its protein and processed, and how likely it is to be presented, which joins the two. The answer is an affinity in nanomoles and a percentile against random peptides of the same allele, which is what makes a peptide comparable between alleles. The trained models are downloaded once from the project's own release.",
    inputs: ["csv"],
    outputs: ["csv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda mhcflurry",
      docker: "docker pull quay.io/biocontainers/mhcflurry:<tag>",
      source: "https://github.com/openvax/mhcflurry",
    },
    command:
      "bash mhcflurry_run.sh {in} {out}",
    script: { name: "mhcflurry_run.sh", code: `
#!/bin/bash
# Predicts how strongly each peptide binds the MHC class I allele given beside it.
# Usage: mhcflurry_run.sh <peptides.csv> <output.csv>
set -euo pipefail
IN="$1"; OUT="$2"
# The trained models are downloaded once and kept beside the results.
export MHCFLURRY_DATA_DIR="\${MHCFLURRY_DATA_DIR:-$PWD/mhcflurry_models}"
if [ ! -d "$MHCFLURRY_DATA_DIR" ]; then
  mkdir -p "$MHCFLURRY_DATA_DIR"
  mhcflurry-downloads fetch models_class1_presentation
fi
# The table needs a peptide column and an allele column; the names of the columns are read from the header.
mhcflurry-predict "$IN" --out "$OUT"
python3 - "$OUT" <<'PY'
import csv, sys
rows = list(csv.DictReader(open(sys.argv[1])))
rows.sort(key=lambda r: float(r["mhcflurry_affinity"]))
print("peptides:", len(rows))
for r in rows[:5]:
    print("  %s %s %.1f nM" % (r["peptide"], r["allele"], float(r["mhcflurry_affinity"])))
PY
` },
    license: "Apache-2.0",
    language: "Python",
    homepage: "https://github.com/openvax/mhcflurry",
    citation: "O'Donnell T.J., Rubinsteyn A., Bonsack M., Riemer A.B., Laserson U. and Hammerbacher J. (2018) MHCflurry: open-source class I MHC binding affinity prediction. Cell Systems 7(1):129-132.",
    popularity: 126,
  },
  {
    id: "revoluzer",
    name: "revoluzer",
    dataTypes: ["DNA"],
    category: "Comparative genomics",
    summary: "Measures how far gene orders are from each other and names the events between them.",
    description:
      "Mitochondrial and bacterial genomes carry the same few dozen genes in an order that changes between species, and that order is a character of its own: it rarely goes back, so it says something a sequence alignment does not. revoluzer compares gene orders rather than sequences. It gives a distance between every pair of genomes, counted as broken neighbours, as shared blocks, or as the number of events a scenario needs, and CREx names those events between the first genome and the others: an inversion, a transposition, an inverse transposition, or a duplication followed by random losses. Every genome of the file has to list the same genes.",
    inputs: ["gene-order"],
    outputs: ["distance-matrix"],
    install: {
      conda: "conda install -c conda-forge -c bioconda revoluzer",
      docker: "docker pull quay.io/biocontainers/revoluzer:<tag>",
      source: "https://gitlab.com/Bernt/revoluzer",
    },
    settings: [{ setting: REARRANGEMENT_DISTANCE, text: "{value}" }],
    command:
      "bash revoluzer_dist.sh {in} {set.rearrangementDistance} {out}",
    script: { name: "revoluzer_dist.sh", code: `
#!/bin/bash
# Measures how far gene orders are from each other and names the events between the first two.
# Usage: revoluzer_dist.sh <gene-orders.txt> <distance> <output.tsv>
set -euo pipefail
IN="$1"; DIST="$2"; OUT="$3"
# The file holds one genome per entry: a line ">name" then the gene order, signed numbers or names
# separated by spaces. Every genome must list the same genes.
case "$DIST" in
  breakpoints) ARGS="-b" ;;
  common)      ARGS="-i -m" ;;
  crex)        ARGS="--crex" ;;
  *) echo "Unknown distance: $DIST" >&2; exit 1 ;;
esac
distmat -f "$IN" --lindir $ARGS --header > distances.txt
# The matrix cuts the names to ten letters, so they are written again from the input file.
python3 - "$IN" distances.txt "$OUT" <<'PY'
import sys
names = [l[1:].strip() for l in open(sys.argv[1]) if l.startswith(">")]
rows = [l.rstrip("\\n") for l in open(sys.argv[2]) if l.strip()]
body = [r for r in rows[1:] if not r.startswith("\\t")]
with open(sys.argv[3], "w") as f:
    f.write("genome\\t" + "\\t".join(names) + "\\n")
    for name, r in zip(names, body):
        f.write(name + "\\t" + "\\t".join(r.split()[1:]) + "\\n")
print("genomes:", len(names))
PY
# CREx names the rearrangements between the first genome and each of the others. It reads two genomes at a
# time: given more, it tries to build one scenario for all of them and stops. A pair it cannot explain with
# an inversion, a transposition or an inverse transposition is reported as such.
python3 - "$IN" "$OUT.events.txt" <<'EVENTS'
import subprocess, sys
lines = [l.strip() for l in open(sys.argv[1]) if l.strip()]
g, i = [], 0
while i < len(lines) - 1:
    if lines[i].startswith(">"):
        g.append((lines[i][1:].strip(), lines[i + 1]))
        i += 2
    else:
        i += 1
with open(sys.argv[2], "w") as out:
    out.write("genome\\tcompared with\\tevents\\tbroken neighbours\\n")
    for name, order in g[1:]:
        open("crex_pair.txt", "w").write(">%s\\n%s\\n>%s\\n%s\\n" % (g[0][0], g[0][1], name, order))
        r = subprocess.run(["crex", "-f", "crex_pair.txt", "-l"], capture_output=True, text=True)
        line = r.stdout.strip().split("\\n")[0] if r.stdout.strip() else ""
        if line.count("\\t") >= 3:
            out.write(line + "\\n")
        else:
            out.write("%s\\t%s\\tnot explained by one event\\t\\n" % (g[0][0], name))
    print("pairs named:", len(g) - 1)
EVENTS
head -5 "$OUT.events.txt"
` },
    license: "GPL-3.0-or-later",
    language: "C++",
    homepage: "https://gitlab.com/Bernt/revoluzer/",
    citation: "Bernt M., Merkle D., Ramsch K., Fritzsch G., Perseke M., Bernhard D., Schlegel M., Stadler P.F. and Middendorf M. (2007) CREx: inferring genomic rearrangements based on common intervals. Bioinformatics 23(21):2957-2958.",
    popularity: 272,
  },
  {
    id: "graphprot",
    name: "GraphProt",
    dataTypes: ["RNA", "Proteins"],
    category: "Motif discovery",
    summary: "Learns what an RNA-binding protein prefers and measures the model by cross-validation.",
    description:
      "A CLIP experiment gives the places where a protein sat on RNA, but not what it recognised there. GraphProt turns each site into a graph that holds the sequence and, if asked, the structure folded around it, and trains a classifier to tell those sites from a background. What the model is worth is read from a cross-validation: the sites it scores were never used to train it, so the area under the curve says how well the preference generalises rather than how well it was memorised. The background decides what the model learns, so it has to match the sites in length and in base composition; shuffled copies of the sites are the usual choice.",
    inputs: ["fasta"],
    outputs: ["tsv"],
    reportOnly: true,
    extraInputs: [{ label: "Background sequences", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda graphprot",
      docker: "docker pull quay.io/biocontainers/graphprot:<tag>",
      source: "https://github.com/dmaticzka/GraphProt",
    },
    settings: [{ setting: BINDING_MODEL, text: "{value}" }],
    command:
      "bash graphprot_cv.sh {in} {ref} {set.bindingModel} {out}",
    script: { name: "graphprot_cv.sh", code: `
#!/bin/bash
# Learns what an RNA-binding protein prefers and measures the model by cross-validation.
# Usage: graphprot_cv.sh <bound-sites.fasta> <background.fasta> <model> <output.txt>
set -euo pipefail
SITES="$1"; BACKGROUND="$2"; MODEL="$3"; OUT="$4"
# GraphProt reads the path of its own helper scripts from CONDA_PREFIX, which has to be set by hand.
if [ -z "\${CONDA_PREFIX:-}" ]; then
  export CONDA_PREFIX="$(dirname "$(dirname "$(command -v GraphProt.pl)")")"
fi
EXTRA=""
[ "$MODEL" = "sequence" ] && EXTRA="-onlyseq"
# Ten-fold cross-validation: the model never scores a sequence it was trained on.
GraphProt.pl -mode classification -action cv -fasta "$SITES" -negfasta "$BACKGROUND" \\
  $EXTRA -prefix graphprot > graphprot.log 2>&1
{
  echo -e "measure\\tvalue"
  awk '{ print $1 "\\t" $2 }' graphprot.cv_results
} > "$OUT"
cat "$OUT"
` },
    license: "MIT",
    language: "Perl",
    homepage: "http://www.bioinf.uni-freiburg.de/Software/GraphProt/",
    citation: "Maticzka D., Lange S.J., Costa F. and Backofen R. (2014) GraphProt: modeling binding preferences of RNA-binding proteins. Genome Biology 15(1):R17.",
    popularity: 123,
  },
  {
    id: "clonotyper",
    name: "clonotypeR",
    dataTypes: ["RNA", "Proteins"],
    category: "Quantification",
    summary: "Counts the clonotypes of every library and how many each pair of libraries shares.",
    description:
      "A repertoire of T cell receptors is a long list of V-CDR3-J combinations, and the questions asked of it are plain: how many different clonotypes does a library hold, how often does each one come back, and which ones are found in more than one library. clonotypeR answers those from a table of reads whose segments have already been assigned, dropping the reads whose CDR3 is out of frame or carries a stop, since those cannot be a real receptor. It then counts each clonotype per library and the clonotypes every pair of libraries shares, which is what shows whether two samples of the same person, or two people, carry the same clones.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-clonotyper",
      docker: "docker pull quay.io/biocontainers/bioconductor-clonotyper:<tag>",
      source: "https://bioconductor.org/packages/clonotypeR",
    },
    settings: [{ setting: MIN_ALIGNMENT_SCORE, text: "{value}" }],
    command:
      "Rscript clonotyper_run.R {in} {set.minAlignmentScore} {out}",
    script: { name: "clonotyper_run.R", code: `
# Counts the clonotypes of every library and how many each pair of libraries shares.
# Usage: Rscript clonotyper_run.R <clonotypes.tsv> <min score> <output.tsv>
suppressMessages(library(clonotypeR))
args <- commandArgs(trailingOnly = TRUE)
infile <- args[1]; minscore <- as.numeric(args[2]); out <- args[3]

# The file holds one line per read, with the library in the first column, then V, J, the alignment score,
# the mapping quality, the name of the read, its DNA, its qualities and the peptide of the CDR3.
d <- read_clonotypes(infile)
cat("reads:", nrow(d), "libraries:", paste(levels(d$lib), collapse = ", "), "\\n")

# Unproductive and ambiguous reads are dropped, as the package does by default.
tab <- clonotype_table(levels(d$lib), data = d, minscore = minscore)
cat("clonotypes:", nrow(tab), "\\n")

# common_clonotypes wants the table, not the reads: given the reads it takes the columns for libraries.
shared <- common_clonotypes(data = tab)

write.table(data.frame(clonotype = rownames(tab), tab, check.names = FALSE),
            out, sep = "\\t", quote = FALSE, row.names = FALSE)
write.table(data.frame(library = rownames(shared), shared, check.names = FALSE),
            paste0(out, ".shared.tsv"), sep = "\\t", quote = FALSE, row.names = FALSE)
cat("-- clonotypes shared by each pair of libraries\\n")
print(shared)
` },
    license: "CC0-1.0",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/clonotypeR.html",
    citation: "Plessy C., Mariotti-Ferrandiz E., Manabe R. and Hori S. (2015) clonotypeR: high throughput analysis of T cell antigen receptor sequences. bioRxiv 028696.",
    popularity: 64,
  },
  {
    id: "ribotaper",
    name: "RiboTaper",
    dataTypes: ["RNA"],
    category: "Gene finding",
    summary: "Calls the translated reading frames from the three base periodicity of ribosome footprints.",
    description:
      "A ribosome moves three bases at a time, so its footprints pile up on one base out of three of the frame it reads. RiboTaper looks for that periodicity, region by region, with a multitaper test that asks whether the three base signal stands above the noise of the same region, and calls a reading frame translated when it does. Because the test is on the shape of the signal and not on its size, a well read region that is not translated is rejected, which a count alone cannot do. The lengths of the footprints to keep and the offset of the P site have to be read off the metaplots first. Give a sheet with the footprints on the first line and the RNA-seq of the same sample on the second.",
    inputs: ["bam"],
    outputs: ["tsv"],
    comparesSamples: true,
    ungrouped: true,
    extraInputs: [{ label: "Genome sequence", formats: ["fasta"] }, { label: "Annotation", formats: ["gtf"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda ribotaper",
      docker: "docker pull quay.io/biocontainers/ribotaper:<tag>",
      source: "https://ohlerlab.mdc-berlin.de/software/RiboTaper_126/",
    },
    settings: [{ setting: FOOTPRINT_LENGTHS, text: "{value}" }, { setting: PSITE_OFFSETS, text: "{value}" }],
    command:
      "bash ribotaper_run.sh {in} {ref} {annot} {set.footprintLengths} {set.psiteOffsets} {out}",
    script: { name: "ribotaper_run.sh", code: `
#!/bin/bash
# Calls the translated open reading frames from the three base periodicity of ribosome footprints.
# Usage: ribotaper_run.sh <samples.tsv> <genome.fasta> <annotation.gtf> <lengths> <offsets> <output.tsv>
set -euo pipefail
SHEET="$1"; GENOME="$2"; GTF="$3"; LENGTHS="$4"; OFFSETS="$5"; OUT="$6"
# RiboTaper needs two alignments at once, and a step carries one: they are taken from the sample sheet.
# The FIRST line is the ribosome footprints, the SECOND the RNA-seq of the same sample.
RIBO=$(awk -F'\\t' 'NR > 1 && $1 != "" { print $3; exit }' "$SHEET")
RNA=$(awk -F'\\t' 'NR > 1 && $1 != "" { n++; if (n == 2) { print $3; exit } }' "$SHEET")
if [ -z "$RIBO" ] || [ -z "$RNA" ]; then
  echo "The sheet needs two lines: the footprints first, then the RNA-seq." >&2; exit 1
fi
RIBO=$(cd "$(dirname "$RIBO")" && pwd)/$(basename "$RIBO")
RNA=$(cd "$(dirname "$RNA")" && pwd)/$(basename "$RNA")
echo "footprints: $RIBO"; echo "RNA-seq:    $RNA"
for B in "$RIBO" "$RNA"; do [ -f "$B.bai" ] || samtools index "$B"; done
cp "$GENOME" ribotaper_genome.fa && samtools faidx ribotaper_genome.fa
# The annotation has to be turned into the set of bed and sequence files the pipeline reads.
create_annotations_files.bash "$GTF" ribotaper_genome.fa false false ribotaper_annotation > annotation.log 2>&1
ANNOT=$(cd ribotaper_annotation && pwd)
mkdir -p ribotaper_run && cd ribotaper_run
# The pipeline writes its tables, then stops in its own quality plot when every frame agrees with the
# annotation, because the plot expects two cases; the tables are already written when that happens.
Ribotaper.sh "$RIBO" "$RNA" "$ANNOT" "$LENGTHS" "$OFFSETS" 4 > ribotaper.log 2>&1 || \\
  grep -q "same_as_annot" ribotaper.log || { tail -20 ribotaper.log >&2; exit 1; }
L=$(dirname "$(command -v Ribotaper.sh)")/../libexec
# The ORF finding reads the annotation from the path given, from inside its own folders, so it needs
# the full path; it is run here because the quality plot stopped the pipeline before it.
if [ ! -s orfs_found ]; then
  "$L"/CCDS_orf_finder.R "$ANNOT" 4 >> ribotaper.log 2>&1
fi
# The ORF finding on the transcripts without an annotated CDS stops when it finds none at all.
"$L"/NONCCDS_orf_finder.R "$ANNOT" 4 >> ribotaper.log 2>&1 || true
cd ..
BEST=ribotaper_run/ORFs_CCDS/max_P_sites/ORFs_sign_filtered_multi
if [ ! -s "$BEST" ]; then
  echo "No translated ORF passed the test: check the read lengths and the offsets against the metaplots." >&2
  exit 1
fi
cp "$BEST" "$OUT"
if [ -s ribotaper_run/orfs_found_nonccds ] && [ "$(wc -l < ribotaper_run/orfs_found_nonccds)" -gt 1 ]; then
  cp ribotaper_run/orfs_found_nonccds "$OUT.without_annotated_cds.tsv"
fi
awk -F'\\t' 'NR > 1 { n++ } END { print "translated ORFs: " n }' "$OUT"
` },
    license: "GPL",
    language: "R",
    homepage: "https://ohlerlab.mdc-berlin.de/software/RiboTaper_126/",
    citation: "Calviello L., Mukherjee N., Wyler E., Zauber H., Hirsekorn A., Selbach M., Landthaler M., Obermayer B. and Ohler U. (2016) Detecting actively translated open reading frames in ribosome profiling data. Nature Methods 13(2):165-170.",
    popularity: 287,
  },
  {
    id: "junctionseq",
    name: "JunctionSeq",
    dataTypes: ["RNA"],
    category: "Differential expression",
    summary: "Tests which exon or splice junction of a gene is used differently between two conditions.",
    description:
      "A gene can hold the same amount of RNA in two conditions and still be spliced differently, and that is what a count per gene cannot see. JunctionSeq counts every exon piece and every splice junction separately, then tests each of them against the rest of its own gene, so what is measured is the share of the gene a piece takes rather than how much of the gene there is. Novel junctions, the ones no annotation holds, are tested beside the known ones, which is where unexpected splicing turns up. The counts come from QoRTs, one file per sample, and the gene level answer is given beside the piece level one.",
    inputs: ["tsv"],
    outputs: ["tsv"],
    comparesSamples: true,
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-junctionseq",
      docker: "docker pull quay.io/biocontainers/bioconductor-junctionseq:<tag>",
      source: "https://github.com/hartleys/JunctionSeq",
    },
    settings: [{ setting: MAX_P, text: "{value}" }],
    command:
      "Rscript junctionseq_run.R {in} {set.maxP} {out}",
    script: { name: "junctionseq_run.R", code: `
# Tests which exon or splice junction of a gene is used differently between two conditions.
# Usage: Rscript junctionseq_run.R <samples.tsv> <FDR> <output.tsv>
suppressMessages(library(JunctionSeq))
args <- commandArgs(trailingOnly = TRUE)
sheet <- args[1]; fdr <- as.numeric(args[2]); out <- args[3]

ss <- read.table(sheet, header = TRUE, sep = "\\t", stringsAsFactors = FALSE)
colnames(ss)[1:3] <- c("sample", "condition", "file")
# The counts are the files QoRTs writes for JunctionSeq: one line per count bin,
# named GENE:E001 for an exon, GENE:J001 for a junction and GENE:A000 for the gene itself.
res <- runJunctionSeqAnalyses(sample.files = ss$file, sample.names = ss$sample,
         condition = factor(ss$condition, levels = unique(ss$condition)),
         flat.gff.file = NULL, analysis.type = "junctionsAndExons",
         nCores = 2, verbose = FALSE)
fd <- fData(res)
fd <- fd[order(fd$padjust), ]
write.table(fd, out, sep = "\\t", quote = FALSE, row.names = FALSE)
sig <- sum(!is.na(fd$padjust) & fd$padjust < fdr)
genes <- length(unique(fd$geneID[!is.na(fd$geneWisePadj) & fd$geneWisePadj < fdr]))
cat("count bins tested:", nrow(fd), "\\n")
cat("bins under the threshold:", sig, "in", genes, "genes\\n")
` },
    license: "GPL-3.0-or-later",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/JunctionSeq.html",
    citation: "Hartley S.W. and Mullikin J.C. (2016) Detection and visualization of differential splicing in RNA-Seq data with JunctionSeq. Nucleic Acids Research 44(15):e127.",
    popularity: 62,
  },
  {
    id: "dia-umpire",
    name: "DIA-Umpire",
    dataTypes: ["Proteins"],
    category: "Mass spectrometry",
    summary: "Turns a data independent run into pseudo MS/MS spectra, one per precursor it could group.",
    description:
      "In a data independent run the instrument fragments everything inside a wide window at once, so each spectrum holds the fragments of many peptides and no search engine can read it as it stands. DIA-Umpire untangles it without a library: it follows every precursor and every fragment as a curve over time and groups the fragments whose curve rises and falls with a precursor's, which gives one clean spectrum per peptide. Those pseudo spectra are ordinary MS/MS, so any engine can search them afterwards. Three files are written, from the grouping it trusts most to the one it trusts least, and they are joined here in that order.",
    inputs: ["mzxml"],
    outputs: ["mgf"],
    install: {
      conda: "conda install -c conda-forge -c bioconda dia_umpire",
      docker: "docker pull quay.io/biocontainers/dia_umpire:<tag>",
      source: "https://github.com/Nesvilab/DIA-Umpire",
    },
    settings: [{ setting: ISOLATION_WINDOW, text: "{value}" }, { setting: FRAGMENT_CORRELATION, text: "{value}" }],
    command:
      "bash diaumpire_se.sh {in} {set.isolationWindow} {set.fragmentCorrelation} {out}",
    script: { name: "diaumpire_se.sh", code: `
#!/bin/bash
# Turns a data independent run into pseudo MS/MS spectra, one per precursor it could group.
# Usage: diaumpire_se.sh <run.mzXML> <window size> <correlation> <output.mgf>
set -euo pipefail
IN="$1"; WINDOW="$2"; CORR="$3"; OUT="$4"
# The serialisation library of the program reaches inside the standard library, which a recent Java
# forbids unless these modules are opened.
export JAVA_TOOL_OPTIONS="--add-opens=java.base/java.lang=ALL-UNNAMED --add-opens=java.base/java.util=ALL-UNNAMED --add-opens=java.base/java.math=ALL-UNNAMED --add-opens=java.base/java.net=ALL-UNNAMED --add-opens=java.base/java.text=ALL-UNNAMED --add-opens=java.base/java.util.concurrent=ALL-UNNAMED --add-opens=java.base/java.lang.reflect=ALL-UNNAMED\${JAVA_TOOL_OPTIONS:+ $JAVA_TOOL_OPTIONS}"
cat > diaumpire_se.params <<PARAMS
Thread = 4
RPmax = 25
RFmax = 300
CorrThreshold = $CORR
DeltaApex = 0.6
RTOverlap = 0.3
AdjustFragIntensity = true
BoostComplementaryIon = true
ExportPrecursorPeak = false
ExportFragmentPeak = false
SE.MS1PPM = 30
SE.MS2PPM = 40
SE.SN = 2
SE.MS2SN = 2
SE.MinMSIntensity = 10
SE.MinMSMSIntensity = 10
SE.MaxCurveRTRange = 1
SE.Resolution = 17000
SE.StartCharge = 2
SE.EndCharge = 4
SE.MS2StartCharge = 1
SE.MS2EndCharge = 4
SE.NoMissedScan = 1
SE.MinFrag = 10
SE.EstimateBG = true
SE.MinNoPeakCluster = 2
SE.MaxNoPeakCluster = 4
SE.StartRT = 0
SE.EndRT = 9999
SE.MinMZ = 200
SE.MinPrecursorMass = 700
SE.MaxPrecursorMass = 5000
SE.IsoPattern = 0.3
SE.MassDefectFilter = true
SE.MassDefectOffset = 0.1
WindowType = SWATH
WindowSize = $WINDOW
==window setting begin

==window setting end
PARAMS
# The program writes beside the file it reads, so the run is copied into this folder.
cp "$IN" run_for_umpire.mzXML
dia_umpire_se -Xmx4g run_for_umpire.mzXML diaumpire_se.params
# Three files are written, from the most reliable grouping to the least; they are joined in that order.
: > "$OUT"
for q in 1 2 3; do
  F="run_for_umpire_Q$q.mgf"
  [ -s "$F" ] && cat "$F" >> "$OUT"
done
if [ ! -s "$OUT" ]; then
  echo "No pseudo spectrum was written: check that the windows match the file." >&2; exit 1
fi
grep -c "BEGIN IONS" "$OUT" | awk '{ print "pseudo spectra: " $1 }'
` },
    license: "Apache License, Version 2.0",
    language: "Java",
    homepage: "https://sourceforge.net/projects/diaumpire/",
    citation: "Tsou C.C., Avtonomov D., Larsen B., Tucholska M., Choi H., Gingras A.C. and Nesvizhskii A.I. (2015) DIA-Umpire: comprehensive computational framework for data-independent acquisition proteomics. Nature Methods 12(3):258-264.",
    popularity: 470,
  },
  {
    id: "lea",
    name: "LEA",
    dataTypes: ["DNA"],
    category: "Population genetics",
    summary: "Says how many ancestral groups the samples hold and the share of each in every individual.",
    description:
      "Given the genotypes of a set of individuals, LEA estimates for each one the share of its genome that comes from each ancestral group, by factorising the genotype matrix with a sparse non-negative method that runs in minutes where the older Bayesian programs take hours. The number of groups is not known in advance: the step fits every number up to the one you give, keeps the one whose cross-entropy on masked genotypes is lowest, and writes that choice with the entropy of every number it tried, so you can see how clear the winner is. The package also fits an association model between genotypes and an environmental variable, which this step does not run.",
    inputs: ["vcf"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-lea",
      docker: "docker pull quay.io/biocontainers/bioconductor-lea:<tag>",
      source: "https://bioconductor.org/packages/LEA",
    },
    settings: [{ setting: MAX_CLUSTERS, text: "{value}" }],
    command:
      "Rscript lea_ancestry.R {in} {set.maxClusters} {out}",
    script: { name: "lea_ancestry.R", code: `
# Usage: Rscript lea_ancestry.R <variants.vcf> <largest number of groups> <out.tsv>
# Fits the ancestry model of LEA (sNMF) for every number of groups from 1 to the given one,
# keeps the number with the lowest cross-entropy and writes one line per individual.
suppressMessages(library(LEA))
args <- commandArgs(trailingOnly = TRUE)
vcf <- args[1]; kmax <- as.integer(args[2]); out <- args[3]
dir.create("lea_work", showWarnings = FALSE)
geno <- file.path("lea_work", "genotypes.geno")
if (grepl("\\\\.vcf(\\\\.gz)?$", vcf, ignore.case = TRUE)) {
  vcf2geno(vcf, geno, force = TRUE)
} else if (grepl("\\\\.ped$", vcf, ignore.case = TRUE)) {
  ped2geno(vcf, geno, force = TRUE)
} else {
  file.copy(vcf, geno, overwrite = TRUE)
}
names <- NULL
if (grepl("\\\\.vcf(\\\\.gz)?$", vcf, ignore.case = TRUE)) {
  con <- file(vcf, "r")
  while (length(line <- readLines(con, n = 1)) > 0) {
    if (startsWith(line, "#CHROM")) {
      parts <- strsplit(line, "\\t")[[1]]
      if (length(parts) > 9) names <- parts[10:length(parts)]
      break
    }
  }
  close(con)
}
project <- snmf(geno, K = 1:kmax, entropy = TRUE, repetitions = 1, project = "new", CPU = 1, seed = 1)
entropy <- sapply(1:kmax, function(k) min(cross.entropy(project, K = k)))
best <- which.min(entropy)
q <- as.matrix(Q(project, K = best, run = 1))
if (is.null(names) || length(names) != nrow(q)) names <- paste0("individual", seq_len(nrow(q)))
colnames(q) <- paste0("group", seq_len(ncol(q)))
res <- data.frame(individual = names, group = apply(q, 1, which.max),
                  round(q, 4), check.names = FALSE)
header <- c(paste0("# groups tried: 1 to ", kmax),
            paste0("# cross-entropy: ", paste(sprintf("K=%d:%.4f", 1:kmax, entropy), collapse = " ")),
            paste0("# groups kept: ", best))
writeLines(header, out)
suppressWarnings(write.table(res, out, sep = "\\t", quote = FALSE, row.names = FALSE, append = TRUE))
cat("groups kept:", best, "individuals:", nrow(q), "\\n")
` },
    license: "GPL-3.0-only",
    language: "R",
    homepage: "https://bioconductor.org/packages/LEA",
    citation: "Frichot E. and Francois O. (2015) LEA: an R package for landscape and ecological association studies. Methods in Ecology and Evolution 6(8):925-929.",
    popularity: 925,
  },
  {
    id: "mogsa",
    name: "mogsa",
    dataTypes: ["RNA", "Proteins"],
    category: "Pathway analysis",
    summary: "Scores every gene set in every sample from two kinds of measurement at once.",
    description:
      "A gene set can move in the expression of one experiment and in the methylation or the protein level of another, and reading each table on its own hides that agreement. mogsa puts the tables on a common scale, finds the directions of variation they share with a multiple factor analysis, and projects each gene set onto them, which gives one score per gene set and per sample instead of one p-value per gene set for the whole experiment. The scores are signed and centred, so a set is read by comparing samples, not by the sign alone. Give two tables with the same sample names in their headers and the same kind of gene identifier in their first column.",
    inputs: ["expression-matrix", "tsv", "csv"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Second table, same samples", formats: ["expression-matrix", "tsv", "csv"] }, { label: "Gene sets", formats: ["gmt"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-mogsa",
      docker: "docker pull quay.io/biocontainers/bioconductor-mogsa:<tag>",
      source: "https://bioconductor.org/packages/mogsa",
    },
    settings: [{ setting: COMPONENTS, text: "{value}" }],
    command:
      "Rscript mogsa_sets.R {in} {ref} {annot} {set.components} {out}",
    script: { name: "mogsa_sets.R", code: `
# Usage: Rscript mogsa_sets.R <block1.tsv> <block2.tsv> <sets.gmt> <components> <out.tsv>
# Scores every gene set in every sample across two omics blocks, with the multiple factor
# analysis of mogsa, then reports how far apart the samples are for each set.
suppressMessages(library(mogsa))
args <- commandArgs(trailingOnly = TRUE)
first <- args[1]; second <- args[2]; gmt <- args[3]
nf <- as.integer(args[4]); out <- args[5]
read_block <- function(path) {
  m <- as.matrix(read.delim(path, row.names = 1, check.names = FALSE))
  m[, order(colnames(m)), drop = FALSE]
}
blocks <- list(first = read_block(first), second = read_block(second))
shared <- Reduce(intersect, lapply(blocks, colnames))
if (length(shared) < 3) stop("the two tables share fewer than three samples")
blocks <- lapply(blocks, function(m) m[, shared, drop = FALSE])
lines <- strsplit(readLines(gmt), "\\t")
lines <- lines[sapply(lines, length) > 2]
sets <- setNames(lapply(lines, function(x) x[-c(1, 2)]), sapply(lines, \`[\`, 1))
sup <- prepSupMoa(blocks, geneSets = sets)
res <- mogsa(x = blocks, sup = sup, nf = nf, proc.row = "center_ssq1",
             w.data = "inertia", statis = TRUE)
score <- getmgsa(res, "score")
tab <- data.frame(gene_set = rownames(score), round(score, 5), check.names = FALSE)
tab$spread <- round(apply(score, 1, function(r) max(r) - min(r)), 5)
tab <- tab[order(-tab$spread), ]
write.table(tab, out, sep = "\\t", quote = FALSE, row.names = FALSE)
cat("gene sets scored:", nrow(score), "samples:", ncol(score), "\\n")
` },
    license: "GPL-2",
    language: "R",
    homepage: "https://bioconductor.org/packages/mogsa",
    citation: "Meng C., Basunia A., Peters B., Gholami A.M., Kuster B. and Culhane A.C. (2019) MOGSA: integrative single sample gene-set analysis of multiple omics data. Molecular and Cellular Proteomics 18(8 suppl 1):S153-S168.",
    popularity: 162,
  },
  {
    id: "phenstat",
    name: "PhenStat",
    dataTypes: ["DNA"],
    category: "Phenotype statistics",
    summary: "Tests whether a knockout changes a measured phenotype, batch and sex accounted for.",
    description:
      "A mouse clinic measures the same phenotypes on every line and compares a handful of mutants with controls gathered over months, so the batch of the measurement and the sex of the animal move the numbers as much as the genotype can. PhenStat fits the model the large phenotyping consortia settled on: it starts from genotype, sex, their interaction and the batch as a random effect, drops the terms the data do not support, and reports the genotype effect of the model it kept. It needs at least two animals of each genotype in each sex, and silently drops a sex that has none. The step tests every numeric column of the table and writes the model it kept for each one.",
    inputs: ["csv", "tsv"],
    outputs: ["tsv"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-phenstat",
      docker: "docker pull quay.io/biocontainers/bioconductor-phenstat:<tag>",
      source: "https://bioconductor.org/packages/PhenStat",
    },
    settings: [{ setting: PHENOTYPE_FRAMEWORK, text: "{value}" }],
    command:
      "Rscript phenstat_test.R {in} {set.phenotypeFramework} {out}",
    script: { name: "phenstat_test.R", code: `
# Usage: Rscript phenstat_test.R <phenotypes.csv> <framework> <out.tsv>
# Tests every numeric column of the table for an effect of the genotype, with the framework asked
# for (mixed model, reference ranges or Fisher), and writes one line per phenotype.
suppressMessages(library(PhenStat))
args <- commandArgs(trailingOnly = TRUE)
path <- args[1]; framework <- toupper(args[2]); out <- args[3]
sep <- if (grepl("\\\\.csv$", path, ignore.case = TRUE)) "," else "\\t"
tab <- read.delim(path, sep = sep, check.names = FALSE)
names(tab) <- make.names(names(tab))
if (!"Genotype" %in% names(tab)) stop("the table needs a Genotype column")
levels_geno <- unique(as.character(tab$Genotype))
reference <- if ("WT" %in% levels_geno) "WT" else levels_geno[1]
test <- setdiff(levels_geno, reference)[1]
batch_col <- intersect(c("Assay.Date", "Batch", "batch"), names(tab))
args_list <- list(dataset = tab, testGenotype = test, refGenotype = reference)
if (length(batch_col)) args_list$dataset.colname.batch <- batch_col[1]
pl <- do.call(PhenList, args_list)
skip <- c("Genotype", "Sex", batch_col, "Weight")
numeric_cols <- names(tab)[sapply(tab, is.numeric)]
numeric_cols <- setdiff(numeric_cols, skip)
rows <- list()
for (v in numeric_cols) {
  res <- try(testDataset(pl, depVariable = v, method = framework), silent = TRUE)
  if (inherits(res, "try-error")) {
    rows[[v]] <- data.frame(phenotype = v, model = NA, p_value = NA, effect = NA,
                            standard_error = NA, note = "the framework could not fit this phenotype")
    next
  }
  stats <- res@analysisResults
  pval <- tryCatch(stats$model.output.genotype.nulltest.pVal, error = function(e) NA)
  est <- tryCatch(stats$model.output.summary[["genotype_estimate"]], error = function(e) NA)
  se <- tryCatch(stats$model.output.summary[["genotype_estimate_SE"]], error = function(e) NA)
  if (is.null(pval)) pval <- NA
  rows[[v]] <- data.frame(phenotype = v,
                          model = gsub("\\\\s+", " ", paste(deparse(res@analysisResults$model.formula.genotype), collapse = " ")),
                          p_value = signif(as.numeric(pval), 4),
                          effect = signif(as.numeric(est), 4),
                          standard_error = signif(as.numeric(se), 4),
                          note = "")
}
tab_out <- do.call(rbind, rows)
tab_out <- tab_out[order(tab_out$p_value), ]
write.table(tab_out, out, sep = "\\t", quote = FALSE, row.names = FALSE, na = "NA")
cat("phenotypes tested:", nrow(tab_out), "\\n")
` },
    license: "Apache-2.0",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/PhenStat.html",
    citation: "Kurbatova N., Mason J.C., Morgan H., Meehan T.F. and Karp N.A. (2015) PhenStat: a tool kit for standardized analysis of high throughput phenotypic data. PLoS ONE 10(7):e0131274.",
    popularity: 31,
  },
  {
    id: "msqrob",
    name: "MSqRob",
    dataTypes: ["Proteins"],
    category: "Differential expression",
    summary: "Compares protein amounts between two conditions from the peptide intensities.",
    description:
      "Summing the peptides of a protein into one number throws away what the peptides disagree about, and a single badly behaved peptide then moves the protein. MSqRob keeps the peptides: it fits, for every protein, a model whose terms are the condition and the peptide, with the condition shrunk by a ridge penalty and the variance borrowed across proteins, and tests the difference between the two conditions on that model. A protein whose condition term shrinks to zero gets no estimate, which is the model's way of saying it saw no difference. Give a sample sheet with two conditions and a peptide table holding one intensity column per sample.",
    inputs: ["peptide-table", "tsv", "csv"],
    outputs: ["tsv"],
    comparesSamples: true,
    ungrouped: true,
    extraInputs: [{ label: "Peptide intensities, one column per sample", formats: ["peptide-table", "tsv", "csv"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda r-msqrob",
      docker: "docker pull quay.io/biocontainers/r-msqrob:<tag>",
      source: "https://github.com/statOmics/MSqRob",
    },
    settings: [{ setting: NORMALISATION, text: "{value}" }],
    command:
      "Rscript msqrob_test.R {in} {ref} {set.normalisation} {out}",
    script: { name: "msqrob_test.R", code: `
# Usage: Rscript msqrob_test.R <samples.tsv> <peptides.tsv> <normalisation> <out.tsv>
# samples.tsv holds one line per sample with the columns sample and condition.
# peptides.tsv holds one line per peptide with a Sequence column, a protein column and one
# intensity column per sample. Fits the ridge model of MSqRob per protein and tests the
# difference between the two conditions.
suppressMessages({library(MSqRob); library(MSnbase)})
args <- commandArgs(trailingOnly = TRUE)
sheet_path <- args[1]; pep_path <- args[2]; normalisation <- args[3]; out <- args[4]
sheet <- read.delim(sheet_path, check.names = FALSE)
names(sheet) <- tolower(names(sheet))
if (!all(c("sample", "condition") %in% names(sheet))) stop("the sample sheet needs sample and condition")
conditions <- unique(as.character(sheet$condition))
if (length(conditions) != 2) stop("this step compares exactly two conditions")
pep <- read.delim(pep_path, check.names = FALSE)
seq_col <- grep("^(sequence|peptide|modified.?sequence)$", names(pep), ignore.case = TRUE)[1]
prot_col <- grep("^(proteins?|accession|protein.?group|leading.?razor.?protein)$", names(pep), ignore.case = TRUE)[1]
if (is.na(seq_col) || is.na(prot_col)) stop("the peptide table needs a sequence column and a protein column")
cols <- sapply(as.character(sheet$sample), function(s) {
  hit <- which(names(pep) == s)
  if (!length(hit)) hit <- which(names(pep) == paste("Intensity", s))
  if (!length(hit)) hit <- grep(paste0("(^|[ .])", s, "$"), names(pep))
  if (!length(hit)) stop(paste("no intensity column for sample", s))
  hit[1]
})
set <- readMSnSet2(pep, ecol = as.integer(cols))
sampleNames(set) <- as.character(sheet$sample)
ann <- data.frame(run = factor(as.character(sheet$sample)),
                  condition = factor(as.character(sheet$condition), levels = conditions))
rownames(ann) <- as.character(sheet$sample)
pData(set) <- ann
fData(set)$Sequence <- as.character(pep[[seq_col]])
fData(set)$Proteins <- factor(as.character(pep[[prot_col]]))
set <- preprocess_MaxQuant(set, accession = "Proteins", exp_annotation = ann,
                           logtransform = TRUE, base = 2, normalisation = normalisation,
                           smallestUniqueGroups = FALSE,
                           useful_properties = c("Proteins", "Sequence"),
                           filter = NULL, minIdentified = 2)
pd <- MSnSet2protdata(set, accession = "Proteins")
model <- fit.model(protdata = pd, response = "quant_value", fixed = "condition", random = "Sequence")
contrast <- makeContrast(contrasts = paste0("condition", conditions[2], "-condition", conditions[1]),
                         levels = paste0("condition", conditions))
res <- test.contrast_adjust(model, contrast, method = "fdr", simplify = TRUE)
res <- data.frame(protein = rownames(res), log2_fold_change = signif(res$estimate, 5),
                  standard_error = signif(res$se, 5), p_value = signif(res$pval, 5),
                  q_value = signif(res$qval, 5), row.names = NULL)
res$note <- ifelse(is.na(res$log2_fold_change),
                   "the condition term shrank to zero, no difference measurable", "")
res <- res[order(res$p_value, na.last = TRUE), ]
write.table(res, out, sep = "\\t", quote = FALSE, row.names = FALSE, na = "NA")
cat("proteins:", nrow(res), " tested:", sum(!is.na(res$p_value)),
    " under 5 per cent FDR:", sum(res$q_value < 0.05, na.rm = TRUE), "\\n")
` },
    license: "GPL-2.0-or-later",
    language: "R",
    homepage: "https://github.com/ludgergoeminne/MSqRob",
    citation: "Goeminne L.J.E., Gevaert K. and Clement L. (2016) Peptide-level robust ridge regression improves estimation, sensitivity, and specificity in data-dependent quantitative label-free shotgun proteomics. Molecular and Cellular Proteomics 15(2):657-668.",
    popularity: 34,
  },
  {
    id: "peptide-shaker",
    name: "PeptideShaker",
    dataTypes: ["Proteins"],
    category: "Peptide identification",
    summary: "Validates the matches of a search and groups them into peptides and proteins.",
    description:
      "A search engine returns a score for every spectrum, and turning those scores into a list you can publish means setting a threshold, counting the errors with reversed sequences and deciding which proteins the shared peptides belong to. PeptideShaker does that part: it reads the output of the search, fits the score distribution of the correct and the incorrect matches, validates each spectrum, peptide and protein group at the error rate asked for, and writes the three tables. This step runs the X!Tandem search of SearchGUI first, because PeptideShaker needs a search to validate, and adds the reversed copy of each protein itself.",
    inputs: ["mzml", "mgf"],
    outputs: ["identified-spectra"],
    extraInputs: [{ label: "Proteins of the species", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda peptide-shaker searchgui",
      docker: "docker pull quay.io/biocontainers/peptide-shaker:<tag>",
      source: "https://github.com/compomics/peptide-shaker",
    },
    settings: [{ setting: PRECURSOR_TOLERANCE, text: "{value}" }, { setting: FRAGMENT_TOLERANCE, text: "{value}" }, { setting: MISSED_CLEAVAGES, text: "{value}" }, { setting: ENZYME, text: "{value}" }],
    command:
      "bash peptideshaker_run.sh {in} {ref} {set.precursorTolerance} {set.fragmentTolerance} {set.missedCleavages} {set.enzyme} {out}",
    script: { name: "peptideshaker_run.sh", code: `
#!/bin/bash
# Usage: bash peptideshaker_run.sh <spectra.mzML|mgf> <proteins.fasta> <precursor ppm> <fragment ppm> <missed cleavages> <enzyme> <out.tsv>
# Runs the X!Tandem search of SearchGUI on the spectra, then validates the matches with
# PeptideShaker and writes its table of validated spectrum matches.
set -euo pipefail
spectra=$1; fasta=$2; precursor=$3; fragment_ppm=$4; missed=$5; enzyme=$6; out=$7
# X!Tandem wants the fragment tolerance in daltons: take it at m/z 500, as SearchGUI does
fragment=$(python3 -c "print(max(0.01, 2 * $fragment_ppm * 500 / 1e6))")
work=$(mktemp -d "\${TMPDIR:-/tmp}/peptideshaker.XXXXXX")
sg=$(ls "\${CONDA_PREFIX:-}"/share/searchgui-*/SearchGUI-*.jar 2>/dev/null | head -1)
ps=$(ls "\${CONDA_PREFIX:-}"/share/peptide-shaker-*/PeptideShaker-*.jar 2>/dev/null | head -1)
if [ -z "$sg" ] || [ -z "$ps" ]; then echo "SearchGUI or PeptideShaker jar not found in the environment" >&2; exit 1; fi
# the database needs its reversed copy: PeptideShaker counts the errors with it
python3 - "$fasta" "$work/database.fasta" <<'PY'
import sys
source, target = sys.argv[1], sys.argv[2]
entries, name = [], None
for line in open(source):
    line = line.strip()
    if line.startswith(">"):
        name = line[1:].split()[0]
        entries.append([name, []])
    elif line and entries:
        entries[-1][1].append(line)
with open(target, "w") as handle:
    for name, parts in entries:
        handle.write(">%s\\n%s\\n" % (name, "".join(parts)))
    for name, parts in entries:
        handle.write(">DECOY_%s\\n%s\\n" % (name, "".join(parts)[::-1]))
PY
case "$enzyme" in
  trypsin) enzyme_name="Trypsin" ;;
  lysc) enzyme_name="Lys-C" ;;
  gluc) enzyme_name="Glu-C" ;;
  chymotrypsin) enzyme_name="Chymotrypsin" ;;
  *) enzyme_name="Trypsin" ;;
esac
java -cp "$sg" eu.isas.searchgui.cmd.IdentificationParametersCLI \\
  -out "$work/params.par" -prec_tol "$precursor" -prec_ppm 1 -frag_tol "$fragment" -frag_ppm 0 \\
  -enzyme "$enzyme_name" -mc "$missed" -fasta_decoy_tag DECOY_ \\
  -fixed_mods "Carbamidomethylation of C" -variable_mods "Oxidation of M" > "$work/params.log" 2>&1
mkdir -p "$work/search"
java -cp "$sg" eu.isas.searchgui.cmd.SearchCLI -spectrum_files "$(readlink -f "$spectra")" \\
  -fasta_file "$work/database.fasta" -output_folder "$work/search" -id_params "$work/params.par" \\
  -xtandem 1 -comet 0 -msgf 0 -omssa 0 -ms_amanda 0 -myrimatch 0 -andromeda 0 \\
  -meta_morpheus 0 -sage 0 -threads "\${THREADS:-1}" > "$work/search.log" 2>&1
java -cp "$ps" eu.isas.peptideshaker.cmd.PeptideShakerCLI -reference pipeline \\
  -identification_files "$work/search/searchgui_out.zip" -spectrum_files "$(readlink -f "$spectra")" \\
  -fasta_file "$work/database.fasta" -id_params "$work/params.par" \\
  -out "$work/project.psdb" -threads "\${THREADS:-1}" > "$work/shaker.log" 2>&1
mkdir -p "$work/reports"
java -cp "$ps" eu.isas.peptideshaker.cmd.ReportCLI -in "$work/project.psdb" \\
  -out_reports "$work/reports" -reports 3,6,9 > "$work/reports.log" 2>&1
python3 - "$work/reports" "$out" <<'PY'
import csv, glob, os, re, sys
folder, target = sys.argv[1], sys.argv[2]
psm = glob.glob(os.path.join(folder, "*_Default_PSM_Report.txt"))
protein = glob.glob(os.path.join(folder, "*_Default_Protein_Report.txt"))
if not psm:
    sys.exit("PeptideShaker wrote no spectrum report")
rows = list(csv.DictReader(open(psm[0]), delimiter="\\t"))
groups = {}
if protein:
    for row in csv.DictReader(open(protein[0]), delimiter="\\t"):
        groups[row["Main Accession"]] = row["Validation"]
with open(target, "w", newline="") as handle:
    out = csv.writer(handle, delimiter="\\t", lineterminator="\\n")
    out.writerow(["spectrum", "scan", "peptide", "modifications", "protein",
                  "charge", "mz", "mass_error_ppm", "confidence", "validation",
                  "protein_validation"])
    for row in rows:
        title = row.get("Spectrum Title", "")
        found = re.search(r"scan[=:](\\d+)", title) or re.search(r"(\\d+)\\s*$", title)
        accession = row.get("Protein(s)", "").split(",")[0]
        out.writerow([title, found.group(1) if found else row.get("Spectrum Scan Number", ""),
                      row.get("Sequence", ""), row.get("Variable Modifications", ""),
                      row.get("Protein(s)", ""), row.get("Measured Charge", ""),
                      row.get("m/z", ""), row.get("Precursor m/z Error [ppm]", ""),
                      row.get("Confidence [%]", ""), row.get("Validation", ""),
                      groups.get(accession, "")])
print("spectrum matches written:", len(rows))
PY
rm -rf "$work"
` },
    license: "Apache-2.0",
    language: "Java",
    homepage: "https://compomics.github.io/projects/peptide-shaker.html",
    citation: "Vaudel M., Burkhart J.M., Zahedi R.P., Oveland E., Berven F.S., Sickmann A., Martens L. and Barsnes H. (2015) PeptideShaker enables reanalysis of MS-derived proteomics data sets. Nature Biotechnology 33(1):22-24.",
    popularity: 1400,
  },
  {
    id: "proteoqc",
    name: "proteoQC",
    dataTypes: ["Proteins"],
    category: "Quality control",
    summary: "Searches every run of an experiment and reports what the quality of each one looks like.",
    description:
      "Before comparing runs it is worth knowing whether they are comparable: how many spectra were identified in each, how the mass errors sit, how long the peptides are, how often the enzyme missed a cut and how much the replicates share. proteoQC runs the same X!Tandem search on every run of the experiment and gathers those figures into one report, with the charge states, the mass deviations and the overlap between runs drawn side by side. It needs at least two runs, because its report stage compares them; with a single one it stops while drawing. The report is for reading, so this step ends a branch of a pipeline.",
    inputs: ["mzml", "mzxml"],
    outputs: ["html"],
    reportOnly: true,
    comparesSamples: true,
    ungrouped: true,
    extraInputs: [{ label: "Proteins of the species", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-proteoqc",
      docker: "docker pull quay.io/biocontainers/bioconductor-proteoqc:<tag>",
      source: "https://bioconductor.org/packages/proteoQC",
    },
    settings: [{ setting: PRECURSOR_TOLERANCE, text: "{value}" }, { setting: FRAGMENT_TOLERANCE, text: "{value}" }, { setting: MISSED_CLEAVAGES, text: "{value}" }],
    command:
      "Rscript proteoqc_report.R {in} {ref} {set.precursorTolerance} {set.fragmentTolerance} {set.missedCleavages} {out}",
    script: { name: "proteoqc_report.R", code: `
# Usage: Rscript proteoqc_report.R <samples.tsv> <proteins.fasta> <precursor ppm> <fragment ppm> <missed cleavages> <out.html>
# samples.tsv holds one line per sample with the columns sample, condition and file (its spectra).
# Searches every run with X!Tandem and writes the quality report of proteoQC.
suppressMessages(library(proteoQC))
args <- commandArgs(trailingOnly = TRUE)
sheet_path <- args[1]; fasta <- args[2]
precursor <- as.numeric(args[3])
# proteoQC passes the fragment tolerance to X!Tandem, which wants daltons: take it at m/z 500
fragment <- max(0.01, 2 * as.numeric(args[4]) * 500 / 1e6)
missed <- as.integer(args[5]); out <- args[6]
sheet <- read.delim(sheet_path, check.names = FALSE)
names(sheet) <- tolower(names(sheet))
if (!all(c("sample", "file") %in% names(sheet))) stop("the sample sheet needs the columns sample and file")
files <- normalizePath(as.character(sheet$file), mustWork = TRUE)
unique_files <- unique(files)
if (length(unique_files) < 2)
  stop("proteoQC needs at least two runs: with one its report stage has nothing to compare")
design <- data.frame(file = unique_files,
                     sample = seq_along(unique_files),
                     bioRep = 1, techRep = 1, fraction = 1)
write.table(design, "proteoqc_design.txt", sep = "\\t", row.names = FALSE, quote = FALSE)
res <- msQCpipe(spectralist = "proteoqc_design.txt", fasta = normalizePath(fasta),
                outdir = "proteoqc_out", mode = "identification", miss = missed, enzyme = 1,
                fixmod = 1, varmod = 2, tol = precursor, tolu = "ppm",
                itol = fragment, itolu = "Daltons", threshold = 0.01,
                cpu = as.integer(Sys.getenv("THREADS", "1")), refine = TRUE, ntt = 1)
report <- list.files("proteoqc_out", pattern = "\\\\.html$", full.names = TRUE)
if (!length(report)) stop("proteoQC wrote no report")
file.copy(report[1], out, overwrite = TRUE)
summaries <- list.files(file.path("proteoqc_out", "result"), pattern = "peptideSummary.txt$", full.names = TRUE)
for (path in summaries) {
  tab <- read.delim(path)
  cat(basename(path), ": spectra", nrow(tab), " peptides", length(unique(tab$peptide)),
      " proteins", length(unique(tab$protein)), "\\n")
}
` },
    license: "LGPL-2",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/proteoQC.html",
    citation: "Bittremieux W., Walzer M., Tenzer S., Zhu W., Salek R.M., Eisenacher M. and Tabb D.L. (2017) Computational quality control tools for mass spectrometry proteomics. Proteomics 17(3-4):1600159.",
    popularity: 36,
  },
  {
    id: "pga",
    name: "PGA",
    dataTypes: ["Proteins", "RNA"],
    category: "Proteogenomics",
    summary: "Turns assembled transcripts into the protein database a search engine needs.",
    description:
      "A peptide that comes from a variant, a new splice or an unannotated transcript cannot be found in a reference protein database, because the sequence is not in it. PGA builds the database from the sample's own transcripts instead: it reads the assembly, keeps in each frame the longest stretch between two stop codons, and writes those sequences with the reversed copy of each one so the search engine can count its errors. The stretch runs from the stop codon before the gene, so an entry usually carries a few residues ahead of the real start, which costs nothing to a search. Give the transcripts of a de novo assembly, such as the output of Trinity. The version installed here is 1.12.1: the newer build of the package imports functions that the current data.table no longer exports, so it does not load.",
    inputs: ["fasta"],
    outputs: ["fasta"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-pga=1.12.1 \"r-data.table=1.11.8\"",
      docker: "docker pull quay.io/biocontainers/bioconductor-pga:<tag>",
      source: "https://bioconductor.org/packages/PGA",
    },
    settings: [{ setting: READING_FRAMES, text: "{value}" }],
    command:
      "Rscript pga_database.R {in} {set.readingFrames} {out}",
    script: { name: "pga_database.R", code: `
# Usage: Rscript pga_database.R <transcripts.fasta> <frames> <out.fasta>
# Turns assembled transcripts into a protein database for a search engine: PGA keeps, in every
# frame, the longest stretch between two stop codons, and adds the reversed copy of each entry
# so that the search engine can count its errors.
suppressMessages(library(PGA))
args <- commandArgs(trailingOnly = TRUE)
transcripts <- args[1]; frames <- args[2]; out <- args[3]
createProDB4DenovoRNASeq(infa = normalizePath(transcripts),
                         bool_use_3frame = identical(frames, "three"),
                         bool_get_longest = !identical(frames, "three"),
                         make_decoy = TRUE, decoy_tag = "#REV#",
                         outmtab = "pga_transcripts.tab",
                         outfa = "pga_novel.fasta", outfile_name = "pga")
built <- list.files(pattern = "_txFinder\\\\.fasta$")
if (!length(built)) stop("PGA wrote no protein database")
file.copy(built[1], out, overwrite = TRUE)
lines <- readLines(out)
heads <- grep("^>", lines, value = TRUE)
cat("entries:", length(heads), " of which reversed:", sum(grepl("#REV#", heads)), "\\n")
` },
    license: "GPL-2",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/PGA.html",
    citation: "Wen B., Xu S., Zhou R., Zhang B., Wang X., Liu X., Xu X. and Liu S. (2016) PGA: an R/Bioconductor package for identification of novel peptides using a customized database derived from RNA-Seq. BMC Bioinformatics 17:244.",
    popularity: 29,
  },
  {
    id: "methylextract",
    name: "MethylExtract",
    dataTypes: ["DNA"],
    category: "Methylation",
    summary: "Reads the methylation of every cytosine from bisulfite alignments.",
    description:
      "After a bisulfite experiment the methylation of a cytosine is the share of reads that still carry a C there rather than a T, and getting it right means counting the two strands apart, since the two cytosines of a CG pair are measured by different reads. MethylExtract walks the alignments once, counts both strands at every cytosine of the chosen context and reports the count and the coverage for each, leaving out the positions too thinly covered to say anything. It also checks each read for the conversion itself and drops a read whose non-CG cytosines stayed unconverted, which is the sign of an incomplete treatment.",
    inputs: ["bam", "sam"],
    outputs: ["tsv"],
    extraInputs: [{ label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda methylextract samtools",
      docker: "docker pull quay.io/biocontainers/methylextract:<tag>",
      source: "http://bioinfo2.ugr.es/MethylExtract/",
    },
    settings: [{ setting: METHYLATION_CONTEXT, text: "{value}" }, { setting: MIN_METH_DEPTH, text: "{value}" }],
    command:
      "bash methylextract_run.sh {in} {ref} {set.methylationContext} {set.minMethDepth} {out}",
    script: { name: "methylextract_run.sh", code: `
#!/bin/bash
# Usage: bash methylextract_run.sh <alignments.bam|sam> <genome.fasta> <context> <minimum depth> <out.tsv>
# Reads the methylation of every cytosine of the chosen context from bisulfite alignments.
set -euo pipefail
alignments=$1; genome=$2; context=$3; depth=$4; out=$5
work=$(mktemp -d "\${TMPDIR:-/tmp}/methylextract.XXXXXX")
mkdir -p "$work/in" "$work/out"
case "$alignments" in
  *.bam|*.cram) samtools view -h -o "$work/in/reads.sam" "$alignments" ;;
  *) cp "$alignments" "$work/in/reads.sam" ;;
esac
cp "$genome" "$work/genome.fa"
perl "$(command -v MethylExtract.pl)" seq="$work/genome.fa" inDir="$work/in" \\
  flagW=0,99,163 flagC=16,83,147 outDir="$work/out" context="$context" \\
  minDepthMeth="$depth" p="\${THREADS:-1}" > "$work/log.txt" 2>&1
table="$work/out/$context.output"
if [ ! -s "$table" ]; then echo "MethylExtract wrote no $context table" >&2; tail -5 "$work/log.txt" >&2; exit 1; fi
python3 - "$table" "$out" "$context" <<'PY'
import csv, sys
source, target, context = sys.argv[1], sys.argv[2], sys.argv[3]
header, rows = None, []
for line in open(source):
    if line.startswith("#"):
        header = line.lstrip("#").rstrip("\\n").split("\\t")
        continue
    rows.append(dict(zip(header, line.rstrip("\\n").split("\\t"))))
with open(target, "w", newline="") as handle:
    out = csv.writer(handle, delimiter="\\t", lineterminator="\\n")
    out.writerow(["chromosome", "position", "context", "strand",
                  "methylated_reads", "coverage", "methylation"])
    written = 0
    for row in rows:
        for strand, meth, cov in (("+", "Watson METH", "Watson COVERAGE"),
                                  ("-", "Crick METH", "Crick COVERAGE")):
            value, total = row.get(meth, "."), row.get(cov, ".")
            if value in (".", "", None) or total in (".", "", None):
                continue
            value, total = int(value), int(total)
            if total == 0:
                continue
            out.writerow([row["CHROM"], row["POS"], row.get("CONTEXT", context), strand,
                          value, total, "%.4f" % (value / total)])
            written += 1
print("cytosines written:", written)
PY
rm -rf "$work"
` },
    license: "GNU General Public License v3 (GPLv3)",
    language: "Perl",
    homepage: "http://bioinfo2.ugr.es/MethylExtract/",
    citation: "Barturen G., Rueda A., Oliver J.L. and Hackenberg M. (2013) MethylExtract: high-quality methylation maps and SNV calling from whole genome bisulfite sequencing data. F1000Research 2:217.",
    popularity: 32,
  },
  {
    id: "flipflop",
    name: "FlipFlop",
    dataTypes: ["RNA"],
    category: "Transcriptome assembly",
    summary: "Builds the isoforms of each locus from spliced alignments and measures each one.",
    description:
      "The reads of a gene cover its exons and cross its junctions, and several sets of isoforms can explain the same coverage, so the question is which set explains it with the fewest transcripts. FlipFlop states that as a flow through the graph of the exons and solves it with a penalty that keeps the number of isoforms down, which lets it find the structures and their abundances in one pass instead of assembling first and quantifying afterwards. It reports each isoform with its share of the locus, so a splice that changes between conditions can be read from the shares. Give alignments to the genome, with the gaps of the junctions in them.",
    inputs: ["bam", "sam"],
    outputs: ["gtf"],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-flipflop libgfortran=3 samtools",
      docker: "docker pull quay.io/biocontainers/bioconductor-flipflop:<tag>",
      source: "https://bioconductor.org/packages/flipflop",
    },
    settings: [{ setting: MAX_ISOFORMS, text: "{value}" }],
    command:
      "bash flipflop_run.sh {in} {set.maxIsoforms} {out}",
    script: { name: "flipflop_run.sh", code: `
#!/bin/bash
# Usage: bash flipflop_run.sh <alignments.bam|sam> <maximum isoforms> <out.gtf>
# Builds the isoforms of every locus from spliced alignments and gives each one its abundance.
set -euo pipefail
alignments=$1; maxiso=$2; out=$3
work=$(mktemp -d "\${TMPDIR:-/tmp}/flipflop.XXXXXX")
case "$alignments" in
  *.bam|*.cram) samtools view -h -o "$work/reads.sam" "$alignments" ;;
  *) cp "$alignments" "$work/reads.sam" ;;
esac
cat > "$work/run.R" <<'RS'
suppressMessages(library(flipflop))
args <- commandArgs(trailingOnly = TRUE)
res <- flipflop(data.file = args[1], out.file = args[2], output.type = "gtf",
                minReadNum = 20, minFragNum = 10, max_isoforms = as.integer(args[3]),
                mc.cores = as.integer(Sys.getenv("THREADS", "1")), verbose = 0)
cat("loci:", length(res$transcripts), "\\n")
RS
Rscript "$work/run.R" "$work/reads.sam" "$work/isoforms.gtf" "$maxiso"
if [ ! -s "$work/isoforms.gtf" ]; then echo "FlipFlop wrote no isoform" >&2; exit 1; fi
mv "$work/isoforms.gtf" "$out"
rm -rf "$work"
` },
    license: "GPL-3",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/flipflop.html",
    citation: "Bernard E., Jacob L., Mairal J. and Vert J.P. (2014) Efficient RNA isoform identification and quantification from RNA-Seq data with network flows. Bioinformatics 30(17):2447-2455.",
    popularity: 35,
  },
  {
    id: "seqplots",
    name: "SeqPlots",
    dataTypes: ["DNA"],
    category: "Visualisation",
    summary: "Draws the average profile of a track around a set of features, and one line per feature.",
    description:
      "Whether a mark sits on the features you have in mind is answered by two pictures: the average of the signal around them, and the same signal with one line per feature, which shows whether the average comes from all of them or from a few. SeqPlots draws both from a coverage track and a list of positions, turning each feature the right way round when the list carries a strand, and takes the chromosome lengths from the genome you give. The pictures are for reading, so this step ends a branch of a pipeline.",
    inputs: ["bigwig", "bedgraph", "wig"],
    outputs: ["pdf"],
    reportOnly: true,
    extraInputs: [{ label: "Features to centre on", formats: ["bed"] }, { label: "Reference genome", formats: ["fasta"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda bioconductor-seqplots",
      docker: "docker pull quay.io/biocontainers/bioconductor-seqplots:<tag>",
      source: "https://bioconductor.org/packages/seqplots",
    },
    settings: [{ setting: PROFILE_WINDOW, text: "{value}" }, { setting: PROFILE_BINS, text: "{value}" }],
    command:
      "Rscript seqplots_profile.R {in} {ref} {annot} {set.profileWindow} {set.profileBins} {out}",
    script: { name: "seqplots_profile.R", code: `
# Usage: Rscript seqplots_profile.R <coverage.bigwig|bedgraph> <features.bed> <genome.fasta> <bases either side> <bins> <out.pdf>
# Draws the average profile of the track around the features, and the heat map of every feature.
suppressMessages({library(seqplots); library(rtracklayer); library(GenomicRanges); library(Biostrings)})
args <- commandArgs(trailingOnly = TRUE)
track <- args[1]; features <- args[2]; genome <- args[3]
window <- as.integer(args[4]); bins <- as.integer(args[5]); out <- args[6]
dir.create("seqplots_work/genomes", recursive = TRUE, showWarnings = FALSE)
reference <- file.path("seqplots_work", "genomes", "genome.fa")
file.copy(genome, reference, overwrite = TRUE)
Sys.setenv(root = normalizePath("seqplots_work"))
lengths <- width(readDNAStringSet(reference))
names(lengths) <- sub(" .*", "", names(readDNAStringSet(reference)))
if (grepl("\\\\.(bw|bigwig)$", track, ignore.case = TRUE)) {
  bigwig <- normalizePath(track)
} else {
  cov <- import(track, format = if (grepl("\\\\.bedgraph$|\\\\.bg$", track, ignore.case = TRUE)) "bedGraph" else "wig")
  common <- intersect(names(lengths), as.character(seqlevels(cov)))
  cov <- cov[as.character(seqnames(cov)) %in% common]
  seqlevels(cov) <- common
  seqlengths(cov) <- lengths[common]
  bigwig <- file.path("seqplots_work", "coverage.bw")
  export(cov, bigwig, format = "BigWig")
}
array <- getPlotSetArray(tracks = bigwig, features = normalizePath(features),
                         refgenome = "genome.fa", bin = as.integer(max(1, round(2 * window / bins))),
                         xmin = window, xmax = window, type = "pf", stat = "mean")
pdf(out, width = 8, height = 10)
plotAverage(array, main = "average profile around the features", legend = TRUE)
plotHeatmap(array, main = "one line per feature")
invisible(dev.off())
values <- array$data[[1]][[1]]
positions <- values$all_ind
cat("features:", nrow(values$heatmap), " bins:", length(values$means),
    " mean at the anchor:", round(values$means[which.min(abs(positions))], 3),
    " mean at the edge:", round(values$means[1], 3), "\\n")
` },
    license: "GPL-3",
    language: "R",
    homepage: "http://bioconductor.org/packages/release/bioc/html/seqplots.html",
    citation: "Stempor P. and Ahringer J. (2016) SeqPlots: interactive software for exploratory data analyses, pattern discovery and visualization in genomics. Wellcome Open Research 1:14.",
    popularity: 46,
  },
  {
    id: "immunebuilder",
    name: "ImmuneBuilder",
    dataTypes: ["Structure", "Proteins"],
    category: "Structure prediction",
    summary: "Predicts the structure of the variable domains of an antibody from its two sequences.",
    description:
      "An antibody is built on a frame that barely changes between antibodies, with six loops on top that carry the binding, so its structure can be predicted in seconds rather than hours: ImmuneBuilder learns the geometry of the frame and of five of the loops once, and only the third loop of the heavy chain, the variable one, is really predicted each time. It gives one model per antibody with an estimate of its own error along the chain, which is where the doubtful parts show. This step models the variable domains of every antibody in the file, each one needing both a heavy and a light chain; a single domain, such as a nanobody, needs another model of the same family.",
    inputs: ["fasta"],
    outputs: ["pdb"],
    install: {
      conda: "conda install -c conda-forge -c bioconda immunebuilder",
      docker: "docker pull quay.io/biocontainers/immunebuilder:<tag>",
      source: "https://github.com/oxpig/ImmuneBuilder",
    },
    settings: [{ setting: NUMBERING_SCHEME, text: "{value}" }],
    command:
      "python3 immunebuilder_predict.py {in} {set.numberingScheme} {out}",
    script: { name: "immunebuilder_predict.py", code: `
# Usage: python3 immunebuilder_predict.py <antibodies.fasta> <numbering scheme> <out.pdb>
# Predicts the structure of the variable domains of every antibody in the file. Each antibody
# needs two sequences, the heavy chain and the light chain, named <antibody>_H and <antibody>_L
# (H and L alone when the file holds a single antibody). The models are written one after the
# other in a single PDB file, each as its own MODEL.
import os
import re
import sys
import tempfile

fasta, scheme, out = sys.argv[1], sys.argv[2], sys.argv[3]

records, name = [], None
with open(fasta) as handle:
    for line in handle:
        line = line.strip()
        if line.startswith(">"):
            name = line[1:].split()[0]
            records.append([name, []])
        elif line and records:
            records[-1][1].append(line.replace("-", "").upper())
if not records:
    sys.exit("the file holds no sequence")

groups = {}
for name, parts in records:
    sequence = "".join(parts)
    match = re.match(r"^(?:(?P<label>.+)[_|:])?(?P<chain>[HhLl](?:eavy|ight)?)$", name)
    if match:
        label = match.group("label") or "antibody"
        chain = match.group("chain")[0].upper()
    elif len(records) == 2:
        label = "antibody"
        chain = "H" if records[0][0] == name else "L"
    else:
        sys.exit("cannot tell the chain of %s: name the sequences <antibody>_H and <antibody>_L" % name)
    groups.setdefault(label, {})[chain] = sequence

ready = {k: v for k, v in groups.items() if set(v) == {"H", "L"}}
if not ready:
    sys.exit("no antibody with both a heavy and a light chain; this step does not model a single domain")

from ImmuneBuilder import ABodyBuilder2

predictor = ABodyBuilder2(numbering_scheme=scheme)
written = 0
with open(out, "w") as target:
    target.write("REMARK  variable domains predicted by ImmuneBuilder (ABodyBuilder2)\\n")
    for label in sorted(ready):
        antibody = predictor.predict({"H": ready[label]["H"], "L": ready[label]["L"]})
        with tempfile.NamedTemporaryFile(suffix=".pdb", delete=False) as handle:
            path = handle.name
        antibody.save(path)
        written += 1
        error = float(antibody.error_estimates.mean())
        target.write("MODEL     %4d\\n" % written)
        target.write("REMARK  antibody %s, mean predicted error %.3f angstrom\\n" % (label, error))
        for line in open(path):
            if line.startswith(("ATOM", "TER")):
                target.write(line)
        target.write("ENDMDL\\n")
        os.unlink(path)
        print("antibody %s: heavy %d residues, light %d residues, mean predicted error %.3f A"
              % (label, len(ready[label]["H"]), len(ready[label]["L"]), error))
    target.write("END\\n")
skipped = sorted(set(groups) - set(ready))
if skipped:
    print("skipped, only one chain given:", ", ".join(skipped))
print("models written:", written)
` },
    license: "BSD-3-Clause",
    language: "Python",
    homepage: "http://opig.stats.ox.ac.uk/webapps/newsabdab/sabpred",
    citation: "Abanades B., Wong W.K., Boyles F., Georges G., Bujotzek A. and Deane C.M. (2023) ImmuneBuilder: deep-learning models for predicting the structures of immune proteins. Communications Biology 6:575.",
    popularity: 66,
  },
  {
    id: "mirtop",
    name: "miRTop",
    dataTypes: ["RNA"],
    category: "Small RNA",
    summary: "Names the isomiRs of a small RNA run and writes them in the mirGFF3 format.",
    description:
      "The reads of a miRNA are not all the same length: their ends move by a base or two and bases are sometimes added at the 3' end, and every program reports those variants in its own words, which makes two runs analysed by two programs impossible to compare. miRTop reads the alignments on the precursors, names each read against its mature miRNA and the way it departs from it, and writes the mirGFF3 format that the community agreed on, keeping the count of every variant. A read whose added base matches the next base of the precursor is reported as a longer template, not as an addition, which is the correct reading and not an error.",
    inputs: ["bam", "sam"],
    outputs: ["mirgff3"],
    extraInputs: [{ label: "Precursor sequences", formats: ["fasta"] }, { label: "Annotation of the matures", formats: ["gff3"] }],
    install: {
      conda: "conda install -c conda-forge -c bioconda mirtop \"setuptools<81\" samtools",
      docker: "docker pull quay.io/biocontainers/mirtop:<tag>",
      source: "https://github.com/miRTop/mirtop",
    },
    command:
      "bash mirtop_isomirs.sh {in} {ref} {annot} {out}",
    script: { name: "mirtop_isomirs.sh", code: `
#!/bin/bash
# Usage: bash mirtop_isomirs.sh <alignments.bam|sam> <precursors.fasta> <annotation.gff3> <out.gff>
# Turns alignments on the miRNA precursors into the mirGFF3 table of isomiRs: each read is named
# against its mature miRNA and the way it departs from it (trimmed, extended or changed).
set -euo pipefail
alignments=$1; hairpin=$2; annotation=$3; out=$4
work=$(mktemp -d "\${TMPDIR:-/tmp}/mirtop.XXXXXX")
case "$alignments" in
  *.bam) cp "$alignments" "$work/reads.bam" ;;
  *) samtools view -b -o "$work/reads.bam" "$alignments" ;;
esac
species=$(python3 - "$annotation" <<'PY'
import re, sys
names = set()
for line in open(sys.argv[1]):
    if line.startswith("#"):
        continue
    found = re.search(r"Name=([a-z]{3})-", line)
    if found:
        names.add(found.group(1))
print(sorted(names)[0] if names else "hsa")
PY
)
mirtop gff --format BAM --sps "$species" --hairpin "$hairpin" --gtf "$annotation" \\
  -o "$work/out" "$work/reads.bam" > "$work/log.txt" 2>&1 || { tail -10 "$work/log.txt" >&2; exit 1; }
table="$work/out/mirtop.gff"
if [ ! -s "$table" ]; then echo "mirtop wrote no table" >&2; tail -10 "$work/log.txt" >&2; exit 1; fi
cp "$table" "$out"
awk '!/^#/ {kind[$3]++} END {for (k in kind) printf "%s: %d\\n", k, kind[k]}' "$out"
rm -rf "$work"
` },
    license: "MIT",
    language: "Python",
    homepage: "http://mirtop.github.io",
    citation: "Desvignes T., Loher P., Eilbeck K., Ma J., Urgese G., Fromm B., Sydes J., Aparicio-Puerta E., Barrera V., Espin R., Thibord F., Ma X., Rozowsky J., Hackenberg M., Mandoiu I., Nesme J., Nunez-Iglesias J., Pantano L., et al. (2020) Unification of miRNA and isomiR research: the mirGFF3 format and the mirtop API. Bioinformatics 36(3):698-703.",
    popularity: 34,
  },
];
