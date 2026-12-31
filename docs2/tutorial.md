# Run the tutorial

The tutorial uses simulated phenotypes and a small 1000 Genomes reference panel included in the [download](downloads.md). Open a terminal in the folder containing `bridgePRS-2` and `data/`.

```sh
./bridgePRS-2 tutorial
```

On Windows, use `.\bridgePRS-2.exe tutorial` in PowerShell. Press **Enter** at every prompt for the example below. Type **q** at a prompt to exit.

## 1. Choose study populations

Keep the African (AFR) target and European (EUR) base. The **target** is the study you want to predict in. The **base** contributes information about the same trait from another study.

Choose **1** to inspect `data/eur.config` or **2** to inspect `data/afr.config`. Next to `LD_PATH`, the tutorial lists the populations it finds in the reference folder. For the target, `LDPOP=AFR` selects `AFR_IDs.txt`. Press **Enter** to continue.

## 2. Tune the base

Choose **Individual-level**. BridgePRS-2 shows the command first. Press **Enter** to run it.

```sh
./bridgePRS-2 pipeline base data/eur.config --tuneData indiv --out tests/demo/base
```

The saved `base-model.config` points to files in the base folder. Keep them together to reuse the model with another target.

## 3. Score the target

Keep **Bayesian ridge regression (RR)** and **Individual-level** tuning. Accept the default for cross-population effect correlations and press **Enter** to run.

```sh
./bridgePRS-2 pipeline target data/afr.config \
    --model tests/demo/base/base-model.config \
    --tuneData indiv --estimator rr --out tests/demo/target
```

The tutorial evaluates the score in a separate validation sample and creates a one-page report. Open `tests/demo/BridgePRS-2_run.pdf`. For a second run, look in `tests/demo-1/`.

[Open the sample PDF](assets/BridgePRS-2_run.pdf) · [Read the results](results.md)

## Run both stages together

Use this command in a fresh output directory to repeat the fit directly. The second command creates the PDF for a command-line run.

```sh
./bridgePRS-2 pipeline go --config_files data/afr.config data/eur.config \
    --baseTuneData indiv --targetTuneData indiv --estimator rr -o tests/go
./bridgePRS-2 tools plot tests/go
```

For your own data, [open the GUI](gui.md) or [adapt the configuration files](guide.md).
