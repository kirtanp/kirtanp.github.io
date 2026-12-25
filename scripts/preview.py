"""Makes public/preview.png, the picture shown when a link to the site is shared. Needs Google Chrome.
Run from the repo root after `npm install`: python3 scripts/preview.py
Remake it if the name, photo or map changes."""
import base64, json, os, subprocess, tempfile

CHROME = os.environ.get('CHROME', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
font = b64('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2')
photo = b64('src/assets/portrait.jpg')
m = json.load(open('src/assets/mountains-wide.json'))
lines = ''.join(f'<path d="{m[k]}" opacity="{o}" stroke-width="{w}"/>' for k, o, w in (('c', .4, .8), ('b', .6, .95), ('a', .9, 1.1), ('r', .9, 1.4)))
html = f'''<!doctype html><meta charset="utf-8"><style>
@font-face {{ font-family: B; src: url(data:font/woff2;base64,{font}); font-weight: 200 800 }}
body {{ margin: 0; width: 1200px; height: 630px; overflow: hidden; position: relative; background: #14302c; font-family: B }}
svg {{ position: absolute; inset: 0 }}
h1 {{ position: absolute; left: 64px; top: 58px; margin: 0; font-size: 124px; line-height: 1; font-weight: 600; letter-spacing: -.035em; color: #f99b45 }}
p {{ position: absolute; left: 70px; top: 196px; margin: 0; font-size: 36px; color: #f1f6ee }}
img {{ position: absolute; right: 64px; top: 48px; width: 250px; height: 250px; border-radius: 50%; border: 4px solid #f99b45 }}
</style><svg width="1200" height="630" viewBox="150 62 1080 567" fill="none" stroke="#f1f6ee" stroke-linecap="round">{lines}</svg>
<h1>Kirtan Padh</h1><p>Research, open-source tools and AI policy</p><img src="data:image/jpeg;base64,{photo}">'''
with tempfile.TemporaryDirectory() as d:
    open(f'{d}/p.html', 'w').write(html)
    subprocess.run([CHROME, '--headless=new', '--hide-scrollbars', f'--user-data-dir={d}/chrome', '--window-size=1200,630', '--virtual-time-budget=2000', f'--screenshot={os.path.abspath("public/preview.png")}', f'file://{d}/p.html'], check=True, stderr=subprocess.DEVNULL)
