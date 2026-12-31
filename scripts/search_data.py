"""Make the MkDocs search index usable when opening the preview from disk."""
import json
from pathlib import Path

from mkdocs.plugins import event_priority

@event_priority(-50)
def on_post_build(config):
    folder = Path(config.site_dir) / 'search'
    docs = json.loads((folder / 'search_index.json').read_text())['docs']
    (folder / 'pages.js').write_text('window.bridgePages = ' + json.dumps(docs) + ';\n')
