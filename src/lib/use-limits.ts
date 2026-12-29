import type { CatalogRecord } from "./full-catalog";

/** A limit on commercial use, shown at the top of a tool page. */
export interface UseLimit {
  title: string;
  text: string;
  /** Page where the terms can be read. */
  source?: { url: string; label: string };
  /** Declared by an aggregator and not read by us in an official source: shown as a plain sentence. */
  unverified?: boolean;
}

const NOT_FREE = "Not free for commercial use";
const LIMITED = "Limited for commercial use";
const UNCLEAR = "License unclear";
const ASK = "Ask the authors before any commercial use.";
const read = (url: string, label = "Read the terms") => ({ url, label });

const THERMO = "The software is free for everyone, but its package contains the RawFileReader library of Thermo, whose license forbids commercial exploitation without their written consent.";
const ALPHARAW: UseLimit = {
  title: LIMITED,
  text: "The software is free for everyone, but it installs AlphaRaw, which contains the RawFileReader library of Thermo and a library of Sciex for academic purposes only. A company needs permission from both.",
  source: read("https://github.com/MannLabs/alpharaw"),
};

/**
 * Tools of the builder whose data or bundled libraries have stricter terms than the software.
 * From the license audit of 24 December 2026.
 */
export const TOOL_LIMITS: Record<string, UseLimit> = {
  blat: {
    title: NOT_FREE,
    text: "BLAT is free for personal, academic and non-profit use. A company needs a license from the University of California, Santa Cruz.",
    source: read("https://genome.ucsc.edu/license/", "Read the license"),
  },
  meme_suite: {
    title: NOT_FREE,
    text: "The MEME Suite is free for education, research and non-profit use. A company needs a license from the University of Nevada, Reno.",
    source: read("https://meme-suite.org/meme/doc/copyright.html", "Read the license"),
  },
  crispresso2: {
    title: NOT_FREE,
    text: "CRISPResso2 is free for academic and non-commercial use. A company needs a license from the Dana-Farber Cancer Institute.",
    source: read("https://github.com/pinellolab/CRISPResso2/blob/master/LICENSE.txt", "Read the license"),
  },
  pear: {
    title: NOT_FREE,
    text: "PEAR is free for academic and non-commercial use. A company needs a license from the Heidelberg Institute for Theoretical Studies.",
    source: read("https://www.h-its.org/software/pear-paired-end-read-merger/", "Read the license"),
  },
  admixture: {
    title: NOT_FREE,
    text: "ADMIXTURE is free for academic use. A company needs a license from the University of California, Los Angeles.",
    source: read("https://dalexander.github.io/admixture/download.html", "Read the license"),
  },
  thermorawfileparser: { title: LIMITED, text: THERMO, source: read("https://github.com/compomics/ThermoRawFileParser") },
  flashlfq: { title: LIMITED, text: THERMO, source: read("https://github.com/smith-chem-wisc/FlashLFQ", "See the source code") },
  alphadia: ALPHARAW,
  alphapeptdeep: ALPHARAW,
  "bioconductor-phosr": {
    title: LIMITED,
    text: "The software is free for everyone, but the PhosphoSitePlus lists that this step uses are for non-commercial use only. A company needs permission from PhosphoSitePlus.",
    source: read("https://www.phosphosite.org", "PhosphoSitePlus website"),
  },
  integron_finder: {
    title: LIMITED,
    text: "The software is free for everyone, but three of its model files are for non-commercial use only (CC BY-NC-SA 4.0). A company needs permission from their authors.",
    source: read("https://github.com/gem-pasteur/Integron_Finder#licence"),
  },
  macsyfinder: {
    title: LIMITED,
    text: "The software is free for everyone, but the TXSScan models that this step uses are for non-commercial use only (CC BY-NC-SA 4.0). A company needs permission from their authors.",
    source: read("https://github.com/macsy-models/TXSScan/blob/HEAD/metadata.yml", "Read the terms of the models"),
  },
  mlst: {
    title: LIMITED,
    text: "The software is free for everyone, but it contains typing data from PubMLST and Institut Pasteur. Non-academic use of these data needs a license from each of them.",
    source: read("https://pubmlst.org/terms-conditions", "Read the terms of PubMLST"),
  },
  staramr: {
    title: LIMITED,
    text: "The software is free for everyone, but it runs mlst, which contains typing data from PubMLST. Non-academic use of these data needs a license.",
    source: read("https://pubmlst.org/terms-conditions", "Read the terms of PubMLST"),
  },
  kleborate: {
    title: LIMITED,
    text: "The software is free for everyone, but its typing scheme comes from Institut Pasteur and some of its resistance genes come from CARD. Commercial use of these data needs permission from both.",
    source: read("https://card.mcmaster.ca/about", "Read the terms of CARD"),
  },
  abricate: {
    title: LIMITED,
    text: "The software is free for everyone, but its terms depend on the database you choose. NCBI and ResFinder can be used commercially. CARD and VFDB need permission. We found no license for the others.",
    source: read("https://card.mcmaster.ca/about", "Read the terms of CARD"),
  },
  nextclade: {
    title: LIMITED,
    text: "The software is free for everyone, but its influenza datasets are built with GISAID data, which have their own access terms. The SARS-CoV-2 tree also mentions GISAID. Check these terms before any commercial use.",
    source: read("https://gisaid.org/daa", "Read the terms of GISAID"),
  },
  prokka: {
    title: LIMITED,
    text: "The software is free for everyone, but it contains sequences from ISfinder, which cannot be distributed in a web service without permission.",
    source: read("https://tncentral.ncc.unesp.br/ISfinder/about.php", "Read the terms of ISfinder"),
  },
  finestructure: {
    title: NOT_FREE,
    text: "fineSTRUCTURE and ChromoPainter are free for academic and non-profit use. A company needs a license from the authors.",
    source: read("https://people.maths.bris.ac.uk/~madjl/finestructure/finestructure_info.html", "Read the terms"),
  },
  bakta: {
    title: LIMITED,
    text: "The software is free for everyone, but its database carries sequences from ISfinder and from VFDB, which need permission for commercial use.",
    source: read("https://tncentral.ncc.unesp.br/ISfinder/about.php", "Read the terms of ISfinder"),
  },
  immunedeconv: {
    title: LIMITED,
    text: "The package itself is free, but it installs EPIC, whose license covers academic non-commercial research only. The other methods it offers, quanTIseq, MCP-counter and xCell, are free software.",
    source: read("https://github.com/GfellerLab/EPIC/blob/master/LICENSE", "Read the license of EPIC"),
  },
  sortmerna: {
    title: UNCLEAR,
    text: "The software is free for everyone, but its version 4.3 database contains sequences from SILVA 132. The open license of SILVA clearly covers only version 138 and later. Check with SILVA before any commercial use.",
    source: read("https://www.arb-silva.de/silva-license-information", "Read the terms of SILVA"),
  },
  celltypist: {
    title: UNCLEAR,
    text: `The software is free for everyone, but we found no license for the models it downloads. ${ASK}`,
    source: read("https://github.com/Teichlab/celltypist", "See the source code"),
  },
  ectyper: {
    title: UNCLEAR,
    text: `The software is free for everyone, but its species database uses genomes from EnteroBase, which is for academic use only. ${ASK}`,
    source: read("https://enterobase.warwick.ac.uk/terms", "Read the terms of EnteroBase"),
  },
  metaphlan: {
    title: UNCLEAR,
    text: `The software is free for everyone, but we found no license published by the authors for its marker database. ${ASK}`,
    source: read("https://github.com/biobakery/MetaPhlAn", "See the source code"),
  },
  effectivet3: {
    title: UNCLEAR,
    text: `Bioconda says the license is Apache 2.0 with other components used internally, without naming them. ${ASK}`,
    source: read("https://github.com/bioconda/bioconda-recipes/blob/master/recipes/effectivet3/meta.yaml", "See the Bioconda recipe"),
  },
};

