# Background

Suppose you have a genome-wide association study (GWAS) of a trait in 20,000 people of African ancestry and a larger study of the same trait in 80,000 people of European ancestry. How much does the larger study help you predict the trait in people of African ancestry?

In the [demo](demo.md), the African ancestry study is the **target** and the European ancestry study is the **base**. The target is always the population in which you want to make predictions. You can use the target alone or add up to three independent base GWAS.

## From a GWAS to a polygenic score

A GWAS estimates the association between each variant and the trait. Here is the first SNP in the AFR example, with values rounded.

| SNP | Effect allele | Other allele | Effect | Standard error | P value |
| --- | --- | --- | ---: | ---: | ---: |
| rs9442373 | C | A | 0.00378 | 0.0100 | 0.706 |

For a quantitative trait, the effect estimates the change in the trait per copy of the effect allele. For a binary trait, a logistic GWAS can report an odds ratio or its logarithm. See [GWAS columns](inputs.md#gwas-summary-statistics) for the corresponding settings.

Nearby variants often occur together. This correlation, called **linkage disequilibrium** (LD), means that several associations may reflect the same underlying signal. BridgePRS-2 uses an LD reference panel to estimate SNP weights that account for correlations between variants.

To calculate a person's **polygenic risk score** (PRS), multiply the count of each effect allele by its fitted weight and add the contributions. A person with two copies of C at rs9442373 contributes twice the fitted weight for C at that position.

## Why combine populations?

A SNP may tag a causal variant closely in one ancestry and poorly in another. Allele frequencies and effect sizes can also differ. Using the target GWAS and a reference panel that represents the target lets BridgePRS-2 account for some of these differences.

## Bayesian ridge regression

The original [BridgePRS paper](https://doi.org/10.1038/s41588-023-01583-9) describes how to use an estimate from the base as a prior for the target. BridgePRS-2 uses Bayesian ridge regression (RR) by default.

- **Stage 1** estimates effects from the target GWAS alone.
- **Stage 2** updates a base prior with evidence from the target GWAS. With several bases, each contributes its own set of candidate scores.
- **Stages 1 + 2** fits a combination of both sets of candidates.

With individual tuning data, the final score weights the three predictions according to their cross-validation performance. With GWAS summaries alone, BridgePRS-2 uses simulated partitions to fit and combine scores. See [how tuning works](pipeline.md).

## Continuous shrinkage

Continuous shrinkage (CS) allows different amounts of shrinkage at different SNPs. For several GWAS, the model shares SNP-specific shrinkage while using each study's own LD. The optional `--crossCorrs` flag lets it estimate correlations between the studies' effects.

CS fits effects from summary statistics. Individual genotypes and phenotypes can be used to evaluate the resulting score. To tune the target with individual records, choose RR.

## How to assess a score

Reserve participants who took no part in discovery or tuning. For a continuous trait, compare predicted scores with measured values using Pearson correlation or R². For a binary trait, use the area under the ROC curve (AUC) to assess how well the score ranks cases above controls.

[Compare the demo predictions](results.md) or [choose a command](guide.md).
