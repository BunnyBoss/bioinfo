---
title: Command-Line & Conda Essentials
description: Practical Unix patterns and Bioconda environment setup for reproducible bioinformatics.
sidebar:
  order: 2
---

Almost all bioinformatics workflows rely on a Unix shell to connect specialized command-line tools and manage isolated software environments.

## 1. Five Shell Patterns You Will Use Every Week

### Stream compressed files without unpacking

Sequencing files are large; avoid writing giant uncompressed intermediates:

```bash
zcat sample_R1.fastq.gz | head -n 8
```

*(On macOS, use `gzcat` or `gzip -dc` instead of `zcat`.)*

### Parse tab-separated tables safely with `awk`

Skip header comments (`#`) and filter column 6 (`QUAL >= 30`) in a VCF:

```bash
gzip -dc variants.vcf.gz | awk -F'\t' '!/^#/ && $6 >= 30 { print $1, $2, $4, $5, $6 }'
```

### Count unique feature types in a GTF

```bash
awk -F'\t' '!/^#/ { count[$3]++ } END { for (k in count) print k, count[k] }' annotation.gtf
```

### Loop cleanly over sample pairs

```bash
for r1 in data/*_R1.fastq.gz; do
  sample=$(basename "$r1" _R1.fastq.gz)
  r2="data/${sample}_R2.fastq.gz"
  echo "Processing $sample ($r1 + $r2)"
done
```

---

## 2. Clean Software Environments with Miniforge + Bioconda

Never install bioinformatics CLI tools into your system Python or mix conflicting versions globally. Use **Miniforge** (`conda` + `mamba` preconfigured for `conda-forge`) and add `bioconda`:

```bash
# Configure channels in strict priority order
conda config --add channels bioconda
conda config --add channels conda-forge
conda config --set channel_priority strict
```

Create an isolated project environment:

```bash
mamba create -n rnaseq-qc fastqc multiqc samtools subread -y
conda activate rnaseq-qc
```

Export exact versions so anyone (including your future self) can recreate it:

```bash
conda env export --from-history > environment.yml
```

:::caution[Why channel order matters]
Setting `channel_priority strict` with `conda-forge` above `bioconda` prevents broken C/C++ shared library mismatches (`libcurl`, `openssl`, `htslib`).
:::