/** Imported records whose official license needs more than the general wording. */
const RECORD_LIMITS: Record<string, Pick<UseLimit, "title" | "text">> = {
  bait: { title: UNCLEAR, text: `The sources disagree: the license is BSD-3-Clause, but the manual says academic use only. ${ASK}` },
  lucy: { title: UNCLEAR, text: `The sources disagree: the project page says GPL-2.0, but the package contains a notice that forbids selling or transferring it. ${ASK}` },
  metapath: { title: UNCLEAR, text: "The sources disagree: the LICENSE file says Apache-2.0, but the DESCRIPTION file says GPL-2. Both allow commercial use, with different obligations." },
  expansionhunter: { title: LIMITED, text: "Versions up to 5.0.0 are free for everyone (Apache-2.0). The current code is for non-commercial use only." },
  manta9235: { title: LIMITED, text: "Bioconda says its package is under GPL-3.0, which allows commercial use. The current code is for non-commercial use only." },
  "canvas-bioconda": { title: LIMITED, text: "Bioconda says its package is under GPL-3.0, which allows commercial use. The current code is for non-commercial use only." },
  paragraph: { title: LIMITED, text: "Bioconda says its package is under Apache-2.0, which allows commercial use. The current code is for non-commercial use only." },
  "spliceai-bioconda": { title: LIMITED, text: "Bioconda says its package is under GPL-3.0, which allows commercial use. The current code and the trained models are for non-commercial use only." },
  isaac: { title: LIMITED, text: "Versions up to 04.18.11.09 are under GPL-3.0, which allows commercial use. The current code is for non-commercial use only." },
  unirep: { title: LIMITED, text: "The code is under GPL-3.0, which allows commercial use, but the model weights are for non-commercial use only (CC BY-NC 4.0)." },
  pocketoptimizer: { title: LIMITED, text: "The code is under GPL-3.0, which allows commercial use, but its authors warn that the HTMD library it needs is for academic use only." },
  cdseq: { title: UNCLEAR, text: `The sources disagree: the LICENSE file is GPL-3.0, but the README says free for academic and educational use only. ${ASK}` },
  dart_mapper: { title: LIMITED, text: "The code is under GPL-2.0, which allows commercial use, but the patented algorithm is not covered. Contact the authors before any commercial use." },
  alphafold3: { title: LIMITED, text: "The code is under Apache-2.0, which allows commercial use, but the model weights are for non-commercial use only and must be requested from Google DeepMind." },
  "ril-contour": { title: LIMITED, text: `The license allows research purposes only, and no clinical use. ${ASK}` },
  bitenet: { title: NOT_FREE, text: "This tool has no open license. Ask the authors for an academic or commercial license before you use it." },
  "swiss-pdbviewer": { title: "Proprietary software", text: "It cannot be modified or redistributed without permission. Check its terms before any commercial use." },
  blast2go: { title: "Proprietary software", text: "The Basic edition is free with an activation key. Check its terms before any commercial use." },
};

