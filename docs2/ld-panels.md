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
