from pathlib import Path

ROOT=Path(__file__).resolve().parent
for folder in ['docs','site']:
    site=ROOT/folder
    for asset in ['terminal-theme.css','terminal-theme.js']:
        (site/asset).write_bytes((ROOT/asset).read_bytes())
    for html in site.rglob('*.html'):
        text=html.read_text(encoding='utf8')
        if 'src="/mathumo/mathumo.js?v=2"' not in text or '/terminal-theme.js' in text:
            continue
        text=text.replace('</head>','<link rel="stylesheet" href="/mathumo/terminal-theme.css?v=1"><script defer src="/mathumo/terminal-theme.js?v=1"></script></head>')
        html.write_text(text,encoding='utf8')
print('Applied Cellumo-inspired terminal layout with Mathumo orange accents and reserved runtime streams.')
