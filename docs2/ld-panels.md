# Download LD Panels

**For the tutorial and testing**, BridgePRS-2 includes a small linkage disequilibrium (LD) reference panel in `data/1000G_sample/`. It contains 19,734 variants and sample lists for AFR, EAS and EUR.

**For research analyses**, download a larger panel that covers the variants in your GWAS and select the reference samples that match each study’s ancestry. All three panels below contain 1000 Genomes genotypes from five super-populations (AFR, AMR, EAS, EUR and SAS).

Choose HapMap variants or a panel based on minor allele frequency (MAF). The 5% and 1% panels include variants that exceed the specified threshold in at least one of the five populations.

| Download link | Size | More information |
| --- | --- | --- |
| [HapMap variants](https://drive.google.com/file/d/1D0ZtPrvkvznKfHjlwo6BkYIvWFIRF_9g/view) | &lt;1&nbsp;GB | [International HapMap Project](https://www.genome.gov/10001688/international-hapmap-project) |
| [1000 Genomes (MAF &gt; 5%)](https://drive.google.com/file/d/1c3BamSz1JpXr0QQIfyI_1nUfe0SRNXKa/view) | 8&nbsp;GB | [IGSR website](https://www.internationalgenome.org/) |
| [1000 Genomes (MAF &gt; 1%)](https://drive.google.com/file/d/18xgsyDymbjeSOv1QS2ULQFaru5NVjwGR/view) | 14&nbsp;GB | [IGSR website](https://www.internationalgenome.org/) |

<details class="panel-help">
<summary>Trouble downloading reference panels?</summary>
<p>Open the panel link and choose <strong>Download</strong> in Google Drive. For large files, Google Drive may ask you to confirm the download. Allow enough disk space for both the archive and the extracted files.</p>
<p>If a link fails, <a href="https://github.com/tadesouaiaia/bridgePRS-2/issues">report the panel name and the error message</a>.</p>
</details>

Extract the archive and select the folder containing the chromosome files and population ID lists as the **LD reference folder** in the GUI. Choose **LD population** from the list of samples found in that folder. For a command-line run, set [`LD_PATH` and `LDPOP`](inputs.md#ld-reference-panel) in your config file.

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
