# Demo run

The example predicts a simulated trait in an African ancestry sample (AFR) using a European ancestry base (EUR). Choose one way to run it, then [compare your results](results.md).

Open a terminal in the [extracted BridgePRS-2 folder](downloads.md). On Windows, use `.\bridgePRS-2.exe` in PowerShell.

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
