# Commands

Run the commands from the directory containing `bridgePRS-2` and `data/`. In Windows PowerShell, replace `./bridgePRS-2` with `.\bridgePRS-2.exe` and enter each command on one line.

| Command | Purpose |
| --- | --- |
| [`tutorial`](tutorial.md) | Run an interactive demo and view the report. |
| [`gui`](gui.md) | Set up and run an analysis, or save config files for later. |
| [`pipeline go`](#running-the-full-pipeline) | Run the full analysis for one or more populations. |
| [`pipeline base`](#building-a-reusable-base-model) | Build a reusable model from one or more base GWAS. |
| [`pipeline target`](#analysing-a-target-population) | Analyse the target alone or with a saved base model. |
| [`tools`](tools.md) | Create configs, check inputs or regenerate a PDF. |
| [`call`](tools.md#debugging-and-testing) | Run individual subroutines for debugging and testing. |

## Preparing Config Files

Prepare one config file for each GWAS. See [Input Data → Config Files](inputs.md#config-files) for the required fields and a complete example.

### Creating Config Files with the GUI

Run `./bridgePRS-2 gui` to [select your files and save the configs](inputs.md#creating-config-files-with-the-gui). On the review screen, choose **Save Config Files and Exit** to run the analysis later.

### Checking config files

Use `tools setup` to check the files before starting an analysis.

```sh
./bridgePRS-2 tools setup --config_files data/afr.config data/eur.config --full-check -o tests/check
```

The proposed analysis command is in `tests/check/run-command.txt`.

## Running the full pipeline

List the target first and then up to three bases. `pipeline full` and `pipeline go` run the same analysis.

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config
```

The first run saves `tests/out/BridgePRS-2_run.pdf` and the [output files](output.md) in `tests/out/results/`. Subsequent runs use `tests/out-1/`, `tests/out-2/` and so on. Use `-o DIR` to choose another directory.

## Building a reusable base model

```sh
./bridgePRS-2 pipeline base data/eur.config --tuneData sumstats -o tests/eur
```

Keep the entire `tests/eur/` folder. The file `base-model.config` points to the fitted priors and prepared GWAS files. One such file can describe [several bases](examples.md#save-two-bases-together).

## Analysing a target population

Use the target config alone for a single population.

```sh
./bridgePRS-2 pipeline target data/afr.config -o tests/single
```

To add the EUR model, give its saved `base-model.config` to `--model`.

```sh
./bridgePRS-2 pipeline target data/afr.config --model tests/eur/base-model.config -o tests/afr
```

## Selecting Tuning Data

BridgePRS-2 can perform tuning using individual-level genotype and phenotype data (`--tuneData indiv`) or GWAS summary statistics (`--tuneData sumstats`).

By default (`--tuneData auto`), BridgePRS-2 uses individual-level data when available. It checks each population separately and uses GWAS summary statistics if either genotypes or tuning phenotypes are missing.

To use [different tuning data for the base and target](examples.md#different-tuning-data-for-base-and-target), set `--baseTuneData` and `--targetTuneData` separately. This example uses GWAS summary statistics for the EUR base and individual-level data for the AFR target.

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config \
    --baseTuneData sumstats --targetTuneData indiv
```

## Estimating SNP effects

By default, BridgePRS-2 estimates SNP effects sequentially using Bayesian ridge regression. It first estimates effects in each base population, then uses the target GWAS to update those estimates.

To use continuous shrinkage instead, add `--estimator cs` to the command.

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config --estimator cs
```

## Estimating cross-population effect correlations

Add `--crossCorrs` to estimate the correlation between SNP effects in the base and target populations. This option is off by default. It requires at least one base GWAS and [standard errors](inputs.md#gwas-summary-statistics) for each GWAS.

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config --crossCorrs
```

With Bayesian ridge regression, BridgePRS-2 estimates a separate correlation between each base and the target and uses it to adjust the base prior. With continuous shrinkage (`--estimator cs --crossCorrs`), it estimates correlations among all populations for each chromosome.

## Getting help

```sh
./bridgePRS-2 pipeline go --help
./bridgePRS-2 tools --help
./bridgePRS-2 call
```

[All pipeline options](options.md) · [Worked examples](examples.md)
