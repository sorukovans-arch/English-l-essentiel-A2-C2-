/* ================= EXERCICES DE CONJUGAISON (v10) =================
   Chargé après tools.js (voir build.py). Utilise le moteur de conjugaison de tools.js (vInfo, vIng, vS3),
   et S, save, esc, spk, toast, shuffle, LV, LVCOL, lvs, expand, wdiff, markW, cur, draw, $.
   Séries de 12 verbes à écrire ; une erreur revient 3 questions plus tard jusqu'à ce qu'elle soit juste. */

/* id, nom, nom anglais, niveau, indice de temps, règle, exemple */
const CT=[
["ps","Présent simple","present simple","A1","every day","Une habitude. Avec <b>he / she / it</b>, le verbe prend <b>-s</b>. Négation et question : <b>do / does</b> + verbe de base.","She works. She doesn't work. Does she work?"],
["pc","Présent continu","present continuous","A1","right now","En ce moment : <b>am / is / are</b> + verbe-<b>ing</b>.","I'm working. She isn't working. Are you working?"],
["pa","Prétérit","past simple","A2","yesterday","Une action finie. Verbe régulier + <b>-ed</b> ; irrégulier : 2e colonne. Négation et question : <b>did</b> + verbe de base.","I worked. She went. Did you go?"],
["will","Futur avec will","will","A2","tomorrow","<b>will</b> + verbe de base, pareil pour tout le monde. Négation : <b>won't</b>.","She will come. She won't come. Will she come?"],
["gt","Futur proche","going to","A2","next week","Un projet : <b>am / is / are going to</b> + verbe de base.","I'm going to travel. Are you going to travel?"],
["pp","Present perfect","present perfect","A2","already / ever","<b>have / has</b> + participe passé (3e colonne).","She has finished. Have you seen it?"],
["pac","Passé continu","past continuous","B1","at 8 pm yesterday","En cours à un moment du passé : <b>was / were</b> + verbe-<b>ing</b>.","I was sleeping. Were you sleeping?"],
["ppf","Plus-que-parfait","past perfect","B1","before that","Avant une autre action passée : <b>had</b> + participe passé.","She had left. Had she left?"],
["would","Conditionnel","would","B1","if I could","Ce qui arriverait : <b>would</b> + verbe de base.","I would help. Would you help?"],
["ppc","Present perfect continu","present perfect continuous","B1","for two hours","Ça dure jusqu'à maintenant : <b>have / has been</b> + verbe-<b>ing</b>.","I've been waiting for an hour."],
["fc","Futur continu","future continuous","B2","at this time tomorrow","En cours à un moment du futur : <b>will be</b> + verbe-<b>ing</b>.","This time tomorrow, I'll be working."],
["fp","Futur antérieur","future perfect","B2","by next year","Fini avant un moment futur : <b>will have</b> + participe passé.","By June, she will have finished."],
["wh","Conditionnel passé","would have","B2","if I had known","Ce qui serait arrivé : <b>would have</b> + participe passé.","I would have helped you."],
["pas","Passif présent","passive (present)","B2","every year","Ce qui subit l'action : <b>am / is / are</b> + participe passé.","These cars are made in Japan."],
["pasp","Passif prétérit","passive (past)","B2","in 1990","<b>was / were</b> + participe passé.","The bridge was built in 1990."],
["ppfc","Plus-que-parfait continu","past perfect continuous","C1","for hours before","Ça durait avant un moment passé : <b>had been</b> + verbe-<b>ing</b>.","They had been working all night."],
["pasperf","Passif present perfect","passive (present perfect)","C1","just","<b>has / have been</b> + participe passé.","The report has been sent."],
["pasfut","Passif futur","passive (future)","C1","next month","<b>will be</b> + participe passé.","The results will be published."],
["sh","Regret, reproche","should have","C1","(but you didn't)","Ce qu'il aurait fallu faire : <b>should have</b> + participe passé.","You should have told me."],
["fpc","Futur antérieur continu","future perfect continuous","C2","by June, for ten years","<b>will have been</b> + verbe-<b>ing</b>.","By June, I'll have been living here for ten years."],
["mh","Déduction sur le passé","must have","C2","(I'm almost sure)","Une quasi-certitude sur le passé : <b>must have</b> + participe passé.","He must have forgotten."]
];
const CTM={};CT.forEach(c=>CTM[c[0]]=c);
const CJ_PASSIVE=["pas","pasp","pasperf","pasfut"],CJ_CONT=["pc","pac","ppc","ppfc","fc","fpc"],CJ_AFF_ONLY=["mh"];
const CJ_STATIVE=new Set(["be","like","love","hate","want","know","need","believe","understand","own","belong","seem","mean","prefer","remember","forget","contain","cost","agree","recognise","recognize","suppose","wish","hear","see","smell","taste","sound","fit","deserve","matter","depend"]);
const CJ_SUBJ=[["I","je"],["you","tu"],["he","il"],["she","elle"],["we","nous"],["they","ils / elles"]];
/* verbe, chose au singulier, chose au pluriel (pour le passif) */
const CJ_PAIRS=[["write","the report","the letters"],["build","the bridge","the houses"],["clean","the kitchen","the windows"],["send","the parcel","the emails"],["sell","the car","the tickets"],["make","the cake","the decisions"],["repair","the bike","the roads"],["deliver","the package","the newspapers"],["paint","the door","the walls"],["check","the report","the results"],["steal","the bag","the paintings"],["open","the shop","the doors"],["cook","the dinner","the vegetables"],["choose","the winner","the colours"],["take","the photo","the photos"],["find","the key","the keys"],["break","the window","the glasses"],["translate","the book","the documents"],["sign","the contract","the forms"],["invite","the manager","the guests"],["publish","the article","the results"],["give","the prize","the presents"]];
const CJ_A1=["be","have","do","go","work","live","like","play","eat","drink","speak","watch","read","write","come","get","make","study","want","cook","sleep","walk","help","call"];
const CJ_FORMS=[["+","➕ affirmatif"],["-","➖ négatif"],["?","❓ question"]];

