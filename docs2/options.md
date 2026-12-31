# Options

## Study files and output

| Option | Use |
| --- | --- |
| `--config_files` | Target first, followed by zero to three bases for `pipeline go`. Supply bases only for `pipeline base`. |
| `--model FILE` | One saved `base-model.config` for `pipeline target`. It can cover several bases. |
| `-o DIR` or `--out DIR` | Choose an output directory. The demo defaults to `tests/out/`, then `tests/out-1/` and so on. |
| `--base-ld EUR=DIR` | Point a saved EUR model to a relocated LD panel. Substitute your study label. |
| `--phenotype y` | Name of the phenotype column. Default `y`. |
| `--binary 0` or `--binary 1` | Quantitative or binary outcome. The program checks the supplied coding against the data. |

## Tuning

| Option | Scope |
| --- | --- |
| `--tuneData` | Both stages of a full run, or the current stage of a separate run |
| `--baseTuneData` | Override the tuning choice for the bases in a full run |
| `--targetTuneData` | Override the tuning choice for the target in a full run |

All three take `auto`, `indiv` or `sumstats`. The default, `auto`, uses individual-level data for each study that supplies genotypes and tuning phenotypes. Otherwise it uses GWAS summary statistics. To compare both tuning methods, use `indiv,sumstats`.

For example, `--tuneData sumstats --targetTuneData indiv` requests summary tuning for every base and individual tuning for the target.

## Estimation

| Setting | Where to use it |
| --- | --- |
| Bayesian ridge regression (default) | Estimate SNP effects in a single population or use a prior from each base GWAS. |
| `--estimator cs` | Continuous shrinkage using GWAS summaries with standard errors. |
| `--crossCorrs` | Estimate SNP-effect correlations between studies. Requires at least one base. Supply standard errors for every GWAS. |
| `--prepare-port` | Prepare a portable score when fitting a summary base. |
| `--port` | Apply existing weights to genotypes. Omit the target estimator, correlation and tuning options. |

Choose the estimator when analysing a target. A separate `pipeline base` run takes the base tuning choice and prepares data for either estimator.

## Reproducibility and computation

| Option | Default | Meaning |
| --- | ---: | --- |
| `--cores` | 2 | Number of workers requested |
| `--seed` | 20261218 | Random seed. Keep this with a saved summary model. |
| `--folds` | 5 | Number of simulated GWAS partitions for summary tuning |
| `--fst` | 0.1 | Population differentiation parameter used to set the range of prior strengths |

## Continuous shrinkage sampler

| Option | Default | Meaning |
| --- | ---: | --- |
| `--iterations` | 2000 | Total sampling iterations |
| `--burn-in` | 1000 | Initial iterations discarded |
| `--thin` | 5 | Interval between retained draws |
| `--scale-prior` | bounded | Prior on the shrinkage scale |

For [column mappings](inputs.md#gwas-summary-statistics), edit the individual study config. For examples of valid option combinations, see [Use cases](examples.md).
