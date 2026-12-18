/* ================= OUTILS INTERACTIFS : VERBES, JEUX, EXAMEN BLANC =================
   Chargé après app.js (voir build.py). Utilise : S, save, esc, spk, say, toast, shuffle, LV, BYLV, ITEMS,
   LESSON, lessonRow, lvGrid, lvs, LVCOL, frOf, shown, isRight, typoOf, forms, splitLine, LESSONS, isRead, startQuiz, cur, draw, $. */

/* ---------- moteur de conjugaison ---------- */
const VMAP=new Map();[...VERBS2,...VERBS.map(v=>[...v,1])].forEach(v=>{if(!VMAP.has(v[0]))VMAP.set(v[0],v);});
const VRMAP=new Map(VREG);
const VDBL_EXTRA=new Set(["quit","forbid","overrun","outrun"]);
const first=s=>s.split("/")[0];
function vDouble(b){return VDOUBLE.has(b)||VDBL_EXTRA.has(b)||/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(b);}
function vIng(b){
  if(b==="be")return "being";if(/ie$/.test(b))return b.slice(0,-2)+"ying";
  if(/(ee|ye|oe)$/.test(b))return b+"ing";if(/[^e]e$/.test(b)&&b.length>2)return b.slice(0,-1)+"ing";
  if(/ic$/.test(b))return b+"king";if(vDouble(b))return b+b.slice(-1)+"ing";return b+"ing";
}
function vS3(b){
  const irr={be:"is",have:"has",do:"does",go:"goes"};if(irr[b])return irr[b];
  if(/(s|x|z|ch|sh|o)$/.test(b))return b+"es";if(/[^aeiou]y$/.test(b))return b.slice(0,-1)+"ies";return b+"s";
}
function vRegPast(b){
  if(/e$/.test(b))return b+"d";if(/[^aeiou]y$/.test(b))return b.slice(0,-1)+"ied";
  if(/ic$/.test(b))return b+"ked";if(vDouble(b))return b+b.slice(-1)+"ed";return b+"ed";
}
function vInfo(b){
  const v=VMAP.get(b);
  if(v)return {b,irr:true,past:v[1],pp:v[2],fr:v[3],f:v[4]||1};
  const r=vRegPast(b);return {b,irr:false,past:r,pp:r,fr:VRMAP.get(b)||"",known:VRMAP.has(b)};
}
const alt=s=>s.replace(/\//g," / ");
function conjCards(b){
  const I=vInfo(b),p=first(I.past),pp=first(I.pp),ing=vIng(b),s3=vS3(b),be=b==="be";
  const C=[];
  C.push({t:"Présent simple",e:"present simple",w:"Habitudes, vérités générales, goûts.",
    l:be?["I am","you are","he / she / it is","we / they are"]:["I / you / we / they "+b,"he / she / it "+s3],
    n:be?"I'm not · he isn't · they aren't":`I don't ${b} · he doesn't ${b}`,q:be?"Are you…? · Is he…?":`Do you ${b}? · Does she ${b}?`});
  C.push({t:"Présent continu",e:"present continuous",w:"Ce qui se passe en ce moment, ou un projet déjà organisé.",
    l:["I am "+ing,"you / we / they are "+ing,"he / she / it is "+ing],n:`I'm not ${ing} · he isn't ${ing}`,q:`Are you ${ing}?`});
  C.push({t:"Prétérit (past simple)",e:"past simple",w:"Action terminée, à un moment précis du passé (yesterday, in 2019, ago).",
    l:be?["I / he / she / it was","you / we / they were"]:["I / you / he / she / we / they "+alt(I.past)],
    n:be?"I wasn't · they weren't":`I didn't ${b}`,q:be?"Were you…? · Was he…?":`Did you ${b}?`});
  C.push({t:"Passé continu",e:"past continuous",w:"Action en cours à un moment du passé (souvent interrompue).",
    l:["I / he / she / it was "+ing,"you / we / they were "+ing],n:`I wasn't ${ing}`,q:`Were you ${ing}?`});
  C.push({t:"Present perfect",e:"present perfect",w:"Expérience, résultat présent, action commencée et pas finie (for, since, ever, already).",
    l:["I / you / we / they have "+alt(I.pp),"he / she / it has "+alt(I.pp)],n:`I haven't ${pp} · he hasn't ${pp}`,q:`Have you ever ${pp}?`});
  C.push({t:"Plus-que-parfait",e:"past perfect",w:"Une action passée avant une autre action passée.",
    l:["I / you / he / she / we / they had "+alt(I.pp)],n:`I hadn't ${pp}`,q:`Had you ${pp}?`});
  C.push({t:"Futur",e:"will",w:"Décision sur le moment, promesse, prédiction.",
    l:["I / you / he / she / we / they will "+b],n:`I won't ${b}`,q:`Will you ${b}?`});
  C.push({t:"Futur proche",e:"going to",w:"Intention déjà décidée, ou ce qu'on voit venir.",
    l:["I am going to "+b,"you / we / they are going to "+b,"he / she / it is going to "+b],n:`I'm not going to ${b}`,q:`Are you going to ${b}?`});
  C.push({t:"Conditionnel",e:"would",w:"Situation imaginaire, demande polie. Passé : would have + participe.",
    l:["I / you / he / she / we / they would "+b,"… would have "+alt(I.pp)],n:`I wouldn't ${b}`,q:`Would you ${b}?`});
  C.push({t:"Impératif",e:"imperative",w:"Donner un ordre ou un conseil, proposer.",
    l:be?["Be careful!","Let's be honest."]:[b.charAt(0).toUpperCase()+b.slice(1)+"!","Let's "+b+"!"],n:be?"Don't be late!":`Don't ${b}!`,q:""});
  return {I,C};
}

/* ---------- page Verbes ---------- */
let VSUB="list",VF=1,VQ="",VCONJ="go",VG=null,VGT=null;
const VPOOLS=[[1,"Essentiels"],[2,"+ courants"],[3,"Tous"]];
function vVerbs(m){
  const seg=`<div class="tseg tsub" style="grid-template-columns:repeat(4,minmax(0,1fr))">${[["list","📋","Liste"],["conj","🔄","Conjugueur"],["drill","✍️","Exercices"],["flash","⚡","Verbes éclair"]].map(([k,e,n])=>`<button class="${k===VSUB?"on":""}" data-vsub="${k}" aria-pressed="${k===VSUB}"><span>${e}</span>${n}</button>`).join("")}</div>`;
  let body="";
  if(VSUB==="list")body=verbList();
  else if(VSUB==="conj")body=`<div id="conjbox">${conjHtml()}</div>`;
  else if(VSUB==="drill")body=cjHtml();
  else body=flashHtml();
  m.innerHTML=`<section class="sec">${toolChips()}<h2>🔁 Verbes</h2><p class="mute">${VERBS2.length} verbes irréguliers, un conjugueur pour tous les temps, des exercices de conjugaison de A1 à C2 et un jeu chronométré. Tout fonctionne hors ligne.</p>${seg}${body}</section>`;
  if(VSUB==="drill")cjBind();
  if(VSUB==="list"){const q=$("#vq");if(q){q.oninput=e=>{VQ=e.target.value;$("#vlist").innerHTML=verbRows();};}}
  if(VSUB==="flash"&&VG&&VG.running){if(Date.now()-VG.t0>=60000){VG.running=false;vgFinish();return;}vgTimer();}
  if(VSUB==="conj"){const q=$("#cq");if(q){q.oninput=e=>{const v=e.target.value.trim().toLowerCase().replace(/^to\s+/,"");if(/^[a-z]+$/.test(v)){VCONJ=v;$("#conjres").innerHTML=conjBody(v);}};}}
}
function verbRows(){
  const q=VQ.trim().toLowerCase(),qf=q.normalize("NFD").replace(/[̀-ͯ]/g,"");
  const list=VERBS2.filter(v=>(q?(v[0].startsWith(q)||v[1].includes(q)||v[2].includes(q)||v[3].normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().includes(qf)):(VF===3||v[4]<=VF)));
  if(!list.length)return `<p class="mute">Aucun verbe irrégulier trouvé. Essaie le conjugueur : il calcule aussi les verbes réguliers.</p>`;
  return list.map(v=>`<div class="vrow"><button class="vb" data-conj="${v[0]}"><b>${v[0]}</b><small>${esc(v[3])}</small></button><span>${alt(v[1])}</span><span>${alt(v[2])}</span>${spk(v[0]+", "+v[1].replace(/\//g," or ")+", "+v[2].replace(/\//g," or "))}</div>`).join("");
}
function verbList(){
  return `<input id="vq" class="f" type="search" placeholder="🔎 Chercher : go, went, aller…" value="${esc(VQ)}" autocomplete="off" autocapitalize="off">
  <div class="chips" style="margin:10px 0">${VPOOLS.map(([k,n])=>`<button class="chip ${k===VF?"on":""}" data-vf="${k}">${n} (${VERBS2.filter(v=>k===3||v[4]<=k).length})</button>`).join("")}</div>
  <div class="vhead"><span>Base</span><span>Prétérit</span><span>Participe</span><span></span></div>
  <div id="vlist">${verbRows()}</div>
  <p class="mute small" style="margin-top:12px">Touche un verbe pour voir sa conjugaison complète. Les deux formes (burnt / burned) sont correctes : la première est plus britannique, la seconde plus américaine.</p>`;
}
function conjBody(b){
  const {I,C}=conjCards(b);
  const head=I.irr?`<b>${esc(b)}</b>${I.fr?" = "+esc(I.fr):""} · <span class="tag" style="display:inline">irrégulier : ${alt(I.past)}, ${alt(I.pp)}</span>`
    :`<b>${esc(b)}</b>${I.fr?" = "+esc(I.fr):""} · <span class="tag" style="display:inline">régulier : ${I.past}</span>${I.known?"":`<p class="warn small" style="margin-top:6px">Ce verbe n'est pas dans la liste : les formes régulières sont calculées automatiquement. Vérifie l'orthographe dans le dictionnaire.</p>`}`;
  return `<p style="margin:6px 0 12px">${head}</p>${C.map(c=>`<div class="conj"><div class="ch"><b>${c.t}</b><span class="tag" style="display:inline">${c.e}</span>${spk(c.l.join(". ")+".")}</div><p class="mute small">${c.w}</p><ul>${c.l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${c.n?`<p class="small"><b style="color:var(--ko)">−</b> ${esc(c.n)}</p>`:""}${c.q?`<p class="small"><b style="color:var(--sky)">?</b> ${esc(c.q)}</p>`:""}</div>`).join("")}`;
}
function conjHtml(){
  const all=[...new Set([...VERBS2.map(v=>v[0]),...VREG.map(v=>v[0])])].sort();
  return `<label class="small mute" for="cq">Tape un verbe anglais (sans « to ») :</label>
  <input id="cq" class="f" type="search" list="cql" value="${esc(VCONJ)}" placeholder="work, go, study…" autocomplete="off" autocapitalize="off" spellcheck="false">
  <datalist id="cql">${all.map(v=>`<option value="${v}">`).join("")}</datalist>
  <div class="chips" style="margin:10px 0">${["be","have","do","go","get","make","work","study","stop","travel"].map(v=>`<button class="chip ${v===VCONJ?"on":""}" data-conj="${v}">${v}</button>`).join("")}</div>
  <div id="conjres">${conjBody(VCONJ)}</div>`;
}

/* ---------- Verbes éclair (60 s) ---------- */
function vgOptions(v){
  const ps=v[1].split("/"),pps=v[2].split("/"),good=ps[0]+", "+pps[0],b=v[0],r=vRegPast(b);
  const ok=new Set();ps.forEach(a=>pps.forEach(c=>ok.add(a+", "+c)));
  const c=[r+", "+r,ps[0]+", "+b,b+", "+pps[0],ps[0]+", "+ps[0],pps[0]+", "+ps[0],b+", "+b+"en",ps[0]+", "+ps[0]+"en",r+", "+pps[0]];
  const bad=shuffle([...new Set(c)].filter(x=>!ok.has(x)&&x!==good)).slice(0,3);
  return shuffle([good,...bad]);
}
function vgNext(){const v=VG.pool[Math.floor(Math.random()*VG.pool.length)];VG.cur={v,o:vgOptions(v)};VG.fb=null;}
function vgStart(){
  const pool=VERBS2.filter(v=>VG&&VG.lvl===3?true:v[4]<=(VG?VG.lvl:1));
  VG={lvl:VG?VG.lvl:1,pool,score:0,n:0,miss:[],end:0,t0:Date.now(),running:true};vgNext();
  vgTimer();
  draw();
}
function vgTimer(){
  clearInterval(VGT);VGT=setInterval(()=>{const el=$("#vgtime");if(!el||!VG||!VG.running){clearInterval(VGT);return;}
    const left=Math.max(0,60-(Date.now()-VG.t0)/1000);el.textContent=Math.ceil(left)+" s";const bar=$("#vgbar");if(bar)bar.style.width=(100*left/60)+"%";
    if(left<=0){VG.running=false;clearInterval(VGT);vgFinish();}},200);
}
function vgFinish(){
  S.games=S.games||{};S.games.vbest=S.games.vbest||{};const k="p"+VG.lvl,old=S.games.vbest[k]||0;
  VG.record=VG.score>old;if(VG.record)S.games.vbest[k]=VG.score;markDay();save();draw();
}
function vgAnswer(a){
  if(!VG||!VG.running||VG.fb)return;const v=VG.cur.v,ok=v[1].split("/").some(p=>v[2].split("/").some(q=>a===p+", "+q));
  VG.n++;if(ok)VG.score++;else VG.miss.push(v);VG.fb={a,ok};
  const box=$("#vgopts");if(box)box.querySelectorAll("button").forEach(b=>{const x=b.dataset.vga;const good=v[1].split("/").some(p=>v[2].split("/").some(q=>x===p+", "+q));if(good)b.classList.add("good");else if(x===a)b.classList.add("bad");b.disabled=true;});
  setTimeout(()=>{if(VG&&VG.running){vgNext();draw();}},ok?350:1100);
}
function flashHtml(){
  const best=(S.games&&S.games.vbest)||{};
  if(!VG||(!VG.running&&!VG.score&&!VG.n)){
    const lvl=VG?VG.lvl:1;
    return `<div class="note tip"><b>⚡ 60 secondes</b>Pour chaque verbe, touche le bon couple prétérit + participe passé. Le plus de bonnes réponses possible !</div>
    <p class="small mute">Choisis ta liste :</p><div class="chips" style="margin:6px 0 14px">${VPOOLS.map(([k,n])=>`<button class="chip ${k===lvl?"on":""}" data-vgp="${k}">${n}${best["p"+k]?` · record ${best["p"+k]}`:""}</button>`).join("")}</div>
    <div class="acts"><button class="btn acc" data-vgo="1">C'est parti !</button></div>`;
  }
  if(VG.running){
    const v=VG.cur.v;
    return `<div class="vgtop"><span>✅ ${VG.score}</span><span id="vgtime">${Math.ceil(Math.max(0,60-(Date.now()-VG.t0)/1000))} s</span></div><div class="qbar"><i id="vgbar" style="width:${100*Math.max(0,60-(Date.now()-VG.t0)/1000)/60}%"></i></div>
    <div class="vgq"><b>${v[0]}</b><span>${esc(v[3])}</span></div>
    <div class="opts one" id="vgopts">${VG.cur.o.map(o=>`<button class="opt" data-vga="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  }
  const k="p"+VG.lvl;
  return `<div style="text-align:center"><div style="font-size:52px">${VG.record?"🏆":"⚡"}</div><div class="score">${VG.score}</div><p><b>${VG.record?"Nouveau record !":`Record : ${best[k]||VG.score}`}</b> · ${VG.n} verbes vus en 60 secondes</p></div>
  ${VG.miss.length?`<h3 style="margin:16px 0 6px">À revoir</h3>${[...new Map(VG.miss.map(v=>[v[0],v])).values()].map(v=>`<div class="vrow"><button class="vb" data-conj="${v[0]}"><b>${v[0]}</b><small>${esc(v[3])}</small></button><span>${alt(v[1])}</span><span>${alt(v[2])}</span>${spk(v[0]+", "+v[1].replace(/\//g," or ")+", "+v[2].replace(/\//g," or "))}</div>`).join("")}`:""}
  <div class="acts" style="margin-top:16px"><button class="btn acc" data-vgo="1">Rejouer</button><button class="btn ghost" data-vgreset="1">Changer de liste</button></div>`;
}

/* ---------- Jeux ---------- */
let GSUB="order",GLV=null,G=null,PG=null,PTH="";
const FRW=/\b(le|la|les|des|du|une|est|et|il|elle|je|tu|nous|vous|pas|que|qui|avec|pour|dans|sur|mais|où)\b/i;
let LOWSEEN=null;
function sentPool(lv,min,max,one){
  const out=[],seen=new Set();
  const add=(en,fr,id)=>{en=String(en||"").trim();if(!en||seen.has(en))return;if(!/^[A-Za-z][A-Za-z0-9 ,.'’?!-]*$/.test(en))return;if(FRW.test(en))return;
    if(one&&/[.!?:;] +\S/.test(en))return;const n=en.split(/\s+/).length;if(n<min||n>max)return;seen.add(en);out.push({en,fr:fr||"",id});};
  BYLV[lv].forEach(id=>{const it=ITEMS[id];if(it.t==="verb"||it.t==="card")return;if(it.t==="mc"&&!it.f)return;add(shown(it),frOf(it)!==it.q||it.t==="tr"?frOf(it):"",id);});
  LESSONS.filter(l=>l.lv===lv&&isRead(l)).forEach(l=>l.x.forEach(x=>{const o=splitLine(l,x);add(o.en,o.fr,l.id);}));
  return out;
}
function lowSeen(){if(LOWSEEN)return LOWSEEN;LOWSEEN=new Set();ORDER.forEach(id=>{const it=ITEMS[id];if(it.t==="verb")return;String(shown(it)).split(/\s+/).slice(1).forEach(w=>{if(/^[a-z]/.test(w))LOWSEEN.add(w.replace(/[,.!?]/g,""));});});return LOWSEEN;}
function tokens(en){
  const m=en.match(/^(.*?)([.!?]*)$/);const body=m[1].trim(),end=m[2];
  const t=body.split(/\s+/);const w0=t[0].replace(/[,]/g,"");
  if(!/^I($|')/.test(t[0])&&lowSeen().has(w0.toLowerCase()))t[0]=t[0].charAt(0).toLowerCase()+t[0].slice(1);
  return {t,end};
}
function gNew(kind){
  const lv=GLV||curLv();
  const big=["B2","C1","C2"].includes(lv);
  if(kind==="order"){const pool=shuffle(sentPool(lv,4,big?14:11,true)).slice(0,8);G={kind,lv,list:pool.map(p=>({...p,...tokens(p.en)})),i:0,score:0};gLoad();}
  if(kind==="dict"){const pool=shuffle(sentPool(lv,3,big?14:10)).slice(0,8);G={kind,lv,list:pool,i:0,score:0,checked:false};}
}
function gLoad(){const s=G.list[G.i];if(!s)return;G.built=[];G.pool=shuffle(s.t.map((w,i)=>({w,i})));if(G.pool.length>2&&G.pool.every((p,k)=>p.i===k))G.pool.reverse();G.checked=false;}
function gameBest(kind,lv){return ((S.games||{})[kind]||{})[lv]||0;}
function gameSave(kind,lv,score){S.games=S.games||{};S.games[kind]=S.games[kind]||{};const rec=score>(S.games[kind][lv]||0);if(rec)S.games[kind][lv]=score;markDay();save();return rec;}
function vGames(m){
  const seg=`<div class="tseg tsub" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[["order","🧩","Phrase en désordre"],["dict","🎧","Dictée"],["pairs","🃏","Paires"]].map(([k,e,n])=>`<button class="${k===GSUB?"on":""}" data-gsub="${k}" aria-pressed="${k===GSUB}"><span>${e}</span>${n}</button>`).join("")}</div>`;
  const lv=GLV||curLv();
  let body="";
  if(GSUB==="pairs")body=pairsHtml();
  else{
    if(!G||G.kind!==GSUB||G.lv!==lv)gNew(GSUB);
    body=lvGrid(lv,"data-glv",false)+(GSUB==="order"?orderHtml():dictHtml());
  }
  m.innerHTML=`<section class="sec">${toolChips()}<h2>🎮 Jeux</h2><p class="mute">Des exercices rapides avec les phrases des leçons et des textes. Choisis ton niveau, 8 phrases par partie.</p>${seg}${body}</section>`;
  const gd=$("#gd");if(gd){gd.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();dictCheck();}};}
}
function endHtml(kind){
  const tot=G.list.length,rec=G.rec;
  return `<div style="text-align:center;margin-top:12px"><div style="font-size:52px">${G.score===tot?"🏆":G.score>=tot*.7?"🎉":"💪"}</div><div class="score">${G.score}/${tot}</div><p><b>${rec?"Nouveau record pour ce niveau !":`Record ${G.lv} : ${gameBest(kind,G.lv)}/${tot}`}</b></p></div><div class="acts" style="justify-content:center"><button class="btn acc" data-gact="restart">Nouvelle partie</button></div>`;
}
function orderHtml(){
  if(!G.list.length)return `<p class="mute">Pas assez de phrases à ce niveau.</p>`;
  if(G.i>=G.list.length)return endHtml("order");
  const s=G.list[G.i];
  const built=G.built.map((p,k)=>`<button class="tok" data-tokb="${k}" ${G.checked?"disabled":""}>${esc(p.w)}</button>`).join("");
  const pool=G.pool.map((p,k)=>`<button class="tok" data-tok="${k}" ${G.checked?"disabled":""}>${esc(p.w)}</button>`).join("");
  const ok=G.checked&&G.lastOk;
  return `<div class="qhead" style="margin-top:12px"><span>Phrase ${G.i+1} / ${G.list.length}</span><span>✅ ${G.score}</span></div><div class="qbar"><i style="width:${100*G.i/G.list.length}%"></i></div>
  <p class="prompt" style="font-size:19px">${s.fr?`🇫🇷 ${esc(s.fr)}`:"Remets les mots dans le bon ordre."}</p>
  <div class="tokz built ${G.checked?(ok?"ok":"ko"):""}">${built||`<span class="mute small">Touche les mots dans l'ordre…</span>`}${G.built.length?`<span class="tokend">${esc(s.end)}</span>`:""}</div>
  <div class="tokz">${pool}</div>
  ${G.checked?`<div class="fb ${ok?"ok":"ko"}"><h3>${ok?"Bravo 🙌":"Pas tout à fait"}</h3><div class="ex"><div class="t"><div class="en">${esc(s.en)}</div></div>${spk(s.en)}</div><div class="acts"><button class="btn" data-gact="next">Suivant</button></div></div>`
  :`<div class="acts"><button class="btn ghost" data-gact="clear" ${G.built.length?"":"disabled"}>↺ Effacer</button><button class="btn acc" data-gact="ocheck" ${G.pool.length?"disabled":""}>Vérifier</button></div>`}`;
}
function dictHtml(){
  if(!hasTTS)return `<p class="warn">La dictée a besoin d'une voix anglaise : elle n'est pas disponible dans ce navigateur.</p>`;
  if(!G.list.length)return `<p class="mute">Pas assez de phrases à ce niveau.</p>`;
  if(G.i>=G.list.length)return endHtml("dict");
  const s=G.list[G.i];
  return `<div class="qhead" style="margin-top:12px"><span>Phrase ${G.i+1} / ${G.list.length}</span><span>✅ ${G.score}</span></div><div class="qbar"><i style="width:${100*G.i/G.list.length}%"></i></div>
  <p class="mute small">Écoute, puis écris exactement ce que tu entends. La ponctuation et les majuscules ne comptent pas.</p>
  <div class="acts"><button class="btn" data-gact="play">🔊 Écouter</button><button class="btn ghost" data-gact="slow">🐢 Lentement</button></div>
  ${G.checked?`<div class="fb ${G.lastOk?(G.typo?"ty":"ok"):"ko"}"><h3>${G.lastOk?(G.typo?"Presque parfait ✍️":"Bravo 🙌"):"La bonne phrase"}</h3>${G.typo?`<p class="small">Attention : <b>${esc(G.typo.you)}</b> → <b>${esc(G.typo.good)}</b></p>`:""}${!G.lastOk&&G.ans?`<p class="small mute">Toi : ${esc(G.ans)}</p>`:""}<div class="ex"><div class="t"><div class="en">${esc(s.en)}</div>${s.fr?`<div class="fr">🇫🇷 ${esc(s.fr)}</div>`:""}</div>${spk(s.en)}</div><div class="acts"><button class="btn" data-gact="next">Suivant</button></div></div>`
  :`<textarea id="gd" class="f" rows="2" placeholder="Écris la phrase ici…" autocapitalize="sentences" spellcheck="false"></textarea><div class="acts"><button class="btn ghost" data-gact="dgive">Je ne sais pas</button><button class="btn acc" data-gact="dcheck">Vérifier</button></div>`}`;
}
function dictCheck(give){
  if(!G||G.kind!=="dict"||G.checked)return;const s=G.list[G.i],ans=give?"":(($("#gd")||{}).value||"").trim();
  if(!give&&!ans){toast("Écris d'abord ce que tu entends.");return;}
  const it={t:"dict",a:[s.en],q:""};let ok=!!ans&&isRight(it,ans),ty=null;
  if(!ok&&ans){ty=typoOf(it,ans);if(ty)ok=true;}
  G.checked=true;G.lastOk=ok;G.typo=ty;G.ans=ans;if(ok)G.score++;draw();
}
/* paires */
function pairThemes(){return GROUPS.filter(g=>PH.filter(p=>p.w&&p.g===g[0]).length>=6);}
function pairsNew(){
  let words=PH.filter(p=>p.w&&p.en.length<=24&&p.fr.length<=26&&(!PTH||p.g===PTH));
  const pick=[],seenE=new Set(),seenF=new Set();
  for(const p of shuffle(words)){const e=p.en.toLowerCase(),f=p.fr.toLowerCase();if(seenE.has(e)||seenF.has(f))continue;seenE.add(e);seenF.add(f);pick.push(p);if(pick.length===6)break;}
  PG={cards:pick,left:shuffle(pick.map(p=>p.id)),right:shuffle(pick.map(p=>p.id)),sel:null,done:new Set(),err:0,t0:Date.now()};
}
function pairsHtml(){
  if(!PG)pairsNew();
  const th=pairThemes(),byId=Object.fromEntries(PG.cards.map(p=>[p.id,p])),fin=PG.done.size===PG.cards.length;
  const btn=(side,id)=>{const p=byId[id],d=PG.done.has(id),s=PG.sel&&PG.sel.side===side&&PG.sel.id===id;return `<button class="pbtn ${d?"done":""} ${s?"sel":""}" data-p${side}="${id}" ${d?"disabled":""}>${esc(side==="l"?p.en:p.fr)}</button>`;};
  return `<div class="chips" style="margin:4px 0 12px"><button class="chip ${!PTH?"on":""}" data-pth="">🎲 Au hasard</button>${th.map(g=>`<button class="chip ${PTH===g[0]?"on":""}" data-pth="${g[0]}">${g[1]} ${esc(g[2])}</button>`).join("")}</div>
  <p class="mute small">Touche un mot anglais, puis sa traduction. ${PG.err?`Erreurs : ${PG.err}`:""}</p>
  <div class="pairs"><div>${PG.left.map(id=>btn("l",id)).join("")}</div><div>${PG.right.map(id=>btn("r",id)).join("")}</div></div>
  ${fin?`<div class="fb ok"><h3>${PG.err===0?"Parfait, sans erreur 🏆":`Bravo ! ${PG.err} erreur${PG.err>1?"s":""}`}</h3><p class="small">Terminé en ${Math.round((Date.now()-PG.t0)/1000)} secondes.</p><div class="acts"><button class="btn" data-pnew="1">Nouvelle grille</button></div></div>`:`<div class="acts"><button class="btn ghost" data-pnew="1">Nouvelle grille</button></div>`}`;
}
function pairTap(side,id){
  if(!PG||PG.done.has(id))return;
  const p=PG.cards.find(c=>c.id===id);if(side==="l")say(p.en);
  if(!PG.sel||PG.sel.side===side){PG.sel={side,id};draw();return;}
  if(PG.sel.id===id){PG.done.add(id);PG.sel=null;if(PG.done.size===PG.cards.length)markDay(),save();draw();return;}
  PG.err++;const a=PG.sel;PG.sel=null;draw();
  [[a.side,a.id],[side,id]].forEach(([s,i])=>{const b=document.querySelector(`[data-p${s}="${i}"]`);if(b){b.classList.add("bad");setTimeout(()=>b.classList.remove("bad"),500);}});
}

/* ---------- examen blanc ---------- */
const EXAMN=30;
function examBox(){
  const ex=(S.exams||[]).slice().reverse();const best={};(S.exams||[]).forEach(e=>{const p=Math.round(100*e.n/e.tot);if(!(best[e.lv]>=p))best[e.lv]=p;});
  return `<section class="sec"><div style="font-size:40px">📝</div><h2>Examen blanc</h2><p>${EXAMN} questions mélangées sur tout un niveau, comme un vrai examen. À partir de 80 % de bonnes réponses, le niveau est validé. À la fin, l'appli te dit quelles leçons revoir.</p>
  <div class="lvgrid">${LV.map(k=>`<button class="chip lv" style="${lvs(k)}" data-exam="${k}">${k}<small>${best[k]!==undefined?best[k]+" %":"—"}</small></button>`).join("")}</div>
  ${ex.length?`<details style="margin-top:12px"><summary>Mes examens (${ex.length})</summary><div class="list">${ex.slice(0,10).map(e=>{const p=Math.round(100*e.n/e.tot);return `<div class="row"><span class="num ${p>=80?"done":""}">${e.lv}</span><span class="grow"><b>${p} % ${p>=80?"✅":""}</b><span class="tag">${fmtDate(e.date)} · ${e.n}/${e.tot}</span></span></div>`;}).join("")}</div></details>`:""}</section>`;
}
function startExam(lv){startQuiz(shuffle(BYLV[lv]).slice(0,EXAMN),"Examen blanc "+lv,"exam");if(cur.view==="quiz"&&cur.arg)cur.arg.exam=lv;}
function examVerdict(Q,n,tot,wrong){
  const p=Math.round(100*n/tot),lv=Q.exam;
  if(!Q.saved){S.exams=S.exams||[];S.exams.push({lv,date:Date.now(),n,tot});S.exams=S.exams.slice(-40);save();Q.saved=1;}
  const cnt={};wrong.forEach(r=>{const L=ITEMS[r.id].L;cnt[L]=(cnt[L]||0)+1;});
  const ls=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([id])=>LESSON(id)).filter(Boolean);
  return `<div class="note ${p>=80?"tip":""}"><b>${p>=80?`✅ Niveau ${lv} validé (${p} %)`:p>=60?`🟠 Presque : ${p} %`:`🔴 À retravailler : ${p} %`}</b>${p>=80?(LV[LV.indexOf(lv)+1]?`Tu peux passer au niveau ${LV[LV.indexOf(lv)+1]}.`:"Bravo, c'est le niveau le plus haut !"):`Il faut 80 % pour valider. Revois en priorité les leçons ci-dessous, puis retente l'examen.`}</div>
  ${(()=>{const ds=diplStatus(lv);return ds.ok?`<div class="note tip"><b>🎓 Diplôme ${lv} obtenu !</b>Toutes les étapes du niveau sont validées.<div class="acts"><button class="btn acc sm" data-dipl="${lv}">Voir mon diplôme</button></div></div>`:p>=80?`<div class="note"><b>🎓 Diplôme ${lv} : ${ds.n}/3 étapes</b>L'examen est validé. Il reste : ${ds.steps.filter(s=>!s.ok).map(s=>s.t.toLowerCase()).join(" ; ")}.<div class="acts"><button class="btn ghost sm" data-dipl="${lv}">Voir les étapes</button></div></div>`:"";})()}
  ${ls.length?`<h3 style="margin:14px 0 6px">Leçons à revoir</h3><div class="list">${ls.map(lessonRow).join("")}</div>`:""}
  ${p>=80&&LV[LV.indexOf(lv)+1]?`<div class="acts"><button class="btn" data-setlv="${LV[LV.indexOf(lv)+1]}" data-start="1">Passer au niveau ${LV[LV.indexOf(lv)+1]}</button></div>`:""}`;
}

/* ---------- événements ---------- */
document.addEventListener("click",e=>{
  const t=e.target.closest("button");if(!t)return;const d=t.dataset;
  if(d.vsub){VSUB=d.vsub;if(VSUB!=="flash"&&VG&&VG.running){VG.running=false;clearInterval(VGT);VG=null;}draw();return;}
  if(d.vf){VF=+d.vf;VQ="";draw();return;}
  if(d.conj){VCONJ=d.conj;VSUB="conj";TOOL="verbs";if(cur.view!=="cards")cur={view:"cards"};draw();window.scrollTo(0,0);return;}
  if(d.vgp){VG={lvl:+d.vgp,score:0,n:0,running:false,miss:[]};draw();return;}
  if(d.vgo){vgStart();return;}
  if(d.vgreset){VG={lvl:VG?VG.lvl:1,score:0,n:0,running:false,miss:[]};draw();return;}
  if(d.vga!==undefined){vgAnswer(d.vga);return;}
  if(d.gsub){GSUB=d.gsub;draw();return;}
  if(d.glv){GLV=d.glv;G=null;draw();return;}
  if(d.tok!==undefined&&G&&!G.checked){const p=G.pool.splice(+d.tok,1)[0];G.built.push(p);draw();return;}
  if(d.tokb!==undefined&&G&&!G.checked){const p=G.built.splice(+d.tokb,1)[0];G.pool.push(p);draw();return;}
  if(d.gact){const a=d.gact;
    if(a==="clear"){G.pool.push(...G.built);G.built=[];}
    else if(a==="ocheck"){const s=G.list[G.i];G.lastOk=G.built.map(p=>p.w).join(" ")===s.t.join(" ");if(G.lastOk)G.score++;G.checked=true;say(s.en);}
    else if(a==="next"){G.i++;if(G.kind==="order")gLoad();else G.checked=false;if(G.i>=G.list.length)G.rec=gameSave(G.kind,G.lv,G.score);else if(G.kind==="dict")setTimeout(()=>say(G.list[G.i].en),250);}
    else if(a==="restart"){gNew(G.kind);if(G.kind==="dict"&&G.list[0])setTimeout(()=>say(G.list[0].en),250);}
    else if(a==="play"){say(G.list[G.i].en);return;}
    else if(a==="slow"){say(G.list[G.i].en,0.7);return;}
    else if(a==="dcheck"){dictCheck(false);return;}
    else if(a==="dgive"){dictCheck(true);return;}
    draw();return;}
  if(d.pl!==undefined){pairTap("l",d.pl);return;}
  if(d.pr!==undefined){pairTap("r",d.pr);return;}
  if(d.pth!==undefined){PTH=d.pth;pairsNew();draw();return;}
  if(d.pnew){pairsNew();draw();return;}
  if(d.exam){startExam(d.exam);return;}
});
/* accès pour les tests automatiques */
if(window.__EF)Object.assign(window.__EF,{VERBS2,vS3,vIng,vInfo,vgOptions,sentPool,tokens,pairThemes,conjCards,LV});
