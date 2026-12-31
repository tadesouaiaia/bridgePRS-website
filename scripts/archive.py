"""Refresh the prebuilt BridgePRS-1 site and compatibility URLs."""
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
from urllib.parse import urlsplit, urlunsplit

root = Path(__file__).resolve().parents[1]
docs = root/'docs2'
prefix = 'bridgeprs-1'
archive = docs/prefix
for file in (root/'docs').glob('*.md'):
    if re.search(rb'Cookie:|HSID=|SAPISID=|__Secure-|authuser=|confirm=t&',file.read_bytes(),re.I):
        raise SystemExit('Remove credentials from ' + file.name + ' before building.')

def local_index(m):
    link = urlsplit(m.group(1))
    if link.scheme or link.netloc: return m.group(0)
    path = link.path
    if path in ('.','..'): path += '/'
    if not path.endswith('/'): return m.group(0)
    return 'href="' + urlunsplit(link._replace(path=path+'index.html')) + '"'

def redirect(path, dest):
    path.parent.mkdir(exist_ok=True)
    if path.exists() and 'BridgePRS-1 bookmark' not in path.read_text():
        raise SystemExit('Unexpected file ' + str(path))
    path.write_text(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>BridgePRS-1 bookmark</title>
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url={dest}">
</head><body><a href="{dest}">Open this page in the BridgePRS-1 archive</a>
<script>location.replace("{dest}" + location.search + location.hash)</script></body></html>
''')

with tempfile.TemporaryDirectory() as temp:
    site = Path(temp)/'build'
    subprocess.run(['mkdocs','build','--strict','-f','mkdocs-1.yml','-d',str(site)],cwd=root,check=True)
    (site/'CNAME').unlink(missing_ok=True)
    for f in site.rglob('*.html'):
        content = re.sub(r'href="([^"]*)"',local_index,f.read_text())
        f.write_text(content.replace('/home/tade/Bin/plink','/usr/local/bin/plink'))
    idx=site/'search/search_index.json'
    idx.write_text(idx.read_text().replace('/home/tade/Bin/plink','/usr/local/bin/plink'))
    # Keep only used artwork in the static snapshot. The original files stay in docs/img.
    referenced = {p for page in site.rglob('*.html') for p in re.findall(r'(?:src|href)="(?:\.\./|/bridgeprs-1/)?(img/[^"]+)"',page.read_text())}
    for f in (site/'img').rglob('*'):
        if f.is_file() and f.relative_to(site).as_posix() not in referenced: f.unlink()
    for f in sorted((site/'img').rglob('*'),reverse=True):
        if f.is_dir() and not any(f.iterdir()): f.rmdir()
    if archive.exists() and not (archive/'search/search_index.json').is_file():
        raise SystemExit('Check existing archive directory before refreshing.')
    if archive.exists(): shutil.rmtree(archive)
    shutil.copytree(site,archive)
    for f in archive.glob('*/index.html'):
        slug = f.parent.name
        redirect(docs/slug/'index.html',f'../{prefix}/{slug}/index.html')
