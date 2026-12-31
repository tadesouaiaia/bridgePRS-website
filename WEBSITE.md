# BridgePRS-2 website

Edit the new pages in `docs2/*.md`, the shared layouts in `theme/` and the browser code in `docs2/assets/`. The top-level CNAME and the one in `docs2/` specify www.bridgeprs.net.

## Preview

With MkDocs installed, run these commands from this folder.

```sh
mkdocs build --strict
python3 scripts/check.py
mkdocs serve
```

Open http://127.0.0.1:8000/ or open `site/index.html` directly after building. Use the server for archive search. For a clean Python environment, use the following setup once.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
```

## Archive

The original Markdown lives under `docs/`. The shipped HTML snapshot in `docs2/bridgeprs-1/` keeps normal BridgePRS-2 builds independent of the old extensions. Links to the original page slugs point to the corresponding archive pages. The archive has its own theme and search. Refresh it only after changing those pages.

```sh
python3 scripts/archive.py
mkdocs build --strict
python3 scripts/check.py
```

Archive builds use MkDocs, PyMdown Extensions and Pygments. For Ubuntu’s system MkDocs, install `python3-pymdownx` if needed. For pip, install the requirements in the same environment as MkDocs. Keep reference-panel links free of browser credentials.

## Publish to www.bridgeprs.net

The source branch is `main`. MkDocs publishes the compiled site to `gh-pages`. Preview the GitHub Pages build before committing.

```sh
BRIDGEPRS_PAGES=1 mkdocs build --strict
python3 scripts/check.py
git status
```

Stage the intended website changes and commit them. From a clean checkout on `main`, publish with

```sh
git push origin main
mkdocs gh-deploy --strict
```

Keep `docs2/CNAME` set to `www.bridgeprs.net`. Check the homepage and the BridgePRS-1 link after the Pages deployment completes.

## Online run

GitHub Pages hosts static files. For this deployment the demo and web pages direct visitors to local runs and example results. The local `mkdocs serve` preview on the loopback interface uses `scripts/runner.py` and `server/bridge_web.py` to run BridgePRS-2. Set `BRIDGEPRS_EXECUTABLE` to the absolute path of a trusted BridgePRS-2 executable before starting the preview if it is outside `../server-bin/`. The public example inputs are identified by checksums in `server/manifest.json`. Use only the local preview for your own data.

## Video tutorials

Each link under Video Tutorials leads to its own video on `videos.html`. The files in `docs2/assets/tour-*.webm` are captioned VP9 video. Narration comes from the browser speech synthesis API during playback. The player uses British English at 0.92 times normal speed. It prioritises natural or enhanced voices, preferring a male voice within each tier. If no suitable voice is available the video plays with captions. The standalone downloads have captions only.

The GUI sequence uses the earlier Linux layout captured from BridgePRS-2 at commit `75cb628`. Its capture driver requires that archived version. The current GUI uses GTK 3 on Linux, AppKit on macOS and Win32 on Windows. Terminal sequences use excerpts from the actual example logs. The rendering tools and verification record are in `../checks/videos/`. The original walkthrough and earlier artwork are preserved in `../old/`.
