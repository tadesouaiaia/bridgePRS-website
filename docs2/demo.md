# Demo run

The example predicts a simulated trait in an African ancestry sample (AFR) using a European ancestry base (EUR). Choose one way to run it, then [compare your results](results.md).

For the first three options, open a terminal in the [extracted BridgePRS-2 folder](downloads.md). On Windows, use `.\bridgePRS-2.exe` in PowerShell.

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

<details id="panel-picker" class="panel-help" hidden>
<summary>Check my LD reference folder</summary>
<p>Select the folder containing the ID lists. For the demo, choose <code>data/1000G_sample/</code>. Your browser checks file names and sizes locally.</p>
<label for="panel-folder">LD reference folder</label>
<input id="panel-folder" type="file" webkitdirectory multiple>
<p id="panel-status" role="status"></p>
<label for="panel-pop">LD population</label>
<select id="panel-pop" disabled><option value="">Choose a population</option></select>
<p>These settings assume the config file is one level above the LD folder, as in the demo.</p>
<pre id="panel-config" hidden></pre>
</details>
<script src="assets/ld-panel.js" defer></script>

## Run online

[Download BridgePRS-2](downloads.md), unzip it and select the **data** folder inside it, usually `Downloads/bridgePRS-2-main/data/`. Choose the folder containing `afr.config` and `eur.config`.

<div id="bridge-runner" data-mode="demo">
<p>The website checks the files on your computer. Clicking <strong>Run demo</strong> sends only the matching AFR and EUR example files and their reference data (32 MiB) to the website’s copy of BridgePRS-2.</p>
<div id="run-controls" hidden>
<label for="folder"><strong>Example data folder</strong></label>
<input type="file" id="folder" webkitdirectory multiple>
<button type="button" class="primary" id="submit-fit" disabled>Run demo</button>
</div>
<p id="run-status" role="status">Checking the online service…</p>
<div id="downloads" hidden></div>
<noscript>Enable JavaScript to select the example files.</noscript>
</div>
<script src="assets/runner.js" defer></script>

[Demo results →](results.md){.primary}