function cjVerbs(lv){
  const i=LV.indexOf(lv);
  if(i<=0)return CJ_A1;
  const irr=VERBS2.filter(v=>v[4]<=(i<=1?1:i<=3?2:3)).map(v=>v[0]);
  const reg=VREG.slice(0,i<=1?40:i<=3?90:VREG.length).map(v=>v[0]);
  return [...new Set([...CJ_A1,...irr,...reg])].filter(b=>/^[a-z]+$/.test(b));
}
/* Toutes les réponses acceptées (sans ponctuation). */
function cjAnswers(q){
  const {t,f}=q;
  if(CJ_PASSIVE.includes(t)){
    const I=vInfo(q.b),pps=I.pp.split("/"),N=q.n,sg=q.sg;
    const bP=sg?"is":"are",bT=sg?"was":"were",hv=sg?"has":"have";
    return pps.map(pp=>({pas:{"+":`${N} ${bP} ${pp}`,"-":`${N} ${bP} not ${pp}`,"?":`${bP} ${N} ${pp}`},
      pasp:{"+":`${N} ${bT} ${pp}`,"-":`${N} ${bT} not ${pp}`,"?":`${bT} ${N} ${pp}`},
      pasperf:{"+":`${N} ${hv} been ${pp}`,"-":`${N} ${hv} not been ${pp}`,"?":`${hv} ${N} been ${pp}`},
      pasfut:{"+":`${N} will be ${pp}`,"-":`${N} will not be ${pp}`,"?":`will ${N} be ${pp}`}})[t][f]);
  }
  const b=q.b,su=q.su,I=vInfo(b),ing=vIng(b),s3=su==="he"||su==="she",be=b==="be";
  const bP=su==="I"?"am":s3?"is":"are",bT=(su==="I"||s3)?"was":"were",hv=s3?"has":"have",dd=s3?"does":"do";
  const out=[];
  I.past.split("/").forEach(past=>I.pp.split("/").forEach(pp=>{
    const T={
      ps:be?{"+":`${su} ${bP}`,"-":`${su} ${bP} not`,"?":`${bP} ${su}`}:{"+":`${su} ${s3?vS3(b):b}`,"-":`${su} ${dd} not ${b}`,"?":`${dd} ${su} ${b}`},
      pc:{"+":`${su} ${bP} ${ing}`,"-":`${su} ${bP} not ${ing}`,"?":`${bP} ${su} ${ing}`},
      pa:be?{"+":`${su} ${bT}`,"-":`${su} ${bT} not`,"?":`${bT} ${su}`}:{"+":`${su} ${past}`,"-":`${su} did not ${b}`,"?":`did ${su} ${b}`},
      pac:{"+":`${su} ${bT} ${ing}`,"-":`${su} ${bT} not ${ing}`,"?":`${bT} ${su} ${ing}`},
      pp:{"+":`${su} ${hv} ${pp}`,"-":`${su} ${hv} not ${pp}`,"?":`${hv} ${su} ${pp}`},
      ppf:{"+":`${su} had ${pp}`,"-":`${su} had not ${pp}`,"?":`had ${su} ${pp}`},
      ppc:{"+":`${su} ${hv} been ${ing}`,"-":`${su} ${hv} not been ${ing}`,"?":`${hv} ${su} been ${ing}`},
      ppfc:{"+":`${su} had been ${ing}`,"-":`${su} had not been ${ing}`,"?":`had ${su} been ${ing}`},
      will:{"+":`${su} will ${b}`,"-":`${su} will not ${b}`,"?":`will ${su} ${b}`},
      gt:{"+":`${su} ${bP} going to ${b}`,"-":`${su} ${bP} not going to ${b}`,"?":`${bP} ${su} going to ${b}`},
      fc:{"+":`${su} will be ${ing}`,"-":`${su} will not be ${ing}`,"?":`will ${su} be ${ing}`},
      fp:{"+":`${su} will have ${pp}`,"-":`${su} will not have ${pp}`,"?":`will ${su} have ${pp}`},
      fpc:{"+":`${su} will have been ${ing}`,"-":`${su} will not have been ${ing}`,"?":`will ${su} have been ${ing}`},
      would:{"+":`${su} would ${b}`,"-":`${su} would not ${b}`,"?":`would ${su} ${b}`},
      wh:{"+":`${su} would have ${pp}`,"-":`${su} would not have ${pp}`,"?":`would ${su} have ${pp}`},
      sh:{"+":`${su} should have ${pp}`,"-":`${su} should not have ${pp}`,"?":`should ${su} have ${pp}`},
      mh:{"+":`${su} must have ${pp}`}
    };
    out.push(T[q.t][q.f]);
  }));
  return [...new Set(out)];
}
/* La forme la plus naturelle à afficher (avec contraction à la négation). */
function cjShow(q){
  let a=cjAnswers(q)[0];
  if(q.f==="-")a=a.replace(/\b(do|does|did|is|are|was|were|has|have|had|would|should) not\b/,"$1n't").replace(/\bwill not\b/,"won't").replace(/^I am not\b/,"I'm not");
  if(q.f==="?")a=a.charAt(0).toUpperCase()+a.slice(1)+"?";
  return a;
}
function cjNorm(x){
  const y=String(x).toLowerCase().replace(/[’‘`]/g,"'").replace(/[?!.]+\s*$/,"").trim();
  let v=[y];
  if(/'s\b/.test(y))v=v.flatMap(z=>[z.replace(/'s\b/g," is"),z.replace(/'s\b/g," has")]);
  if(/'d\b/.test(y))v=v.flatMap(z=>[z.replace(/'d\b/g," would"),z.replace(/'d\b/g," had")]);
  return v.map(z=>expand(z));
}
function cjRight(q,ans){
  const acc=new Set();cjAnswers(q).forEach(a=>{a=a.toLowerCase();acc.add(expand(a));
    if(q.f!=="?"){const subj=q.n||q.su;acc.add(expand(a.replace(new RegExp("^"+subj.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+" ","i"),"")));}});
  return cjNorm(ans).some(x=>acc.has(x));
}
function cjMake(lv,tenses,fms,n){
  const verbs=cjVerbs(lv),out=[];let guard=0;
  while(out.length<n&&guard++<500){
    const t=tenses[Math.floor(Math.random()*tenses.length)];
    let f=fms[Math.floor(Math.random()*fms.length)];if(CJ_AFF_ONLY.includes(t))f="+";
    let q;
    if(CJ_PASSIVE.includes(t)){const p=CJ_PAIRS[Math.floor(Math.random()*CJ_PAIRS.length)],sg=Math.random()<.5;q={t,f,b:p[0],n:sg?p[1]:p[2],sg};}
    else{
      const b=verbs[Math.floor(Math.random()*verbs.length)];
      if(CJ_CONT.includes(t)&&CJ_STATIVE.has(b))continue;
      if(t==="ps"&&b==="be"&&f==="?"&&Math.random()<.5)continue;
      const s=CJ_SUBJ[Math.floor(Math.random()*CJ_SUBJ.length)];q={t,f,b,su:s[0],sfr:s[1]};
    }
    const k=q.t+q.f+q.b+(q.su||q.n);if(out.some(o=>o.k===k))continue;q.k=k;out.push(q);
  }
  return out;
}

/* ---------- état et écrans ---------- */
let CJ=null,CJLV=null,CJSEL=null,CJF=["+","-","?"];
function cjState(){S.cj=S.cj||{t:{},w:{},best:{},n:0};return S.cj;}
function cjTensesFor(lv){const i=LV.indexOf(lv);return CT.filter(c=>LV.indexOf(c[3])<=i).map(c=>c[0]);}
function cjRuleCard(c,open){
  return `<div class="cjrule" style="--lv:${LVCOL[c[3]]}"><div class="ch"><b>${c[1]}</b><span class="tag" style="display:inline">${c[2]} · ${c[3]}</span>${spk(c[6])}</div><p>${c[5]}</p><p class="cjex">${esc(c[6])}</p><small class="mute">🕒 Mot repère : <i>${esc(c[4])}</i></small></div>`;
}
function cjHtml(){
  if(CJ&&CJ.course)CJ=null;
  const lv=CJLV||curLv();CJLV=lv;
  const avail=cjTensesFor(lv);
  if(!CJSEL||!CJSEL.every(t=>avail.includes(t))||!CJSEL.length)CJSEL=avail.filter(t=>CTM[t][3]===lv).concat(avail.filter(t=>CTM[t][3]!==lv)).slice(0,Math.max(2,avail.filter(t=>CTM[t][3]===lv).length));
  if(CJ&&!CJ.end)return cjQHtml();
  if(CJ&&CJ.end)return cjEndHtml();
  const st=cjState();
  return `<p class="mute" style="margin-top:6px">Écris la bonne forme du verbe. Chaque série compte <b>12 verbes</b>. Une erreur revient <b>3 questions plus tard</b>, jusqu'à ce que tu la réussisses. C'est la répétition qui fait retenir.</p>
  ${lvGrid(lv,"data-cjlv",false)}
  <h3 style="font-size:18px;margin:14px 0 6px">1. Choisis les temps <span class="tag" style="display:inline">${CJSEL.length} choisi${CJSEL.length>1?"s":""}</span></h3>
  <div class="chips wrapc">${avail.map(t=>{const c=CTM[t],s=st.t[t],pc=s&&s[1]?Math.round(100*s[0]/s[1]):null;return `<button class="chip ${CJSEL.includes(t)?"on":""}" data-cjt="${t}" aria-pressed="${CJSEL.includes(t)}" style="${lvs(c[3])}">${c[1]}${pc!==null?` <small>${pc} %</small>`:""}</button>`;}).join("")}</div>
  <div class="acts" style="margin:6px 0 0"><button class="btn ghost sm" data-cjall="lv">Temps du niveau ${lv}</button><button class="btn ghost sm" data-cjall="all">Tout jusqu'à ${lv}</button></div>
  <h3 style="font-size:18px;margin:16px 0 6px">2. Les formes</h3>
  <div class="chips">${CJ_FORMS.map(([k,n])=>`<button class="chip ${CJF.includes(k)?"on":""}" data-cjf="${k}" aria-pressed="${CJF.includes(k)}">${n}</button>`).join("")}</div>
  <div class="acts" style="margin-top:16px"><button class="btn acc" data-cjgo="1">✍️ Commencer (12 verbes)</button></div>
  <details class="more" open><summary>📖 Les règles des temps choisis</summary>${CJSEL.map(t=>cjRuleCard(CTM[t])).join("")}</details>
  ${cjStatsHtml()}`;
}
function cjStatsHtml(){
  const st=cjState(),ts=Object.entries(st.t).filter(([,v])=>v[1]),ws=Object.entries(st.w).sort((a,b)=>b[1]-a[1]).slice(0,10);
  if(!ts.length)return "";
  return `<h3 style="font-size:18px;margin:18px 0 6px">📊 Mes progrès</h3><p class="mute small">${st.n} série${st.n>1?"s":""} terminée${st.n>1?"s":""}.</p>
  <div class="cjstats">${ts.map(([t,v])=>{const c=CTM[t];if(!c)return "";const p=Math.round(100*v[0]/v[1]);return `<div class="cjs"><span>${c[1]}</span><span class="bar"><i style="width:${p}%;background:${p>=80?"var(--ok)":p>=50?"#f0a500":"var(--ko)"}"></i></span><b>${p} %</b></div>`;}).join("")}</div>
  ${ws.length?`<p class="small" style="margin-top:10px"><b>Verbes à retravailler :</b> ${ws.map(([w,n])=>`<span class="chip sm">${esc(w)} <small style="color:var(--ko)">×${n}</small></span>`).join(" ")}</p>`:""}`;
}
function cjQHtml(){
  const q=CJ.list[CJ.i],c=CTM[q.t],tot=CJ.list.length,I=q.b?vInfo(q.b):null;
  const fm=CJ_FORMS.find(x=>x[0]===q.f)[1];
  const who=q.n?`<b>${esc(q.n)}</b>`:`<b>${esc(q.su)}</b> <small>(${esc(q.sfr)})</small>`;
  return `<div class="qhead" style="margin-top:8px"><span>Conjugaison · ${CJLV}${q.rep?" · 🔁 révision":""}</span><span>${Math.min(CJ.i+1,tot)} / ${tot}</span></div><div class="qbar"><i style="width:${100*CJ.i/tot}%"></i></div>
  <div class="cjcard" style="--lv:${LVCOL[c[3]]}">
    <div class="cjtop"><span class="cjt">${c[1]} <small>${c[2]}</small></span><span class="cjf f${q.f==="+"?"p":q.f==="-"?"m":"q"}">${fm}</span></div>
    <div class="cjp">${who}<span class="cjplus">+</span><b class="cjv">${esc(q.b)}</b>${I&&I.fr?` <small>(${esc(I.fr)})</small>`:""}${q.n?` <small class="mute">au passif</small>`:""}</div>
    <div class="cjhint">🕒 ${esc(c[4])}</div>
  </div>
  <form class="ans" id="cjform"><input id="cji" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${q.f==="?"?"La question complète":"Sujet + verbe"}" aria-label="Ta réponse"><button class="btn" type="submit">Vérifier</button></form>
  <p class="tag" style="margin-top:6px">💡 ${q.f==="?"?"Écris toute la question (le ? n'est pas obligatoire).":"Écris le sujet et le verbe. Les formes courtes (don't, she's, I'll) sont acceptées."}</p>
  <div class="acts" style="margin-top:4px"><button class="btn ghost sm" data-cjhelp="1">📖 Voir la règle</button></div>
  <div id="cjhelp" hidden>${cjRuleCard(c)}</div>
  <div id="cjfb"></div>
  <p style="margin-top:14px"><button class="btn ghost sm" data-cjquit="1">Arrêter la série</button></p>`;
}
function cjCheck(ans){
  if(!CJ||CJ.done)return;const q=CJ.list[CJ.i],st=cjState();
  if(!ans.trim()){toast("Écris ta réponse d'abord.");return;}
  const ok=cjRight(q,ans);CJ.done=true;
  if(!q.rep){st.t[q.t]=st.t[q.t]||[0,0];st.t[q.t][1]++;if(ok){st.t[q.t][0]++;CJ.ok++;}}
  if(!ok){st.w[q.b]=(st.w[q.b]||0)+1;CJ.wrong.push(q);
    const again=Object.assign({},q,{rep:true});CJ.list.splice(Math.min(CJ.list.length,CJ.i+4),0,again);}
  else if(st.w[q.b]&&q.rep)st.w[q.b]=Math.max(0,st.w[q.b]-1);
  save();
  const good=cjShow(q),c=CTM[q.t];
  const w=wdiff(ans.trim(),good);
  $("#cji").disabled=true;const sb=$("#cjform button");if(sb)sb.remove();
  $("#cjfb").innerHTML=`<div class="fb ${ok?"ok":"ko"}" role="status"><h3>${ok?["Bien joué 👏","Exact ✨","Parfait 🎯","Bravo 🙌"][Math.floor(Math.random()*4)]:"Pas tout à fait 💡"}</h3>
  ${ok?"":`<div class="cmpl"><span class="ic no">✗</span><span><span class="tag" style="display:inline">Ta réponse : </span>${markW(w.A,w.ma,"no")}</span></div>`}
  <div class="model"><span class="ic yes">✓</span><span style="flex:1">${ok?esc(good):markW(w.B,w.mb,"yes")}</span>${spk(good)}</div>
  <div class="why"><span class="wi" aria-hidden="true">💡</span><div><b>${c[1]} :</b> ${c[5]}</div></div>
  ${ok?"":`<p class="small" style="margin:8px 0 0">🔁 Cette forme reviendra dans 3 questions : c'est la répétition qui la fera rentrer.</p>`}
  <div class="acts"><button class="btn" data-cjnext="1" id="cjnx">${CJ.i+1<CJ.list.length?"Suivant":"Voir le résultat"}</button></div></div>`;
  setTimeout(()=>{const n=$("#cjnx");if(n){try{n.focus({preventScroll:true});}catch(e){}n.scrollIntoView({block:"nearest",behavior:"smooth"});}},50);
}
function cjEndHtml(){
  const st=cjState(),p=Math.round(100*CJ.ok/CJ.n),rec=p>(st.best[CJLV]||0);
  const byT={};CJ.list.filter(q=>!q.rep).forEach(q=>{byT[q.t]=byT[q.t]||[0,0];byT[q.t][1]++;if(!CJ.wrong.includes(q))byT[q.t][0]++;});
  return `<div class="sec" style="text-align:center"><div style="font-size:52px;line-height:1.1">${p===100?"🏆":p>=70?"🎉":"💪"}</div><div class="score">${CJ.ok}/${CJ.n}</div><p>${p===100?"Sans faute du premier coup !":p>=70?"Bonne série. Les erreurs ont été répétées jusqu'à être justes.":"Continue : refais une série avec les mêmes temps, la répétition va payer."}${rec?" Nouveau record pour le niveau "+CJLV+".":""}</p></div>
  <div class="cjstats">${Object.entries(byT).map(([t,v])=>{const q=Math.round(100*v[0]/v[1]);return `<div class="cjs"><span>${CTM[t][1]}</span><span class="bar"><i style="width:${q}%;background:${q>=80?"var(--ok)":q>=50?"#f0a500":"var(--ko)"}"></i></span><b>${v[0]}/${v[1]}</b></div>`;}).join("")}</div>
  ${CJ.wrong.length?`<h3 style="font-size:18px;margin:16px 0 6px">À retenir</h3>${CJ.wrong.map(q=>`<div class="ex"><div class="t"><div class="fr">${CTM[q.t][1]} · ${esc(q.n||q.su)} + ${esc(q.b)}</div><div class="en">✓ ${esc(cjShow(q))}</div></div>${spk(cjShow(q))}</div>`).join("")}`:""}
  ${CJ.course&&CJ.full?(p>=CJ_PASS?`<div class="note tip"><b>✅ Cours terminé</b>Tu as réussi ${p} % du premier coup : ce cours compte pour ton diplôme ${CTM[CJ.course][3]}.</div>`:`<div class="note"><b>Encore un effort</b>Il faut ${CJ_PASS} % du premier coup pour terminer ce cours. Refais une série : les verbes changent à chaque fois.</div>`):""}
  <div class="acts" style="margin-top:18px">${CJ.wrong.length?`<button class="btn acc" data-cjredo="1">Refaire mes ${CJ.wrong.length} erreur${CJ.wrong.length>1?"s":""}</button>`:""}${CJ.course?`<button class="btn" data-cjcgo="${CJ.course}">Nouvelle série</button><button class="btn ghost" data-cjquit="1">Revoir la leçon</button><button class="btn ghost" data-course="${CTM[CJ.course][3]}">Cours ${CTM[CJ.course][3]}</button>`:`<button class="btn" data-cjgo="1">Nouvelle série</button><button class="btn ghost" data-cjquit="1">Changer les temps</button>`}</div>`;
}
function cjStart(list,course,full){
  CJ={list,i:0,ok:0,n:list.length,wrong:[],done:false,end:false,course:course||null,full:!!full};
  draw();
}
function cjBind(){
  const f=$("#cjform");if(f){f.onsubmit=e=>{e.preventDefault();cjCheck($("#cji").value);};const i=$("#cji");setTimeout(()=>{try{i.focus({preventScroll:true});}catch(e){}},60);}
}
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-cjlv],[data-cjt],[data-cjf],[data-cjall],[data-cjgo],[data-cjnext],[data-cjquit],[data-cjredo],[data-cjhelp],[data-cjopen],[data-cjc],[data-cjcgo]");if(!t)return;
  e.stopPropagation();const d=t.dataset;
  if(d.cjopen){TOOL="verbs";VSUB="drill";CJLV=d.cjopen;CJSEL=null;CJ=null;hist.push(cur);cur={view:"cards"};draw();return;}
  if(d.cjlv){CJLV=d.cjlv;CJSEL=null;draw();return;}
  if(d.cjt){const k=d.cjt;CJSEL=CJSEL.includes(k)?CJSEL.filter(x=>x!==k):CJSEL.concat(k);if(!CJSEL.length){CJSEL=[k];toast("Garde au moins un temps.");}draw();return;}
  if(d.cjf){const k=d.cjf;CJF=CJF.includes(k)?CJF.filter(x=>x!==k):CJF.concat(k);if(!CJF.length){CJF=[k];toast("Garde au moins une forme.");}draw();return;}
  if(d.cjall){const av=cjTensesFor(CJLV);CJSEL=d.cjall==="lv"?av.filter(x=>CTM[x][3]===CJLV):av;draw();return;}
  if(d.cjc){CJ=null;go("conjc",d.cjc);return;}
  if(d.cjcgo){const c=CTM[d.cjcgo];CJLV=c[3];cjStart(cjMake(c[3],[c[0]],["+","-","?"],12),c[0],true);return;}
  if(d.cjgo){cjStart(cjMake(CJLV,CJSEL,CJF,12));return;}
  if(d.cjredo){const w=CJ.wrong.map(q=>Object.assign({},q,{rep:false}));cjStart(shuffle(w.concat(w.map(q=>Object.assign({},q)))).slice(0,12),CJ.course,false);return;}
  if(d.cjquit){CJ=null;draw();return;}
  if(d.cjhelp){const h=$("#cjhelp");if(h)h.hidden=!h.hidden;return;}
  if(d.cjnext){CJ.i++;CJ.done=false;if(CJ.i>=CJ.list.length){CJ.end=true;const st=cjState();st.n++;const p=Math.round(100*CJ.ok/CJ.n);if(p>(st.best[CJLV]||0))st.best[CJLV]=p;
    if(CJ.course&&CJ.full){st.c=st.c||{};if(p>(st.c[CJ.course]||0))st.c[CJ.course]=p;}save();}draw();return;}
},true);
/* ---------- cours de conjugaison (page Cours) ----------
   Un cours par temps, rangé au niveau du temps. Il est terminé quand une série complète
   de 12 verbes est réussie à CJ_PASS % du premier coup (S.cj.c[temps] = meilleur score).
   Les cours d'un niveau comptent pour le diplôme (voir diplStatus). */
const CJ_PASS=80;
function cjCourses(lv){return CT.filter(c=>c[3]===lv);}
function cjCourseDone(t){return (cjState().c||{})[t]>=CJ_PASS;}
function cjCourseRows(lv){
  const cs=cjCourses(lv),dn=cs.filter(c=>cjCourseDone(c[0])).length;
  return `<h3 style="font-size:20px;margin:26px 0 4px">✍️ Conjugaison (${lv})</h3><p class="mute small" style="margin:0 0 6px">${dn}/${cs.length} cours terminés. Un cours est terminé quand tu réussis une série de 12 verbes à ${CJ_PASS} % du premier coup. Ils comptent pour le diplôme ${lv}.</p>
  <div class="list">${cs.map(c=>{const b=(cjState().c||{})[c[0]],ok=b>=CJ_PASS;return `<button class="row" data-cjc="${c[0]}" style="${lvs(lv)}"><span class="num ico ${ok?"done":""}">${ok?"✓":"✍️"}</span><span class="grow"><b>${c[1]}</b><span class="tag">${c[2]}${b!==undefined?` · meilleur score : ${b} %`:""}${ok?" · ✓ terminé":""}</span></span><span class="chev">›</span></button>`;}).join("")}</div>
  <p class="small" style="margin:8px 0 0"><button class="btn ghost sm" data-cjopen="${lv}">Exercices libres (plusieurs temps) dans Outils</button></p>`;
}
function cjTable(c){
  const t=c[0],sh=(q)=>cjShow(q);
  if(CJ_PASSIVE.includes(t)){
    const rows=[["the report","the letters","write"],["the bridge","the houses","build"]].flatMap(([a,b,v])=>[[a,true,v],[b,false,v]]);
    return `<table class="cjtab"><thead><tr><th>➕</th><th>➖</th><th>❓</th></tr></thead><tbody>${rows.map(([n,sg,b])=>`<tr>${["+","-","?"].map(f=>`<td>${esc(sh({t,f,b,n,sg}))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }
  const subs=[["I","I"],["you","you"],["he","he / she / it"],["we","we"],["they","they"]],fms=CJ_AFF_ONLY.includes(t)?["+"]:["+","-","?"];
  const tab=b=>`<p class="small" style="margin:10px 0 4px"><b>${b}</b> <small class="mute">(${esc(vInfo(b).fr||"")})</small></p><table class="cjtab"><thead><tr><th></th>${fms.map(f=>`<th>${f==="+"?"➕":f==="-"?"➖":"❓"}</th>`).join("")}</tr></thead><tbody>${subs.map(([su,l])=>`<tr><th>${l}</th>${fms.map(f=>`<td>${esc(sh({t,f,b,su}))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  return tab("work")+tab("go");   // un verbe régulier, un irrégulier
}
function vConjCourse(m,t){
  const c=CTM[t];if(!c){go("course");return;}
  if(CJ&&CJ.course!==t)CJ=null;
  if(CJ&&!CJ.end){m.innerHTML=`<section class="sec" style="${lvs(c[3])}">${cjQHtml()}</section>`;cjBind();return;}
  if(CJ&&CJ.end){m.innerHTML=`<section class="sec" style="${lvs(c[3])}">${cjEndHtml()}</section>`;return;}
  const b=(cjState().c||{})[t],ok=b>=CJ_PASS,i=cjCourses(c[3]).indexOf(c),nx=cjCourses(c[3])[i+1];
  m.innerHTML=`<section class="sec" style="${lvs(c[3])}"><span class="kind">✍️ Conjugaison · ${c[3]}</span><h2>${c[1]} <small class="mute" style="font-size:16px">${c[2]}</small></h2>
  ${ok?`<div class="note tip"><b>✅ Cours terminé</b>Meilleur score : ${b} %. Tu peux refaire des séries pour t'entraîner.</div>`:""}
  <h3 style="font-size:18px;margin:14px 0 6px">1. La règle</h3>${cjRuleCard(c)}
  <h3 style="font-size:18px;margin:16px 0 6px">2. Le tableau</h3><p class="mute small" style="margin:0">Lis chaque ligne à voix haute. Les formes courtes (don't, she's, I'll) s'utilisent à l'oral.</p>${cjTable(c)}
  <h3 style="font-size:18px;margin:16px 0 6px">3. À toi</h3><p>Écris <b>12 verbes</b> à ce temps (affirmatif, négatif, question). Une erreur revient 3 questions plus tard. Pour terminer le cours : <b>${CJ_PASS} % du premier coup</b>${b!==undefined?` (ton meilleur score : ${b} %)`:""}.</p>
  <div class="acts"><button class="btn acc" data-cjcgo="${t}">✍️ Commencer (12 verbes)</button>${nx?`<button class="btn ghost" data-cjc="${nx[0]}">Cours suivant : ${nx[1]}</button>`:""}<button class="btn ghost" data-course="${c[3]}">Cours ${c[3]}</button></div></section>`;
}
if(window.__EF)Object.assign(window.__EF,{cjAnswers,cjRight,cjMake,cjShow,CT,cjCourseDone,CJ_PASS});
