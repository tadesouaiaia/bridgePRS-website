# Set up a run in the GUI

From a desktop terminal in the [extracted folder](downloads.md), open the graphical interface.

```sh
./bridgePRS-2 gui
```

On Windows use `.\bridgePRS-2.exe gui`. The window uses GTK 3 on Linux, AppKit on macOS and Win32 on Windows. [Play the guided example](videos.md#gui) to follow the sample run.

## Choose a workflow

| Workflow | What to supply |
| --- | --- |
| Full Cross-Ancestry Pipeline | One target, then one to three bases |
| Cross-Ancestry w/Existing Base Model | One target and a saved `base-model.config` |
| Build Reusable Base | One to three base studies |
| Single Ancestry Run | One target |

Choose where to save the run. The GUI suggests the next available folder, starting with `output-1`. For a first run, keep **Full Cross-Ancestry Pipeline** and the prefilled example files.

## Check the target

1. Choose **LD reference folder**. For the demo, use `data/1000G_sample/`. The **LD population** menu lists **AFR**, **EAS** and **EUR**. Choose **AFR** for the target. The GUI selects a matching label automatically when you enter a study name.
2. Choose the outcome and enter the number of people in the discovery GWAS. The AFR example has **20,000**.
3. Choose the GWAS layout. For **Per chromosome**, select one numbered file and check the detected set. Selecting `AFR.chr1.glm.linear.gz` finds all 22 example files. For one genome-wide file, identify the chromosome column.
4. Check **Column names** against the GWAS header. The example uses `ID`, `A1`, `REF`, `BETA` and `P`. The effect allele is the allele counted by the reported effect.
5. Under optional inputs, select the common SNP list if you have one. Choose **None** for genotype layout to work from summaries alone. To use individual records, select the PLINK files and supply tuning or validation phenotypes as appropriate. The example phenotype column is `y`.

Choose **Next** to check the files and headers.

## Add a base

Use the same trait and outcome type as the target. The example EUR base has **80,000** discovery participants. Choose **Next** to use this base alone, or **Add another base** for another study.

## Select analysis settings

Keep **Automatic** and **Bayesian ridge regression (RR)** for the example. Automatic RR tuning uses individual data for each study with genotypes and tuning phenotypes. For the other studies it uses summary statistics.

Choose **Continuous shrinkage (CS)** to fit SNP effects from GWAS summaries and LD. With multiple studies you can also choose to estimate effect correlations. The [user guide](guide.md#estimate-snp-effects) explains the choices.

## Review and run

Choose **Review Settings and Run**. Check the config paths and the command shown as you edit them.

- **Save Config Files and Exit** writes the configs and `command.txt` for later use.
- **Run** saves the files and shows progress in the GUI and terminal.

When the analysis finishes, **Completed** shows the results folder and PDF report. On Windows and on Linux desktops without an embedded PDF viewer, the report opens in the default PDF application.

The first run saves the report in `output-1/results/plots/BridgePRS_plots.pdf`. [See the example scores and weights](results.md).
