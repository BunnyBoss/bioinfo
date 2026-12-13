---
title: "Essential Free Bioinformatics Databases Every Student Should Bookmark"
description: A practical reference map of open genomic, transcriptomic, protein, variant, and pathway databases for learning and portfolio projects.
date: 2026-12-12
authors:
  - editorial
tags:
  - trends
  - databases
  - careers
---

Budding bioinformaticians often ask where to find real, trustworthy datasets without needing lab funding. Every major public archive listed below is completely free to browse, query by API, and download for reproducible student projects.

## 1. Sequences & Genomes

- **Ensembl:** Reference genomes (`FASTA`), transcript models (`GTF`/`GFF3`), variant effect predictions (VEP), and cross-database ID mapping.
- **NCBI GEO & SRA / ENA:** Public raw sequencing reads (`FASTQ`) and processed gene-expression matrices—ideal for practicing RNA-seq QC and reproducing published figures.

## 2. Proteins & 3D Structures

- **UniProtKB:** Canonical protein sequences, functional domains, post-translational annotations, and cross-references across organisms.
- **RCSB PDB & AlphaFold Protein Structure Database:** Experimental X-ray/cryo-EM structures (`.cif`/`.pdb`) alongside predicted AlphaFold models with per-residue confidence (`pLDDT`).

## 3. Human Variants & Pathways

- **gnomAD & ClinVar:** Population allele frequencies and clinical pathogenicity classifications (`Pathogenic`, `Benign`, `VUS`) used in variant interpretation pipelines.
- **Reactome & STRING:** Curated biological pathways and protein-protein interaction networks for turning gene lists into testable hypotheses.

## How to Pick Your First Practice Dataset

Pick one published paper in **GEO** with 6–12 bulk RNA-seq samples (`Control` vs. `Treated`), download its count matrix, and practice PCA + volcano plotting in [RNA-seq Count Exploration](/frameworks/03-rnaseq-exploration/).
