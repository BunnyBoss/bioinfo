---
title: Free Setup & Compute Resources
description: How to learn and run real bioinformatics workflows without paying for cloud servers.
sidebar:
  order: 2
---

You do **not** need an expensive workstation or paid cloud credits to learn bioinformatics well. Here is the standard free toolkit we design `bioinfo.si` lessons around.

## 1. Interactive Python & Visualization: Google Colab

- **Cost:** Free tier includes CPU and periodic GPU/TPU access inside any browser.
- **Best for:** `Biopython`, `pandas`, exploratory RNA-seq visualization, `Scanpy`, protein structure/sequence ML demos, and statistical plotting.
- **How `bioinfo.si` uses it:** Every notebook lab on this site links to an open `.ipynb` file you can launch directly in Google Colab or download and upload yourself.

## 2. Local Terminal Environment (Laptop)

- **Windows:** Install **WSL2 (Ubuntu)** so you get a real Linux shell natively on Windows.
- **macOS / Linux:** Use your native Terminal + [Miniforge](https://conda-forge.org/download/) (`conda` + `mamba`) with the `bioconda` channel configured.
- **Editor:** **VS Code** (free) with Python, R, Nextflow, and Remote-WSL/SSH extensions.

## 3. Free Heavy NGS Workflows (When a Laptop Isn't Enough)

Standard alignment or large-cohort variant calling can exceed Colab's RAM or disk limits. Use these free public platforms instead:

| Platform | Best Use Case | Cost / Limits |
| :--- | :--- | :--- |
| **Galaxy (`usegalaxy.org` / `usegalaxy.eu`)** | GUI-based NGS pipelines (FastQC, STAR, HISAT2, DESeq2) | Free academic compute quotas |
| **GitHub Codespaces** | Running `Nextflow`, `Snakemake`, and Linux CLI tools in a browser VS Code | Free monthly core-hour quota on GitHub Free |
| **Google Colab** | Python, Biopython, ML/protein models, exploratory plots | Free runtime (session time & RAM limits apply) |

## 4. Public Datasets for Practice

Never wait for your own wet-lab data to practice:

- **NCBI GEO & SRA / ENA:** Public raw sequencing reads (`FASTQ`) and expression matrices.
- **Ensembl & UCSC Genome Browser:** Reference genomes (`FASTA`) and gene annotations (`GTF`/`GFF3`).
- **UniProt & RCSB PDB / AlphaFold DB:** Protein sequences and 3D structures (`.cif`/`.pdb`).
- **gnomAD & ClinVar:** Human population allele frequencies and clinical variant interpretations.
