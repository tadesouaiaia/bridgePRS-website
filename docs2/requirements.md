# System requirements

BridgePRS-2 supports **Linux, macOS and Windows**. The download includes an x86-64 Linux executable, C++ source, example studies and a small LD reference panel. See [Software installation](downloads.md) for build instructions and GUI setup.

The [graphical interface](gui.md) uses the GTK 3 runtime on Linux, AppKit on macOS and Win32 on Windows. For a compute server, run the [command line](guide.md) from a terminal.

## Memory and storage

For the **tutorial**, allow **1 GiB of available RAM and 1 GiB of free disk space**. BridgePRS-2 warns below these levels.

For a **genome-wide analysis**, a practical starting point is **8 GiB of available RAM** for one two-population analysis of up to 500,000 variants. Larger panels, additional populations, more workers and individual genotypes can increase memory use. One CPU core is sufficient. Use `--cores 1` to limit parallel work.

| Example run on Linux | Peak process memory |
| --- | ---: |
| Default tutorial | 46 MiB |
| 100,000 SNPs | 475 MiB |
| 250,000 SNPs | 1.34 GiB |
| 500,000 SNPs | 3.08 GiB |

The last three measurements used one core, ridge regression, an AFR target, a EUR base and summary-statistics tuning. Each study had as many discovery participants as variants.

## Disk space for LD panels

The extracted software and example files occupy about **59 MB**. Each default tutorial run adds about **26 MB**. For your own data, choose [one LD reference panel](ld-panels.md) and allow space for its download and extracted files.

| Panel | Download size |
| --- | ---: |
| Tutorial panel | Included |
| HapMap variants | Under 1 GB |
| 1000 Genomes, MAF > 5% | 8 GB |
| 1000 Genomes, MAF > 1% | 14 GB |

For the largest panel, start with at least **30 GB free for the panel alone** and check the archive’s extracted size before unpacking. Budget extra space for GWAS files, genotypes, working files and saved base models. Studies can share a reference folder.

## Check your computer

From the extracted folder, check the example files and available resources with

```sh
./bridgePRS-2 tools setup --config_files data/afr.config data/eur.config --full-check -o tests/check
```
