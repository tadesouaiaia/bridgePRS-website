The [BridgePRS-2 download](downloads.md) includes simulated data in `data/pop_AFR`, `data/pop_EUR` and `data/pop_EAS`. Each folder contains GWAS summary statistics, PLINK binary genotypes and phenotype files. The continuous (`y`) and binary (`y.binary`) examples use the same summary statistics.

Each config file (`data/afr.config`, `data/eur.config` or `data/eas.config`) names the population and points to its LD panel, GWAS summary statistics and optional individual-level genotypes and phenotypes for tuning or validation.

For your own study, [select your files in the GUI](gui.md#check-the-target) to create a config, or see [Guide: Input Data](inputs.md) for file formats and column names.

# Demo Run

Use the EUR base to predict the continuous trait in the AFR target. Open a terminal in the extracted BridgePRS-2 folder and choose one of the three options below. On Windows, use `.\bridgePRS-2.exe` in PowerShell.

## Command line

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config -o tests/fit
./bridgePRS-2 tools plot tests/fit
```

Open `tests/fit/plots/BridgePRS_plots.pdf`. For another run, change `tests/fit` in both commands.

## Tutorial

```sh
./bridgePRS-2 tutorial
```

Press **Enter** at each prompt. The [tutorial](tutorial.md) shows how to fit the base and score the target separately. Open `tests/demo/BridgePRS-2_run.pdf`.

## GUI

```sh
./bridgePRS-2 gui
```

Choose **Full Cross-Ancestry Pipeline** and keep the example files. The **LD reference folder** is `data/1000G_sample/`. Under **LD population** you’ll see **AFR**, **EAS** and **EUR**. Keep **AFR** for the target and **EUR** for the base.

Click **Next** through the [settings](gui.md). Choose **Review Settings and Run**, then **Run**. The **Completed** window shows the report. The first run saves it in `output-1/results/plots/BridgePRS_plots.pdf`.
