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

        # v8 : dictées (chaque phrase recopiée = 100 %), mode Écrire sur une question à choix, diplômes
        r2 = await pg.evaluate(r'''()=>{const E=window.__EF;const bad=[];
          for(const d of E.DICTEES)for(const s of d.s){const a=E.dAlign(s[0],s[0]);if(a.good!==a.tot||a.extra)bad.push(d.id+": "+s[0]);
            const b=E.dAlign(s[0],s[0].toLowerCase().replace(/[.,!?;:]/g,""));if(b.good!==b.tot)bad.push(d.id+" (sans ponctuation): "+s[0]);}
          const ids=new Set();E.DICTEES.forEach(d=>{if(ids.has(d.id))bad.push("id en double "+d.id);ids.add(d.id);});
          const per={};E.DICTEES.forEach(d=>per[d.lv]=(per[d.lv]||0)+1);
          return {bad,per}}''')
        check("dictées : texte recopié = 100 %", not r2['bad'], r2['bad'][:5])
        check("au moins 2 dictées par niveau", all(r2['per'].get(k, 0) >= 2 for k in ["A1","A2","B1","B2","C1","C2"]), r2['per'])
        await pg.click('nav >> text=Cours'); await pg.click('[data-course=A1]'); await pg.click('[data-lesson="A1-6"]'); await pg.click('[data-rel="A1-6"]')
        await pg.click('[data-mode=hard]')
        check("mode Écrire : champ de saisie pour un QCM en anglais", await pg.query_selector('#ai') is not None and not await pg.query_selector('.opt'))
        await pg.fill('#ai', 'has'); await pg.press('#ai', 'Enter')
        check("mode Écrire : réponse tapée acceptée", await pg.query_selector('.fb.ok') is not None)
        await pg.click('[data-mode=easy]')
        await pg.click('nav >> text=Outils'); await pg.click('.tseg [data-tool=dictee]')
        check("dictées : liste affichée", await pg.query_selector('[data-dic="D-A1-1"]') is not None)
        await pg.click('[data-dic="D-A1-1"]'); await pg.fill('#dta', 'Hello, my name is Emma.'); await pg.click('[data-dact=check]')
        check("dictées : phrase juste = parfait", await pg.query_selector('.fb.ok') is not None)
        await pg.click('[data-dact=quit]')
        await pg.click('nav >> text=Test')
        check("diplômes : rubrique affichée", await pg.query_selector('[data-dipl=A1]') is not None)
        await pg.click('[data-dipl=A1]')
        check("diplômes : étapes affichées", await pg.query_selector('.dipl-steps') is not None)
        # v10 : questions des textes en anglais, lecteur audio, conjugaison
        r = await pg.evaluate('''()=>{const E=window.__EF,bad=[];
          E.LESSONS.filter(l=>l.kind==="read").forEach(l=>l.items.forEach(id=>{const it=E.ITEMS[id];if(it.t!=="mc")return;
            if(/[àâçéèêëîïôûù]|\\b(le|la|les|une|est|qui|que|pour)\\b/i.test((it.q+" "+it.a[0]).replace(/«[^»]*»/g,"").replace(/café/g,"")))bad.push(id+" pas en anglais : "+it.q);
            if(it.o.filter(o=>E.isRight(it,o)).length!==1)bad.push(id+" options");}));return bad;}''')
        check("textes : questions en anglais, une seule bonne option", not r, "; ".join(r[:5]))
        await pg.click('nav >> text=Cours')
        await pg.evaluate('''()=>{const b=document.createElement("button");b.dataset.rel="A1-L4";b.hidden=true;document.body.appendChild(b);b.click();b.remove();}''')
        check("textes : lecteur audio pendant les questions", await pg.query_selector('.rplayer .rpbar') is not None)
        check("textes : traduction disponible", await pg.query_selector('.qfr [data-act=qfr]') is not None)
        r = await pg.evaluate('''()=>{const E=window.__EF,bad=[];
          for(const lv of E.LV)for(let k=0;k<15;k++){const ts=E.CT.filter(c=>E.LV.indexOf(c[3])<=E.LV.indexOf(lv)).map(c=>c[0]);
            E.cjMake(lv,ts,["+","-","?"],12).forEach(q=>{const s=E.cjShow(q);if(!E.cjRight(q,s)||E.cjRight(q,"xx "+s))bad.push(s);});}
          return bad;}''')
        check("conjugaison : réponses générées acceptées", not r, "; ".join(r[:5]))
        await pg.evaluate('''()=>{const b=document.createElement("button");b.dataset.cjopen="A2";b.hidden=true;document.body.appendChild(b);b.click();b.remove();}''')
        await pg.click('[data-cjgo]')
        check("conjugaison : exercice affiché", await pg.query_selector('#cji') is not None)
        await pg.fill('#cji', 'zzz'); await pg.press('#cji', 'Enter')
        check("conjugaison : correction affichée", await pg.query_selector('#cjfb .fb.ko') is not None)
        check("mention en bas de page", await pg.query_selector('footer.credit') is not None)
        # v11 : cours de conjugaison dans la page Cours, exigés pour le diplôme
        r = await pg.evaluate('''()=>{const E=window.__EF;return E.LV.filter(lv=>!E.CT.some(c=>c[3]===lv));}''')
        check("conjugaison : au moins un cours par niveau", not r, r)
        r = await pg.evaluate('''()=>window.__EF.diplStatus("A1").steps.some(s=>/conjugaison/.test(s.t))''')
        check("diplômes : étape conjugaison", r)
        await pg.click('nav >> text=Cours'); await pg.click('[data-course=A1]')
        check("cours : conjugaison dans la page Cours", await pg.query_selector('[data-cjc=ps]') is not None)
        await pg.click('[data-cjc=ps]')
        check("cours de conjugaison : règle et tableau", await pg.query_selector('.cjtab') is not None)
        await pg.click('[data-cjcgo=ps]')
        for _ in range(12):
            s_ = await pg.evaluate('''()=>{const E=window.__EF;const t=document.querySelector(".cjcard .cjv").textContent,w=document.querySelector(".cjp b").textContent,f=document.querySelector(".cjf").className;
              const fm=/fp/.test(f)?"+":/fm/.test(f)?"-":"?";return E.cjShow({t:"ps",f:fm,b:t,su:w});}''')
            await pg.fill('#cji', s_); await pg.press('#cji', 'Enter'); await pg.click('[data-cjnext]')
        r = await pg.evaluate('''()=>window.__EF.cjCourseDone("ps")''')
        check("cours de conjugaison : série réussie = cours terminé", r)
        await pg.click('nav >> text=Outils')
        await pg.evaluate('''()=>{const b=document.createElement("button");b.dataset.cjopen="A1";b.hidden=true;document.body.appendChild(b);b.click();b.remove();}''')
        check("outils : exercices de conjugaison toujours là", await pg.query_selector('[data-cjgo]') is not None)

        check("aucune erreur JavaScript", not errs, errs[:5])
        await b.close()
    print("\n" + ("TOUT EST OK" if not FAIL else f"{len(FAIL)} ÉCHEC(S) : {FAIL}"))
    sys.exit(1 if FAIL else 0)

asyncio.run(main())
