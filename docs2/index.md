<section class="lead">
<div>
<p><strong>BridgePRS-2</strong> is the next generation of the BridgePRS software, which uses Bayesian ridge regression to improve the portability of polygenic risk scores (PRS) across populations. BridgePRS-2 adds support for multiple base GWASs, sumstats-only tuning, and new SNP-estimation routines. Its C++ analysis engine is approximately 10× faster than BridgePRS-1. BridgePRS-2 includes a native graphical interface and runs on Linux, macOS, and Windows.</p>
</div>
<div class="actions">
<a class="primary" href="https://github.com/tadesouaiaia/bridgePRS-2/archive/refs/heads/main.zip">Download BridgePRS-2 <span aria-hidden="true">↓</span></a>
<a class="primary panels-link" href="ld-panels.html">Download LD Panels <span aria-hidden="true">→</span></a>
</div>
</section>
<div class="admonition warning" id="citation">
<p class="admonition-title">Citation: Our original BridgePRS manuscript is published in Nature Genetics</p>
<p>Please cite our <a href="https://www.nature.com/articles/s41588-023-01583-9">paper</a>:</p>
<p>Hoggart C, Choi SW, García-González J, Souaiaia T, Preuss M, O'Reilly P. BridgePRS leverages shared genetic effects across ancestries to increase polygenic risk score portability. <em>Nat Genet</em> <strong>56</strong>, 180–186 (2024). <a href="https://doi.org/10.1038/s41588-023-01583-9">https://doi.org/10.1038/s41588-023-01583-9</a></p>
</div>

## Overview

- BridgePRS-2 uses GWAS summary statistics and an LD reference panel for each population. See [System requirements](requirements.md) and [Download LD panels](ld-panels.md).
- Follow the [Quick start](demo.md) to predict a simulated trait in an African ancestry sample using a European base GWAS. Compare your scores with the [demo results](results.md).
- To analyse your own data, check the [input file formats](inputs.md) and see [examples](examples.md) for a single population, multiple base GWASs and reusable base models.

## Contact

For questions about the methodology, this website, or our manuscript, please contact [Dr Clive Hoggart](https://www.pauloreilly.info/), [Dr Tade Souaiaia](mailto:tade.souaiaia@gmail.com), or [Dr Paul O'Reilly](https://www.pauloreilly.info/). For [source code](https://github.com/tadesouaiaia/BridgePRS-2) and [coding issues](https://github.com/tadesouaiaia/BridgePRS-2/issues), please visit BridgePRS-2 on GitHub.

<section class="first" id="walkthrough">
<h2><u>Video Tutorials:</u></h2>
<ul>
<li><a href="videos.html#gui">Graphical Interface: Demo</a> (2:28)</li>
<li><a href="videos.html#tutorial">Command Line: Interactive Tutorial</a> (1:45)</li>
<li><a href="videos.html#config">Command Line: Example Run</a> (1:10)</li>
</ul>
</section>
<section class="first">
<h2>Start here</h2>
<p><a href="demo.html">Demo run</a> · <a href="results.html">Demo results</a> · <a href="assets/BridgePRS-2_run.pdf">Open the report (PDF)</a></p>
<p>Open a terminal in the extracted folder.</p>
<div class="starts">
<div>
<h3>Interactive tutorial</h3>
<p>Follow the prompts with the included example data.</p>
<pre><code>./bridgePRS-2 tutorial</code></pre>
</div>
<div>
<h3>Graphical interface</h3>
<p>Choose files, check column names and run your analysis.</p>
<pre><code>./bridgePRS-2 gui</code></pre>
</div>
</div>
<p class="sub">On Windows, use <code>.\bridgePRS-2.exe</code> in PowerShell. <a href="downloads.html">Build instructions</a></p>
</section>
