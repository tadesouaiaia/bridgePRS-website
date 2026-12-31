# Commands

Run the commands from the directory containing `bridgePRS-2` and `data/`. Use a new or empty output directory for each analysis. In Windows PowerShell, replace `./bridgePRS-2` with `.\bridgePRS-2.exe` and enter each command on one line.

| Task | Command |
| --- | --- |
| Follow a guided example | [`tutorial`](tutorial.md) |
| Select files and save configs | [`gui`](gui.md) |
| Check files, create configs or make a PDF | [`tools`](tools.md) |
| Fit a score, from one study or several | [`pipeline go`](#run-the-full-pipeline) |
| Save one or more bases | [`pipeline base`](#build-a-reusable-base) |
| Fit a single study or use a saved model | [`pipeline target`](#analyse-a-target) |
| Run a calculation such as scoring a new sample | [`call`](tools.md#score-another-sample) |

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
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config -o tests/fit
./bridgePRS-2 tools plot tests/fit
```

Read the [output files](output.md) or open `tests/fit/plots/BridgePRS_plots.pdf`. To run a single population, supply only the target config.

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

RR uses `--tuneData auto` by default. BridgePRS-2 checks each study separately for genotypes and tuning phenotypes. If both are present, it uses individual tuning. Otherwise it uses GWAS summaries.

Choose `--tuneData indiv` or `--tuneData sumstats` to request one method. In a full run, `--baseTuneData` and `--targetTuneData` override that choice for their respective stages. [See mixed tuning examples](examples.md#different-tuning-data-for-base-and-target).

## Estimate SNP effects

| Option | Effect estimation | Target tuning |
| --- | --- | --- |
| `--estimator rr` | Bayesian ridge regression, with a fitted prior from each base | Individual or summary |
| `--estimator cs` | Continuous shrinkage, shared across GWAS at each SNP | Summary |

With at least one base, add `--crossCorrs` to estimate effect correlations. RR calibrates each base against the target. CS estimates correlations across studies on each chromosome. Supply GWAS standard errors for CS and for RR with `--crossCorrs`.

## Command help

```sh
./bridgePRS-2 pipeline go --help
./bridgePRS-2 pipeline go --estimator cs --help
./bridgePRS-2 tools --help
./bridgePRS-2 call
```

[All pipeline options](options.md) · [Worked examples](examples.md)
