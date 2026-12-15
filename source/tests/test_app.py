"""Tests automatiques d'English Flight.
Usage : python3 source/tests/test_app.py [dossier contenant index.html]   (par défaut : racine du dépôt)
Prérequis : pip install playwright  puis  python3 -m playwright install chromium
Vérifie : erreurs JavaScript, réponses acceptées, options des QCM, mode « Choix » (une seule bonne
réponse proposée), textes « Lire & écouter », jeux, conjugueur, test de niveau et parcours d'une leçon.
"""
import asyncio, sys
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parents[2]
URL = (ROOT / "index.html").as_uri()
FAIL = []

def check(name, ok, detail=""):
    print(("OK   " if ok else "FAIL ") + name + (f"  {detail}" if detail and not ok else ""))
    if not ok: FAIL.append(name)

CONTENT = r'''()=>{const E=window.__EF;const bad=[],opt=[];
  for(const id of E.ORDER){const it=E.ITEMS[id];for(const a of it.a)if(!E.isRight(it,a))bad.push(id+": "+a);
    if(it.t==="mc"&&!it.o.includes(it.a[0]))bad.push(id+" (réponse absente des options)");
    if(it.t!=="mc"){const o=E.easyOpts(it,{opts:{},i:0});const g=o.filter(x=>E.isRight(it,x));if(g.length!==1||o.length<2)opt.push(id+" "+JSON.stringify(o));}}
  for(const k in E.TB)for(const q of E.TB[k])if(!q.o.includes(q.a))bad.push(q.id+" (test)");
  const reads=E.LESSONS.filter(l=>l.kind==="read");const rbad=[];
  for(const l of reads)for(const id of l.items){const it=E.ITEMS[id];if(it.t==="mc"&&!it.o.includes(it.a[0]))rbad.push(id);if(!E.isRight(it,it.a[0]))rbad.push(id);}
  return {n:E.ORDER.length,lessons:E.LESSONS.filter(l=>l.kind!=="read").length,reads:reads.length,bad,opt,rbad,
          lv:Object.fromEntries(Object.entries(E.BYLV).map(([k,v])=>[k,v.length]))}}'''

async def answer_lesson(pg, lid):
    """Répond juste à toutes les questions d'une leçon (mode Choix)."""
    await pg.click(f'[data-rel="{lid}"]')
    for _ in range(40):
        if await pg.query_selector('.score'): return True
        q = await pg.evaluate("document.querySelector('.prompt')?document.querySelector('.prompt').textContent:''")
        for o in await pg.query_selector_all('.opt'):
            t = await o.get_attribute('data-opt')
            ok = await pg.evaluate("([t,q,l])=>{const E=window.__EF;const L=E.LESSONS.find(x=>x.id===l);return L.items.map(id=>E.ITEMS[id]).some(x=>(x.t==='dict'||x.t==='verb'||x.q===q)&&E.isRight(x,t))}", [t, q, lid])
            if ok: await o.click(); break
        else:
            opts = await pg.query_selector_all('.opt')
            if not opts: return False
            await opts[0].click()
        await pg.click('#nx')
    return False

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 390, 'height': 844})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(400)
        if await pg.query_selector('text=Plus tard'): await pg.click('text=Plus tard')

        r = await pg.evaluate(CONTENT)
        print(f"{r['lessons']} leçons, {r['n']} exercices, {r['reads']} textes ; par niveau : {r['lv']}")
        check("toutes les réponses sont acceptées", not r['bad'], r['bad'][:10])
        check("mode Choix : une seule bonne option", not r['opt'], r['opt'][:10])
        check("textes Lire & écouter", not r['rbad'], r['rbad'][:10])

        # parcours d'une leçon jusqu'à « Terminée »
        await pg.click('nav >> text=Cours'); await pg.click('[data-course=A1]'); await pg.click('[data-lesson="A1-2"]')
        await answer_lesson(pg, "A1-2")
        done = await pg.evaluate("window.__EF.lessonDone(window.__EF.LESSONS.find(l=>l.id==='A1-2'))")
        check("une leçon réussie est marquée terminée", done)

        # un texte Lire & écouter
        await pg.click('nav >> text=Vol'); await pg.click('[data-go=reads]'); await pg.click('[data-lesson="A1-L1"]')
        n = await pg.evaluate("document.querySelectorAll('.rl').length")
        check("affichage d'un texte", n > 3, n)

        # outils interactifs (s'ils existent dans cette version)
        await pg.click('nav >> text=Outils')
        for tool in ["verbs", "games"]:
            if await pg.query_selector(f'.tseg [data-tool={tool}]'):
                await pg.click(f'.tseg [data-tool={tool}]'); await pg.wait_for_timeout(150)
                check(f"outil {tool} s'affiche", await pg.evaluate("document.querySelector('#main').textContent.length>200"))

        # test de niveau : tout « je ne sais pas » → Débutant
        await pg.click('nav >> text=Test')
        start = await pg.query_selector('[data-act=tagain]') or await pg.query_selector('[data-act=tstart]')
        await start.click()
        for _ in range(60):
            if not await pg.query_selector('[data-topt]'): break
            await pg.click('.opt.idk')
        check("test de niveau jusqu'au résultat", await pg.query_selector('.score') is not None)

        check("aucune erreur JavaScript", not errs, errs[:5])
        await b.close()
    print("\n" + ("TOUT EST OK" if not FAIL else f"{len(FAIL)} ÉCHEC(S) : {FAIL}"))
    sys.exit(1 if FAIL else 0)

asyncio.run(main())
