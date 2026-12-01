from pathlib import Path

ROOT=Path(__file__).resolve().parent
for folder in ['docs','site']:
    site=ROOT/folder
    for name in ['research-ui.css','research-ui.js']:
        (site/name).write_bytes((ROOT/name).read_bytes())
    for html in site.rglob('*.html'):
        text=html.read_text(encoding='utf8')
        if 'src="/mathumo/mathumo.js?v=2"' in text:
            text=text.replace('mathumo.js?v=2','mathumo.js?v=research4').replace('mathumo.css?v=2','mathumo.css?v=research4')
            text=text.replace('</head>','<link rel="stylesheet" href="/mathumo/research-ui.css?v=4"><script defer src="/mathumo/research-ui.js?v=4"></script></head>')
            html.write_text(text,encoding='utf8')
    live=site/'live/index.html';live.parent.mkdir(parents=True,exist_ok=True);live.write_text((site/'index.html').read_text(encoding='utf8'),encoding='utf8')
print('Research viewer pages and required conjecture selection applied.')
