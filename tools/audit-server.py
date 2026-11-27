"""Optional local QA server. No production backend or dependencies."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
import argparse
import json
import re

ROOT = Path(__file__).resolve().parents[1]
AUDIT = ROOT / 'tmp/audit'
FIXTURES = AUDIT / 'fixtures'
FIXTURES.mkdir(parents=True, exist_ok=True)
SCRIPTS = {
    'storage-invalid': "localStorage.setItem('portfolio-language','fr');",
    'storage-blocked': "Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked','SecurityError');}});",
    'clipboard-missing': "Object.defineProperty(navigator,'clipboard',{value:undefined});",
    'clipboard-rejected': "Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(new DOMException('Denied','NotAllowedError'))}});",
    'clipboard-delayed': "Object.defineProperty(navigator,'clipboard',{value:{writeText(text){document.documentElement.dataset.qaCopyCalls=String(Number(document.documentElement.dataset.qaCopyCalls||0)+1);return new Promise(resolve=>setTimeout(()=>{document.documentElement.dataset.qaCopied=text;resolve();},10000));}}});",
    'no-observers': "delete window.IntersectionObserver;delete window.ResizeObserver;",
    'reduced-motion': "const realMatchMedia=window.matchMedia.bind(window);window.matchMedia=query=>{const media=realMatchMedia(query);if(query==='(prefers-reduced-motion: reduce)')Object.defineProperty(media,'matches',{value:true});return media;};",
    'empty-category': "document.addEventListener('DOMContentLoaded',()=>{document.querySelector('[data-category=tools]').dataset.category='unused-fixture';});",
    'animation-events': "document.addEventListener('animationstart',event=>{if(event.animationName==='content-enter')document.documentElement.dataset.qaAnimations=String(Number(document.documentElement.dataset.qaAnimations||0)+1);});"
}
for name, code in SCRIPTS.items():
    (FIXTURES / (name + '.js')).write_text(code, encoding='utf-8')
for language in ('pt-BR', 'en'):
    (FIXTURES / ('seed-' + language + '.js')).write_text(
        f"try {{localStorage.setItem('portfolio-language','{language}');}} catch {{}}", encoding='utf-8')
(FIXTURES / 'text200.css').write_text('html { font-size: 200%; }', encoding='utf-8')


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, format, *args):
        with (AUDIT / 'repro-http.log').open('a', encoding='utf-8') as file:
            file.write(self.log_date_time_string() + ' ' + (format % args) + '\n')

    def do_GET(self):
        parsed = urlsplit(self.path)
        params = parse_qs(parsed.query)
        scenario = params.get('scenario', [''])[0]
        if parsed.path != '/' or not params:
            super().do_GET()
            return
        content = (ROOT / 'index.html').read_text(encoding='utf-8')
        if scenario in SCRIPTS:
            content = content.replace('<head>', f'<head>\n    <script src="tmp/audit/fixtures/{scenario}.js"></script>')
        elif scenario == 'no-js':
            content = re.sub(r'\s*<script\b[^>]*>.*?</script>', '', content, flags=re.S)
        elif scenario in ('no-main', 'no-translations'):
            name = 'main' if scenario == 'no-main' else 'translations'
            content = re.sub(r'\s*<script src="js/' + name + r'\.js"[^>]*></script>', '', content)
        elif scenario == 'text200':
            content = content.replace('</head>', '    <link rel="stylesheet" href="tmp/audit/fixtures/text200.css">\n</head>')
        elif scenario:
            self.send_error(404)
            return
        if 'audit' in params or 'lh-lang' in params:
            language = params.get('lh-lang', params.get('lang', ['pt-BR']))[0]
            if language not in ('pt-BR', 'en'):
                language = 'pt-BR'
            content = content.replace('<head>', f'<head>\n    <script src="tmp/audit/fixtures/seed-{language}.js"></script>')
        if 'audit' in params:
            if not (AUDIT / 'tools/node_modules/axe-core/axe.min.js').is_file():
                self.send_error(503, 'Install optional axe-core under tmp/audit/tools first')
                return
            content = content.replace('</head>', '    <script src="tmp/audit/tools/node_modules/axe-core/axe.min.js" defer></script>\n    <script src="tools/axe-runner.js" defer></script>\n</head>')
        data = content.encode('utf-8')
        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        if self.path != '/__audit_result':
            self.send_error(404)
            return
        report = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        phase = report.get('phase', 'after')
        language = 'en' if report.get('language') == 'en' else 'pt'
        width = int(report.get('width', 0))
        category = report.get('filter', 'all')
        if phase not in ('before', 'after') or not 200 <= width <= 4000 or category not in ('all','web','software-ux','tools','studies-ai'):
            self.send_error(400)
            return
        state = 'open' if report.get('menuOpen') else 'closed'
        folder = AUDIT / phase
        folder.mkdir(exist_ok=True)
        target = folder / f'axe-{language}-{width}-{state}-{category}.json'
        target.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
        self.send_response(204)
        self.end_headers()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=8000)
    args = parser.parse_args()
    print(f'Audit server: http://127.0.0.1:{args.port}', flush=True)
    ThreadingHTTPServer(('127.0.0.1', args.port), Handler).serve_forever()
