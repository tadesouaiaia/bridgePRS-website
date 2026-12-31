# Background

BridgePRS was developed to improve polygenic risk score (PRS) prediction in populations under-represented in genome-wide association studies (GWAS). It combines a GWAS from the population of interest (the **target**) with a more powerful GWAS of the same trait from another population (the **base**).

In the [BridgePRS-2 demo](demo.md), the target GWAS includes 20,000 people of African ancestry and the base GWAS includes 80,000 people of European ancestry.

## GWAS summary statistics

A GWAS tests the association between each genetic variant and a trait. For an introduction to GWAS, see [this review](https://www.ncbi.nlm.nih.gov/pubmed/29484742).

- For a continuous trait such as height, the effect size (BETA) estimates the change in the trait per copy of the effect allele.
- For a binary trait such as disease status, a logistic GWAS usually reports an odds ratio or a log odds ratio.
- The P value tests the null hypothesis of no association at that SNP.

The first three SNPs in the African ancestry example are shown below, with selected columns and rounded values.

| CHROM | ID | REF | A1 | A1_FREQ | OBS_CT | SE | BETA | P |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | rs9442373 | A | C | 0.521 | 20000 | 0.0100 | 0.00378 | 0.706 |
| 1 | rs1739855 | C | T | 0.175 | 20000 | 0.0132 | −0.02496 | 0.0583 |
| 1 | rs16824588 | C | T | 0.575 | 20000 | 0.0100 | −0.00256 | 0.798 |

Here A1 is the effect allele and A1_FREQ is its frequency. OBS_CT is the sample size and SE is the standard error of BETA. See [Input data](inputs.md#gwas-summary-statistics) for the file formats and column names.

## PRS basics

- A polygenic score is a weighted sum of the number of effect alleles an individual carries at each SNP.
- PRS methods differ in how they select SNPs and estimate their weights. Nearby SNPs are often correlated through linkage disequilibrium (LD). BridgePRS uses [LD reference panels](ld-panels.md) to account for these correlations.
- The original BridgePRS uses individual genotypes and phenotypes to tune the model. **BridgePRS-2 also supports tuning with GWAS summary statistics and reference LD alone.** The base and target can use different tuning data.
- To assess predictive accuracy, apply the score to individuals who took no part in the GWAS or tuning. For continuous traits, the [demo results](results.md) show how much variation in the trait the score explains. For binary traits, BridgePRS-2 also reports the area under the ROC curve (AUC).

## Cross-population analysis

### The PRS portability problem

A PRS estimated in one population often predicts less accurately in another. For example, a SNP that tags a causal variant closely in Europeans may be a poor marker for the same variant in a population of African ancestry.

With a single-population method, a researcher may have to choose between a small GWAS in the target population and a much larger GWAS in another population.

### The BridgePRS solution

BridgePRS uses both GWAS. [Figure 1 of the original Nature Genetics paper](https://www.nature.com/articles/s41588-023-01583-9/figures/1) illustrates the three models used in the individually tuned Bayesian ridge regression analysis.

- **M1 (Stage 2)** uses SNP effects estimated in the base population as prior information. The target GWAS updates these estimates.
- **M2 (Stage 1)** estimates SNP effects using the target GWAS alone, with prior distributions centred on zero.
- **M3 (Stages 1 + 2)** combines the candidate scores from M1 and M2 using ridge regression.

How much the base GWAS contributes depends on the trait and the populations. With individual-level tuning, BridgePRS weights the predictions from the three models according to their cross-validation performance in the target tuning sample. The final score is labelled **Weighted** in the results.

BridgePRS-2 can incorporate up to three base GWAS. It can also estimate correlations between SNP effects across populations. See [Pipeline](pipeline.md) for the estimation and tuning procedures.
