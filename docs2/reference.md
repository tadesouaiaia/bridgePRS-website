# Custom LD panels

Choose reference participants representative of each discovery GWAS. Use the same genome build and variant IDs as your summary statistics. You can share the genotype files across studies and select a different set of reference individuals for each.

## Directory layout

For a panel containing African and European ancestry samples, arrange the PLINK binary files and sample lists like this.

```text
reference/
    AFR_IDs.txt
    EUR_IDs.txt
    chr1.bed
    chr1.bim
    chr1.fam
    ...
    chr22.bed
    chr22.bim
    chr22.fam
```

Use SNP-major BED files, the correct chromosome in column 1 of the BIM file, and the same set of unique individual IDs in the FAM files. A missing trio can exclude a chromosome. If only part of a trio is present, complete the files before running.

## Select reference individuals

Use two columns, family ID and individual ID, with no header. The first rows of the supplied `AFR_IDs.txt` are

```text
HG01879 HG01879
HG01880 HG01880
```

Match the second column to the IID in each chromosome's FAM file. For a GWAS called AFR1 using that sample list, set

```ini
POP=AFR1
LD_PATH=reference
LDPOP=AFR
```

## Check variant coverage

Compare the IDs in your SNP list with column 2 of the BIM files and the GWAS ID column. Confirm that the alleles refer to the same variant. A chromosome with no eligible markers cannot contribute an LD estimate.

Use [tools setup](tools.md#check-the-inputs) with `--full-check` to inspect the study before fitting it. If you need a reference panel, [download the 1000 Genomes genotypes](ld-panels.md).
