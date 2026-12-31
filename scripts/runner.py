"""Serve the local runner and publish static instructions on GitHub Pages."""
import os
from pathlib import Path
import runpy

pages_build = False


def on_startup(command, dirty):
    global pages_build
    pages_build = command == 'gh-deploy' or os.environ.get('BRIDGEPRS_PAGES') == '1'


def on_page_markdown(markdown, page, **kwargs):
    if not pages_build:
        return markdown
    if page.file.src_uri == 'demo.md':
        body, heading, _ = markdown.partition('## Run online')
        if not heading:
            raise ValueError('Check the online demo section before publishing.')
        return body.replace('For the first three options, open', 'Open') + """## Run online

Online fitting is unavailable on this site. Run the example on your computer using one of the options above, or explore the completed analysis below.

[Demo results →](results.md){.primary}
"""
    if page.file.src_uri == 'web.md':
        return """# BridgePRS-2-Web

BridgePRS-2-Web requires a server running BridgePRS-2. This public site does not accept study files.

## Run an analysis on your computer

[Download BridgePRS-2](downloads.md) and use the [GUI](gui.md) to select your files or the [command line](guide.md) to run an analysis with [study configs](inputs.md).

## Try the example

Follow the [demo](demo.md) or explore the [example results](results.md), including the report, SNP weights and individual scores.
"""
    return markdown


def on_serve(server, config, builder):
    if server.server_name not in ('127.0.0.1','localhost','::1'):
        return server
    backend = runpy.run_path(str(Path(__file__).resolve().parents[1]/'server/bridge_web.py'))
    static = server.get_app()
    def route(env, respond):
        if env['PATH_INFO'].startswith(backend['API']):
            if env.get('HTTP_HOST') not in {f'{host}:{server.server_port}' for host in ('127.0.0.1','localhost','[::1]')}:
                respond('403 Forbidden', [('Content-Type','text/plain')])
                return [b'Use the local preview address.']
            return backend['endpoint'](env,respond,private=True)
        return static(env, respond)
    server.set_app(route)
    return server
