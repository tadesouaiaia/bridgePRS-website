# Input Data

## Config Files

Use one config file for each GWAS. Put the target first on the command line. Use the same trait definition and compatible effect scales in all studies.

| Files | When needed |
| --- | --- |
| GWAS summary statistics, LD reference and SNP list | Each study used to fit SNP effects |
| Genotypes and tuning phenotypes | Each study tuned with individual records |
| Genotypes and validation phenotypes | The target, to measure accuracy |
| Genotypes alone | To apply saved SNP weights to new participants |

You can [create config files with the GUI](#creating-config-files-with-the-gui), use [tools make-config](tools.md#create-a-config) or write them by hand. Each line sets one value with `KEY=value`. A line beginning with `#` is a comment. Relative paths start in the folder containing the config.

Here is `data/afr.config` from the download.

```ini
POP=AFR
LDPOP=AFR
LD_PATH=1000G_sample
SUMSTATS_PREFIX=pop_AFR/sumstats/AFR.chr
SUMSTATS_SIZE=20000
SUMSTATS_SUFFIX=.glm.linear.gz
GENOTYPE_PREFIX=pop_AFR/genotypes/chr
TUNING_PHENOTYPES=pop_AFR/phenotypes/AFR_test.dat
VALIDATION_PHENOTYPES=pop_AFR/phenotypes/AFR_valid.dat
SNP_FILE=qc_snplist.txt
SSF-P=P
SSF-SNPID=ID
SSF-BETA=BETA
SSF-REF=REF
SSF-ALT=A1
```

The European base, `data/eur.config`, uses `POP=EUR`, `LDPOP=EUR`, an 80,000-person GWAS and its own genotypes and tuning file. It shares the LD directory and SNP list with AFR. Validation takes place in the target.

## Creating Config Files with the GUI

1. Run `./bridgePRS-2 gui` and [choose a workflow](gui.md#choose-a-workflow). For the demo, choose **Full Cross-Ancestry Pipeline**.
2. Enter the target population name, choose the LD reference folder and population, then select the GWAS files. Check the sample size and column names. Add genotypes and phenotypes if you plan to use individual-level data for tuning or validation.
3. Choose **Next** and enter the base population’s details. Use **Add another base** for each additional GWAS.
4. Check the analysis settings and choose **Review Settings and Run**. Edit the config paths if needed. The command shown on screen updates as you type.
5. Choose **Save Config Files and Exit** to save the files for later, or **Run** to save them and start the analysis.

For the first demo, the GUI saves `afr.config`, `eur.config` and `command.txt` in `tests/out/`. To run the analysis later, copy the command from `command.txt` into your terminal.

## LD reference panel

- `POP` gives the study a unique name. Use letters, numbers, hyphens and underscores.
- `LD_PATH` is the folder containing the PLINK files `chr1.bed`, `chr1.bim`, `chr1.fam` and the equivalent files for the other autosomes.
- `LDPOP` selects the reference sample list. For example, `LDPOP=AFR` uses `AFR_IDs.txt`. If omitted, the program uses `POP`.

In the GUI, select the **LD reference folder**. The **LD population** menu lists the names found in its `*_IDs.txt` files. For example, `data/1000G_sample/` contains **AFR**, **EAS** and **EUR**.

Two GWAS can share a panel. Give each its own `POP` and use the appropriate `LDPOP` for each. [Download a panel](ld-panels.md) or [prepare your own](reference.md).

## GWAS summary statistics

For **one file per chromosome**, the program inserts a chromosome number between `SUMSTATS_PREFIX` and `SUMSTATS_SUFFIX`. In the example, the first file is `data/pop_AFR/sumstats/AFR.chr1.glm.linear.gz`.

For **one genome-wide file**, replace both lines with a single path. Include a chromosome column.

```ini
SUMSTATS_FILE=gwas/height.tsv.gz
SUMSTATS_SIZE=20000
SSF-CHR=CHR
```

`SUMSTATS_SIZE` is the number of people in the discovery GWAS. Keep tuning, validation and LD sample counts separate. Use plain text or gzip, with a header and one row per variant. Use the same columns across chromosomes.

| Field | Example header | Config override | Details |
| --- | --- | --- | --- |
| Variant ID | ID | `SSF-SNPID` | Unique ID shared with the LD panel and SNP list |
| Effect allele | A1 | `SSF-ALT` | Allele counted by the effect estimate |
| Other allele | REF | `SSF-REF` | The second allele |
| Effect | BETA | `SSF-BETA` | Regression coefficient, log odds ratio or odds ratio |
| P value | P | `SSF-P` | Between 0 and 1 |
| Chromosome | #CHROM | `SSF-CHR` | Required for a genome-wide file, autosomes 1–22 |
| Standard error | SE | `SSF-SE` | Positive. Required for continuous shrinkage, effect correlations and logistic GWAS |
| Effect allele frequency | A1_FREQ | `SSF-FREQ` | Frequency of the counted allele, from 0 to 1 |
| Sample size | OBS_CT | `SSF-N` | Number contributing to the SNP |
| Position | POS | `SSF-POS` | Base-pair position |
| Cases and controls | CASES, CONTROLS | `SSF-CASES`, `SSF-CONTROLS` | Case and control counts for binary GWAS |

The program recognises common column names. Override a name when a header is ambiguous. For example, with columns `ALT`, `A1` and `REF`, check which allele the effect refers to before setting `SSF-ALT=A1`. Copy header spelling and case exactly.

## Binary traits

Use `--binary 1` for a case–control outcome. Code individual phenotypes as 0 for controls and 1 for cases. A linear GWAS of this outcome uses `EFFECT_TYPE=LINEAR`. For a logistic GWAS, identify the effect and standard error scales explicitly.

For example, a study of 4,000 cases and 6,000 controls with odds ratios and log-scale standard errors would include

```ini
SUMSTATS_SIZE=10000
EFFECT_TYPE=OR
SSF-BETA=OR
SSF-SE=SE
SE_SCALE=LOGOR
N_CASES=4000
N_CONTROLS=6000
```

For log odds ratios, use `EFFECT_TYPE=LOGOR` and map the effect column accordingly. Use `SE_SCALE=OR` only for standard errors on the raw odds-ratio scale. Check that case and control totals agree with the reported sample size. Keep linear and logistic GWAS in separate analyses.

## Genotypes

`GENOTYPE_PREFIX=pop_AFR/genotypes/chr` identifies one PLINK binary trio per chromosome. For chromosome 1 the program reads `chr1.bed`, `chr1.bim` and `chr1.fam` from that directory. Use SNP-major BED files and consistent samples across chromosomes. Each individual ID in column 2 of the FAM file must be unique.

## Phenotypes

The example files have this header and one row per person.

```text
FID IID y y.binary PC1 PC2
```

Match `IID` to the genotype FAM file. Use `--phenotype y` to choose the continuous trait column. The selected column must contain numeric values and vary across individuals.

- `TUNING_PHENOTYPES` identifies the people used to fit or choose a model. The AFR example uses `AFR_test.dat` for this step.
- `VALIDATION_PHENOTYPES` identifies a separate sample for evaluating the score. The example uses `AFR_valid.dat`.

Keep discovery, tuning and validation participants separate. For a summary-only analysis you can omit all three individual-data lines. To evaluate a summary-tuned model, retain the genotype prefix and validation file.

## SNP list

Point `SNP_FILE` to a text file containing one variant ID per line, without a header. The first three lines of `data/qc_snplist.txt` are

```text
rs9442373
rs1739855
rs16824588
```

Supply a list when writing a config by hand. The GUI can prepare it if you leave **Common SNP list** blank. Include eligible target SNPs even if one of the bases lacks them.
