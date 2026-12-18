# Génère les icônes (180, 192, 512 px). Usage : python3 icons.py [dossier]
# Même avion en papier que le logo de l'en-tête (shell.html), en clair sur fond bleu.
# Rendu par Chromium via Playwright (déjà nécessaire pour les tests).
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
OUT=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parent.parent
# Avion (grille 32) réduit à ~60 % et centré : il reste dans la zone sûre des icônes « maskable ».
SVG='''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="{n}" height="{n}">
<rect width="32" height="32" fill="#0a4fbf"/>
<g transform="translate(16 16) scale(.87) translate(-15.6 -15.9)">
<path d="M4.6 24.4c2.6.9 5.3.2 7.4-1.9" fill="none" stroke="#ff7a52" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="1.4 2.1"/>
<g stroke-linejoin="round" stroke-width="1.1">
<path d="M5.2 14.6 26.6 6.4 14 17.8z" fill="#fff" stroke="#fff"/>
<path d="M14 17.8 26.6 6.4 20.2 25.4z" fill="#cddcf8" stroke="#cddcf8"/>
<path d="M14 17.8 15.6 23.9 17.7 20.8z" fill="#ff5a2c" stroke="#ff5a2c"/></g></g></svg>'''
with sync_playwright() as p:
    b=p.chromium.launch()
    for n in (180,192,512):
        pg=b.new_page(viewport={'width':n,'height':n})
        pg.set_content('<body style="margin:0">'+SVG.format(n=n)+'</body>')
        pg.screenshot(path=str(OUT/f'icon-{n}.png'),clip={'x':0,'y':0,'width':n,'height':n})
        pg.close()
    b.close()
