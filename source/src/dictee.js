/* ================= DICTÉES (v8) ================= */
/* Dictées par niveau (DICTEES, data_dictee.js) : phrase par phrase, correction mot à mot,
   statistiques des mots ratés (S.dic). Diplômes de niveau (S.dipl). */
let DQ=null,DCLV=null;
function dState(){if(!S.dic||typeof S.dic!=="object")S.dic={};const d=S.dic;d.best=d.best||{};d.w=d.w||{};d.log=d.log||[];return d;}
const DICLV=lv=>DICTEES.filter(d=>d.lv===lv);
/* Découpe une phrase en mots ; chaque mot donne une ou plusieurs clés (I'm → i, am ; 10 → ten). */
function dWords(s){
  const W=String(s).match(/\S+/g)||[],keys=[];
  W.forEach((w,i)=>{const f=(forms(w)[0]||"").split(" ").filter(Boolean);f.forEach(k=>keys.push({k,i}));});
  return {W,keys};
}
/* Aligne la phrase attendue et la réponse : quels mots sont justes, lesquels manquent ou sont en trop. */
function dAlign(target,ans){
  const T=dWords(target),A=dWords(ans),m=T.keys.length,n=A.keys.length;
  const d=Array.from({length:m+1},()=>new Array(n+1).fill(0));
  for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)d[i][j]=T.keys[i].k===A.keys[j].k?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);
  const tk=new Array(m).fill(false),ak=new Array(n).fill(false);let i=0,j=0;
  while(i<m&&j<n){if(T.keys[i].k===A.keys[j].k){tk[i]=ak[j]=true;i++;j++;}else if(d[i+1][j]>=d[i][j+1])i++;else j++;}
  const tOk=T.W.map(()=>true),aOk=A.W.map(()=>true);
  T.keys.forEach((x,q)=>{if(!tk[q])tOk[x.i]=false;});A.keys.forEach((x,q)=>{if(!ak[q])aOk[x.i]=false;});
  const good=tOk.filter(Boolean).length,extra=aOk.filter(x=>!x).length;
  return {T:T.W,A:A.W,tOk,aOk,good,tot:T.W.length,extra};
}
const dKey=w=>w.toLowerCase().replace(/[’‘]/g,"'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g,"");
function dStart(id){
  let src;
  if(id==="__weak"){const ws=dWeak(12).map(x=>x[0]);if(!ws.length){toast("Pas encore de mots ratés : fais d'abord une dictée.");return;}src={id:"__weak",lv:"",t:"Mes mots difficiles",s:ws.map(w=>[w,""])};}
  else src=DICTEES.find(d=>d.id===id);
  if(!src)return;
  DQ={d:src,i:0,res:[],checked:false};draw();setTimeout(()=>dPlay(),250);
}
function dPlay(rate){if(!DQ)return;const s=DQ.d.s[Math.min(DQ.i,DQ.d.s.length-1)];if(s)say(s[0],rate);}
function dPlayAll(){if(!DQ||!hasTTS)return;stopAll();const lines=DQ.d.s.map(x=>x[0]);const tok={};PLAY=tok;const v=pickVoice();
  const step=i=>{if(PLAY!==tok||i>=lines.length){PLAY=null;return;}try{const u=new SpeechSynthesisUtterance(lines[i]);u.lang=S.set.acc;if(v)u.voice=v;u.rate=S.set.rate;let gone=false;const nx=()=>{if(gone)return;gone=true;setTimeout(()=>step(i+1),400);};u.onend=nx;u.onerror=nx;speechSynthesis.speak(u);}catch(e){PLAY=null;}};step(0);}
function dCheck(give){
  if(!DQ||DQ.checked)return;const ta=$("#dta"),ans=give?"":((ta&&ta.value)||"").trim();
  if(!give&&!ans){toast("Écris d'abord ce que tu entends.");return;}
  const s=DQ.d.s[DQ.i],r=dAlign(s[0],ans);r.ans=ans;DQ.res[DQ.i]=r;DQ.checked=true;
  const st=dState();r.T.forEach((w,k)=>{const key=dKey(w);if(!key)return;const v=st.w[key]||[0,0];if(r.tOk[k])v[1]++;else v[0]++;st.w[key]=v;});
  markDay();save();draw();
}
function dFinish(){
  const st=dState(),good=DQ.res.reduce((a,r)=>a+(r?r.good:0),0),tot=DQ.res.reduce((a,r)=>a+(r?r.tot+r.extra:0),0),p=tot?Math.round(100*good/tot):0;
  if(!DQ.saved){DQ.saved=1;DQ.pct=p;if(DQ.d.id!=="__weak"){DQ.rec=p>(st.best[DQ.d.id]||0)&&!!st.best[DQ.d.id];st.best[DQ.d.id]=Math.max(st.best[DQ.d.id]||0,p);}
    st.log.push({id:DQ.d.id,lv:DQ.d.lv,p,date:Date.now()});st.log=st.log.slice(-200);if(p>=70)tick("l",true);save();}
  return p;
}
function dWeak(n){const st=dState();return Object.entries(st.w).filter(([w,v])=>v[0]>0&&w.length>1).sort((a,b)=>(b[1][0]-b[1][1]/2)-(a[1][0]-a[1][1]/2)||b[1][0]-a[1][0]).slice(0,n);}
function dictStats(){
  const st=dState(),n=st.log.length,avg=n?Math.round(st.log.reduce((a,x)=>a+x.p,0)/n):null;
  let ok=0,ko=0;Object.values(st.w).forEach(v=>{ko+=v[0];ok+=v[1];});
  const weak=dWeak(15);
  return `<section class="sec"><h2>📊 Mes statistiques</h2>
  <div class="dstat"><div><b>${n}</b><small>dictée${n>1?"s":""} faite${n>1?"s":""}</small></div><div><b>${avg===null?"—":avg+" %"}</b><small>moyenne</small></div><div><b>${ok+ko?Math.round(100*ok/(ok+ko))+" %":"—"}</b><small>mots justes (${ok+ko})</small></div></div>
  ${weak.length?`<h3 style="margin:14px 0 2px">Mes mots les plus souvent faux</h3><p class="mute small" style="margin:0">Touche un mot pour l'écouter. Le chiffre rouge = nombre d'erreurs.</p><div class="wlist">${weak.map(([w,v])=>`<button data-say="${esc(w)}">${esc(w)}<small>×${v[0]}</small></button>`).join("")}</div>
  <div class="acts"><button class="btn acc sm" data-dic="__weak">🎯 Dictée de mes mots difficiles</button></div>`:`<p class="mute small">Les mots que tu rates s'afficheront ici, avec le nombre d'erreurs, pour les retravailler.</p>`}</section>`;
}
function vDictee(m){
  if(DQ)return dScreen(m);
  const lv=DCLV||curLv(),st=dState(),list=DICLV(lv),done=DICTEES.filter(d=>st.best[d.id]>=70).length;
  m.innerHTML=`<section class="sec">${toolChips()}<h2>🎧 Dictées</h2><p class="mute">Écoute un petit texte phrase par phrase et écris-le. Chaque mot est corrigé, et l'appli garde la liste des mots que tu rates le plus souvent. Les majuscules et la ponctuation ne comptent pas.</p>
  ${hasTTS?"":`<p class="warn">La dictée a besoin d'une voix anglaise : elle n'est pas disponible dans ce navigateur.</p>`}
  ${lvGrid(lv,"data-dclv",false)}
  <p class="tag">${done}/${DICTEES.length} dictées réussies (70 % ou plus), tous niveaux</p>
  <div class="list">${list.map(d=>{const b=st.best[d.id];return `<button class="row" data-dic="${d.id}" style="${lvs(d.lv)}"><span class="num ico ${b>=70?"done":""}">${b>=70?"✓":"🎧"}</span><span class="grow"><b>${esc(d.t)}</b><span class="tag">${d.s.length} phrases · ${b!==undefined?`record ${b} %`:"pas encore faite"}</span><span class="bar"><i style="width:${b||0}%"></i></span></span><span class="chev">›</span></button>`;}).join("")||`<p class="mute">Pas encore de dictée à ce niveau.</p>`}</div>
  <div class="note"><b>Comment faire</b>Écoute la phrase entière une première fois sans écrire. Réécoute, écris, puis vérifie. Utilise « Lentement » autant que tu veux : ce n'est pas de la triche.</div></section>
  ${dictStats()}`;
}
function dScreen(m){
  const D=DQ.d,N=D.s.length;
  if(DQ.i>=N){
    const p=dFinish(),miss=[];DQ.res.forEach(r=>r&&r.T.forEach((w,k)=>{if(!r.tOk[k]){const x=dKey(w);if(x&&!miss.includes(x))miss.push(x);}}));
    const best=D.id==="__weak"?null:dState().best[D.id];
    m.innerHTML=`<section class="sec"><span class="kind">🎧 ${esc(D.t)}</span><div style="font-size:52px;line-height:1.1">${p===100?"🏆":p>=70?"🎉":"💪"}</div><div class="score">${p} %</div>
    <p><b>${p===100?"Sans faute, bravo !":p>=70?"Dictée réussie.":"Il faut 70 % pour réussir la dictée. Réécoute les phrases et recommence."}</b>${best!==null&&best!==undefined?` <span class="mute">Record : ${best} %</span>`:""}</p>
    ${miss.length?`<h3 style="margin:14px 0 2px">Mots à revoir</h3><div class="wlist">${miss.map(w=>`<button data-say="${esc(w)}">${esc(w)}</button>`).join("")}</div>`:""}
    <h3 style="margin:16px 0 6px">Le texte complet</h3>${D.s.map(s=>exHtml({en:s[0],fr:s[1]})).join("")}
    <div class="acts" style="margin-top:16px"><button class="btn acc" data-dact="again">Recommencer</button><button class="btn ghost" data-dact="quit">Autres dictées</button></div></section>`;
    return;
  }
  const s=D.s[DQ.i],r=DQ.res[DQ.i];
  let body;
  if(!DQ.checked)body=`<textarea id="dta" class="f" rows="3" placeholder="Écris la phrase ici…" autocapitalize="sentences" autocorrect="off" spellcheck="false" aria-label="Ta phrase"></textarea>
    <div class="acts"><button class="btn ghost" data-dact="give">Je ne sais pas</button><button class="btn acc" data-dact="check">Vérifier</button></div>`;
  else{const sp=Math.round(100*r.good/Math.max(1,r.tot+r.extra)),perfect=r.good===r.tot&&!r.extra;
    body=`<div class="fb ${perfect?"ok":sp>=70?"ty":"ko"}"><h3>${perfect?"Parfait 🎯":sp>=70?`Presque : ${r.good}/${r.tot} mots ✍️`:`${r.good}/${r.tot} mots justes 💡`}</h3>
    ${r.ans&&!perfect?`<div class="cmpl"><span class="ic no">✗</span><span><span class="tag" style="display:inline">Toi : </span>${r.A.map((w,k)=>r.aOk[k]?esc(w):`<mark class="no">${esc(w)}</mark>`).join(" ")}</span></div>`:""}
    <div class="model"><span class="ic yes">✓</span><span style="flex:1">${r.T.map((w,k)=>r.tOk[k]?esc(w):`<mark class="miss">${esc(w)}</mark>`).join(" ")}</span>${spk(s[0])}</div>
    ${s[1]?`<div class="frl">🇫🇷 ${esc(s[1])}</div>`:""}
    ${!perfect?`<p class="small mute" style="margin:4px 0 0">En orange : les mots à retenir. Ils sont ajoutés à tes statistiques.</p>`:""}
    <div class="acts"><button class="btn" data-dact="next" id="dnx">${DQ.i+1<N?"Phrase suivante":"Voir le résultat"}</button></div></div>`;}
  m.innerHTML=`<div><div class="qhead"><span>🎧 ${esc(D.t)}</span><span>${D.lv?D.lv+" · ":""}${DQ.i+1} / ${N}</span></div><div class="qbar"><i style="width:${100*DQ.i/N}%"></i></div>
  <span class="kind">Dictée : écoute et écris</span>
  <div class="acts"><button class="btn" data-dact="play">🔊 Écouter</button><button class="btn ghost" data-dact="slow">🐢 Lentement</button>${DQ.i===0&&!DQ.checked&&N>1?`<button class="btn ghost sm" data-dact="all">▶ Tout le texte</button>`:""}</div>
  ${hasTTS?"":`<p class="warn">Pas de voix sur cet appareil : la dictée ne peut pas être lue.</p>`}
  ${body}
  <div class="acts" style="margin-top:18px"><button class="btn ghost sm" data-dact="quit">Quitter la dictée</button></div></div>`;
  const ta=$("#dta");if(ta){ta.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();dCheck();}};setTimeout(()=>{try{ta.focus({preventScroll:true});}catch(e){}},60);}
  const nx=$("#dnx");if(nx)setTimeout(()=>{try{nx.focus({preventScroll:true});}catch(e){}nx.scrollIntoView({block:"nearest",behavior:"smooth"});},50);
}

