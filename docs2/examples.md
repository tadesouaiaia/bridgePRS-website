# Use cases

Run these examples from the extracted software folder. Each uses the same AFR target, EUR base and EAS study as the [demo files](inputs.md). Give each run a fresh output directory.

## One population

With only an AFR GWAS, fit a single-population score.

```sh
./bridgePRS-2 pipeline target data/afr.config -o tests/single
```

With the supplied tuning records, read the `prs` column in `tests/single/prs-single_AFR/quantify/AFR_quantify_preds.dat`. For GWAS summaries alone, add `--tuneData sumstats` and use `beta1` in the final weight file.

## Individual data in both populations

The [demo run](demo.md) tunes both studies with individual records. You can request that choice explicitly.

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config \
    --tuneData indiv -o tests/individual
```

## Summary statistics only

Use one GWAS, SNP list and LD reference per study. For your own GWAS, the two configs can omit `GENOTYPE_PREFIX`, `TUNING_PHENOTYPES` and `VALIDATION_PHENOTYPES`.

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config \
    --tuneData sumstats -o tests/summary
```

Read `beta3` in `tests/summary/AFR/snp_weights_weighted_model.dat`. The included AFR config also has a validation sample, so the example writes `tests/summary/validation/scores.dat`. With GWAS summaries alone, save the SNP weights for [scoring later](tools.md#score-another-sample).

## Different tuning data for base and target

For a public EUR GWAS and an AFR study with its own tuning sample, use

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config \
    --baseTuneData sumstats --targetTuneData indiv -o tests/mixed
```

For the reverse situation, use `--baseTuneData indiv --targetTuneData sumstats`. Leaving both at `auto` lets the program choose from each study's available inputs.

## Apply the same base to two targets

Fit the EUR base once. Use individual tuning for AFR and summaries for EAS.

```sh
./bridgePRS-2 pipeline base data/eur.config --tuneData sumstats --prepare-port -o tests/eur
./bridgePRS-2 pipeline target data/afr.config --model tests/eur/base-model.config \
    --tuneData indiv -o tests/afr
./bridgePRS-2 pipeline target data/eas.config --model tests/eur/base-model.config \
    --tuneData sumstats -o tests/eas
```

The first command also prepares weights for the direct port example below. For a saved model built with a different seed or fold count, keep those settings when applying paired priors.

## Apply a base score directly

Use the saved model from the preceding example. The target needs genotypes. A phenotype file is optional for evaluation.

```sh
./bridgePRS-2 pipeline target data/afr.config --model tests/eur/base-model.config \
    --port -o tests/port
```

Open `tests/port/prs-port_AFR-EUR/all_scores.dat` for all genotyped individuals.

## Save two bases together

To predict in AFR using EUR and EAS studies, list both bases after AFR.

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config data/eas.config -o tests/two
```

To save the two studies before choosing a target, use the following pair of commands.

```sh
./bridgePRS-2 pipeline base --config_files data/eur.config data/eas.config -o tests/bases
./bridgePRS-2 pipeline target data/afr.config --model tests/bases/base-model.config -o tests/target
```

To add a third base, append its config to the list supplied to `pipeline base`. Give each study a distinct `POP` name.

## Estimate effect correlations

Use GWAS files with standard errors. The first command fits RR with a calibrated base prior. The second fits CS with chromosome-specific effect correlations.

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config \
    --estimator rr --crossCorrs -o tests/rr-corr
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config \
    --estimator cs --crossCorrs -o tests/cs
```

## Compare tuning choices

To keep the same base tuning and compare the target options, use

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config \
    --baseTuneData sumstats --targetTuneData indiv,sumstats -o tests/compare
```

Open `tests/compare/comparison.tsv`. Keep the final validation sample separate when choosing an analysis for a new study.
