# BridgePRS-2-Web

Choose a folder containing your [study configs](inputs.md) and the files they reference. Select the target config first, then select up to three base configs for the same trait. Leave the base selection empty for a single population.

## Choose your studies

<div id="bridge-runner" data-mode="run">
<div id="run-controls" hidden>
<label for="folder"><strong>Study folder</strong></label>
<input type="file" id="folder" webkitdirectory multiple>
<div id="study-settings" hidden>
<label for="target">Target config</label>
<select id="target"></select>
<div id="bases"></div>
<button type="button" id="add-base">Add a base</button>
<label for="trait">Phenotype column</label>
<input type="text" maxlength="80" id="trait" value="y">
<details id="file-review" hidden><summary id="file-count"></summary><ul id="file-list"></ul></details>
<p id="destination"></p>
<label><input type="checkbox" id="consent"> I have permission to send these study files to this server.</label>
<button type="button" class="primary" id="submit-fit" disabled>Run BridgePRS-2</button>
</div>
</div>
<p id="run-status" role="status">Checking the analysis server…</p>
<div id="downloads" hidden></div>
<noscript>Enable JavaScript to choose your config files.</noscript>
</div>
<script src="assets/runner.js" defer></script>

## Which files will be sent?

The browser reads the selected configs and lists the GWAS files, SNP lists, LD panels and any genotype and phenotype files they reference. Review the list before starting the run. Use relative paths within the study folder. For chromosome files include both `SUMSTATS_PREFIX` and `SUMSTATS_SUFFIX`.

Only run studies on a server approved for those data. The server uses a temporary folder for each fit and removes it when the request finishes. Save your downloads before leaving the page.

## Analysis settings

The web form uses [Bayesian ridge regression](background.md#bayesian-ridge-regression) with automatic tuning for each study. Include genotypes and tuning phenotypes for individual tuning. For summary tuning, omit the tuning phenotype file. Validation phenotypes are optional.

The web service accepts up to 256 MiB of inputs per analysis. For larger studies, other estimators or a reusable base model, use the [command line](guide.md) or [GUI](gui.md).
