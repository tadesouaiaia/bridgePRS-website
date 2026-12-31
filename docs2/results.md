# Demo Results

[Open the one-page report (PDF)](assets/BridgePRS-2_run.pdf){.primary}

The [demo](demo.md) predicts a simulated trait in **1,000 African ancestry participants**. With the European base, the final score explains **5.46%** of the variation in the validation sample (adjusted R²). The target-only score explains **1.95%**.

[![Tutorial report with model performance, validation scores and the two GWAS](assets/report.png)](assets/BridgePRS-2_run.pdf)

## Download the results

| File | Contents |
| --- | --- |
| [Individual scores](assets/example/AFR_weighted_combined_preds.dat){download="AFR_weighted_combined_preds.dat"} | One row per validation participant. The final PRS is in `Weighted`. |
| [SNP weights](assets/example/AFR_weighted_combined_snp_weights.dat){download="AFR_weighted_combined_snp_weights.dat"} | 4,812 variants. Each `effect` applies to one copy of `effect.allele`. |
| [Model performance](assets/example/AFR_weighted_combined_var_explained.txt){download="AFR_weighted_combined_var_explained.txt"} | Model weights, adjusted R² and 95% bootstrap intervals. |

## How much did the base contribute?

| Score | Information used | Pearson r | Adjusted R² |
| --- | --- | ---: | ---: |
| Stage 1 | AFR target GWAS | 0.1431 | 0.0195 |
| Stage 2 | EUR prior updated with the AFR GWAS | 0.2287 | 0.0513 |
| Stages 1 + 2 | Candidates from both stages fitted together | 0.2326 | 0.0531 |
| **Weighted** | **Weighted average of the three predictions** | **0.2356** | **0.0546** |

The model weights come from cross-validation in the tuning sample. The scatterplot shows the squared correlation in the separate validation sample (R² = 0.056). The bars show adjusted R².

## Where are my files?

The tutorial, GUI and command-line demo all use `tests/out/` for the first run. Subsequent runs use `tests/out-1/`, `tests/out-2/` and so on.

| File | Location within the run folder |
| --- | --- |
| PDF report | `BridgePRS-2_run.pdf` |
| Individual scores, SNP weights and model performance | `results/prs-combined_AFR-EUR/` |
| Run log | `results/logs/run.log` |

See [Output data](output.md) for other models.