const CHOICE = /dual-licensed|academic free/i;
const PARTIAL = /no commercial redistribution|no inclusion in commercial|MIT AND .*non-commercial/i;
const NON_COMMERCIAL =
  /non-?\s?commerc|\bNC\b|academi|non-?profit|not-for-profit|research (use|only|purpose)|no commercial|NPOSL|personal,/i;
const PROPRIETARY = /proprietary|requires license/i;
/** "Free to use, including commercially": the words above can appear in a license that allows it. */
const PERMISSIVE = /^free[^;]*, including/i;

function kindOf(license: string): "non-commercial" | "partial" | "proprietary" | null {
  if (PERMISSIVE.test(license) || CHOICE.test(license)) return null;
  if (PARTIAL.test(license)) return "partial";
  if (NON_COMMERCIAL.test(license)) return "non-commercial";
  return PROPRIETARY.test(license) ? "proprietary" : null;
}

const DECLARED = {
  "non-commercial": "this tool is not free for commercial use",
  partial: "the license of this tool limits commercial use",
  proprietary: "this tool has a proprietary license",
};

/** `corrected`: a moderator changed the license, so it no longer comes from the source of the record. */
export function recordLimit(r: CatalogRecord, corrected = false): UseLimit | null {
  if (!r.license) return null;
  const official = corrected ? undefined : r.sources?.license;
  const source = official && read(official.url, "Read the license");
  if (official && Object.hasOwn(RECORD_LIMITS, r.id)) return { ...RECORD_LIMITS[r.id], source };
  const kind = kindOf(r.license);
  if (!kind) return null;
  if (official) {
    return { title: NOT_FREE, text: "The authors limit the free use of this tool. Read the license, and ask them for permission before any commercial use.", source };
  }
  const who = corrected ? "its license" : r.origin === "bio.tools+Bioconda" ? "bio.tools or Bioconda" : r.origin;
  return { title: "", text: `According to ${who}, ${DECLARED[kind]}. Check with the authors.`, unverified: true };
}