/* ================= DIPLÔMES ================= */
function diplStatus(lv){
  const ls=LESSONS.filter(l=>l.lv===lv&&!isRead(l)),dn=ls.filter(lessonDone).length;
  const ex=(S.exams||[]).filter(e=>e.lv===lv).map(e=>Math.round(100*e.n/e.tot)),best=ex.length?Math.max(...ex):null;
  const st=dState(),dl=DICLV(lv),dOk=dl.filter(d=>(st.best[d.id]||0)>=70).length,need=Math.min(2,dl.length);
  const steps=[
    {ok:dn===ls.length,t:`Terminer les ${ls.length} leçons du niveau`,v:`${dn}/${ls.length}`,btn:`<button class="btn ghost sm" data-course="${lv}">Cours ${lv}</button>`},
    (()=>{const cs=cjCourses(lv),cd=cs.filter(c=>cjCourseDone(c[0])).length;return {ok:cd===cs.length,t:`Terminer les ${cs.length} cours de conjugaison du niveau`,v:`${cd}/${cs.length}`,btn:`<button class="btn ghost sm" data-course="${lv}">Cours ${lv}</button>`};})(),
    {ok:best!==null&&best>=80,t:`Réussir l'examen blanc ${lv} (${EXAMN} questions) avec 80 % ou plus`,v:best===null?"pas encore passé":`meilleur score : ${best} %`,btn:`<button class="btn ghost sm" data-exam="${lv}">Passer l'examen</button>`},
    {ok:dOk>=need,t:`Réussir ${need} dictées ${lv} avec 70 % ou plus`,v:`${dOk}/${need}`,btn:`<button class="btn ghost sm" data-tab="cards" data-tool="dictee" data-dclv2="${lv}">Dictées ${lv}</button>`}];
  const ok=steps.every(s=>s.ok)||!!(S.dipl&&S.dipl[lv]);   // un diplôme déjà obtenu reste acquis
  if(ok){S.dipl=S.dipl||{};if(!S.dipl[lv]){S.dipl[lv]={date:Date.now(),score:best};save();}}
  return {steps,ok,best,n:steps.filter(s=>s.ok).length};
}
function diplBox(){
  return `<section class="sec"><div style="font-size:40px">🎓</div><h2>Mes diplômes</h2><p>Un diplôme English Flight par niveau. Pour l'obtenir : <b>toutes les leçons</b> du niveau, <b>tous les cours de conjugaison</b> du niveau, <b>l'examen blanc à 80 %</b> et <b>2 dictées réussies</b>. Il se télécharge en PDF ou s'imprime.</p>
  <div class="list">${LV.map(lv=>{const s=diplStatus(lv);return `<button class="row" data-dipl="${lv}" style="${lvs(lv)}"><span class="num ico ${s.ok?"done":""}">${s.ok?"🎓":lv}</span><span class="grow"><b>Diplôme ${lv} · ${esc(LVINFO(lv).name)}</b><span class="tag">${s.ok?`✅ Obtenu le ${fmtDate(S.dipl[lv].date)}`:`${s.n}/${s.steps.length} étapes validées`}</span><span class="bar"><i style="width:${100*s.n/s.steps.length}%"></i></span></span><span class="chev">›</span></button>`;}).join("")}</div></section>`;
}
function vDiploma(m,lv){
  lv=lv||curLv();const s=diplStatus(lv),L=LVINFO(lv);
  const name=(P.list.find(p=>p.id===P.cur)||{}).name||"";
  if(!s.ok){
    m.innerHTML=`<section class="sec" style="${lvs(lv)}"><span class="kind">🎓 Diplôme ${lv}</span><h2>${esc(L.name)}</h2><p class="mute">${esc(L.can)}</p>
    <p>Encore ${s.steps.length-s.n} étape${s.steps.length-s.n>1?"s":""} pour obtenir ton diplôme :</p>
    <ul class="dipl-steps">${s.steps.map(x=>`<li class="${x.ok?"on":""}"><span class="ck">${x.ok?"✓":""}</span><span class="grow"><b>${x.t}</b><span class="tag">${x.v}</span></span>${x.ok?"":x.btn}</li>`).join("")}</ul>
    <p class="mute small">Ces exigences rendent le diplôme crédible : il prouve que tu as travaillé tout le programme du niveau et que tu l'as réussi en conditions d'examen.</p></section>`;
    return;
  }
  const d=S.dipl[lv],st=dState(),nd=DICLV(lv).filter(x=>(st.best[x.id]||0)>=70).length,nl=LESSONS.filter(l=>l.lv===lv&&!isRead(l)).length;
  m.innerHTML=`<section class="sec" style="${lvs(lv)}">
  <div class="cert"><div style="font-weight:800;letter-spacing:.12em;font-size:13px;color:#5a6680">✈️ ENGLISH FLIGHT</div>
  <h1>Diplôme de réussite</h1><p>décerné à</p><div class="nm">${esc(name)}</div>
  <p>pour avoir validé le niveau</p><div class="lvb">${lv}</div><p style="font-size:18px;font-weight:800;color:#13203a">${esc(L.name)}</p>
  <p>${esc(L.can)}</p>
  <p class="sm">${nl} leçons terminées · ${cjCourses(lv).length} cours de conjugaison · examen blanc : ${s.best} % · ${nd} dictées réussies</p>
  <div class="sig"><span>Obtenu le ${fmtDate(d.date)}</span><span>English Flight</span></div>
  <p class="sm" style="margin-top:14px">Attestation de progression délivrée par l'appli English Flight. Elle ne remplace pas une certification officielle (Cambridge, IELTS, TOEIC…).</p></div>
  <div class="noprint"><label class="f" for="dname">Nom sur le diplôme</label><input class="f" id="dname" value="${esc(name)}" maxlength="40">
  <div class="acts"><button class="btn acc" data-act="dprint">🖨️ Imprimer ou enregistrer en PDF</button>${LV[LV.indexOf(lv)+1]?`<button class="btn ghost" data-setlv="${LV[LV.indexOf(lv)+1]}" data-start="1">Passer au niveau ${LV[LV.indexOf(lv)+1]}</button>`:""}</div>
  <p class="mute small">Astuce : dans la fenêtre d'impression, choisis « Enregistrer en PDF » pour garder ton diplôme.</p></div></section>`;
  const dn=$("#dname");if(dn)dn.oninput=()=>{const n=$(".cert .nm");if(n)n.textContent=dn.value;};
}

document.addEventListener("click",e=>{
  const t=e.target.closest("button");if(!t)return;const d=t.dataset;
  if(d.dclv){DCLV=d.dclv;draw();return;}
  if(d.dclv2){DCLV=d.dclv2;DQ=null;}
  if(d.dic){dStart(d.dic);return;}
  if(d.dipl){go("diploma",d.dipl);return;}
  const a=d.dact;if(!a)return;
  if(a==="play")dPlay();
  else if(a==="slow")dPlay(0.7);
  else if(a==="all")dPlayAll();
  else if(a==="check")dCheck();
  else if(a==="give")dCheck(true);
  else if(a==="next"){DQ.i++;DQ.checked=false;draw();if(DQ&&DQ.i<DQ.d.s.length)setTimeout(()=>dPlay(),250);}
  else if(a==="again")dStart(DQ.d.id);
  else if(a==="quit"){DQ=null;draw();}
},true);
if(window.__EF)Object.assign(window.__EF,{DICTEES,dAlign,diplStatus,mcTypable,ruleFor,examplesFor,wdiff});
