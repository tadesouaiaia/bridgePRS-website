# Commands

Run the commands from the directory containing `bridgePRS-2` and `data/`. In Windows PowerShell, replace `./bridgePRS-2` with `.\bridgePRS-2.exe` and enter each command on one line.

| Command | Purpose |
| --- | --- |
| [`tutorial`](tutorial.md) | Run an interactive demo and view the report. |
| [`gui`](gui.md) | Set up and run an analysis, or save config files for later. |
| [`pipeline go`](#run-the-full-pipeline) | Run the full analysis for one or more populations. |
| [`pipeline base`](#build-a-reusable-base) | Build a reusable model from one or more base GWAS. |
| [`pipeline target`](#analyse-a-target) | Analyse the target alone or with a saved base model. |
| [`tools`](tools.md) | Create configs, check inputs or regenerate a PDF. |
| [`call`](tools.md#debugging-and-testing) | Run individual subroutines for debugging and testing. |

## Prepare one config per study

Start with [the AFR and EUR configs](inputs.md) or use the GUI to create your own. Each config identifies a study, its GWAS files and LD reference. Add genotypes and phenotype files for individual tuning or validation.

Check the inputs before starting a long run.

```sh
./bridgePRS-2 tools setup --config_files data/afr.config data/eur.config --full-check -o tests/check
```

The proposed analysis command is in `tests/check/run-command.txt`.

## Run the full pipeline

List the target first and then up to three bases. `pipeline full` and `pipeline go` run the same analysis.

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config
```

The first run saves `tests/out/BridgePRS-2_run.pdf` and the [output files](output.md) in `tests/out/results/`. Subsequent runs use `tests/out-1/`, `tests/out-2/` and so on. Use `-o DIR` to choose another directory.

## Build a reusable base

```sh
./bridgePRS-2 pipeline base data/eur.config --tuneData sumstats -o tests/eur
```

Keep the entire `tests/eur/` folder. The file `base-model.config` points to the fitted priors and prepared GWAS files. One such file can describe [several bases](examples.md#save-two-bases-together).

## Analyse a target

Use the target config alone for a single population.

```sh
./bridgePRS-2 pipeline target data/afr.config -o tests/single
```

To add the EUR model, give its saved `base-model.config` to `--model`.

```sh
./bridgePRS-2 pipeline target data/afr.config --model tests/eur/base-model.config -o tests/afr
```

## Choose tuning data

BridgePRS-2 can tune a model using individual-level data (`--tuneData indiv`) or GWAS summary statistics (`--tuneData sumstats`).

With `--tuneData auto` (the default), BridgePRS-2 uses individual-level data when a population’s config lists both genotypes and tuning phenotypes. Otherwise, it uses GWAS summary statistics. Validation phenotypes are reserved for measuring prediction accuracy.

The program makes this choice separately for each population. For example, you can [tune the EUR base with summary statistics and the AFR target with individual-level data](examples.md#different-tuning-data-for-base-and-target) using `--baseTuneData sumstats --targetTuneData indiv`.

## Estimating SNP effects

By default, BridgePRS-2 estimates SNP effects sequentially using Bayesian ridge regression. It first estimates effects in each base population, then uses the target GWAS to update those estimates.

To use continuous shrinkage instead, add `--estimator cs` to the command.

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config --estimator cs
```

## Command help

```sh
./bridgePRS-2 pipeline go --help
./bridgePRS-2 tools --help
./bridgePRS-2 call
```

[All pipeline options](options.md) · [Worked examples](examples.md)
