"""Validate local links, IDs and required assets without opening a socket."""
from html.parser import HTMLParser
from pathlib import Path
import re,sys
from urllib.parse import urlsplit,unquote

site = Path(sys.argv[1] if len(sys.argv)>1 else 'site').resolve()
class Page(HTMLParser):
    def __init__(self,path):
        super().__init__()
        self.ids=set()
        self.links=[]
        self.feed(path.read_text())
    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        if 'id' in attrs: self.ids.add(attrs['id'])
        for name in ('src','href'):
            if attrs.get(name): self.links.append(attrs[name])
pages={p:Page(p) for p in site.rglob('*.html')}
assert len(list((site/'bridgeprs-1').rglob('index.html'))) == 20
assert (site/'CNAME').read_text().strip() == 'www.bridgeprs.net'
assert 'BridgePRS-2 has been released.' in (site/'index.html').read_text()
assert (site/'assets/BridgePRS-2_run.pdf').read_bytes()[:4] == b'%PDF'
for f in site.rglob('*'):
    if f.is_file() and f.suffix in ('.html','.js','.json','.css'):
        assert not re.search(rb'Cookie:|HSID=|SAPISID=|__Secure-|authuser=|confirm=t&|/home/tade',f.read_bytes(),re.I),f
skies,flocks=set(),set()
for doc in (Path(__file__).resolve().parents[1]/'docs2').glob('*.md'):
    html=(site/doc.with_suffix('.html').name).read_text()
    assert re.search(r'>Quick start<.*?>Demo Run<.*?>Demo Results<.*?>Video Tutorials<.*?>Guide<',html,re.S),doc
    if doc.name=='index.md':
        assert 'bridgeprs-2-river.png' in html and 'class="bridge-strip"' not in html
        continue
    assert html.count('class="bridge-strip"')==1,doc
    sky=re.search(r'id="sky".*?</linearGradient>',html,re.S)[0]
    flock=tuple(re.findall(r'<use xlink:href="#gull"[^>]+>',html))
    assert sky not in skies and flock and flock not in flocks,doc
    skies.add(sky)
    flocks.add(flock)
print(len(skies),'distinct two-bridge headers')
errors=set()
n=0
for file,p in pages.items():
    for link in p.links:
        u=urlsplit(link)
        if u.scheme or u.netloc: continue
        n+=1
        t=unquote(u.path)
        dest=(site/t[1:] if t.startswith('/') else file.parent/t if t else file).resolve()
        if dest.is_dir(): dest=dest/'index.html'
        if not dest.is_relative_to(site) or not dest.is_file():
            errors.add(f'{file.relative_to(site)} missing {link}')
        elif dest in pages and u.fragment and unquote(u.fragment) not in pages[dest].ids:
            errors.add(f'{file.relative_to(site)} fragment {link}')
print(len(pages),'pages,',n,'local references,',len(errors),'errors')
for item in sorted(errors): print(item[:200])
sys.exit(bool(errors))
