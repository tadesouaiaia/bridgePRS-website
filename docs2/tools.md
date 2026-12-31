# Tools

## Create a config

Run this from the software folder to create `study.config` for the example AFR GWAS.

```sh
./bridgePRS-2 tools make-config --pop AFR \
    --sumstats-prefix data/pop_AFR/sumstats/AFR.chr \
    --sumstats-suffix .glm.linear.gz --sumstats-size 20000 \
    --ld-path data/1000G_sample --snp-file data/qc_snplist.txt \
    -o study.config
```

This example uses summary statistics. For individual tuning, add `--genotype-prefix` and `--tuning-phenotypes`. For validation, add `--genotype-prefix` and `--validation-phenotypes`. The [GUI](gui.md) can write these files for you.

## Check the inputs

To check one config, run

```sh
./bridgePRS-2 tools check-pop --config_files study.config -o tests/check-afr
```

To check every GWAS row and prepare a command for the full analysis, run

```sh
./bridgePRS-2 tools setup --config_files data/afr.config data/eur.config \
    --full-check -o tests/check
```

Open `tests/check/run-command.txt` to see the proposed command. By default, `tools setup` samples up to 128 rows per chromosome file or 512 rows from a genome-wide file.

## Score another sample

Use the fitted SNP weights from the [tutorial](tutorial.md). This example scores all participants in the AFR genotype files.

```sh
./bridgePRS-2 call evaluate \
    --weights tests/out/results/prs-combined_AFR-EUR/AFR_weighted_combined_snp_weights.dat \
    --column effect --bfile data/pop_AFR/genotypes/chr \
    --out scores.dat
```

`--bfile` is the path up to the chromosome number. Each chromosome needs matching `.bed`, `.bim` and `.fam` files. The output has two columns, `IID` and `PRS`.

For a quantitative trait, supply independent validation phenotypes to score just those participants and calculate Pearson r and adjusted R².

```sh
./bridgePRS-2 call evaluate \
    --weights tests/out/results/prs-combined_AFR-EUR/AFR_weighted_combined_snp_weights.dat \
    --column effect --bfile data/pop_AFR/genotypes/chr \
    --pheno data/pop_AFR/phenotypes/AFR_valid.dat --phenotype y \
    --out validation.dat
```

The default example matches 4,812 SNPs in 1,000 participants. The raw allele sum can differ from the fitted prediction by an intercept. See [weight columns for other models](output.md#snp-weights).

## Other commands

| Command | Purpose |
| --- | --- |
| `tools plot` | Regenerate a completed run’s PDF. A numbered copy preserves the original. |
| `tools check-requirements` | Check the executable and, with configs, the run requirements. |
| `tools create-configs` | Generate configs from a study directory laid out like the example data. |
| `tools check-pops` and `tools check-data` | Check several populations together. |
| `tools reformat-sumstats` | Write standardised GWAS files under `inputs/`. |

Append `--help` for an example, such as `./bridgePRS-2 tools plot --help`.

## Debugging and testing

Use `./bridgePRS-2 call` to list the individual subroutines used by the pipeline. To inspect the arguments for one subroutine, run it with `--help`, for example `./bridgePRS-2 call evaluate --help`.
