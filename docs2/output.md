# Output data

Start in the directory you supplied with `-o`. For the GUI, open the `results/` directory inside your run folder. For the tutorial, open `tests/demo/target/`.

## Which file contains my score?

The examples below use an AFR target and, where applicable, a EUR base.

| Analysis | File | Final score |
| --- | --- | --- |
| RR, individual target tuning, one base | `prs-combined_AFR-EUR/AFR_weighted_combined_preds.dat` | `Weighted` |
| RR, individual target tuning, target alone | `prs-single_AFR/quantify/AFR_quantify_preds.dat` | `prs` |
| RR, summary target tuning, or CS | `validation/scores.dat` | `PRS` |
| Direct port, all genotyped participants | `prs-port_AFR-EUR/all_scores.dat` | `PRS` |
| Direct port, validation participants | `prs-port_AFR-EUR/scores.dat` | `PRS` |

A GWAS and an LD panel can produce fitted SNP weights. To calculate a PRS for a person, you need that person's genotypes. To measure validation accuracy, you also need an independent phenotype. [Score another sample](tools.md#score-another-sample) with saved weights.

## SNP weights

| Analysis | File | Weight column |
| --- | --- | --- |
| RR, individual target tuning, one base | `prs-combined_AFR-EUR/AFR_weighted_combined_snp_weights.dat` | `effect` |
| RR, individual target tuning, target alone | `prs-single_AFR/quantify/AFR_quantify_snp_weights.dat` | `effect` |
| RR, summary target tuning | `AFR/snp_weights_weighted_model.dat` | `beta1` for a target alone, `beta3` with a base |
| CS | `AFR/snp_weights_weighted_model.dat` | `beta3` |

With multiple bases, use the combined directory named for the target and bases. The terminal prints the exact SNP weights path at the end of the run.

## Validation

For individual RR, open the file ending in `_var_explained.txt` beside the predictions. In a cross-population run, `Prob` gives the weights assigned to the three models. Read `Est` on the `Weighted` row for the final estimate. [See the worked example](results.md).

For binary validation, `binary_evaluation.tsv` gives the case and control counts, AUC and Nagelkerke R². For a continuous trait, Pearson r measures the correlation between the score and observed trait. Adjusted R² corrects the squared correlation for the validation sample size.

## Reports and diagnostics

| File | When to open it |
| --- | --- |
| `base-model.config` | To apply a saved base to another target. Keep the model directory together. |
| `logs/run.log` | To check which input files, tuning data and estimator were used. |
| `logs/steps.log` | To find the failing command, excluded variants or missing chromosomes. |
| `AFR/fold_screen.tsv` | To check which summary-tuning splits retained candidates. |
| `AFR/fold_selection.tsv` | To inspect model selection across summary splits. |
| `chromosome_correlations.tsv` | To inspect the CS correlation estimates by chromosome. |
| `comparison.tsv` | To compare RR tuning choices requested together. |
| `timing.tsv` | To find the elapsed time for individual processing steps. |

To make a report after a command-line run with `-o tests/fit`, run

```sh
./bridgePRS-2 tools plot tests/fit
```

Open `tests/fit/plots/BridgePRS_plots.pdf`. Repeating the command saves a numbered copy.
