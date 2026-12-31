The [BridgePRS-2 download](downloads.md) includes simulated data in `data/pop_AFR`, `data/pop_EUR` and `data/pop_EAS`. Each folder contains GWAS summary statistics, PLINK binary genotypes and phenotype files. The continuous (`y`) and binary (`y.binary`) examples use the same summary statistics.

Each config file (`data/afr.config`, `data/eur.config` or `data/eas.config`) names the population and points to its LD panel, GWAS summary statistics and optional individual-level genotypes and phenotypes for tuning or validation.

For your own study, see [Creating Config Files with the GUI](inputs.md#creating-config-files-with-the-gui) or [Input Data → Config Files](inputs.md#config-files) for the required fields and an example.

# Demo Run

After [downloading and installing BridgePRS-2](downloads.md), open a terminal in the folder containing `bridgePRS-2` and `data/`. Type the following command to begin the [interactive tutorial](tutorial.md).

```sh
./bridgePRS-2 tutorial
```

Press **Enter** at each prompt to use the EUR base and AFR target.

Alternatively, run the entire demo with the default settings in one command.

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config
```

Open `tests/out/BridgePRS-2_run.pdf` to see your [demo results](results.md). If `tests/out/` already exists, BridgePRS-2 uses `tests/out-1/`, then `tests/out-2/` and so on.

On Windows, use `.\bridgePRS-2.exe` in PowerShell in place of `./bridgePRS-2`.

## GUI

```sh
./bridgePRS-2 gui
```

Choose **Full Cross-Ancestry Pipeline** and keep the example files. The **LD reference folder** is `data/1000G_sample/`. Under **LD population** you’ll see **AFR**, **EAS** and **EUR**. Keep **AFR** for the target and **EUR** for the base.

Click **Next** through the [settings](gui.md). Choose **Review Settings and Run**, then **Run**. The **Completed** window shows the report. The GUI uses the same folders and report name as the command line.
