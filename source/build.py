# Assemble l'appli : source/src/*  ->  index.html, sw.js, manifest, rappels (à la racine du dépôt par défaut)
# Usage : python3 build.py            (écrit à la racine du dépôt = ce que GitHub Pages publie)
#         python3 build.py /tmp/test  (écrit ailleurs, pour essayer sans toucher au site)
import json, re, os, sys, time
from pathlib import Path
HERE=Path(__file__).resolve().parent
src=HERE/'src'; dist=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else HERE.parent
dist.mkdir(parents=True,exist_ok=True)
data='\n'.join((src/f).read_text(encoding='utf-8') for f in ['data_a2b1.js','data_b2.js','data_c.js','data_test.js','data_more.js','data_vocab.js','data_casual.js','data_res.js','data_a1.js','data_trans.js','data_extra.js','data_read.js','data_read2.js','data_verbs.js','data_vocab2.js','data_plus.js','data_plus2.js','data_plus3.js','data_plus4.js','data_dictee.js','data_dictee2.js','data_readen.js'])
app=(src/'app.js').read_text(encoding='utf-8')+'\n'+(src/'tools.js').read_text(encoding='utf-8')+'\n'+(src/'dictee.js').read_text(encoding='utf-8')+'\n'+(src/'conj.js').read_text(encoding='utf-8')
html=(src/'shell.html').read_text(encoding='utf-8').replace('/*DATA*/',data).replace('/*APP*/',app)
(dist/'index.html').write_text(html,encoding='utf-8')
ver=time.strftime('%Y%m%d%H%M')
(dist/'sw.js').write_text("""const CACHE="english-flight-%s";
const FILES=["./","index.html","dict.json","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  /* La page elle-même : réseau d'abord (nouvelle version visible tout de suite), mémoire si hors ligne. */
  if(e.request.mode==="navigate"||(u.origin===location.origin&&/(\\/|index\\.html)$/.test(u.pathname))){
    e.respondWith(fetch(e.request,{cache:"no-cache"}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put("index.html",cp));}return res;}).catch(()=>caches.match("index.html").then(h=>h||caches.match("./"))));
    return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(res=>{if(res&&res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}return res;}).catch(()=>hit||caches.match("index.html"));
    return hit||net;
  }));
});
""" % ver, encoding='utf-8')
(dist/'manifest.webmanifest').write_text(json.dumps({
 "name":"English Flight","short_name":"English Flight","description":"Apprendre l'anglais de A1 à C2 à partir du français, hors ligne : leçons, exercices, textes à écouter, verbes et jeux.",
 "lang":"fr","start_url":"./","scope":"./","display":"standalone","orientation":"portrait",
 "background_color":"#0a4fbf","theme_color":"#0a4fbf",
 "icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png","purpose":"any"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},ensure_ascii=False,indent=1),encoding='utf-8')
rd=dist/'rappel';rd.mkdir(exist_ok=True)
URL="https://sorukovans-arch.github.io/English-l-essentiel-A2-C2-/"
for t in ["0700","0800","1230","1800","1900","2000","2100","2200"]:
    h,m=int(t[:2]),int(t[2:]);m2=m+15;h2=h+m2//60;m2%=60
    lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//English Flight//Rappel//FR","CALSCALE:GREGORIAN","METHOD:PUBLISH","BEGIN:VEVENT",
      f"UID:english-flight-rappel-{t}@sorukovans-arch.github.io","DTSTAMP:20261214T000000Z",f"DTSTART:20261215T{t}00",f"DTEND:20261215T{h2:02d}{m2:02d}00",
      "RRULE:FREQ=DAILY","SUMMARY:English Flight – 15 min d'anglais",f"DESCRIPTION:Session du jour : ouvre English Flight. {URL}",f"URL:{URL}",
      "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:C'est l'heure de ta session d'anglais","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"]
    (rd/f'rappel-{t}.ics').write_bytes(("\r\n".join(lines)+"\r\n").encode('utf-8'))
print('built', len(html)//1024, 'KB')
