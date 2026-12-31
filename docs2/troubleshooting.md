# Troubleshooting

## The program cannot find a file

Resolve filenames in a config from the config's own folder. Resolve the config path and `-o` from the folder where you run the command. For chromosome files, join prefix, chromosome number and suffix and check that the resulting filename exists.

## A GWAS column is ambiguous

If a file contains two possible effect columns, choose one explicitly with `SSF-BETA`. Check the allele coded by that column and set `SSF-ALT` and `SSF-REF`. See [the column table](inputs.md#gwas-summary-statistics).

## A chromosome is missing

Check the GWAS, SNP list and LD panel for that chromosome. For PLINK data, keep each BED, BIM and FAM trio together. Look for `SKIP_CHR` in `logs/steps.log`. A missing base chromosome can still contribute through the target-only branch if the target has usable data.

## No eligible model

Open the target's `fold_screen.tsv`. A zero under `nonconstant` means no score in that family varied. If `pass_split2` and `pass_split3` are positive but `pass_both` is zero, different candidates passed each screen. Check study sizes, effect allele orientation, variant overlap and reference ancestry.

`fold_selection.tsv` records the source used for each split. The summary pipeline can pool the successful splits if some fail. When none qualifies it stops without producing weights.

## I have SNP weights but no individual scores

Fitting a model from summaries yields a weight for each retained variant. Use [call evaluate](tools.md#score-another-sample) with a genotype panel to score individuals. A validation estimate also requires measured outcomes in a separate sample.

## The saved model cannot find the LD panel

Move the complete saved model folder together. For a relocated reference panel, supply `--base-ld EUR=/path/to/panel` with the study label used when building the base. When reusing paired summary folds, keep the original seed and fold count.

## I have validation phenotypes but no tuning phenotypes

With RR, leave tuning on `auto` or explicitly choose `sumstats`. Supply the genotype prefix and validation file. To tune with individual data, provide separate tuning participants.
