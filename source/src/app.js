/* ================= PARSE ================= */
const LV=["A1","A2","B1","B2","C1","C2"];
const ITEMS={};const ORDER=[];const READIDS=new Set();const BYLV={};LV.forEach(k=>BYLV[k]=[]);
function parseItem(str,id,lid,lv){
  const f=str.split("|"),t=f[0];let it;
  if(t==="mc")it={q:f[1],a:[f[2]],x:f[3],o:f[4].split(";"),f:f[5]||""};
  else if(t==="fill")it={q:f[1],a:f[2].split(";"),x:f[3],f:f[4]||""};
  else if(t==="dict")it={q:"",a:[f[2]],x:f[3],f:""};
  else it={q:f[1],a:f[2].split(";"),x:f[3],f:""};
  return Object.assign(it,{id,t,L:lid,lv});
}
LESSONS.forEach(l=>{
  let list;
  if(l.q==="VERBS")list=VERBS.map((v,i)=>{const ps=v[1].split("/"),pp=v[2].split("/"),acc=[];ps.forEach(a=>pp.forEach(b=>acc.push(a+" "+b)));if(ps.length>1)pp.forEach(b=>acc.push(ps.join(" ")+" "+b));return {id:l.id+"-"+(i+1),t:"verb",q:v[0]+" ("+v[3]+")",a:acc,f:v[0]+", "+v[1].replace("/"," / ")+", "+v[2].replace("/"," / "),x:"",L:l.id,lv:l.lv,v};});
  else list=l.q.map((s,i)=>parseItem(s,l.id+"-"+(i+1),l.id,l.lv));
  l.items=list.map(it=>{ITEMS[it.id]=it;if(l.kind!=="read"){ORDER.push(it.id);BYLV[l.lv].push(it.id);}else READIDS.add(it.id);return it.id;});
});
PH.forEach(c=>{ITEMS[c.id]={id:c.id,t:"card",fr:c.fr,en:c.en,g:c.g};});
/* v10 : questions des textes en anglais ; la version française reste disponible (bouton Traduire). */
if(typeof RQEN!=="undefined")Object.entries(RQEN).forEach(([id,s])=>{const it=ITEMS[id];if(!it||it.t!=="mc")return;const f=s.split("|"),no=f[2].split(";");
  it.qfr=it.q;if(!TRANS[id])TRANS[id]=it.q+" — "+it.a[0];
  if(no.length===it.o.length){it.ofr={};no.forEach((o,i)=>{if(it.o[i]!==o)it.ofr[o]=it.o[i];});}
  it.q=f[0];it.a=[f[1]];it.o=no;});
const qFr=it=>it.qfr||String(TRANS[it.id]||"").split(" — ")[0];
const TB={};LV.forEach(k=>TB[k]=TESTBANK[k].map((s,i)=>{const f=s.split("|");return f[0]==="ls"?{id:k+"t"+i,t:"ls",audio:f[1],q:f[2],a:f[3],o:f[4].split(";")}:{id:k+"t"+i,t:"mc",q:f[1],a:f[2],o:f[3].split(";")};}));
const LESSON=id=>LESSONS.find(l=>l.id===id);
const isRead=l=>!!l&&l.kind==="read";
function nextOf(l){const list=LESSONS.filter(x=>x.lv===l.lv&&isRead(x)===isRead(l));return list[list.indexOf(l)+1]||null;}
const icoOf=l=>ICON[l.id]||l.ico||l.id.slice(3);
const LVCOL={A1:"#0891b2",A2:"#12a37f",B1:"#2f7cf6",B2:"#7b5cff",C1:"#f08a00",C2:"#e5484d"};
const ICON={"A1-10":"👕","A1-11":"🏠","A1-12":"💪","A1-13":"👥","A1-14":"☕","A2-9":"🔎","A2-10":"📅","A2-11":"🧭","A2-12":"🏆","A2-13":"🔑","B1-9":"🔀","B1-10":"🛠️","B1-11":"😴","B1-12":"👫","B2-12":"🗣️","B2-13":"📧","B2-14":"💼","B2-15":"🎯","C1-10":"🧩","C1-11":"📰","C1-12":"⚖️","C2-8":"🐸","C2-9":"✂️","C2-10":"🪤","A1-1":"👋","A1-2":"🙂","A1-3":"🔢","A1-4":"🗓️","A1-5":"🍎","A1-6":"👨‍👩‍👧","A1-7":"☀️","A1-8":"❔","A1-9":"🔍","A2-1":"🔁","A2-2":"🧩","A2-3":"⏪","A2-4":"⚖️","A2-5":"❓","A2-6":"✈️","A2-7":"📚","A2-8":"⏰","B1-1":"🎬","B1-2":"🔗","B1-3":"🔮","B1-4":"💬","B1-5":"⚠️","B1-6":"🔧","B1-7":"🧵","B1-8":"🤔","B2-1":"⏳","B2-2":"📖","B2-3":"🤞","B2-4":"🏗️","B2-5":"🗨️","B2-6":"🧷","B2-7":"🏃","B2-8":"🕵️","B2-9":"🔀","B2-10":"🏷️","B2-11":"🇬🇧","C1-1":"🔄","C1-2":"🔦","C1-3":"🎩","C1-4":"✂️","C1-5":"🚀","C1-6":"🎓","C1-7":"🤝","C1-8":"🎚️","C1-9":"📌","C2-1":"🎭","C2-2":"🛠️","C2-3":"🧭","C2-4":"✨","C2-5":"🧱","C2-6":"🎯","C2-7":"🤫"};
const lvs=lv=>`--lv:${LVCOL[lv]||"var(--sky)"}`;
const LVINFO=id=>LEVELS.find(l=>l.id===id);

/* ================= PROFILES & STATE ================= */
const PKEY="englishFlight.profiles";
const DEF={items:{},days:[],best:{},games:{},exams:[],read:{},level:null,tests:[],prod:{},oral:"",words:[],set:{acc:"en-GB",rate:0.95,voice:""}};
let P,S,saveOk=true;
const clone=o=>JSON.parse(JSON.stringify(o));
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);return true;}catch(e){if(saveOk){saveOk=false;toast("Sauvegarde locale indisponible : exporte ta progression dans les réglages.");}return false;}}
function loadProfiles(){try{P=JSON.parse(lsGet(PKEY)||"null");}catch(e){P=null;}if(!P||!P.list||!P.list.length)P={list:[{id:"p1",name:"Moi"}],cur:"p1"};if(!P.list.find(p=>p.id===P.cur))P.cur=P.list[0].id;}
function loadState(){let o={};try{o=JSON.parse(lsGet("englishFlight.p."+P.cur)||"{}")||{};}catch(e){}S=Object.assign(clone(DEF),o);S.set=Object.assign({},DEF.set,o.set||{});if(typeof S.prod!=="object"||!S.prod)S.prod={};if(!Array.isArray(S.words))S.words=[];}
const save=()=>lsSet("englishFlight.p."+P.cur,JSON.stringify(S));
const saveP=()=>lsSet(PKEY,JSON.stringify(P));
loadProfiles();loadState();

const today=()=>{const d=new Date();return Math.round(new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()/864e5);};
const INT=[0,1,2,4,8,16,32];
const st=id=>S.items[id];
function grade(id,ok){
  const p=S.items[id]||{b:0,d:0,ok:0,ko:0};const prev=clone(p);const n=Object.assign({},p);
  if(ok){n.b=Math.min((p.b||0)+1,6);n.ok=(p.ok||0)+1;}else{n.b=1;n.ko=(p.ko||0)+1;}
  n.d=today()+(ok?INT[n.b]:0);n.last=ok?1:0;S.items[id]=n;markDay();save();return prev;
}
function markDay(){const t=today();if(!S.days.includes(t)){S.days.push(t);S.days=S.days.slice(-400);}}
function restore(id,prev){if(prev&&(prev.ok||prev.ko))S.items[id]=prev;else delete S.items[id];save();}
const mastered=ids=>ids.filter(id=>st(id)&&st(id).b>=3).length;
const okd=id=>!!(st(id)&&st(id).ok>0);
const okCount=ids=>ids.filter(okd).length;
const lessonDone=l=>l.items.length>0&&l.items.every(okd);
if(navigator.storage&&navigator.storage.persist){try{navigator.storage.persisted().then(p=>{if(!p)navigator.storage.persist();}).catch(()=>{});}catch(e){}}
function streak(){const set=new Set(S.days);let t=today();if(!set.has(t))t--;let n=0;while(set.has(t)){n++;t--;}return n;}
function accuracy(){let o=0,k=0;Object.values(S.items).forEach(v=>{o+=v.ok||0;k+=v.ko||0;});return o+k?Math.round(100*o/(o+k)):null;}
const curLv=()=>S.level||"A1";
const lastTest=()=>S.tests.length?S.tests[S.tests.length-1]:null;

/* ================= LOOK ================= */
const LOOKS=[["blue","Bleu","#0a4fbf"],["white","Blanc","#ffffff"],["dark","Sombre","#0d121c"]];
let lookSetTheme=false;
function applyLook(){
  const l=lsGet("englishFlight.look")||"blue",R=document.documentElement;
  if(l==="blue"){delete R.dataset.look;if(lookSetTheme){delete R.dataset.theme;lookSetTheme=false;}}
  else{R.dataset.look="flat";R.dataset.theme=l==="white"?"light":"dark";lookSetTheme=true;}
  const m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",(LOOKS.find(x=>x[0]===l)||LOOKS[0])[2]);
}
applyLook();
/* ================= HELPERS ================= */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';
const spk=(t,lab)=>`<button class="spk" data-say="${esc(t)}" aria-label="${lab||"Écouter"}">${SPK}</button>`;
let tt;function toast(m){let e=$(".toast");if(!e){e=document.createElement("div");e.className="toast";e.setAttribute("role","status");document.body.appendChild(e);}e.textContent=m;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,3400);}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const FRCH=/[àâçéèêëîïôûùüÿœ«»]/i;
const fmtDate=d=>{try{return new Date(d).toLocaleDateString("fr-CH",{day:"numeric",month:"short",year:"numeric"});}catch(e){return "";}};

/* ================= ANSWER CHECK ================= */
const NUM={"0":"zero","1":"one","2":"two","3":"three","4":"four","5":"five","6":"six","7":"seven","8":"eight","9":"nine","10":"ten","11":"eleven","12":"twelve"};
const PRON="(he|she|it|that|there|what|where|who|here|how|this)";
function expand(s){
  s=s.replace(/\bwon't\b/g,"will not").replace(/\bcan't\b/g,"can not").replace(/\bcannot\b/g,"can not").replace(/\bshan't\b/g,"shall not").replace(/n't\b/g," not")
   .replace(/'m\b/g," am").replace(/'re\b/g," are").replace(/'ve\b/g," have").replace(/'ll\b/g," will");
  s=s.replace(/travell/g,"travel").replace(/\bplease\b/g," ").replace(/\bok\b/g,"okay").replace(/\bmotorcycle\b/g,"motorbike").replace(/\bcolour/g,"color").replace(/ise\b/g,"ize").replace(/ised\b/g,"ized");
  return s.replace(/[^a-z0-9 ]+/g," ").replace(/\b\d+\b/g,m=>NUM[m]||m).replace(/\s+/g," ").trim();
}
function forms(str){
  let v=[" "+String(str).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’‘`´]/g,"'")+" "];
  if(/'d\b/.test(v[0]))v=v.flatMap(x=>[x.replace(/'d\b/g," would"),x.replace(/'d\b/g," had")]);
  const re=new RegExp("\\b"+PRON+"'s\\b","g");
  if(re.test(v[0]))v=v.flatMap(x=>[x.replace(re,"$1 is"),x.replace(re,"$1 has")]);
  return [...new Set(v.map(expand))];
}
function accepted(it){const out=[...it.a];if(it.f&&(it.t==="fill"||it.t==="mc"))out.push(it.f);return out;}
function isRight(it,ans){
  const inF=forms(ans);if(!inF[0])return false;
  if(!it._f)it._f=new Set(accepted(it).flatMap(forms));
  return inF.some(f=>it._f.has(f));
}
const GRAMW=new Set("a an the is are am was were be been do does did done have has had will would can could must should shall may might in on at to for of from since by with this that these those he she it its his her their there then than who which whose where when what much many few little not no yes so but and or if as".split(" "));
function dl(a,b){const m=a.length,n=b.length,d=[];for(let i=0;i<=m;i++){d[i]=[i];}for(let j=0;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++){const c=a[i-1]===b[j-1]?0:1;d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);}return d[m][n];}
const SUF2=["ies","ied","ing","est","es","ed","er","ly","s","d"];
function stems(w){const o=new Set([w]);for(const x of SUF2)if(w.endsWith(x)&&w.length-x.length>=3){o.add(w.slice(0,-x.length));if(x==="ies"||x==="ied")o.add(w.slice(0,-x.length)+"y");}return o;}
function gramVariant(x,y){if(GRAMW.has(x)||GRAMW.has(y))return true;const a=stems(x),b=stems(y);for(const t of a)if(b.has(t))return true;return false;}
function typoOf(it,ans){
  if(it.t==="mc")return null;
  const inF=forms(ans)[0];if(!inF)return null;const ti=inF.split(" ");
  for(const acc of accepted(it))for(const f of forms(acc)){const tg=f.split(" ");if(tg.length!==ti.length)continue;let diff=[];for(let i=0;i<tg.length;i++)if(tg[i]!==ti[i])diff.push(i);if(diff.length!==1)continue;const x=ti[diff[0]],y=tg[diff[0]];if(y.length<4||gramVariant(x,y))continue;if(dl(x,y)<=(y.length<=5?1:2))return {you:x,good:y};}
  return null;
}
const stripFr=s=>s.replace(/\s*\([^)]*\)\s*$/,"");
function shown(it){
  if(it.f)return it.f;
  if(it.t==="mc"&&it.q.includes("___"))return stripFr(it.q.replace("___",it.a[0]));
  return it.a[0];
}
function sayText(it){
  if(it.t==="verb")return it.v[0]+", "+it.v[1].replace("/"," or ")+", "+it.v[2].replace("/"," or ");
  const s=shown(it);return FRCH.test(s)?"":s;
}

/* ================= SPEECH ================= */
const hasTTS="speechSynthesis" in window;
let voices=[];
function loadVoices(){if(!hasTTS)return;try{voices=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));}catch(e){}}
if(hasTTS){loadVoices();try{speechSynthesis.onvoiceschanged=loadVoices;}catch(e){}}
const vl=v=>v.lang.replace("_","-").toLowerCase();
function pickVoice(){if(!voices.length)loadVoices();const a=S.set.acc.toLowerCase();return voices.find(v=>v.voiceURI===S.set.voice)||voices.find(v=>vl(v)===a&&v.localService)||voices.find(v=>vl(v)===a)||voices.find(v=>v.localService)||voices[0];}
function say(text,rate){
  if(!text)return;
  if(!hasTTS){toast("La synthèse vocale n'est pas disponible dans ce navigateur.");return;}
  if(PLAY){RPOS[PLAY.lid]=PLAY.i;PLAY=null;setTimeout(rpUI,0);}
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=S.set.acc;const v=pickVoice();if(v)u.voice=v;u.rate=rate||S.set.rate;speechSynthesis.speak(u);}catch(e){toast("Lecture audio impossible ici.");}
}

/* ================= NAV ================= */
let cur={view:"home"};const hist=[];
function go(view,arg){hist.push(cur);cur={view,arg};draw();}
function draw(){
  const v=cur.view;
  const tabOf={home:"home",course:"course",lesson:"course",reads:"course",quiz:cur.arg&&cur.arg.from||"course",method:"home",intro:"home",about:"home",test:"test",diploma:"test",cards:"cards",speak:"speak",settings:"home"}[v]||"home";
  document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab===tabOf));
  $("#back").hidden=!["lesson","quiz","settings","method","about","reads","diploma"].includes(v);
  const w=$("#who");w.hidden=P.list.length<2;w.textContent=(P.list.find(p=>p.id===P.cur)||{}).name||"";
  const keep=PLAY&&v==="quiz"&&cur.arg&&cur.arg.ids&&ITEMS[cur.arg.ids[cur.arg.i]]&&ITEMS[cur.arg.ids[cur.arg.i]].L===PLAY.lid;
  if(!keep){if(PLAY)RPOS[PLAY.lid]=PLAY.i;if(hasTTS)try{speechSynthesis.cancel();}catch(e){}PLAY=null;}
  stopTimer();
  const h=document.querySelector(".hero");if(h)h.remove();
  const m=$("#main");
  ({home:vHome,course:vCourse,lesson:vLesson,reads:vReads,quiz:vQuiz,test:vTest,cards:vTools,speak:vSpeak,settings:vSettings,method:vMethod,intro:vIntro,about:vAbout,diploma:vDiploma}[v]||vHome)(m,cur.arg);
  window.scrollTo(0,0);
}
function back(){cur=hist.pop()||{view:"home"};if(cur.view==="quiz")cur={view:"course"};draw();}

/* ================= HOME ================= */
function routeSvg(pos,lbl,li){
  const W=340,H=150,Y0=100,AMP=58,pt=t=>({x:22+t*(W-44),y:Y0-Math.sin(t*Math.PI)*AMP});
  if(li===undefined)li=Math.min(LV.length-1,Math.floor(pos*(LV.length-1)));
  const stops=LV.map((k,i)=>Object.assign({k,i},pt(i/(LV.length-1))));
  let d="",dd="";for(let i=0;i<=90;i++){const t=i/90,p=pt(t);d+=(i?"L":"M")+p.x.toFixed(1)+" "+p.y.toFixed(1);if(t<=pos)dd+=(i?"L":"M")+p.x.toFixed(1)+" "+p.y.toFixed(1);}
  const pp=pt(Math.max(.012,Math.min(.988,pos))),pn=pt(Math.min(1,pos+.01)),pb=pt(Math.max(0,pos-.01)),ang=Math.atan2(pn.y-pb.y,pn.x-pb.x)*180/Math.PI;
  const cloud=(x,y,s,c,o)=>`<g class="cl ${c}" transform="translate(${x} ${y}) scale(${s})" opacity="${o||.18}"><ellipse cx="0" cy="0" rx="17" ry="7" fill="#fff"/><circle cx="-7" cy="-5" r="7.5" fill="#fff"/><circle cx="5" cy="-8" r="9.5" fill="#fff"/><circle cx="13" cy="-3" r="5.5" fill="#fff"/></g>`;
  const stars=[[34,14],[96,8],[150,22],[214,6],[248,30],[300,12],[120,40],[322,44]].map(([x,y],i)=>`<circle class="st s${i%3}" cx="${x}" cy="${y}" r="${i%2?1:1.4}" fill="#fff"/>`).join("");
  const cur=LVCOL[LV[li]],cs=stops[li],nm=(LVINFO(LV[li])||{}).name||"";
  const bx=Math.max(4,Math.min(W-96,cs.x-(li===0?14:li===LV.length-1?78:22)));
  return `<svg class="route r2" viewBox="0 0 ${W} ${H}" aria-label="${esc(lbl)}">
  <defs><linearGradient id="rtg" x1="0" x2="1"><stop offset="0" stop-color="${LVCOL.A1}"/><stop offset="1" stop-color="${cur}"/></linearGradient>
  <radialGradient id="rsun"><stop offset="0" stop-color="#ffd166" stop-opacity=".6"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient>
  <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></linearGradient><linearGradient id="hfd"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".16" stop-color="#fff"/><stop offset=".84" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="hmk"><rect width="${W}" height="${H}" fill="url(#hfd)"/></mask></defs>
  ${stars}
  <circle cx="${W-34}" cy="24" r="30" fill="url(#rsun)"/><circle cx="${W-34}" cy="24" r="9" fill="#ffd166"/>
  <g mask="url(#hmk)"><path d="M0 ${H} L0 128 Q40 112 85 124 T170 120 T255 118 T${W} 116 L${W} ${H} Z" fill="url(#hill)"/>
  <path d="M0 ${H} L0 138 Q60 126 120 136 T240 132 T${W} 134 L${W} ${H} Z" fill="#fff" fill-opacity=".07"/></g>
  ${cloud(58,40,1,"c1")}${cloud(196,30,.8,"c2",.14)}${cloud(278,74,1.15,"c3")}${cloud(124,92,.7,"c2",.1)}
  <path d="${d}" fill="none" stroke="currentColor" stroke-opacity=".4" stroke-width="2.5" stroke-dasharray="3 8" stroke-linecap="round"/>
  ${dd?`<path d="${dd}" fill="none" stroke="${cur}" stroke-opacity=".35" stroke-width="12" stroke-linecap="round"/><path d="${dd}" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="7" stroke-linecap="round"/><path d="${dd}" fill="none" stroke="url(#rtg)" stroke-width="4" stroke-linecap="round"/>`:""}
  ${stops.map(s=>{const c=LVCOL[s.k];
    if(s.i<li)return `<circle cx="${s.x}" cy="${s.y}" r="10" fill="${c}" stroke="#fff" stroke-width="2.5"/><text x="${s.x}" y="${s.y+3.8}" fill="#fff" font-size="10.5" font-weight="900" text-anchor="middle">✓</text><text x="${s.x}" y="${s.y+25}" fill="currentColor" font-size="11.5" font-weight="800" text-anchor="middle">${s.k}</text>`;
    if(s.i===li)return `<circle class="pulse" cx="${s.x}" cy="${s.y}" r="16" fill="${c}" opacity=".4"/><circle cx="${s.x}" cy="${s.y}" r="13" fill="${c}" stroke="#fff" stroke-width="3"/><text x="${s.x}" y="${s.y+4}" fill="#fff" font-size="10.5" font-weight="900" text-anchor="middle">${s.k}</text>`;
    return `<circle cx="${s.x}" cy="${s.y}" r="8" fill="var(--hbg)" stroke="currentColor" stroke-opacity=".75" stroke-width="2.2"/><text x="${s.x}" y="${s.y+24}" fill="currentColor" fill-opacity=".85" font-size="11.5" font-weight="700" text-anchor="middle">${s.k}</text>`;}).join("")}
  <g class="here" transform="translate(${bx} ${cs.y+20})"><rect width="92" height="22" rx="11" fill="#fff"/><path d="M${cs.x-bx-5} 0 L${cs.x-bx} -6 L${cs.x-bx+5} 0 Z" fill="#fff"/><text x="46" y="15" fill="${cur}" font-size="10.5" font-weight="800" text-anchor="middle">📍 ${esc(nm)}</text></g>
  <g class="plane" transform="translate(${pp.x.toFixed(1)} ${(pp.y-22).toFixed(1)}) rotate(${ang.toFixed(1)}) scale(1.35)"><path d="M-40 4 Q-28 6 -17 2" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="2.5 3.5" stroke-linecap="round"/><g stroke-linejoin="round" stroke-width="1"><path d="M15 0 L-15 -9.5 L-6 2 Z" fill="#fff" stroke="#fff"/><path d="M15 0 L-6 2 L-11 13 Z" fill="#cddcf8" stroke="#cddcf8"/><path d="M-6 2 L-10.5 6 L-8.2 7.6Z" fill="#ff5a2c" stroke="#ff5a2c"/></g></g></svg>`;
}
function vHome(m){
  const lv=curLv(),li=LV.indexOf(lv),lvIds=BYLV[lv],frac=lvIds.length?okCount(lvIds)/lvIds.length:0;
  const pos=(li+frac)/(LV.length-1)*(LV.length-1)/(LV.length-1);
  const posN=Math.min(1,(li+frac)/(LV.length-1));
  const due=ORDER.filter(id=>st(id)&&st(id).d<=today()).length,acc=accuracy(),lt=lastTest(),ms=okCount(ORDER);
  const next=LV[li+1];
  const hero=document.createElement("section");hero.className="hero";
  hero.innerHTML=`<div class="wrap">${routeSvg(posN,"Progression vers C2",li)}
  <h1>${lt||S.level?`Niveau ${lv}${next?` · cap sur ${next}`:""}`:"Prêt pour le décollage"}</h1>
  <div class="lvprog" style="--lv:${LVCOL[lv]}"><span class="lvb">${lv}</span><span class="lvbar"><i style="width:${Math.round(frac*100)}%"></i></span><b>${Math.round(frac*100)} %</b>${next?`<span class="lvb nx">${next}</span>`:""}</div>
  <p>${!lt&&!S.level?"Commence par le test de niveau (10 à 15 minutes) : l'appli saura où te faire démarrer.":due?`${due} question${due>1?"s":""} à revoir aujourd'hui, au bon moment pour les retenir.`:`${Math.round(frac*100)} % du niveau ${lv} réussi.`}</p>
  <div class="kpis">
    <div style="--kc:#ff7657"><span class="ki">🎯</span><b>${lt?lt.level:"—"}</b><small>niveau estimé</small></div>
    <div style="--kc:#3ccf8e"><span class="ki">✅</span><b>${ms}</b><small>réussie${ms>1?"s":""}</small></div>
    <div style="--kc:#ffb020"><span class="ki">🔥</span><b>${streak()}</b><small>jour${streak()>1?"s":""} de suite</small></div>
    <div style="--kc:#8f7bff"><span class="ki">📈</span><b>${acc===null?"—":acc+" %"}</b><small>réussite</small></div>
  </div>
  <div class="cta">${!lt&&!S.level?`<button class="btn acc" data-tab="test">Passer le test</button><button class="btn ghost" data-act="daily">Commencer en A1</button>`:`<button class="btn acc" data-act="daily">Session du jour${due?` (${Math.min(due,10)} à revoir)`:""}</button><button class="btn ghost" data-act="wrong">Mes erreurs</button>`}</div>
  </div>`;
  document.querySelector("main").before(hero);
  const L=LESSONS.filter(l=>l.lv===lv);
  setTimeout(bindReminder,0);
  const weak={};Object.entries(S.items).forEach(([id,v])=>{const it=ITEMS[id];if(it&&it.L&&v.ko&&v.last===0)weak[it.L]=(weak[it.L]||0)+v.ko;});
  const wl=Object.entries(weak).sort((a,b)=>b[1]-a[1]).slice(0,3);
  const nItems=okCount(ORDER),lb=S.lastBackup||0,needBk=nItems>=25&&(Date.now()-lb>14*864e5);
  m.innerHTML=`${installCard()}${needBk?`<div class="note"><b>💾 Pense à sauvegarder ta progression</b>Ta progression est enregistrée sur ce téléphone. Une copie de sécurité te protège si tu changes de téléphone ou vides ton navigateur.<div class="acts"><button class="btn sm" data-act="backup">Télécharger une sauvegarde</button></div></div>`:""}${S.lastLesson?`<section class="sec">${resumeCard()}</section>`:""}${toolsBox()}${(S.level||Object.keys(S.items).length)?reminderCard():""}${planCard()}
  <section class="sec"><h2><span style="color:${LVCOL[lv]}">Niveau ${lv}</span> · ${LVINFO(lv).name}</h2><p class="mute">${LVINFO(lv).can}</p>
  <div class="list">${L.map(lessonRow).join("")}</div>
  <div class="acts"><button class="btn sm" data-practice="${lv}">Entraînement ${lv} (15 questions)</button><button class="btn ghost sm" data-course="${lv}">Tous les niveaux</button></div></section>
  ${wl.length?`<section class="sec"><h2>Zones de turbulence</h2><p class="mute small">Les leçons où tes dernières réponses étaient fausses.</p><div class="list">${wl.map(([l])=>lessonRow(LESSON(l))).join("")}</div></section>`:""}
  <section class="sec"><h2>Comment travailler</h2><p>Lis la règle, écoute les exemples et répète-les à voix haute. Fais une session de 15 questions par jour. Une question ratée revient le jour même ; une question réussie revient de plus en plus tard (1, 2, 4, 8, 16 jours).</p><div class="note"><b>Au-delà de l'appli</b>${LVINFO(lv).beyond}</div></section>`;
}
function toolsBox(){
  const T4=[["dict","📖","Dictionnaire","Traduire un mot","#2f7cf6"],["phr","💬","Phrases & mots","Par situation","#12a37f"],["mine","⭐","Mon carnet",S.words.length?S.words.length+" mot"+(S.words.length>1?"s":"")+" à revoir":"Tes mots à revoir","#f08a00"],["num","🔢","Nombres & heures","Traduire un chiffre","#0891b2"],["res","🎧","Ressources","Liens (en ligne)","#7b5cff"]];
  return `<section class="sec"><h2>Boîte à outils</h2>
  <form id="hs" role="search"><input class="f" id="hsq" type="search" placeholder="🔎 Chercher un mot (FR ou EN)" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search" aria-label="Chercher dans le dictionnaire"></form>
  <div class="tgrid"><button class="tile" style="--lv:#e0457b" data-go="reads"><span class="e">📚</span><b>Lire & écouter</b><small>Textes hors ligne</small></button><button class="tile" style="--lv:#0d9488" data-tab="cards" data-tool="verbs"><span class="e">🔁</span><b>Verbes</b><small>Conjugueur</small></button><button class="tile" style="--lv:#db2777" data-tab="cards" data-tool="games"><span class="e">🎮</span><b>Jeux</b><small>Phrases, paires</small></button><button class="tile" style="--lv:#c2410c" data-tab="cards" data-tool="dictee"><span class="e">✍️</span><b>Dictées</b><small>${DICTEES.length} textes, statistiques</small></button>${T4.map(([k,e,t,d,c])=>`<button class="tile" style="--lv:${c}" data-tab="cards" data-tool="${k}"><span class="e">${e}</span><b>${t}</b><small>${d}</small></button>`).join("")}</div></section>`;
}
function lessonRow(l){const ids=l.items,n=okCount(ids),done=lessonDone(l);return `<button class="row" data-lesson="${l.id}" style="${lvs(l.lv)}"><span class="num ico ${done?"done":""}">${done?"✓":icoOf(l)}</span><span class="grow"><b>${esc(l.t)}</b><span class="tag">${isRead(l)?(l.dk==="d"?"💬 Dialogue · ":"📄 Texte · "):""}${done?"✅ Terminé"+(isRead(l)?"":"e"):n?`${n}/${ids.length} réussies`:`${ids.length} questions`} · ${l.m} min</span><span class="bar"><i style="width:${100*n/ids.length}%"></i></span></span><span class="chev">›</span></button>`;}

/* ================= ABOUT ================= */
function vAbout(m){
  m.innerHTML=`<article class="lesson"><span class="kind">À propos</span><h2>English Flight</h2>
  <p>English Flight sert à <b>apprendre l'anglais à partir du français</b>, du niveau A2 au C2 : toutes les explications sont en français, pensées pour les erreurs que font les francophones.</p>
  <p>C'est un <b>projet indépendant</b>, réalisé avec soin et le plus sérieusement possible. L'appli est <b>gratuite et ouverte à toutes et à tous</b> : pas de publicité, pas d'abonnement, pas de compte. Elle ne collecte aucune donnée : ta progression reste sur ton téléphone.</p>
  <p>Son nom vient de son idée de départ : <b>profiter des temps de transport</b>, en train, en bus et surtout en avion. Presque tout fonctionne sans réseau : leçons, exercices, test, dictionnaire, carnet et écriture.</p>
  <p>Le contenu suit les niveaux du Cadre européen commun de référence (CECR) et s'appuie sur des méthodes reconnues : se tester, espacer les révisions, pratiquer chaque jour. Le test de niveau donne une estimation, pas une certification officielle.</p>
  <h3>Avant un vol</h3>
  <ul><li><b>Ouvre l'appli une fois avec du réseau</b> : elle récupère la dernière version et garde le dictionnaire en mémoire.</li>
  <li><b>Installe une voix anglaise sur ton téléphone</b>, sinon l'audio ne marche pas hors ligne. Android : Paramètres → synthèse vocale → télécharger la voix anglaise. iPhone : Réglages → Accessibilité → Contenu énoncé → Voix → Anglais. Les noms des menus varient un peu selon les téléphones.</li>
  <li><b>Télécharge tes podcasts en Wi-Fi</b> (6 Minute English, Learning English Stories) : les ressources externes demandent du réseau.</li></ul>
  <h3>Sources et licences</h3>
  <p class="small">Code et contenu : <a href="https://github.com/sorukovans-arch/English-l-essentiel-A2-C2-" target="_blank" rel="noopener">github.com/sorukovans-arch/English-l-essentiel-A2-C2-</a><br>Dictionnaire hors ligne : FreeDict (licence GPL v2 ou ultérieure).</p>
  <div class="acts"><button class="btn acc" data-tab="home">Retour</button></div></article>`;
}
/* ================= INTRO ================= */
const STEPS=[["Passe le test de niveau","10 minutes. L'appli choisit ton point de départ."],["Suis le plan du jour","30 minutes sur l'écran Vol : la session du jour, des phrases, un peu d'écoute, un peu d'oral."],["Reviens 5 jours par semaine","Tes erreurs reviennent au bon moment. La régularité fait le reste."],["Active le rappel","Roue dentée en haut à droite, puis « Rappel quotidien »."]];
function vIntro(m){
  m.innerHTML=`<section class="sec"><span class="kind">Bienvenue ✈️</span><h1 style="font-size:clamp(30px,8vw,40px);margin-bottom:8px">English Flight en 4 étapes</h1><p class="mute">L'anglais de A2 à C2, expliqué en français. Un projet indépendant, gratuit et ouvert à toutes et à tous, utilisable hors ligne.</p>
  <div class="list">${STEPS.map(([t,d],i)=>`<div class="row"><span class="num ico" style="${lvs(LV[i])}">${["🧭","📅","🔁","⏰"][i]}</span><span class="grow"><b>${t}</b><span class="tag">${d}</span></span></div>`).join("")}</div>
  <p class="mute small" style="margin-top:14px"><b>Cours</b> : les leçons, plus des textes et dialogues à écouter (📚 Lire & écouter) · <b>Test</b> : ton niveau · <b>Outils</b> : dictionnaire hors ligne, ${PH.length} phrases et mots par situation, ton carnet de mots et des ressources par niveau · <b>Écrire</b> : textes et oral.</p>
  <div class="acts"><button class="btn acc" data-act="introdone" data-next="test">Passer le test</button><button class="btn ghost" data-act="introdone" data-next="home">Plus tard</button></div></section>`;
}
/* ================= DAILY PLAN & METHOD ================= */
const TASKS=[["s","🎯 Session du jour","15 questions corrigées, révisions au bon moment",10],["c","💬 Phrases ou carnet","12 cartes à dire à voix haute",5],["l","🎧 Écouter ou lire 10 min","Un texte ou un dialogue de ton niveau, même hors ligne",10],["p","🗣️ Parler 5 min à voix haute","Répéter des exemples, te présenter, raconter ta journée",5]];
function planToday(){if(!S.plan||S.plan.d!==today())S.plan={d:today(),t:{}};return S.plan;}
function tick(k,on){const p=planToday();on=on===undefined?!p.t[k]:on;if(!!p.t[k]===on)return;p.t[k]=on;const mn=(TASKS.find(x=>x[0]===k)||[0,0,0,0])[3];S.mins=Math.max(0,(S.mins||0)+(on?mn:-mn));if(!S.full)S.full={};const n=Object.values(p.t).filter(Boolean).length;if(n>=3)S.full[p.d]=1;else delete S.full[p.d];markDay();save();}
function weekFull(){const t=today();let n=0;for(let i=0;i<7;i++)if(S.full&&S.full[t-i])n++;return n;}
function planCard(){
  const p=planToday(),wf=weekFull(),h=Math.floor((S.mins||0)/60),mm=(S.mins||0)%60;
  const lt=lastTest(),old=lt&&today()-Math.round(lt.date/864e5)>=42;
  return `<section class="sec"><h2>Plan du jour · 30 min</h2>
  <div class="list">${TASKS.map(([k,t,d])=>`<div class="row"><button class="star ${p.t[k]?"on":""}" data-tick="${k}" aria-pressed="${!!p.t[k]}" aria-label="${esc(t)}">${p.t[k]?"✓":"○"}</button><span class="grow"><b>${t}</b><span class="tag">${d}</span></span>${k==="s"?`<button class="btn sm" data-act="daily">Lancer</button>`:k==="c"?`<button class="btn ghost sm" data-tab="cards" data-tool="phr">Ouvrir</button>`:k==="l"?`<button class="btn ghost sm" data-go="reads">Choisir</button>`:""}</div>`).join("")}</div>
  <p style="margin:12px 0 4px"><b>${wf}/5</b> journées complètes cette semaine <span class="mute">(3 tâches sur 4 cochées)</span></p><span class="bar"><i style="width:${Math.min(100,wf*20)}%"></i></span>
  <p class="mute small">Environ ${h} h ${String(mm).padStart(2,"0")} de pratique enregistrées. Repère Cambridge : environ 200 heures d'étude par niveau.</p>
  ${old?`<div class="note"><b>Ça fait plus de 6 semaines</b>Refais le test de niveau pour mesurer ta progression. <button class="btn sm" data-tab="test" style="margin-top:8px">Refaire le test</button></div>`:""}
  <div class="acts"><button class="btn ghost sm" data-go="method">Comprendre la méthode</button><button class="btn ghost sm" data-go="intro">Guide de démarrage</button><button class="btn ghost sm" data-go="about">À propos</button></div></section>`;
}
function vMethod(m){
  m.innerHTML=`<article class="lesson"><span class="kind">La méthode</span><h2>Ce qui fait vraiment progresser</h2>
  <p>Aucune méthode n'est infaillible, et aucune appli ne mène seule au C2. Mais certains principes sont solidement établis par la recherche. English Flight est construit dessus ; le reste dépend de ta régularité.</p>
  <h3>1. Se tester plutôt que relire</h3><p>Chercher une réponse dans sa mémoire ancre mieux que relire une règle. C'est pourquoi chaque leçon se termine par des questions, et pourquoi tu dois répondre <b>avant</b> de regarder la correction.</p>
  <h3>2. Espacer les révisions</h3><p>Revoir une notion plusieurs fois, à quelques jours d'intervalle, retient beaucoup mieux que tout réviser d'un coup. L'appli s'en charge : une erreur revient le jour même, une réussite revient après 1, 2, 4, 8, 16 puis 32 jours. Il suffit de faire la <b>session du jour</b>.</p>
  <h3>3. Beaucoup d'anglais compréhensible</h3><p>La grammaire ne suffit pas : il faut des heures d'écoute et de lecture à ton niveau, où tu comprends presque tout. C'est la tâche « Écouter ou lire 10 min ». Les ressources sont classées par niveau dans Outils.</p>
  <h3>4. Produire et être corrigé</h3><p>On n'apprend à parler qu'en parlant. Répète les exemples à voix haute, enregistre-toi, présente-toi en 60 secondes, écris les sujets de l'onglet Écrire. Dès le B1, une conversation par semaine avec une vraie personne (échange linguistique, cours en ligne, collègue) vaut plus que n'importe quelle appli.</p>
  <h3>5. La régularité avant l'intensité</h3><p>30 minutes chaque jour valent mieux que 4 heures le dimanche. L'objectif : <b>5 journées complètes par semaine</b>. Le rappel quotidien (réglages) t'aide à tenir.</p>
  <h3>Combien de temps ?</h3>
  <div class="scroll"><table><thead><tr><th>Niveau</th><th>Heures cumulées depuis zéro</th></tr></thead><tbody><tr><td><b>A2</b></td><td>180–200 h</td></tr><tr><td><b>B1</b></td><td>350–400 h</td></tr><tr><td><b>B2</b></td><td>500–600 h</td></tr><tr><td><b>C1</b></td><td>700–800 h</td></tr><tr><td><b>C2</b></td><td>1 000–1 200 h</td></tr></tbody></table></div>
  <p class="mute small">Repères de Cambridge English (heures d'apprentissage guidé), à prendre comme ordre de grandeur : chacun progresse à son rythme.</p>
  <p>Concrètement, il faut environ 200 heures pour passer d'un niveau au suivant. À 30 minutes par jour, cela fait un peu plus d'un an par niveau ; à une heure par jour, environ sept mois.</p>
  <h3>Mesurer ses progrès</h3><p>Refais le test de niveau toutes les 6 semaines environ. Regarde aussi les signes concrets : comprendre un épisode de podcast sans la transcription, tenir une conversation de 10 minutes, écrire un e-mail sans dictionnaire.</p>
  <div class="acts"><button class="btn acc" data-tab="home">Revenir au plan du jour</button></div></article>`;
}
/* ================= COURSE ================= */
function lvGrid(sel,attr,pct){return `<div class="lvgrid" role="tablist">${LV.map(k=>`<button class="chip lv ${k===sel?"on":""}" style="${lvs(k)}" ${attr}="${k}" role="tab" aria-selected="${k===sel}">${k}${pct?`<small>${Math.round(100*okCount(BYLV[k])/Math.max(1,BYLV[k].length))} %</small>`:""}</button>`).join("")}</div>`;}
function resumeCard(){const l=S.lastLesson&&LESSON(S.lastLesson);if(!l)return "";const n=okCount(l.items);return `<button class="row resume" data-lesson="${l.id}" style="${lvs(l.lv)}"><span class="num ico">${icoOf(l)}</span><span class="grow"><span class="tag">▶ Reprendre</span><b>${esc(l.t)}</b><span class="tag">${l.lv} · ${n}/${l.items.length} réussies${lessonDone(l)?" · ✓ terminée":""}</span></span><span class="chev">›</span></button>`;}
function vCourse(m,arg){
  const lv=arg||curLv();
  const ls=LESSONS.filter(l=>l.lv===lv&&!isRead(l)),dn=ls.filter(lessonDone).length,rs=LESSONS.filter(l=>l.lv===lv&&isRead(l));
  m.innerHTML=`<section class="sec"><h2>Cours</h2>${resumeCard()}
  ${lvGrid(lv,"data-course",true)}
  <h2 style="font-size:26px;color:${LVCOL[lv]};margin-top:14px">${lv} · ${LVINFO(lv).name}</h2><p class="mute">${LVINFO(lv).can}</p>
  <p class="tag">${dn}/${ls.length} leçons terminées</p>
  <div class="list">${ls.map(lessonRow).join("")}</div>
  <button class="row resume" data-cjopen="${lv}" style="${lvs(lv)};margin-top:14px"><span class="num ico">✍️</span><span class="grow"><b>Conjugaison ${lv}</b><span class="tag">Exercices écrits sur les temps du niveau, avec répétition des erreurs</span></span><span class="chev">›</span></button>
  ${(()=>{const ds=diplStatus(lv);return `<button class="row resume" data-dipl="${lv}" style="${lvs(lv)};margin-top:14px"><span class="num ico ${ds.ok?"done":""}">🎓</span><span class="grow"><b>Diplôme ${lv}</b><span class="tag">${ds.ok?"✅ Obtenu : voir et imprimer":`${ds.n}/3 étapes : leçons, examen blanc, dictées`}</span></span><span class="chev">›</span></button>`;})()}
  <div class="acts"><button class="btn acc" data-practice="${lv}">Entraînement ${lv} (15 questions)</button>${lv!==curLv()?`<button class="btn ghost" data-setlv="${lv}">Travailler ce niveau</button>`:""}</div>
  ${rs.length?`<h3 style="font-size:20px;margin:26px 0 4px">📚 Lire & écouter (${lv})</h3><p class="mute small" style="margin:0 0 6px">Textes et dialogues lus à voix haute, avec questions de compréhension. Fonctionne hors ligne.</p><div class="list">${rs.map(lessonRow).join("")}</div>`:""}
  <h3 style="font-size:18px;margin:24px 0 4px">Pour aller plus loin (${lv}) <span class="tag" style="display:inline">· 🌐 connexion nécessaire</span></h3>${linkRows(RES[lv]||[])}
  <div class="note"><b>Au-delà de l'appli</b>${LVINFO(lv).beyond}</div>
  <p class="mute small">Corrigés : les contractions (I'm, didn't…), la ponctuation, les majuscules et les accents ne comptent pas. Une petite faute de frappe est signalée sans compter comme une erreur.</p></section>`;
  if(arg)cur.arg=arg;
}
/* --- visuels simples --- */
function tlSvg(k){
  const Y=34,N=200;const lbl=(x,t,y,c)=>`<text x="${x}" y="${y}" fill="${c||"currentColor"}" font-size="10.5" text-anchor="middle">${t}</text>`;
  let g="";
  if(k==="present"){for(let x=30;x<=300;x+=34)g+=`<circle cx="${x}" cy="${Y}" r="4" fill="var(--sky)"/>`;g+=`<rect x="${N-14}" y="${Y-8}" width="28" height="16" rx="8" fill="var(--acc)" opacity=".85"/>`+lbl(110,"habitude : I work every day",Y+24,"var(--sky)")+lbl(N,"maintenant : I'm working",Y-14,"var(--acc)");}
  if(k==="past"){g+=`<circle cx="80" cy="${Y}" r="6" fill="var(--sky)"/>`+lbl(80,"yesterday : I went",Y+24,"var(--sky)")+lbl(80,"terminé ✓",Y-14);}
  if(k==="pastcont"){g+=`<rect x="40" y="${Y-6}" width="110" height="12" rx="6" fill="var(--sky)" opacity=".8"/><path d="M118 ${Y-16}l-6 10h8l-6 12" stroke="var(--acc)" stroke-width="2.5" fill="none"/>`+lbl(95,"I was walking… (en cours)",Y+24,"var(--sky)")+lbl(118,"…when it started",Y-20,"var(--acc)");}
  if(k==="presperf"){g+=`<rect x="70" y="${Y-6}" width="${N-70}" height="12" rx="6" fill="var(--sky)" opacity=".8"/><circle cx="70" cy="${Y}" r="5" fill="var(--sky)"/>`+lbl(70,"2020",Y-12,"var(--sky)")+lbl(135,"I've lived here since 2020",Y+24,"var(--sky)");}
  if(k==="pastperf"){g+=`<circle cx="60" cy="${Y}" r="6" fill="var(--acc)"/><circle cx="130" cy="${Y}" r="6" fill="var(--sky)"/>`+lbl(60,"1 : had left",Y+24,"var(--acc)")+lbl(130,"2 : I arrived",Y+24,"var(--sky)")+lbl(95,"le plus ancien → had + participe",Y-14);}
  if(k==="future"){g+=`<circle cx="250" cy="${Y}" r="6" fill="var(--sky)"/><circle cx="290" cy="${Y}" r="6" fill="var(--acc)"/>`+lbl(250,"will / going to",Y+24,"var(--sky)")+lbl(290,"demain",Y-14,"var(--acc)");}
  return `<figure class="tl"><svg viewBox="0 0 320 70" role="img" aria-label="Ligne du temps"><line x1="10" y1="${Y}" x2="310" y2="${Y}" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/><path d="M304 ${Y-5}l7 5-7 5" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="2"/><line x1="${N}" y1="${Y-18}" x2="${N}" y2="${Y+10}" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3" opacity=".7"/>${lbl(N,"maintenant",Y+38)}${lbl(30,"passé",Y+38)}${lbl(296,"futur",Y+38)}${g}</svg></figure>`;
}
function numWords(n){
  const o=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],t=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
  const u100=x=>x<20?o[x]:t[Math.floor(x/10)]+(x%10?"-"+o[x%10]:"");
  const u1000=x=>{const h=Math.floor(x/100),r=x%100;return (h?o[h]+" hundred"+(r?" and ":""):"")+(r||!h?u100(r):"");};
  if(n===0)return "zero";const parts=[];const mil=Math.floor(n/1e6),th=Math.floor(n%1e6/1000),r=n%1000;
  if(mil)parts.push(u1000(mil)+" million");if(th)parts.push(u1000(th)+" thousand");if(r)parts.push((parts.length&&r<100?"and ":"")+u1000(r));return parts.join(" ");
}
function numConv(v){v=String(v).trim().replace(",",".");if(!v)return "";if(!/^\d{1,7}(\.\d{1,2})?$/.test(v))return "Entre un nombre entre 0 et 9 999 999.";const [i,d]=v.split(".");let w=numWords(+i);if(d)w+=" point "+d.split("").map(c=>numWords(+c)).join(" ");const y=+i>=1100&&+i<2100&&!d?(+i%100===0?numWords(Math.floor(+i/100))+" hundred":numWords(Math.floor(+i/100))+" "+(+i%100<10?"oh-"+numWords(+i%100):numWords(+i%100))):"";return {w,y};}
function timeConv(v){const m=/^(\d{1,2}):(\d{2})$/.exec(v||"");if(!m)return "";let h=+m[1],mi=+m[2];if(h>23||mi>59)return "";const h12=h%12||12,nx=(h+1)%12||12;const simple=mi===0?numWords(h12)+" o'clock":numWords(h12)+" "+(mi<10?"oh-"+numWords(mi):numWords(mi));let uk;if(mi===0)uk="It's "+numWords(h12)+" o'clock";else if(mi===15)uk="It's quarter past "+numWords(h12);else if(mi===30)uk="It's half past "+numWords(h12);else if(mi===45)uk="It's quarter to "+numWords(nx);else if(mi<30)uk="It's "+numWords(mi)+(mi===1?" minute":(mi%5?" minutes":""))+" past "+numWords(h12);else{const r=60-mi;uk="It's "+numWords(r)+(r===1?" minute":(r%5?" minutes":""))+" to "+numWords(nx);}const ampm=h===0&&mi===0?"midnight":h===12&&mi===0?"midday / noon":h<12?"am (le matin)":"pm (après-midi / soir)";return {simple:"It's "+simple,uk,ampm};}
function convHtml(kind){
  if(kind==="num")return `<div class="conv"><label class="f" for="nc-in">🔢 Tape un nombre ou un prix</label><input class="f" id="nc-in" inputmode="decimal" placeholder="ex. 47, 1998 ou 3.5" autocomplete="off"><div id="nc-out" class="conv-out mute">La traduction s'affiche ici, avec le son.</div></div>`;
  return `<div class="conv"><label class="f" for="tc-in">🕒 Choisis une heure</label><input class="f" id="tc-in" type="time" value="07:45"><div id="tc-out" class="conv-out"></div></div>`;
}
function bindConv(){
  const n=$("#nc-in"),t=$("#tc-in");
  if(n)n.oninput=()=>{const r=numConv(n.value),o=$("#nc-out");if(!r){o.innerHTML='<span class="mute">La traduction s\'affiche ici, avec le son.</span>';return;}if(typeof r==="string"){o.textContent=r;return;}o.innerHTML=`<div class="model"><span style="flex:1"><b>${esc(r.w)}</b></span>${spk(r.w)}</div>${r.y?`<div class="model"><span style="flex:1">Comme une année : <b>${esc(r.y)}</b></span>${spk(r.y)}</div>`:""}`;};
  if(t){const f=()=>{const r=timeConv(t.value),o=$("#tc-out");if(!r){o.textContent="";return;}o.innerHTML=`<div class="model"><span style="flex:1">Simple : <b>${esc(r.simple)}</b></span>${spk(r.simple)}</div><div class="model"><span style="flex:1">Britannique : <b>${esc(r.uk)}</b></span>${spk(r.uk)}</div><div class="tag">${r.ampm}</div>`;};t.oninput=f;f();}
}
function blk(s){
  if(s[0]==="#")return `<h3>${s.slice(1)}</h3>`;
  if(s[0]==="!")return `<p class="tip">${s.slice(1)}</p>`;
  if(s[0]==="="){const [en,fr]=s.slice(1).split("|");return `<div class="ex"><div class="t"><div class="en">${esc(en)}</div>${fr?`<div class="fr">${esc(fr)}</div>`:""}</div>${spk(en.replace(/[«»]/g,""))}</div>`;}
  if(s==="@verbs")return `<table><thead><tr><th>Base</th><th>Past</th><th>Participe</th><th></th></tr></thead><tbody>${VERBS.map(v=>`<tr><td><b>${v[0]}</b><span class="tag">${v[3]}</span></td><td>${v[1]}</td><td>${v[2]}</td><td style="width:52px">${spk(v[0]+", "+v[1].replace("/"," or ")+", "+v[2].replace("/"," or "))}</td></tr>`).join("")}</tbody></table>`;
  if(s.startsWith("@phr:")){const g=s.slice(5);return PH.filter(p=>p.g===g).map(p=>`<div class="ex"><div class="t"><div class="en">${esc(p.en)}</div><div class="fr">${esc(p.fr)}</div></div>${spk(sayEn(p.en))}</div>`).join("");}
  if(s.startsWith("@tl:"))return tlSvg(s.slice(4));
  if(s==="@numconv")return convHtml("num");
  if(s==="@timeconv")return convHtml("time");
  if(s==="@inonat")return `<div class="pyr" aria-label="In, on, at"><div style="width:100%"><b>IN</b> · le plus large : années, mois, saisons, pays, villes, pièces<br><i>in 2027, in June, in Spain, in the kitchen</i></div><div style="width:80%"><b>ON</b> · un jour, une date, une surface, un transport<br><i>on Monday, on 3 May, on the table, on the bus</i></div><div style="width:60%"><b>AT</b> · un point précis : heure, adresse, lieu<br><i>at 7 pm, at the airport, at home</i></div></div>`;
  if(s==="@count")return `<div class="cnt2"><div><span>🧳 🧳 🧳</span><b>On compte</b>a bag → two bags<br>a friend → three friends<br><i>many, a few, how many</i></div><div><span>💧 💶 ℹ️</span><b>On ne compte pas</b>water, money, information, luggage, advice<br>(jamais de s)<br><i>much, a little, how much</i></div></div>`;
  return `<p>${s}</p>`;
}
function renderBlocks(b){
  let out="",i=0;
  while(i<b.length){
    if(b[i][0]==="*"){let li="";while(i<b.length&&b[i][0]==="*"){li+=`<li>${b[i].slice(1)}</li>`;i++;}out+=`<ul>${li}</ul>`;continue;}
    if(b[i].startsWith("T:")){const rows=[];while(i<b.length&&b[i].startsWith("T:")){rows.push(b[i].slice(2).split(";"));i++;}out+=`<div class="scroll"><table><thead><tr>${rows[0].map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.slice(1).map(r=>`<tr>${r.map((c,j)=>j?`<td>${c}</td>`:`<td><b>${c}</b></td>`).join("")}</tr>`).join("")}</tbody></table></div>`;continue;}
    out+=blk(b[i]);i++;
  }
  return out;
}
const memoBox=l=>l&&l.memo?memoHtml(l.memo,null):"";
function vLesson(m,id){
  const l=LESSON(id);if(isRead(l))return vRead(m,l);const nx=nextOf(l);
  S.lastLesson=id;save();
  const n=okCount(l.items),done=lessonDone(l);
  m.innerHTML=`<article class="lesson" style="${lvs(l.lv)}"><span class="kind" style="color:var(--lv)">${ICON[l.id]||""} ${l.lv} · leçon ${l.id.slice(3)} · ${l.m} min</span><h2>${esc(l.t)}</h2><p class="mute">${esc(l.s)}</p>
  <div class="lstat">${done?"✅ Leçon terminée":`${n}/${l.items.length} questions réussies`}<span class="bar"><i style="width:${100*n/l.items.length}%"></i></span></div>
  ${memoBox(l)}${renderBlocks(l.b)}
  <div class="acts" style="margin-top:26px"><button class="btn acc" data-rel="${id}">${done?"Revoir":"S'entraîner"} (${l.items.length} questions)</button></div>
  ${nx?`<div class="list" style="margin-top:18px"><span class="tag">Leçon suivante</span>${lessonRow(nx)}</div>`:""}</article>`;
  setTimeout(bindConv,0);
}

/* ================= LIRE & ÉCOUTER ================= */
let SHOWFR=false,PLAY=null,RSLOW=false;const RPOS={};
function splitLine(l,x){const i=x.indexOf("|"),en=i<0?x:x.slice(0,i),fr=i<0?"":x.slice(i+1);if(l.dk!=="d")return {en,fr,who:""};const j=en.indexOf(": "),k=fr.indexOf(" : ");return {who:j>0?en.slice(0,j):"",en:j>0?en.slice(j+2):en,fr:k>0?fr.slice(k+3):fr};}
function readWho(lines){const who=[];lines.forEach(o=>{if(o.who&&!who.includes(o.who))who.push(o.who);});return who;}
function vRead(m,l){
  S.lastLesson=l.id;save();
  const n=okCount(l.items),done=lessonDone(l),nx=nextOf(l);
  const lines=l.x.map(x=>splitLine(l,x)),who=readWho(lines);
  m.innerHTML=`<article class="lesson" style="${lvs(l.lv)}"><span class="kind" style="color:var(--lv)">${l.ico||""} ${l.lv} · ${l.dk==="d"?"dialogue":"texte"} · ${l.m} min</span><h2>${esc(l.t)}</h2><p class="mute">${esc(l.s)}</p>
  <div class="lstat">${done?"✅ Texte terminé":`${n}/${l.items.length} questions réussies`}<span class="bar"><i style="width:${100*n/l.items.length}%"></i></span></div>
  <div class="memo sm"><b>🎧 Méthode en 3 temps</b><ul><li>Écoute une fois sans lire.</li><li>Réécoute en lisant le texte.</li><li>Affiche la traduction pour vérifier, puis réponds aux questions.</li></ul></div>
  ${rPlayer(l,false)}<div class="acts rdctl"><button class="btn ghost" data-act="trtoggle">${SHOWFR?"🇫🇷 Masquer la traduction":"🇫🇷 Afficher la traduction"}</button></div>
  ${hasTTS?"":`<p class="warn">Pas de voix sur cet appareil : lis simplement le texte.</p>`}
  ${readerHtml(l)}
  <div class="acts" style="margin-top:22px"><button class="btn acc" data-rel="${l.id}">${done?"Refaire":"Répondre"} aux questions (${l.items.length})</button></div>
  ${nx?`<div class="list" style="margin-top:18px"><span class="tag">À suivre</span>${lessonRow(nx)}</div>`:""}
  <p style="margin-top:16px"><button class="btn ghost sm" data-go="reads">📚 Tous les textes</button></p></article>`;
  rpUI();
}
function readerHtml(l){
  const lines=l.x.map(x=>splitLine(l,x)),who=readWho(lines);
  return `<div class="reader ${l.dk==="d"?"dlg":"txt"} ${SHOWFR?"showfr":""}">${lines.map((o,i)=>`<div class="rl ${o.who?"s"+(who.indexOf(o.who)%2):""}" data-i="${i}"><div class="t">${o.who?`<span class="who">${esc(o.who)}</span>`:""}<div class="en">${esc(o.en)}</div>${o.fr?`<div class="fr">${esc(o.fr)}</div>`:""}</div>${spk(o.en.replace(/[«»"]/g,""))}</div>`).join("")}</div>`;
}
/* Lecteur audio du texte : lecture / pause, barre de progression (touche-la pour aller à une phrase), vitesse lente, texte à afficher. */
function rPlayer(l,txt){
  return `<div class="rplayer" data-lid="${l.id}" style="${lvs(l.lv)}">
  <button class="rpb" data-act="rpplay" ${hasTTS?"":"disabled"} aria-label="Écouter le texte">▶</button>
  <div class="rpm"><b>🎧 ${esc(l.t)}</b><div class="rpbar" data-act="rpseek" aria-label="Touche pour aller à une phrase"><i></i></div><small class="rpt"></small></div>
  <button class="rps ${RSLOW?"on":""}" data-act="rpslow" aria-pressed="${RSLOW}" aria-label="Lecture lente" title="Lecture lente">🐢</button>
  ${txt?`<button class="rps" data-act="rptext" aria-label="Voir le texte" title="Voir le texte">📄</button>`:""}</div>
  ${txt?`<div class="rtext" hidden><div class="acts" style="margin:0 0 4px"><button class="btn ghost sm" data-act="trtoggle">${SHOWFR?"🇫🇷 Masquer la traduction":"🇫🇷 Afficher la traduction"}</button></div>${readerHtml(l)}</div>`:""}
  ${hasTTS?"":`<p class="warn small">Pas de voix sur cet appareil : touche 📄 pour lire le texte.</p>`}`;
}
function rpUI(){
  document.querySelectorAll(".rplayer").forEach(p=>{
    const lid=p.dataset.lid,l=LESSON(lid);if(!l)return;
    const n=l.x.length,on=!!(PLAY&&PLAY.lid===lid),i=on?PLAY.i:(RPOS[lid]||0);
    const b=p.querySelector(".rpb");b.textContent=on?"⏸":"▶";b.setAttribute("aria-label",on?"Pause":"Écouter le texte");
    p.classList.toggle("on",on);p.querySelector(".rpbar i").style.width=(100*Math.min(n,on?i+1:i)/n)+"%";
    p.querySelector(".rpt").textContent=(on?"▶ Lecture · ":i?"⏸ En pause · ":"")+"phrase "+Math.min(i+1,n)+" / "+n;
  });
}
document.addEventListener("click",e=>{
  const t=e.target.closest('[data-act^="rp"],[data-act="qfr"]');if(!t)return;
  e.stopPropagation();const a=t.dataset.act;
  if(a==="qfr"){const r=$("#qroot"),Q=cur.arg;if(!r)return;const on=!r.classList.contains("tr");r.classList.toggle("tr",on);if(Q)Q.fr=on;t.textContent=on?"🇫🇷 Masquer la traduction":"🇫🇷 Traduire";return;}
  const p=t.closest(".rplayer");if(!p)return;const lid=p.dataset.lid,l=LESSON(lid),rate=RSLOW?0.75:undefined;
  if(a==="rpplay"){if(PLAY&&PLAY.lid===lid)stopAll();else playRead(lid,RPOS[lid]||0,rate);}
  else if(a==="rpslow"){RSLOW=!RSLOW;t.classList.toggle("on",RSLOW);t.setAttribute("aria-pressed",RSLOW);if(PLAY&&PLAY.lid===lid)playRead(lid,PLAY.i,RSLOW?0.75:undefined);}
  else if(a==="rpseek"){const r=t.getBoundingClientRect(),n=l.x.length,i=Math.max(0,Math.min(n-1,Math.floor((e.clientX-r.left)/Math.max(1,r.width)*n)));RPOS[lid]=i;if(hasTTS)playRead(lid,i,rate);else rpUI();}
  else if(a==="rptext"){const x=p.parentNode.querySelector(".rtext");if(x){x.hidden=!x.hidden;t.classList.toggle("on",!x.hidden);}}
},true);
function vReads(m,arg){
  const lv=arg||curLv(),rs=LESSONS.filter(l=>l.lv===lv&&isRead(l)),all=LESSONS.filter(isRead),dn=all.filter(lessonDone).length;
  m.innerHTML=`<section class="sec"><h2>📚 Lire & écouter</h2><p class="mute">Des textes et des dialogues de la vie courante et du travail, lus à voix haute par ton téléphone. Après chaque texte, quelques questions vérifient que tu as compris. Tout fonctionne hors ligne.</p>
  ${lvGrid(lv,"data-rlv",false)}
  <h3 style="font-size:20px;margin:16px 0 2px;color:${LVCOL[lv]}">${lv} · ${LVINFO(lv).name}</h3>
  <p class="tag">${dn}/${all.length} textes terminés, tous niveaux</p>
  <div class="list">${rs.map(lessonRow).join("")||`<p class="mute">Pas encore de texte à ce niveau.</p>`}</div>
  <div class="note"><b>Astuce</b>Accent (britannique ou américain), voix et vitesse : ⚙️ Réglages.</div></section>`;
  cur.arg=lv;
}
function stopAll(){if(PLAY)RPOS[PLAY.lid]=PLAY.i;PLAY=null;if(hasTTS)try{speechSynthesis.cancel();}catch(e){}document.querySelectorAll(".rl.on").forEach(x=>x.classList.remove("on"));rpUI();}
function playAll(rate){playRead(cur.arg,0,rate);}
function playRead(lid,from,rate){
  if(!hasTTS){toast("La synthèse vocale n'est pas disponible dans ce navigateur.");return;}
  const l=LESSON(lid);if(!isRead(l))return;
  if(PLAY){PLAY=null;try{speechSynthesis.cancel();}catch(e){}}
  const lines=l.x.map(x=>splitLine(l,x)),who=readWho(lines);
  const tok={lid,i:from||0};PLAY=tok;const v=pickVoice();
  const step=i=>{
    if(PLAY!==tok)return;
    tok.i=i;
    document.querySelectorAll(".rl.on").forEach(x=>x.classList.remove("on"));
    if(i>=lines.length){PLAY=null;RPOS[lid]=0;rpUI();return;}
    rpUI();
    const el=document.querySelector(`.rl[data-i="${i}"]`);if(el){el.classList.add("on");if(!el.closest("[hidden]"))try{el.scrollIntoView({block:"nearest",behavior:"smooth"});}catch(e){}}
    try{
      const u=new SpeechSynthesisUtterance(lines[i].en.replace(/[«»"]/g,""));u.lang=S.set.acc;if(v)u.voice=v;u.rate=rate||S.set.rate;
      if(lines[i].who)u.pitch=who.indexOf(lines[i].who)%2?0.85:1.15;
      let gone=false;const nxt=()=>{if(gone)return;gone=true;setTimeout(()=>step(i+1),lines[i].who?350:250);};
      u.onend=nxt;u.onerror=nxt;speechSynthesis.speak(u);
    }catch(e){PLAY=null;rpUI();toast("Lecture audio impossible ici.");}
  };
  step(tok.i);
}

/* ================= QUIZ ================= */
function startQuiz(ids,title,from,lesson){if(!ids.length){toast("Aucune question à faire ici pour l'instant.");return;}go("quiz",{ids,i:0,res:[],title,from:from||"course",done:false,lesson:lesson||null,opts:{}});}
function daily(){
  const t=today();
  const dueIds=ORDER.filter(id=>st(id)&&st(id).d<=t).sort((a,b)=>st(a).d-st(b).d).slice(0,10);
  const li=LV.indexOf(curLv());let fresh=[];
  for(let k=li;k<LV.length&&fresh.length<15-dueIds.length;k++)fresh=fresh.concat(BYLV[LV[k]].filter(id=>!st(id)));
  const ids=shuffle(dueIds).concat(fresh.slice(0,15-dueIds.length));
  if(!S.level){S.level="A1";save();}
  startQuiz(ids,"Session du jour","home");
}
function practice(lv){
  const ids=BYLV[lv];const t=today();
  const pri=id=>!st(id)?0:st(id).last===0?1:st(id).d<=t?2:3;
  const pick=shuffle(ids).sort((a,b)=>pri(a)-pri(b)).slice(0,15);
  startQuiz(shuffle(pick),"Entraînement "+lv,"course");
}
let Qprev=null;
const KIND={fill:"Complète",mc:"Choisis",fix:"Corrige la phrase",tr:"Traduis en anglais",dict:"Dictée : écoute et écris",verb:"Écris le past simple et le participe passé"};
const KIND_E={fill:"Choisis la bonne réponse",fix:"Choisis la phrase correcte",tr:"Choisis la bonne traduction",dict:"Dictée : écoute et choisis",verb:"Choisis le past simple et le participe passé"};
const SWAP={"doesn't":["don't","isn't"],"don't":["doesn't"],"does":["do","is"],"do":["does"],"has":["have"],"have":["has","had"],"had":["has"],"was":["were"],"were":["was"],"did":["does"],"didn't":["don't"],"is":["are"],"are":["is"],"am":["is"],"will":["would"],"would":["will"],"can":["could"],"much":["many"],"many":["much"],"since":["for"],"for":["since"],"in":["on","at"],"on":["in","at"],"at":["in","on"],"a":["an"],"an":["a"],"the":["a"],"its":["it's"],"it's":["its"],"than":["then"],"who":["which"],"which":["who"],"whose":["who"],"to":["for"],"few":["little"],"little":["few"],"been":["be"],"seen":["saw"],"gone":["went"],"went":["gone"]};
const NOSUF=new Set("never ever over after other rather whether together remember water number paper weather".split(" "));
function morph(ans,full){
  const tk=ans.split(" "),out=new Set();
  tk.forEach((w,i)=>{const pre=w.replace(/[a-z'’-]+.*$/i,""),post=w.replace(/^[^a-z]*[a-z'’-]+/i,"");const core=w.slice(pre.length,w.length-post.length),lc=core.toLowerCase();if(!lc)return;
    const vs=[...(SWAP[lc]||[])];
    if(!GRAMW.has(lc)&&!NOSUF.has(lc)){
      if(/^[a-z]{4,}s$/.test(lc)&&!/(ss|us|is)$/.test(lc))vs.push(lc.slice(0,-1));
      if(!full){if(/^[a-z]{3,}$/.test(lc)&&!/(s|ing|ed|ly)$/.test(lc))vs.push(lc+"s");
        if(/^[a-z]{4,}ed$/.test(lc))vs.push(lc.slice(0,-2));if(/^[a-z]{4,}ing$/.test(lc))vs.push(lc.slice(0,-3));
        if(/^[a-z]{3,}er$/.test(lc))vs.push(lc.slice(0,-2)+"est","more "+lc.slice(0,-2));if(/^[a-z]{3,}est$/.test(lc))vs.push(lc.slice(0,-3)+"er");}}
    vs.forEach(v=>{const c=[...tk];const up=core[0]!==core[0].toLowerCase();c[i]=pre+(up?v[0].toUpperCase()+v.slice(1):v)+post;out.add(c.join(" "));});});
  return [...out];
}
function regPast(b){return /e$/.test(b)?b+"d":/[^aeiou]y$/.test(b)?b.slice(0,-1)+"ied":b+"ed";}
function easyOpts(it,Q){
  if(Q.opts[Q.i])return Q.opts[Q.i];
  let good,cands=[];
  if(it.t==="verb"){const v=it.v,p=v[1].split("/")[0],pp=v[2].split("/")[0];good=p+", "+pp;const r=regPast(v[0]);cands=[r+", "+r,p+", "+v[0],v[0]+", "+pp,p+", "+r];const o=VERBS[(VERBS.indexOf(v)+7)%VERBS.length];cands.push(o[1].split("/")[0]+", "+o[2].split("/")[0]);}
  else{good=it.a[0];cands=morph(good,it.t!=="fill");
    if(it.t==="fix")cands.unshift(stripFr(it.q));
    const sameL=LESSON(it.L);if(sameL&&cands.length<4)sameL.items.map(id=>ITEMS[id]).filter(x=>x.t===it.t&&x.id!==it.id).forEach(x=>cands.push(x.a[0]));
    if(cands.length<3)BYLV[it.lv].map(id=>ITEMS[id]).filter(x=>x.t===it.t&&x.id!==it.id&&x.a[0].split(" ").length===good.split(" ").length).slice(0,6).forEach(x=>cands.push(x.a[0]));
    if(cands.length<2)shuffle(BYLV[it.lv].map(id=>ITEMS[id]).filter(x=>x.t===it.t&&x.id!==it.id)).slice(0,3).forEach(x=>cands.push(x.a[0]));}
  const seen=new Set([forms(good)[0]]);const pick=[];
  for(const c of shuffle(cands.slice(0,1)).concat(shuffle(cands.slice(1)))){const f=forms(c)[0];if(!f||seen.has(f)||isRight(it,c))continue;seen.add(f);pick.push(c);if(pick.length>=(it.t==="fix"?2:3))break;}
  return Q.opts[Q.i]=shuffle([good,...pick]);
}
const modeOf=()=>S.set.mode||"easy";
/* Une question à choix peut se faire à l'écrit si la réponse est en anglais et si les options ne se confondent pas une fois tapées. */
function mcTypable(it){
  if(it.t!=="mc")return false;
  if(READIDS.has(it.id))return false;
  if(it._ty!==undefined)return it._ty;
  const frw=/\b(le|la|les|un|une|des|de|du|est|je|il|elle|pas|et|ou|qui|que|avec|pour|sans|dans|sur|en fait)\b/i;
  let ok=!FRCH.test(it.a[0])&&!frw.test(it.a[0])&&!it.o.some(o=>FRCH.test(o))&&!/veut dire|signifie|désigne|se prononce|se dit|muette|ça veut/i.test(it.q);
  if(ok){const seen=new Set();for(const o of it.o){const f=forms(o)[0];if(seen.has(f)){ok=false;break;}seen.add(f);}}
  return it._ty=ok;
}
const typedNow=(it,Q)=>modeOf()==="hard"&&(it.t!=="mc"||(mcTypable(it)&&!(Q.so&&Q.so[Q.i])));
function vQuiz(m,Q){
  if(Q.i>=Q.ids.length)return quizEnd(m,Q);
  const it=ITEMS[Q.ids[Q.i]],hard=modeOf()==="hard",typed=typedNow(it,Q),easy=!hard&&it.t!=="mc";
  let body="";
  const RL=READIDS.has(it.id)?LESSON(it.L):null,fq=RL&&it.t==="mc"?qFr(it):"",trOn=!!fq&&(Q.fr!==undefined?Q.fr:it.lv==="A1");
  if(it.t==="mc"&&!typed)body=`${hard&&!RL?`<p class="tag" style="margin:10px 0 -8px">${mcTypable(it)?"Choix affichés pour cette question.":"🇫🇷 Ici, la réponse est en français : choisis-la."}</p>`:""}<div class="opts">${shuffle(it.o).map(o=>`<button class="opt" data-opt="${esc(o)}">${esc(o)}${it.ofr&&it.ofr[o]?`<small class="ofr">${esc(it.ofr[o])}</small>`:""}</button>`).join("")}</div>`;
  else if(easy)body=`<div class="opts ${it.t==="fill"||it.t==="verb"?"":"one"}">${easyOpts(it,Q).map(o=>`<button class="opt" data-opt="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  else{const blank=it.t==="fill"||(it.t==="mc"&&it.q.includes("___")),nw=blank?it.a[0].split(" ").length:0;
    body=`<form class="ans" id="af"><input id="ai" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${it.t==="verb"?"ex. : went gone":blank?(nw>1?`${nw} mots attendus (ou la phrase)`:"1 mot attendu (ou la phrase)"):it.t==="mc"?"Ta réponse en anglais":"Ta phrase en anglais"}" aria-label="Ta réponse"><button class="btn" type="submit">Vérifier</button></form>${blank&&nw>1?`<p class="tag" style="margin-top:6px">💡 Ici, il faut ${nw} mots.</p>`:""}${it.t==="mc"?`<div class="acts" style="margin-top:8px"><button class="btn ghost sm" data-act="showopts">💡 Bloqué ? Voir les choix</button></div>`:""}`;}
  const prompt=it.t==="dict"?`<div class="dict"><button class="btn" data-say="${esc(it.a[0])}">Écouter</button><button class="btn ghost" data-say="${esc(it.a[0])}" data-rate="0.7">Plus lent</button></div>${hasTTS?"":`<p class="warn">Pas de voix sur cet appareil : touche « Vérifier » pour voir la phrase.</p>`}`:`<div class="prompt">${esc(it.q)}</div>${fq?`<div class="qfr"><p class="t">🇫🇷 ${esc(fq)}</p><button class="btn ghost sm" data-act="qfr">${trOn?"🇫🇷 Masquer la traduction":"🇫🇷 Traduire"}</button></div>`:""}`;
  const kind=it.t==="mc"?(typed?(it.q.includes("___")?"Écris le mot qui manque":"Écris la réponse en anglais"):"Choisis"):easy?KIND_E[it.t]:KIND[it.t];
  m.innerHTML=`<div id="qroot" class="${trOn?"tr":""}"><div class="qhead"><span>${esc(Q.title)}</span><span>${it.lv} · ${Q.i+1} / ${Q.ids.length}</span></div><div class="qbar"><i style="width:${100*Q.i/Q.ids.length}%"></i></div>
  ${RL?rPlayer(RL,true):""}
  <div class="modesw" role="group" aria-label="Mode">${[["easy","🎯 Choix"],["hard","✍️ Écrire"]].map(([k,n])=>`<button class="${modeOf()===k?"on":""}" data-mode="${k}" aria-pressed="${modeOf()===k}">${n}</button>`).join("")}</div>
  <span class="kind">${kind}${RL&&it.t==="mc"?" · 🇬🇧 en anglais":""}</span>${prompt}${body}<div id="fb"></div></div>`;
  if(RL)rpUI();
  const inp=$("#ai");if(inp&&it.t!=="dict")setTimeout(()=>{try{inp.focus({preventScroll:true});}catch(e){}},60);
}
function frOf(it){if(it.t==="tr")return it.q;if(it.t==="verb")return it.v[3];return TRANS[it.id]||"";}
/* ================= CORRECTION VISUELLE ================= */
const FRW8=/\b(le|la|les|un|une|des|de|du|est|je|il|elle|pas|et|ou|qui|que|avec|pour|sans|dans|sur|on|son|sa|ses|ce|cette|quand|après|avant|jamais|toujours)\b/i;
const wk=w=>w.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9'à-ÿ-]/g,"");
/* Compare deux phrases mot à mot (plus longue sous-suite commune) : renvoie les mots qui diffèrent de chaque côté. */
function wdiff(a,b){
  const A=String(a).match(/\S+/g)||[],B=String(b).match(/\S+/g)||[],ka=A.map(wk),kb=B.map(wk),m=A.length,n=B.length;
  const d=Array.from({length:m+1},()=>new Array(n+1).fill(0));
  for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)d[i][j]=ka[i]===kb[j]?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);
  const ma=new Array(m).fill(true),mb=new Array(n).fill(true);let i=0,j=0;
  while(i<m&&j<n){if(ka[i]===kb[j]){ma[i]=mb[j]=false;i++;j++;}else if(d[i+1][j]>=d[i][j+1])i++;else j++;}
  return {A,B,ma,mb};
}
const markW=(w,mk,cls)=>w.map((x,i)=>mk[i]?`<mark class="${cls}">${esc(x)}</mark>`:esc(x)).join(" ");
function markIn(sent,part){
  if(!part)return esc(sent);const s=sent.toLowerCase(),p=part.toLowerCase().replace(/[’]/g,"'");let i=s.replace(/[’]/g,"'").indexOf(p);
  while(i>=0&&((i>0&&/[a-z]/i.test(sent[i-1]))||/[a-z]/i.test(sent[i+p.length]||"")))i=s.indexOf(p,i+1);
  if(i<0)return esc(sent);
  return esc(sent.slice(0,i))+`<mark class="yes">${esc(sent.slice(i,i+p.length))}</mark>`+esc(sent.slice(i+p.length));
}
const arrows=s=>s.replace(/ → /g,' <span class="arw">→</span> ');
/* v10 : les mots de grammaire expliqués simplement, avec un exemple. */
const GLOSS=[
[/\b(on inverse|inversion|inverser|s'inversent|inversé)/i,"Inverser","On échange la place de deux mots : le verbe (ou l'auxiliaire) passe <b>devant</b> le sujet. C'est comme ça qu'on pose une question.","SWAP"],
[/auxiliaire/i,"Auxiliaire","Un petit verbe « aide » qui construit la phrase : <b>do, does, did, have, be, will, can…</b> C'est lui qui porte la négation et la question.","She doesn't work. → Does she work?"],
[/\bsujet\b/i,"Sujet","Celui qui fait l'action : <b>I, you, he, she, the cat…</b> En anglais, il est toujours là, juste avant le verbe.","She works. (she = le sujet)"],
[/participe/i,"Participe passé","La forme du verbe qu'on met après <b>have</b> : worked, seen, gone. Pour les irréguliers, c'est la 3e colonne de la liste.","I have seen this film."],
[/(base verbale|verbe de base|forme de base|verbe sans to|infinitif sans to)/i,"Verbe de base","Le verbe tout nu, sans <b>to</b> et sans terminaison : go, eat, be.","She can swim. (pas swims)"],
[/\binfinitif\b/i,"Infinitif","<b>to</b> + verbe : to go, to eat. Il suit souvent want, need, decide…","I want to go."],
[/(-ing\b|gérondif)/i,"Forme en -ing","Le verbe + <b>ing</b>. Elle sert pour une action en cours, ou comme un nom après love, like, enjoy…","I'm working. I love swimming."],
[/(indénombrable|ne se compte pas|non comptable|uncountable)/i,"Indénombrable","Un nom qu'on ne peut pas compter un par un : water, bread, money, advice. Pas de <b>a</b>, pas de <b>-s</b>.","some water · much money"],
[/comparatif/i,"Comparatif","Pour comparer deux choses : mot court + <b>-er</b>, mot long <b>more</b>… + <b>than</b>.","tall → taller than · expensive → more expensive than"],
[/superlatif/i,"Superlatif","« Le plus… » : <b>the</b> + mot court + <b>-est</b>, ou <b>the most</b> + mot long.","the tallest · the most expensive"],
[/\bpronom/i,"Pronom","Un petit mot qui remplace un nom pour ne pas le répéter.","Tom is here. → He is here."],
[/préposition/i,"Préposition","Un petit mot qui indique le lieu, le temps ou le lien : in, on, at, to, for, with…","in the box · at 8 · on Monday"],
[/\bmodal|\bmodaux/i,"Modal","can, must, should, will, would, may, might : toujours suivi du verbe de base, sans <b>to</b>, sans <b>-s</b>.","She can swim. You must go."],
[/(passif|voix passive)/i,"Passif","On met en avant ce qui <b>subit</b> l'action : be + participe passé.","They built the bridge. → The bridge was built."],
[/question tag/i,"Question tag","Une petite question à la fin de la phrase pour demander « n'est-ce pas ? ».","It's cold, isn't it?"],
[/(négation|forme négative|\bnégatif|\bnégative)/i,"Négation","Pour dire « ne… pas » : on ajoute <b>not</b> après l'auxiliaire (don't, isn't, didn't, won't).","I like tea. → I don't like tea."],
[/(contraction|forme courte)/i,"Contraction","Une forme raccourcie avec une apostrophe, très utilisée à l'oral.","I am → I'm · do not → don't"],
[/(subordonnée|proposition)/i,"Proposition","Un morceau de phrase qui a son propre verbe.","I know [that she is here]."],
[/conditionnel/i,"Conditionnel","would + verbe : ce qui arriverait si…","If I were rich, I would travel."]
];
function glossFor(txt){const out=[];GLOSS.forEach(g=>{if(out.length<2&&g[0].test(txt))out.push(g);});return out;}
function glossHtml(txt){
  const g=glossFor(txt);if(!g.length)return "";
  return `<div class="gloss"><span class="kt">🧩 En clair</span>${g.map(([,t,d,ex])=>`<div class="gl"><b class="gt">${t}</b><span>${d}</span>${ex==="SWAP"?`<div class="swap"><span class="sw"><b class="s">You</b><b class="v">are</b> ready.</span><span class="arw">→</span><span class="sw"><b class="v">Are</b><b class="s">you</b> ready?</span></div><small class="mute">🔵 sujet · 🟠 verbe : ils changent de place.</small>`:`<div class="gex">${fmtX(ex)}</div>`}</div>`).join("")}</div>`;
}
/* Met en forme une explication : flèches, « avant → après » en pastilles. */
function fmtX(x){
  let h=esc(x);
  h=h.replace(/([A-Za-z'’-]{1,20}) → ([A-Za-z'’-]{1,24})/g,'<b class="chipx">$1</b> <span class="arw">→</span> <b class="chipx yes">$2</b>');
  h=h.replace(/ = /g,' <span class="eqs">=</span> ');
  h=h.replace(/\bon inverse\b/g,'on inverse <small class="mute">(le verbe passe devant le sujet)</small>');
  return h;
}
/* Une ligne de règle : « étiquette : … », « anglais = français », flèches. */
function rulePart(p){
  let lab="",rest=p;const m=/^([^:=→]{2,36}?) : (.+)$/.exec(p);
  if(m&&(FRCH.test(m[1])||FRW8.test(m[1])||/^[A-ZÉÀ][a-zéèàêç]+$/.test(m[1]))){lab=m[1];rest=m[2];}
  let h;const k=rest.indexOf(" = ");
  if(k>0){const a=rest.slice(0,k),b=rest.slice(k+3),en=!FRCH.test(a)&&!FRW8.test(a)&&/[a-z]{3}/i.test(a);
    h=`<span class="${en?"en":""}">${arrows(a)}</span> <span class="eqs">=</span> <span class="frt">${arrows(b)}</span>${en?spk(a.replace(/…|\.\.\./g,"").replace(/ \/ /g,", ").replace(/\?/g,"? ")):""}`;}
  else h=arrows(rest);
  return `<span class="rp">${lab?`<span class="lab">${lab}</span>`:""}${h}</span>`;
}
const ruleLine=x=>x.split(" • ").map(rulePart).join("");
const memoOf=l=>(l&&l.memo)||[];
function memoHtml(lines,hi,title){
  const gl=glossHtml(lines.join(" "));
  return `<div class="memo v2"><div class="mh">${title||"📌 Mémo · à retenir"}</div><ol class="rules">${lines.map((x,i)=>`<li class="${i===hi?"hi":""}"><span class="rn">${i+1}</span><div class="rc">${ruleLine(x)}</div></li>`).join("")}</ol>${gl?`<details class="more"><summary>🧩 Les mots de grammaire, en clair</summary>${gl}</details>`:""}</div>`;
}
const enW=s=>new Set((String(s).toLowerCase().replace(/[’]/g,"'").match(/[a-z'-]{2,}/g)||[]));
/* La ligne du mémo qui correspond le mieux à la question. */
function ruleFor(it,l){
  const lines=memoOf(l);if(!lines.length||it.t==="verb")return null;
  const ans=enW(it.a[0]),key=enW(shown(it)+" "+(it.x||"")+" "+(it.t==="fix"?it.q:""));let best=0,bi=null;
  lines.forEach((ln,i)=>{let s=0;enW(ln).forEach(w=>{if(ans.has(w))s+=3;else if(key.has(w)&&!GRAMW.has(w))s+=1;else if(key.has(w))s+=.5;});if(s>best){best=s;bi=i;}});
  return best>=1?bi:null;
}
/* Exemples de la leçon proches de la question. */
function examplesFor(it,l,n){
  if(!l||!l.b)return [];const model=shown(it).toLowerCase(),ans=enW(it.a[0]),key=enW(shown(it));
  const ex=l.b.filter(s=>s[0]==="=").map(s=>{const k=s.indexOf("|");return {en:k<0?s.slice(1):s.slice(1,k),fr:k<0?"":s.slice(k+1)};}).filter(e=>e.en.toLowerCase()!==model);
  const sc=ex.map(e=>{let s=0;enW(e.en).forEach(w=>{if(ans.has(w))s+=3;else if(key.has(w)&&!GRAMW.has(w))s+=1;});return [s,e];}).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]);
  return (sc.length?sc.map(x=>x[1]):ex).slice(0,n);
}
const exHtml=e=>`<div class="ex"><div class="t"><div class="en">${arrows(esc(e.en))}</div>${e.fr?`<div class="fr">🇫🇷 ${esc(e.fr)}</div>`:""}</div>${spk(e.en.replace(/[«»]/g,"").replace(/ → /g,", ").replace(/ • /g,". "))}</div>`;
function check(ans){
  const Q=cur.arg;if(Q.done)return;const it=ITEMS[Q.ids[Q.i]];
  const typed=!!$("#ai");
  let ok=isRight(it,ans),typo=null;if(!ok&&typed){typo=typoOf(it,ans);if(typo)ok=true;}
  Q.done=true;Qprev=grade(it.id,ok);Q.res[Q.i]={id:it.id,ok,ans};
  document.querySelectorAll(".opt").forEach(b=>{b.disabled=true;if(isRight(it,b.dataset.opt))b.classList.add("good");else if(b.dataset.opt===ans)b.classList.add("bad");});
  const inp=$("#ai");if(inp)inp.disabled=true;const sb=$("#af button");if(sb)sb.remove();const so=document.querySelector('[data-act="showopts"]');if(so)so.parentNode.remove();
  const model=shown(it),st2=sayText(it),fr=frOf(it),l=LESSON(it.L);
  const alt=(it.t==="tr"||it.t==="fix")?it.a.slice(1).filter(a=>a!==model).slice(0,4):[];
  /* la phrase correcte, avec la partie importante surlignée */
  let modelH=esc(model),cmp="";
  if(it.t==="fix"){const w=wdiff(stripFr(it.q),model);modelH=markW(w.B,w.mb,"yes");cmp=`<div class="cmpl"><span class="ic no">✗</span><span>${markW(w.A,w.ma,"no")}</span></div>`;}
  else if(it.t==="fill"||(it.t==="mc"&&it.q.includes("___")))modelH=markIn(model,it.a[0]);
  if(!ok&&ans){
    const short=ans.split(" ").length<=4&&it.a[0].split(" ").length<=4;
    if(short&&it.t!=="fix"&&it.t!=="tr"&&it.t!=="dict")cmp=`<div class="cmp"><span class="no">✗ ${esc(ans)}</span><span class="arw">→</span><span class="yes">✓ ${esc(it.t==="verb"?it.a[0]:it.a[0])}</span></div>`;
    else{const w=wdiff(ans,model);cmp=`<div class="cmpl"><span class="ic no">✗</span><span><span class="tag" style="display:inline">Ta réponse : </span>${markW(w.A,w.ma,"no")}</span></div>`;if(it.t!=="fill"&&it.t!=="mc")modelH=markW(w.B,w.mb,"yes");}
  }
  if(ok&&it.t==="fix")cmp="";
  const ri=ruleFor(it,l),memo=memoOf(l),exs=examplesFor(it,l,2);
  $("#fb").innerHTML=`<div class="fb ${ok?(typo?"ty":"ok"):"ko"}" role="status"><h3>${typo?"Presque parfait ✍️":ok?["Bien joué 👏","Exact ✨","Parfait 🎯","Bravo 🙌"][Math.floor(Math.random()*4)]:"Pas tout à fait 💡"}</h3>
  ${typo?`<div class="cmp"><span class="tag" style="display:inline">Attention à l'orthographe :</span><span class="no">${esc(typo.you)}</span><span class="arw">→</span><span class="yes">${esc(typo.good)}</span></div>`:""}
  ${cmp}
  <div class="model"><span class="ic yes">✓</span><span style="flex:1">${modelH}</span>${st2?spk(st2):""}</div>
  ${fr&&fr!==model?`<div class="frl">🇫🇷 ${esc(fr)}</div>`:""}
  ${alt.length?`<div class="small mute">Aussi accepté : ${alt.map(esc).join(" • ")}</div>`:""}
  ${it.x?`<div class="why"><span class="wi" aria-hidden="true">💡</span><div><b>Pourquoi ?</b> ${fmtX(it.x)}</div></div>`:""}
  ${ri!==null?`<div class="keyrule"><span class="kt">📌 La règle à retenir</span><div class="rc">${ruleLine(memo[ri])}</div></div>`:""}
  ${glossHtml((it.x||"")+" "+(ri!==null?memo[ri]:""))}
  ${exs.length?(ok?`<details class="more"><summary>🔎 Voir d'autres exemples</summary>${exs.map(exHtml).join("")}</details>`:`<div class="exs"><span class="kt">🔎 D'autres exemples</span>${exs.map(exHtml).join("")}</div>`):""}
  ${!ok&&memo.length>1?`<details class="more"><summary>📌 Tout le mémo de la leçon</summary>${memoHtml(memo,ri)}</details>`:""}
  <div class="acts">${!ok&&(it.t==="tr"||it.t==="fix")&&ans&&typed?`<button class="btn ghost sm" data-act="override">Ma réponse était juste</button>`:""}<button class="btn" data-act="next" id="nx">${Q.i+1<Q.ids.length?"Suivant":"Voir le résultat"}</button>${!ok?`<button class="btn ghost sm" data-lesson="${it.L}">${isRead(l)?"Relire le texte":"Voir la leçon"}</button>`:""}</div></div>`;
  setTimeout(()=>{const n=$("#nx");if(n){try{n.focus({preventScroll:true});}catch(e){}n.scrollIntoView({block:"nearest",behavior:"smooth"});}},50);
}
function quizEnd(m,Q){
  const n=Q.res.filter(r=>r&&r.ok).length,tot=Q.ids.length,wrong=Q.res.filter(r=>r&&!r.ok);
  if(Q.title==="Session du jour"||tot>=10)tick("s",true);
  const L=Q.lesson&&LESSON(Q.lesson),done=L&&lessonDone(L),nx=L&&nextOf(L),rd=isRead(L);
  m.innerHTML=`<section class="sec"><span class="kind">${esc(Q.title)}</span><div style="font-size:52px;line-height:1.1">${done?"✅":n===tot?"🏆":n/tot>=.7?"🎉":"💪"}</div><div class="score">${n}/${tot}</div>
  ${Q.exam?examVerdict(Q,n,tot,wrong):""}
  ${L?`<p><b>${done?(rd?"Texte terminé ! Il est coché dans « Lire & écouter ».":"Leçon terminée ! Elle est cochée dans tes cours."):`${okCount(L.items)}/${L.items.length} questions réussies. Refais les erreurs pour ${rd?"terminer ce texte":"terminer la leçon"}.`}</b></p>`:""}
  <p>${rd&&n===tot?"Sans faute : tu as tout compris. Réécoute le texte demain sans le lire pour progresser encore.":n===tot?"Sans faute. Ces questions reviendront dans quelques jours pour bien les ancrer.":n/tot>=.7?"Bon vol. Les erreurs reviendront dans ta prochaine session.":"Turbulences : relis les règles ci-dessous, puis refais les erreurs."}</p>
  ${wrong.length?`<h2 style="font-size:20px;margin:20px 0 8px">À retenir</h2>${wrong.map(r=>{const it=ITEMS[r.id],s=sayText(it),fr=frOf(it);return `<div class="ex"><div class="t"><div class="fr">${esc(it.t==="dict"?"Dictée":it.q)}</div><div class="en">✓ ${esc(shown(it))}</div>${fr&&fr!==it.q?`<div class="fr">🇫🇷 ${esc(fr)}</div>`:""}${it.x?`<div class="fr">💡 ${fmtX(it.x)}</div>`:""}</div>${s?spk(s):""}</div>`;}).join("")}`:""}
  <div class="acts" style="margin-top:20px">${wrong.length?`<button class="btn acc" data-act="redo">Refaire les ${wrong.length} erreurs</button>`:""}${L&&wrong.length&&rd?`<button class="btn ghost" data-lesson="${L.id}">Relire le texte</button>`:""}${done&&nx?`<button class="btn" data-lesson="${nx.id}">${rd?"Texte suivant":"Leçon suivante"}</button>`:""}<button class="btn ghost" data-tab="home">Accueil</button></div></section>`;
}

/* ================= PLACEMENT TEST ================= */
let T=null;
const PER=6,PASS=4;
function newTest(){T={li:0,picks:shuffle(TB[LV[0]]).slice(0,PER),i:0,ans:[],scores:{},log:[],done:false};}
function vTest(m){
  if(!T){
    const hist2=S.tests.slice().reverse();
    m.innerHTML=`<section class="sec"><div style="font-size:44px">🧭</div><h2>Test de niveau</h2><p>Un test adaptatif de A1 à C2 : grammaire, vocabulaire et compréhension orale. Tu commences en A1 ; tant que tu réussis au moins ${PASS} questions sur ${PER}, le test monte d'un niveau.</p>
    <div class="note"><b>Avant de commencer</b>Entre 6 et 36 questions, 5 à 15 minutes. Mets le son pour les questions d'écoute. Si tu ne sais pas, touche « Je ne sais pas » plutôt que de deviner : le résultat sera plus juste.</div>
    <div class="acts"><button class="btn acc" data-act="tstart">Commencer le test</button></div>
    <p class="mute small">C'est une estimation pour choisir ton point de départ, pas une certification CECR officielle. L'expression orale et écrite n'est pas évaluée ici.</p></section>
    ${examBox()}
    ${diplBox()}
    ${hist2.length?`<section class="sec"><h2>Historique</h2><div class="list">${hist2.map(t=>`<div class="row"><span class="num done">${t.level}</span><span class="grow"><b>Niveau ${t.level}</b><span class="tag">${fmtDate(t.date)} · ${Object.entries(t.scores).map(([k,v])=>k+" "+v+"/"+PER).join(" · ")}</span></span></div>`).join("")}</div></section>`:""}`;
    return;
  }
  if(T.done)return testResult(m);
  const it=T.picks[T.i],lv=LV[T.li];
  const audio=it.t==="ls"?`<div class="dict" style="margin-bottom:14px"><button class="btn" data-say="${esc(it.audio)}">Écouter</button><button class="btn ghost" data-say="${esc(it.audio)}" data-rate="0.75">Plus lent</button></div>${hasTTS?"":`<p class="note">${esc(it.audio)}</p>`}`:"";
  m.innerHTML=`<div><div class="qhead"><span>Test de niveau · étape ${T.li+1}/${LV.length}</span><span>${T.i+1} / ${PER}</span></div><div class="qbar"><i style="width:${100*(T.li*PER+T.i)/(PER*LV.length)}%"></i></div>
  <span class="kind">${it.t==="ls"?"Écoute":"Choisis"}</span>${audio}<div class="prompt">${esc(it.q)}</div>
  <div class="opts">${shuffle(it.o).map(o=>`<button class="opt" data-topt="${esc(o)}">${esc(o)}</button>`).join("")}<button class="opt idk" data-topt="">Je ne sais pas</button></div></div>`;
}
function testAnswer(a){
  const it=T.picks[T.i],ok=a===it.a;T.ans.push(ok);T.log.push({lv:LV[T.li],q:it.t==="ls"?it.audio:it.q,a:it.a,you:a,ok});T.i++;
  if(T.i>=PER){
    const sc=T.ans.filter(Boolean).length;T.scores[LV[T.li]]=sc;
    if(sc>=PASS&&T.li<LV.length-1){T.li++;T.picks=shuffle(TB[LV[T.li]]).slice(0,PER);T.i=0;T.ans=[];}
    else finishTest();
  }
  draw();
}
function finishTest(){
  let passed=null;LV.forEach(k=>{if(T.scores[k]!==undefined&&T.scores[k]>=PASS)passed=k;});
  const level=passed||"Débutant";
  let rec;if(!passed)rec="A1";else{const i=LV.indexOf(passed);rec=T.scores[passed]===PASS?passed:(LV[i+1]||"C2");}
  T.done=true;T.level=level;T.rec=rec;
  S.tests.push({date:Date.now(),level,scores:T.scores});S.tests=S.tests.slice(-20);markDay();save();
}
function testResult(m){
  const info=LVINFO(T.level);
  m.innerHTML=`<section class="sec"><span class="kind">Résultat</span><div style="font-size:52px;line-height:1.1">🎓</div><div class="score" style="color:${LVCOL[T.level]||"var(--sky)"}">${T.level==="Débutant"?"🌱":T.level}</div><h2 style="margin:8px 0">${info?info.name:"Grand débutant"}</h2>
  <p>${info?info.can:"Aucun souci : tout le monde commence quelque part. Le niveau A1 part de zéro, leçon par leçon."}</p>
  <div class="lvbars">${LV.map(k=>{const s=T.scores[k];return `<div><span>${k}</span><span class="b"><i style="background:${LVCOL[k]};width:${s===undefined?0:100*s/PER}%"></i></span><span class="mute">${s===undefined?"—":s+"/"+PER}${s!==undefined&&s>=PASS?" ✓":""}</span></div>`;}).join("")}</div>
  <div class="note"><b>Recommandation</b>${T.rec===T.level?`Tu as validé ${T.level} de justesse : consolide ce niveau avant de monter.`:`Travaille le niveau ${T.rec}. Les leçons des niveaux précédents restent accessibles pour réviser.`}</div>
  <div class="acts"><button class="btn acc" data-setlv="${T.rec}" data-start="1">Travailler le niveau ${T.rec}</button><button class="btn ghost" data-act="tagain">Refaire le test</button></div>
  <details style="margin-top:14px"><summary>Voir mes réponses</summary>${T.log.map(l=>`<div class="ex"><div class="t"><div class="fr">${l.lv} · ${esc(l.q)}</div><div class="en" style="color:${l.ok?"var(--ok)":"var(--ko)"}">${l.ok?"✓ ":"✗ "}${esc(l.a)}${!l.ok&&l.you?` <span class="mute" style="font-weight:400">(toi : ${esc(l.you)})</span>`:""}</div></div></div>`).join("")}</details>
  <p class="mute small">Estimation indicative, pas une certification. Pour un niveau officiel : Cambridge, IELTS ou TOEIC.</p></section>`;
}

/* ================= PHRASE CARDS ================= */
let C=null;
const GROUPS=[["basics","🌱","Les bases","Mots du quotidien pour débuter (A1)","#0891b2","s"],["travel","✈️","Voyage","Aéroport, hôtel, transports, restaurant","#2f7cf6","s"],["daily","🛍️","Quotidien","Magasins, rendez-vous, réparations","#12a37f","s"],["urgent","🚑","Urgences & santé","Aide, médecin, objets perdus","#e5484d","s"],["conv","☕","Conversation","Faire connaissance, donner son avis","#f08a00","s"],["social","🙋","Parler de soi","Se présenter, son parcours, ses projets","#0e9fb5","s"],["work","💼","Au travail","Réunions, e-mails, téléphone","#7b5cff","s"],["biz","🤝","Business & vente","Client, devis, négociation, conseil","#b45309","s"],["admin","📄","Démarches & juridique","Banque, contrats, logement, droits","#475569","s"],["adv","🎓","Niveau avancé","Nuancer, débattre, s'organiser (B2+)","#be185d","s"],["home","🏠","Logement & maison","Louer, réparer, déménager, voisins","#0f766e","s"],["food","🍳","Cuisine & courses","Supermarché, recettes, goûts","#ea580c","s"],["nature","🌦️","Météo & nature","Temps qu'il fait, paysages, randonnée","#0284c7","s"],["feel","😊","Émotions & caractère","Dire ce qu'on ressent, décrire quelqu'un","#c026d3","s"],["tech","💻","Numérique","Téléphone, ordinateur, internet","#4f46e5","s"],["sport","⚽","Sport & loisirs","Matchs, salle de sport, passe-temps","#16a34a","s"],["mates","😎","Entre potes","Dire bonjour, réagir, se donner des nouvelles","#0ea5e9","c"],["night","🎉","Sorties & soirées","Se retrouver, boire un verre, faire la fête","#d946ef","c"],["texts","📱","Messages & réseaux","Textos, abréviations, réseaux sociaux","#22c55e","c"],["react","😮","Réactions","Surprise, joie, agacement, émotions","#f59e0b","c"],["slang","🗯️","Argot du quotidien","Les mots familiers qu'on entend partout","#ef4444","c"]];
let PHG=null;let REG=lsGet("englishFlight.reg")||"s";
const sayEn=e=>e.split(" / ")[0].replace(/\s*\([^)]*\)/g,"").trim();
function vCards(m){
  if(!C||C.end){const t=today();const all=PH.map(p=>p.id).concat(S.words.map(w=>w.id));const d=all.filter(id=>st(id)&&st(id).d<=t),nw=all.filter(id=>!st(id));C={ids:shuffle(d).concat(nw).slice(0,12),i:0,show:false,ok:0,end:false,started:false};}
  if(!C.started){
    if(PHG){
      const g=GROUPS.find(x=>x[0]===PHG),list=PH.filter(p=>p.g===PHG),ms=okCount(list.map(p=>p.id));
      m.innerHTML=`${toolChips()}<section class="sec" style="--lv:${g[4]}"><button class="btn ghost sm" data-phg="">← Tous les thèmes</button>
      <div style="display:flex;align-items:center;gap:12px;margin:16px 0 4px"><span class="num ico" style="width:52px;height:52px;font-size:26px">${g[1]}</span><div><h2 style="color:var(--lv)">${g[2]}</h2><span class="tag">${g[3]}</span></div></div>
      <p class="tag" style="margin-top:8px">${ms}/${list.length} cartes sues</p><span class="bar"><i style="width:${100*ms/list.length}%"></i></span>
      <div class="acts" style="margin-bottom:12px"><button class="btn acc" data-act="grprev" style="background:var(--lv)">S'entraîner (${Math.min(list.length,20)} cartes)</button></div>
      ${(()=>{const ph=list.filter(p=>!p.w),wd=list.filter(p=>p.w);return `<div class="tseg" style="grid-template-columns:repeat(2,minmax(0,1fr));margin:6px 0 10px"><a class="on" href="#th-p" style="text-decoration:none;display:flex;align-items:center;justify-content:center;border-radius:12px;min-height:44px;font-weight:700;font-size:14px">💬 ${ph.length} phrases</a><a href="#th-w" style="text-decoration:none;display:flex;align-items:center;justify-content:center;border-radius:12px;min-height:44px;font-weight:700;font-size:14px;color:var(--mute)">🔤 ${wd.length} mots clés</a></div>
      <h3 id="th-p" style="font-size:17px;margin:14px 0 6px">💬 Phrases</h3>${ph.map(p=>`<div class="ex"><div class="t"><div class="en">${esc(p.en)}</div><div class="fr">${esc(p.fr)}</div></div>${spk(sayEn(p.en))}</div>`).join("")}
      ${wd.length?`<h3 id="th-w" style="font-size:17px;margin:22px 0 6px">🔤 Mots clés</h3><div class="wgrid">${wd.map(p=>`<div class="wd"><div class="t"><b>${esc(p.en)}</b><span>${esc(p.fr)}</span></div>${spk(firstEn(p.en))}</div>`).join("")}</div>`:""}`;})()}</section>`;
      return;
    }
    const ms=okCount(PH.map(p=>p.id));
    m.innerHTML=`${toolChips()}<section class="sec"><h2>💬 Phrases utiles</h2><p class="mute" style="margin-top:4px">${PH.filter(p=>!p.w).length} phrases et ${PH.filter(p=>p.w).length} mots clés, en anglais standard ou décontracté. Choisis-en une, dis chaque phrase en anglais à voix haute, puis vérifie.</p>
    ${C.ids.length?`<div class="note" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><div style="flex:1;min-width:160px"><b>Révision du jour</b>${C.ids.length} phrases de tous les thèmes, choisies au bon moment.</div><button class="btn acc sm" data-act="cstart">Commencer</button></div>`:""}
    <div class="tseg" style="grid-template-columns:repeat(2,minmax(0,1fr));margin:16px 0 8px">${[["s","🎩","Standard"],["c","😎","Décontracté"]].map(([k,e,n])=>`<button class="${k===REG?"on":""}" data-reg="${k}" aria-pressed="${k===REG}" style="flex-direction:row;gap:8px;font-size:15px"><span>${e}</span>${n}</button>`).join("")}</div>
    <p class="mute small" style="margin:0 0 4px">${REG==="s"?"Un anglais correct et poli, utilisable partout : voyage, travail, démarches.":"L'anglais familier des amis, des jeunes et des messages. Parfait entre potes, à éviter au travail ou avec des inconnus. (UK) = plutôt britannique, (US) = plutôt américain."}</p>
    <h3 style="font-size:18px;margin:14px 0 10px">Choisis une situation</h3>
    <div class="themes">${GROUPS.filter(x=>x[5]===REG).map(([g,e,n,d,c])=>{const ids=PH.filter(p=>p.g===g).map(p=>p.id),mm=okCount(ids);return `<button class="theme" style="--lv:${c}" data-phg="${g}"><span class="e">${e}</span><b>${n}</b><small>${d}</small><span class="cnt">${[[PH.filter(p=>p.g===g&&!p.w).length,"phrases"],[PH.filter(p=>p.g===g&&p.w).length,"mots"]].filter(x=>x[0]).map(x=>x[0]+" "+x[1]).join(" · ")}${mm?` · ${mm} ✓`:""}</span><span class="bar"><i style="width:${100*mm/ids.length}%"></i></span></button>`;}).join("")}</div>
    <p class="tag" style="margin-top:12px">${ms}/${PH.length} cartes sues au total</p></section>`;
    return;
  }
  if(C.i>=C.ids.length){C.end=true;if(C.ids.length>=5)tick("c",true);m.innerHTML=`<section class="sec"><div class="score">${C.ok}/${C.ids.length}</div><p>Phrases sues du premier coup. Les autres reviennent dès demain.</p><div class="acts"><button class="btn" data-tab="cards">Terminer</button></div></section>`;return;}
  const p=cardItem(C.ids[C.i]);if(!p){C.i++;return vCards(m);}
  m.innerHTML=`<div class="qhead"><span>${C.title||"Phrases utiles"}</span><span>${C.i+1} / ${C.ids.length}</span></div><div class="qbar"><i style="width:${100*C.i/C.ids.length}%"></i></div>
  <div class="card"><span class="lab">🗣️ Dis-le en anglais</span><div class="fr">${esc(p.fr)}</div>${C.show?`<div class="en"><span style="flex:1">${esc(p.en)}</span>${spk(p.w?firstEn(p.en):sayEn(p.en))}</div>`:""}</div>
  <div class="acts" style="margin-top:16px">${C.show?`<button class="btn ghost" data-act="cko">À revoir</button><button class="btn" data-act="cok">Je savais</button>`:`<button class="btn acc" data-act="cshow">Voir la réponse</button>`}</div>`;
  if(C.show)say(p.w?firstEn(p.en):sayEn(p.en));
}

/* ================= TOOLS: DICTIONARY, NOTEBOOK, RESOURCES ================= */
let TOOL="dict";
function toolChips(){return `<div class="tseg">${[["dict","📖","Dico"],["verbs","🔁","Verbes"],["games","🎮","Jeux"],["phr","💬","Phrases"],["mine","⭐","Carnet"+(S.words.length?" ("+S.words.length+")":"")],["num","🔢","Nombres"],["dictee","✍️","Dictées"],["res","🎧","Ressources"]].map(([k,e,n])=>`<button class="${k===TOOL?"on":""}" data-tool="${k}" aria-pressed="${k===TOOL}"><span>${e}</span>${n}</button>`).join("")}</div>`;}
function howto(steps){return `<div class="how">${steps.map((x,i)=>`<div><b>${i+1}</b>${x}</div>`).join("")}</div>`;}
function vTools(m){if(TOOL==="verbs")return vVerbs(m);if(TOOL==="games")return vGames(m);if(TOOL==="num")return vNum(m);if(TOOL==="phr")return vCards(m);if(TOOL==="mine")return vMine(m);if(TOOL==="res")return vRes(m);if(TOOL==="dictee")return vDictee(m);return vDict(m);}
function cardItem(id){if(id.startsWith("W:")){const w=S.words.find(x=>x.id===id);return w?{fr:w.fr,en:w.en}:null;}return ITEMS[id];}
const dnorm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’]/g,"'").replace(/^(le |la |les |l'|un |une |the |a |an |to )/,"").trim();
let DICT=null,dictErr=false,dq="",dqT=null;
async function loadDict(){
  if(DICT||dictErr)return;
  try{const r=await fetch("dict.json");if(!r.ok)throw 0;const d=await r.json();DICT={src:d.src,fe:d.fe.map(e=>[e[0],e[1],e[2],dnorm(e[0])]),ef:d.ef.map(e=>[e[0],e[1],dnorm(e[0])]),ess:d.ess.concat(PH.filter(p=>p.w).map(p=>[p.fr,p.en])).map(e=>[e[0],e[1],dnorm(e[0]),dnorm(e[1])])};}
  catch(e){dictErr=true;}
  if(cur.view==="cards"&&TOOL==="dict")dictResults();
}
const firstEn=s=>s.split(/,|\/|\(/)[0].trim();
const saved=fr=>S.words.some(w=>w.fr===fr);
function wordRow(fr,tag,en,sayEn){const on=saved(fr);return `<div class="ex"><div class="t"><div class="hw">${esc(fr)}${tag?`<small>${esc(tag)}</small>`:""}</div><div class="fr">${esc(en)}</div></div>${sayEn?spk(sayEn):""}<button class="star ${on?"on":""}" data-save="${esc(fr)}" data-en="${esc(en)}" aria-label="${on?"Retirer du carnet":"Ajouter au carnet"}">${on?"★":"☆"}</button></div>`;}
function rank(list,key,n,lim){const ex=[],pre=[],inn=[];for(const e of list){const k=e[key];if(k===n)ex.push(e);else if(k.startsWith(n))pre.push(e);else if(n.length>2&&k.includes(n))inn.push(e);if(ex.length+pre.length>lim*2)break;}return ex.concat(pre,inn).slice(0,lim);}
function dictResults(){
  const box=$("#dres");if(!box)return;
  if(dictErr){box.innerHTML=`<div class="note"><b>Dictionnaire hors ligne indisponible ici</b>Il fonctionne dans l'appli installée depuis le lien GitHub. En attendant, utilise un dictionnaire en ligne :</div>${linkRows(DICTLINKS)}`;return;}
  if(!DICT){box.innerHTML=`<p class="mute">Chargement du dictionnaire…</p>`;return;}
  const n=dnorm(dq);
  if(!n){box.innerHTML=`<p class="mute small">Tape un mot en français ou en anglais : les deux sens sont cherchés en même temps. Les accents sont facultatifs. Touche ☆ pour ajouter un mot à ton carnet de révision.</p>`;return;}
  const wb=k=>(" "+k.replace(/['/(),-]/g," ")).includes(" "+n);const ess=DICT.ess.filter(e=>wb(e[2])||wb(e[3])).sort((a,b)=>(a[2]===n||a[3]===n?0:1)-(b[2]===n||b[3]===n?0:1)).slice(0,8);
  const fe=rank(DICT.fe,3,n,15),ef=rank(DICT.ef,2,n,15);
  let h="";
  const vb=VERBS.filter(v=>v[1].split("/").concat(v[2].split("/")).includes(n)&&v[0]!==n);
  if(vb.length)h+=`<div class="dh">Verbe irrégulier</div>`+vb.map(v=>`<div class="ex"><div class="t"><div class="hw">${esc(n)}</div><div class="fr">forme de <b>${v[0]}</b> (${esc(v[3])}) : ${v[0]}, ${v[1]}, ${v[2]}</div></div>${spk(v[0]+", "+v[1].replace("/"," or ")+", "+v[2].replace("/"," or "))}</div>`).join("");
  if(ess.length)h+=`<div class="dh">Mots clés de l'appli</div>`+ess.map(e=>wordRow(e[0],"",e[1],firstEn(e[1]))).join("");
  if(fe.length)h+=`<div class="dh">Français → anglais</div>`+fe.map(e=>wordRow(e[0],e[1],e[2],firstEn(e[2]))).join("");
  if(ef.length)h+=`<div class="dh">Anglais → français</div>`+ef.map(e=>`<div class="ex"><div class="t"><div class="hw">${esc(e[0])}</div><div class="fr">${esc(e[1])}</div></div>${spk(e[0])}<button class="star ${saved(firstEn(e[1]))?"on":""}" data-save="${esc(firstEn(e[1]))}" data-en="${esc(e[0])}" aria-label="Ajouter au carnet">${saved(firstEn(e[1]))?"★":"☆"}</button></div>`).join("");
  if(!h)h=`<p class="mute">Aucun résultat pour « ${esc(dq)} ». Essaie l'infinitif ou le singulier, ou cherche dans un dictionnaire en ligne :</p>${linkRows(DICTLINKS)}`;
  box.innerHTML=h;
}
function vDict(m){
  m.innerHTML=`${toolChips()}<section class="sec"><h2>📖 Dictionnaire</h2><p class="mute" style="margin-top:4px">Trouve la traduction d'un mot, même sans réseau.</p>${howto(["Tape un mot en français ou en anglais","Touche 🔊 pour l'entendre","Touche ☆ pour le garder dans ton carnet"])}<input class="f" id="dq" type="search" placeholder="Un mot en français ou en anglais" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search" aria-label="Chercher un mot" value="${esc(dq)}"><div id="dres" style="margin-top:12px"></div>
  <p class="mute small" style="margin-top:18px">Dictionnaire de base hors ligne : environ 8 500 mots dans chaque sens (FreeDict, licence libre GPL), plus une sélection d'essentiels. Pour les nuances et les expressions, préfère WordReference ou Linguee (onglet Ressources).</p></section>`;
  const i=$("#dq");i.addEventListener("input",()=>{dq=i.value;clearTimeout(dqT);dqT=setTimeout(dictResults,120);});
  dictResults();loadDict();
}
function vNum(m){
  m.innerHTML=`${toolChips()}<section class="sec"><h2>🔢 Nombres & heures</h2><p class="mute" style="margin-top:4px">Tape un nombre, un prix, une année ou une heure : l'appli l'écrit en anglais et te le lit. Fonctionne hors ligne.</p>
  ${convHtml("num")}${convHtml("time")}
  <div class="memo"><b>📌 À retenir</b><ul><li>13 à 19 → -teen (thirteen) • 20, 30… → -ty (thirty)</li><li>Virgule = milliers (1,000) • point = décimales (3.5 = three point five)</li><li>Années par paires : 1998 = nineteen ninety-eight • 2026 = twenty twenty-six</li><li>Heure simple : 7:45 = seven forty-five</li></ul></div></section>`;
  setTimeout(bindConv,0);
}
function vMine(m){
  const ws=S.words.slice().reverse();
  m.innerHTML=`${toolChips()}<section class="sec"><h2>⭐ Mon carnet</h2><p class="mute" style="margin-top:4px">Ton vocabulaire personnel : les mots que tu veux vraiment retenir.</p>${howto(["Ajoute un mot avec ☆ dans le dictionnaire","Révise-le ici, comme une carte","Il revient au bon moment jusqu'à ce que tu le saches"])}
  ${ws.length?`<div class="acts" style="margin-bottom:10px"><button class="btn acc" data-act="minerev">Réviser mon carnet (${Math.min(ws.length,20)})</button></div>`+ws.map(w=>`<div class="ex"><div class="t"><div class="hw">${esc(w.fr)}</div><div class="fr">${esc(w.en)}</div></div>${spk(firstEn(w.en))}<button class="star on" data-save="${esc(w.fr)}" data-en="${esc(w.en)}" aria-label="Retirer du carnet">★</button></div>`).join(""):`<div class="note"><b>Ton carnet est vide</b>Cherche un mot dans le dictionnaire et touche ☆ pour l'ajouter.<div class="acts"><button class="btn sm" data-tool="dict">Ouvrir le dictionnaire</button></div></div>`}</section>`;
}
function linkRows(list){return `<div class="list">${list.map(([t,d,u])=>`<a class="row" href="${esc(u)}" target="_blank" rel="noopener"><span class="grow"><b>${esc(t)}</b><span class="tag">${esc(d)}</span></span><span class="chev">🌐</span></a>`).join("")}</div>`;}
function vRes(m){
  m.innerHTML=`${toolChips()}<section class="sec"><h2>🎧 Ressources gratuites</h2><div class="note" style="margin-top:8px"><b>🌐 Connexion internet nécessaire</b>Ces sites ne fonctionnent pas hors ligne. Astuce avion : télécharge les podcasts en Wi-Fi avant de partir.</div>${howto(["Choisis ton niveau ci-dessous","Écoute ou lis 10 minutes","Ajoute les mots nouveaux à ton carnet"])}
  <div class="chips">${LV.map(k=>`<a class="chip lv" style="${lvs(k)};text-decoration:none;display:inline-flex;align-items:center" href="#res-${k}">${k}</a>`).join("")}</div>
  ${LV.map(k=>`<h3 id="res-${k}" style="font-size:18px;margin:22px 0 4px;color:${LVCOL[k]}">${k} · ${LVINFO(k).name}</h3>${linkRows(RES[k])}`).join("")}
  <h3 style="font-size:18px;margin:22px 0 4px;color:var(--sky)">Dictionnaires en ligne</h3>${linkRows(DICTLINKS)}
  <div class="note"><b>Méthode conseillée</b>Écoute un épisode une première fois sans texte, une deuxième avec la transcription, puis répète 3 phrases à voix haute. Ajoute les mots nouveaux à ton carnet.</div></section>`;
}
/* ================= WRITE & SPEAK ================= */
const PAST_IRR=[...new Set(VERBS.flatMap(v=>v[1].split("/")).filter(w=>w!=="read"&&w!=="did"))];
function b1checks(low){
  const irr=PAST_IRR.filter(w=>new RegExp("\\b"+w+"\\b").test(low));const tn=[];
  if(irr.length||/\b[a-z]+ed\b/.test(low))tn.push("past simple");
  if(/\b(was|were)\s+[a-z]+ing\b/.test(low))tn.push("past continuous");
  if(/\b(have|has|'ve)\s+(just\s+|already\s+|never\s+|ever\s+|not\s+)?(been|gone|seen|done|had|made|taken|eaten|met|lost|found|written|spoken|bought|left|[a-z]+ed)\b/.test(low))tn.push("present perfect");
  if(/\b(will|'ll|going to)\s+[a-z]+/.test(low))tn.push("futur");
  if(/\b(am|is|are|'m|'re)\s+[a-z]+ing\b/.test(low))tn.push("present continuous");
  if(/\bused to\b/.test(low))tn.push("used to");
  return [[irr.length>=2,`2 verbes irréguliers au passé (${irr.length}${irr.length?" : "+irr.slice(0,6).join(", "):""})`],[tn.length>=3,`3 temps différents (${tn.length}${tn.length?" : "+tn.join(", "):""})`]];
}
function warnings(low){
  const w=[];
  const dm=low.match(/\bdid(n't| not)?\s+((i|you|he|she|it|we|they)\s+)?\w+/g)||[];
  if(dm.some(x=>{const v=x.split(/\s+/).pop();return PAST_IRR.includes(v)||/ed$/.test(v);}))w.push("Après did / didn't, le verbe reste à la base (did you go, pas did you went).");
  if(/\b(am|is|are|'m) agree\b/.test(low))w.push("« I agree », sans am.");
  if(/\bdepends? of\b/.test(low))w.push("« depend on », pas « depend of ».");
  if(/\bexplain me\b/.test(low))w.push("« explain something to me ».");
  if(/\binformations\b|\badvices\b|\bluggages\b|\bequipments\b/.test(low))w.push("information, advice, luggage et equipment ne prennent pas de -s.");
  if(/\bpeople is\b/.test(low))w.push("« people are » : people est pluriel.");
  if(/\bmore (big|cheap|tall|small|nice|hot|cold|long|short|fast|easy|old|young|high|low)\b/.test(low))w.push("Adjectif court → -er (cheaper), sans more.");
  if(/\b(i|we|they|you) (live|work|am|are|know) [a-z ]{0,25}\bsince\b/.test(low))w.push("Depuis + situation actuelle → present perfect (I've lived here since…).");
  if(/\bi have \d+ years\b/.test(low))w.push("L'âge : « I'm 30 », pas « I have 30 years ».");
  if(/\bmake a (photo|picture)\b/.test(low))w.push("« take a photo ».");
  if(/\bif (i|you|he|she|we|they) would\b/.test(low))w.push("Pas de would juste après if.");
  if(/\bdiscuss(ed)? about\b/.test(low))w.push("« discuss something », sans about.");
  if(/\bsuggest(ed)? (me|you|him|her|us|them) to\b/.test(low))w.push("« suggest that you take » ou « suggest taking ».");
  if(/\bactually\b/.test(low))w.push("Actually = en fait. Pour « actuellement », dis currently ou at the moment.");
  return w;
}
const STARTERS={A1:["Hello! My name is ","I'm from ","I'm ... years old. ","I like ","I don't like "],A2:["I live in ","I work as ","In my free time, I ","My family is ","At the weekend, I usually "],B1:["Last month, I went to ","When I arrived, ","The best moment was when ","Unfortunately, ","Next year, I'm going to "],B2:["On the one hand, ","On the other hand, ","However, ","If I had the chance, I would ","In conclusion, "],C1:["Dear Sir or Madam, ","I am writing to complain about ","Not only was ","I would be grateful if you could ","Yours faithfully, "],C2:["It is often argued that ","Admittedly, ","That said, ","What is often overlooked is ","On balance, "]};
const MODEL_ME="I'm from Switzerland, and I've worked in customer service for eight years. I'm used to dealing with people under pressure, and I enjoy solving problems quickly. I used to work night shifts, so I'm very flexible. Recently, I've been learning English every day because I'd like to work in an international team. In the future, I'm going to look for a job where I can use my languages and travel more.";
let tId=null,tLeft=60;
function stopTimer(){if(tId){clearInterval(tId);tId=null;}}
function vSpeak(m,arg){
  const lv=arg||curLv(),pr=PROMPTS.find(p=>p.lv===lv);
  const ST=STARTERS[lv]||[];
  m.innerHTML=`<section class="sec"><h2>✍️ Écrire</h2><p class="mute" style="margin-top:4px">Écrire, c'est la meilleure façon de fixer ce que tu as appris. 5 minutes suffisent, personne ne te note : l'appli te guide et vérifie ton texte au fur et à mesure.</p>
  <button class="row resume" data-tab="cards" data-tool="dictee" data-dclv2="${lv}" style="${lvs(lv)}"><span class="num ico">🎧</span><span class="grow"><b>Dictées ${lv}</b><span class="tag">Écoute, écris, et vois tes mots faux : ${DICLV(lv).length} dictées à ce niveau</span></span><span class="chev">›</span></button>
  ${howto(["Choisis ton niveau","Touche les débuts de phrases pour t'aider","Complète, puis regarde les ✓ et le texte modèle"])}
  ${lvGrid(lv,"data-speak",false)}
  <div class="wcard" style="${lvs(lv)}"><span class="kind" style="color:var(--lv)">Sujet ${lv}</span><h2 style="font-size:24px">${esc(pr.t)}</h2><p style="margin:6px 0 0">${esc(pr.d)}</p></div>
  <p class="tag" style="margin:12px 0 6px">💡 Débuts de phrases : touche pour les ajouter</p>
  <div class="starters">${ST.map(x=>`<button class="chip" data-start-txt="${esc(x)}">${esc(x.trim())}…</button>`).join("")}</div>
  <textarea id="prod" aria-label="Ton texte" placeholder="Écris en anglais… Commence par une phrase simple, puis ajoute-en une autre.">${esc(S.prod[lv]||"")}</textarea>
  <div id="ana"></div>
  <details><summary>Voir un texte modèle</summary><div class="ex"><div class="t"><div class="en" style="font-weight:500;white-space:pre-line">${esc(pr.model)}</div></div>${spk(pr.model)}</div></details>
  <p class="mute small">L'analyse repère des formes, elle ne remplace pas un correcteur humain : une phrase peut passer les tests et rester maladroite. Ton texte reste sur cet appareil.</p></section>
  <section class="sec"><h2>Parler : présente-toi en 60 secondes</h2><p>Comme lors d'un entretien : qui tu es, ce que tu fais, une expérience (present perfect), une ancienne habitude (used to), ton projet (going to / I'd like to). Parle à voix haute sans lire.</p>
  <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap"><div class="timer" id="tm">1:00</div><button class="btn acc" data-act="timer" id="tb">Démarrer</button></div>
  <label class="f" for="oral">Tes mots-clés (5 maximum)</label><textarea id="oral" style="min-height:90px">${esc(S.oral||"")}</textarea>
  <details><summary>Écouter un modèle à adapter</summary><div class="ex"><div class="t"><div class="en" style="font-weight:500">${esc(MODEL_ME)}</div></div>${spk(MODEL_ME)}</div></details></section>`;
  const ta=$("#prod");
  const upd=()=>{
    S.prod[lv]=ta.value;save();const t=ta.value,low=" "+t.toLowerCase().replace(/[’]/g,"'")+" ";
    if(!t.trim()){$("#ana").innerHTML="";return;}
    const words=(t.match(/[A-Za-z']+/g)||[]).length;
    const c=[[words>=pr.min&&words<=pr.max,`${pr.min} à ${pr.max} mots (${words})`]];
    if(pr.checks==="B1"){const sent=t.split(/[.!?]+/).filter(s=>s.trim().split(/\s+/).length>=3).length;c.push([sent>=8&&sent<=10,`8 à 10 phrases (${sent})`]);c.push(...b1checks(low));}
    else pr.checks.forEach(([lab,test])=>c.push([typeof test==="function"?!!test(t):test.test(t),lab]));
    $("#ana").innerHTML=`<ul class="checks">${c.map(([o,l])=>`<li class="${o?"on":""}">${esc(l)}</li>`).join("")}</ul>${warnings(low).map(x=>`<p class="warn">À vérifier : ${esc(x)}</p>`).join("")}`;
  };
  ta.addEventListener("input",upd);upd();
  $("#oral").addEventListener("input",e=>{S.oral=e.target.value;save();});
  tLeft=60;cur.arg=lv;
}

/* ================= INSTALL (PWA) ================= */
let deferred=null;
const standalone=()=>{try{return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;}catch(e){return false;}};
let framed=true;try{framed=window.self!==window.top;}catch(e){}
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const hosted=(location.protocol==="https:"||location.hostname==="localhost")&&!framed;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;if(cur.view==="home"||cur.view==="settings")draw();});
window.addEventListener("appinstalled",()=>{deferred=null;toast("English Flight est installée.");});
if("serviceWorker" in navigator&&hosted){try{
  const had=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>{try{r.update();}catch(e){}}).catch(()=>{});
  /* Une nouvelle version vient de s'installer : on recharge une fois pour l'afficher. */
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had&&!reloaded){reloaded=true;location.reload();}});
}catch(e){}}
function installHelp(){
  if(standalone())return `<p>L'appli est installée et fonctionne hors ligne.</p>`;
  if(deferred)return `<p>Installe English Flight sur ton écran d'accueil : elle s'ouvrira comme une appli et fonctionnera sans connexion.</p><div class="acts"><button class="btn acc sm" data-act="install">Installer l'appli</button></div>`;
  if(hosted&&isIOS)return `<p>Sur iPhone : ouvre cette page dans <b>Safari</b>, touche le bouton <b>Partager</b>, puis <b>Sur l'écran d'accueil</b>. L'appli fonctionnera ensuite hors ligne.</p>`;
  if(hosted)return `<p>Dans le menu du navigateur (⋮), choisis <b>Installer l'application</b> ou <b>Ajouter à l'écran d'accueil</b>.</p>`;
  if(location.protocol==="file:")return `<p>Tu utilises la version fichier : elle fonctionne hors ligne telle quelle. Pour une icône sur l'écran d'accueil, ouvre la version hébergée de l'appli puis installe-la depuis le navigateur.</p>`;
  return `<p>Pour l'installer sur ton téléphone avec une icône et sans connexion, ouvre la version hébergée de l'appli dans ton navigateur, puis « Ajouter à l'écran d'accueil ».</p>`;
}
function installCard(){if(standalone()||!(deferred||hosted))return "";if(lsGet("englishFlight.hideInstall"))return "";return `<div class="note"><b>Installer sur ton téléphone</b>${installHelp()}<button class="btn ghost sm" data-act="hideinst" style="margin-top:8px">Masquer</button></div>`;}

/* ================= REMINDER ================= */
const APPURL="https://sorukovans-arch.github.io/English-l-essentiel-A2-C2-/";
const RTIMES=["0700","0800","1230","1800","1900","2000","2100","2200"];
const fmtT=t=>t.slice(0,2)+" h "+t.slice(2);
function gcalLink(t){
  const d=new Date();d.setDate(d.getDate()+1);const ymd=d.getFullYear()+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0");
  const end=String(+t.slice(0,2)+(+t.slice(2)+15>=60?1:0)).padStart(2,"0")+String((+t.slice(2)+15)%60).padStart(2,"0");
  const q=new URLSearchParams({action:"TEMPLATE",text:"English Flight – 15 min d'anglais",dates:`${ymd}T${t}00/${ymd}T${end}00`,recur:"RRULE:FREQ=DAILY",details:"Session du jour : ouvre English Flight. "+APPURL});
  return "https://calendar.google.com/calendar/render?"+q.toString();
}
function reminderHtml(){
  const t=lsGet("englishFlight.remTime")||"1900";const base=hosted?"":APPURL;
  return `<p>L'appli ne peut pas envoyer de notifications seule : elle ajoute un rendez-vous quotidien de 15 minutes, avec alarme, dans le calendrier de ton téléphone. Le rappel fonctionne ensuite même sans réseau.</p>
  <label class="f" for="rtime">Heure du rappel</label><select id="rtime">${RTIMES.map(x=>`<option value="${x}" ${x===t?"selected":""}>${fmtT(x)}</option>`).join("")}</select>
  <div class="acts"><a class="btn sm" id="rics" href="${base}rappel/rappel-${t}.ics" target="_blank" rel="noopener" data-remset="1">iPhone : Calendrier</a><a class="btn ghost sm" id="rgcal" href="${esc(gcalLink(t))}" target="_blank" rel="noopener" data-remset="1">Android : Google Agenda</a></div>
  <p class="mute small">iPhone : touche « Ajouter » puis « OK ». Android : choisis ton agenda, puis « Enregistrer ». Le fichier Calendrier fonctionne aussi avec Samsung Calendar. Pour arrêter, supprime l'événement « English Flight » dans ton agenda.</p>`;
}
function bindReminder(){const r=$("#rtime");if(!r)return;r.onchange=e=>{lsSet("englishFlight.remTime",e.target.value);const base=hosted?"":APPURL;$("#rics").href=base+"rappel/rappel-"+e.target.value+".ics";$("#rgcal").href=gcalLink(e.target.value);};}
function reminderCard(){if(lsGet("englishFlight.remDone"))return "";return `<div class="note"><b>Rappel quotidien</b>${reminderHtml()}<button class="btn ghost sm" data-act="hiderem" style="margin-top:8px">Masquer</button></div>`;}
/* ================= SETTINGS ================= */
function vSettings(m){
  loadVoices();
  const pre=S.set.acc.slice(0,2),vs=voices.filter(v=>vl(v).startsWith(pre));
  const lk=lsGet("englishFlight.look")||"blue";
  m.innerHTML=`<div class="acts" style="margin:0 0 20px"><button class="btn ghost sm" data-go="intro">Revoir le guide de démarrage</button><button class="btn ghost sm" data-go="about">À propos</button></div><section class="sec"><h2>Apparence</h2><div class="chips">${LOOKS.map(([k,n])=>`<button class="chip ${k===lk?"on":""}" data-look="${k}">${n}</button>`).join("")}</div><p class="mute small">Le fond blanc ou sombre est plus reposant pour les yeux. Ce réglage vaut pour tous les profils de cet appareil.</p></section>
  <section class="sec"><h2>Profils</h2><p class="mute small">Chaque profil a sa propre progression sur cet appareil. Pratique pour partager une tablette ; sur deux téléphones, chacun a déjà la sienne.</p>
  <div class="list">${P.list.map(p=>`<button class="row" data-prof="${p.id}"><span class="num ${p.id===P.cur?"done":""}">${esc(p.name.slice(0,2).toUpperCase())}</span><span class="grow"><b>${esc(p.name)}</b><span class="tag">${p.id===P.cur?"Profil actif":"Toucher pour changer"}</span></span></button>`).join("")}</div>
  <label class="f" for="pname">Nom du profil actif</label><input class="f" id="pname" value="${esc((P.list.find(p=>p.id===P.cur)||{}).name||"")}" maxlength="24">
  <div class="acts"><button class="btn ghost sm" data-act="padd">Ajouter un profil</button>${P.list.length>1?`<button class="btn ghost sm" data-act="pdel" id="pdel">Supprimer ce profil</button>`:""}</div></section>
  <section class="sec"><h2>Voix</h2>
  <label class="f" for="acc">Accent</label><select id="acc"><option value="en-GB" ${S.set.acc==="en-GB"?"selected":""}>Britannique</option><option value="en-US" ${S.set.acc==="en-US"?"selected":""}>Américain</option><option value="en-AU" ${S.set.acc==="en-AU"?"selected":""}>Australien</option></select>
  <label class="f" for="vc">Voix</label><select id="vc"><option value="">Automatique</option>${vs.map(v=>`<option value="${esc(v.voiceURI)}" ${v.voiceURI===S.set.voice?"selected":""}>${esc(v.name)} (${esc(v.lang)})${v.localService?"":" · en ligne"}</option>`).join("")}</select>
  <p class="mute small">${hasTTS?(voices.length?"Les voix marquées « en ligne » ne fonctionnent pas sans connexion.":"Aucune voix anglaise trouvée : installe-en une dans les réglages de synthèse vocale du téléphone."):"Ce navigateur ne propose pas de synthèse vocale."}</p>
  <label class="f" for="rt">Vitesse : <span id="rv">${S.set.rate}</span></label><input type="range" id="rt" min="0.6" max="1.2" step="0.05" value="${S.set.rate}">
  <div class="acts"><button class="btn ghost sm" data-say="I arrived in London yesterday and took a taxi to my hotel.">Tester la voix</button></div></section>
  <section class="sec"><h2>Rappel quotidien</h2>${reminderHtml()}</section>
  <section class="sec"><h2>Installer</h2>${installHelp()}</section>
  <section class="sec" id="save"><h2>💾 Sauvegarde</h2><p>Ta progression est enregistrée <b>automatiquement sur ce téléphone</b>, en ligne comme hors ligne, après chaque réponse. Pour ne jamais la perdre (changement de téléphone, navigateur vidé), télécharge une copie de temps en temps.</p>
  <p class="tag">${S.lastBackup?"Dernière sauvegarde : "+fmtDate(S.lastBackup):"Aucune sauvegarde téléchargée pour l'instant."} · ${okCount(ORDER)} questions réussies</p>
  <div class="acts"><button class="btn sm" data-act="backup">Télécharger une sauvegarde</button><label class="btn ghost sm" for="impf" style="cursor:pointer">Restaurer un fichier</label><input type="file" id="impf" accept=".json,application/json" hidden></div>
  <p class="tag" style="margin-top:12px">⚠️ Ouvre toujours l'appli depuis la même icône : Chrome et Samsung Internet ont chacun leur propre mémoire.</p>
  <details><summary>Autre méthode : copier-coller</summary><div class="acts"><button class="btn ghost sm" data-act="export">Copier ma progression</button></div>
  <label class="f" for="imp">Importer (colle un export ici)</label><textarea id="imp" style="min-height:90px"></textarea>
  <div class="acts"><button class="btn ghost sm" data-act="import">Importer dans ce profil</button></div></details><div class="acts"><button class="btn ghost sm" data-act="reset" id="rs">Réinitialiser ce profil</button></div></section>`;
  const fi=$("#impf");if(fi)fi.onchange=()=>{const f=fi.files&&fi.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{let o=JSON.parse(r.result);if(o&&o.state)o=o.state;if(!o||typeof o.items!=="object")throw 0;S=Object.assign(clone(DEF),o);S.set=Object.assign({},DEF.set,o.set||{});if(typeof S.prod!=="object"||!S.prod)S.prod={};if(!Array.isArray(S.words))S.words=[];save();toast("Progression restaurée ✓");draw();}catch(e){toast("Ce fichier n'est pas une sauvegarde English Flight.");}};r.readAsText(f);};
  bindReminder();
  $("#acc").onchange=e=>{S.set.acc=e.target.value;S.set.voice="";save();draw();};
  $("#vc").onchange=e=>{S.set.voice=e.target.value;save();};
  $("#rt").oninput=e=>{S.set.rate=+e.target.value;$("#rv").textContent=S.set.rate;save();};
  $("#pname").onchange=e=>{const p=P.list.find(p=>p.id===P.cur);const v=e.target.value.trim();if(p&&v){p.name=v;saveP();draw();}};
}

/* ================= EVENTS ================= */
document.addEventListener("click",e=>{
  const t=e.target.closest("button,a");if(!t)return;const d=t.dataset;
  if(d.remset){lsSet("englishFlight.remDone","1");return;}
  if(d.say!==undefined){say(d.say,d.rate?+d.rate:undefined);return;}
  if(d.tab){hist.length=0;if(d.tool){TOOL=d.tool;if(d.tool==="phr")PHG=null;}if(d.tab==="cards"&&C&&!C.end)C.started=false;if(d.tab==="cards"&&!d.tool&&cur.view==="cards"&&TOOL!=="dict")TOOL="dict";if(d.tab==="test"&&T&&T.done)T=null;cur={view:d.tab};draw();return;}
  if(d.course){if(cur.view==="course"){cur.arg=d.course;draw();}else go("course",d.course);return;}
  if(d.speak){cur.arg=d.speak;draw();return;}
  if(d.rlv){cur.arg=d.rlv;draw();return;}
  if(d.startTxt!==undefined){const ta=$("#prod");if(ta){const v=ta.value;ta.value=v+(v&&!/[\s\n]$/.test(v)?" ":"")+d.startTxt;ta.dispatchEvent(new Event("input"));ta.focus();try{ta.setSelectionRange(ta.value.length,ta.value.length);}catch(e){}}return;}
  if(d.lesson){go("lesson",d.lesson);return;}
  if(d.practice){practice(d.practice);return;}
  if(d.rel){startQuiz(LESSON(d.rel).items,LESSON(d.rel).t,"course",d.rel);return;}
  if(d.read){S.read[d.read]=!S.read[d.read];save();draw();return;}
  if(d.setlv){S.level=d.setlv;save();if(d.start){T=null;hist.length=0;cur={view:"course",arg:d.setlv};}draw();toast("Niveau de travail : "+d.setlv);return;}
  if(d.reg){REG=d.reg;lsSet("englishFlight.reg",REG);draw();return;}
  if(d.phg!==undefined){PHG=d.phg||null;draw();return;}
  if(d.tick){tick(d.tick);draw();return;}
  if(d.go){go(d.go);return;}
  if(d.tool&&!d.tab){if(d.tool==="phr")PHG=null;TOOL=d.tool;if(TOOL==="phr"&&C&&!C.end)C.started=false;draw();return;}
  if(d.save!==undefined){const i=S.words.findIndex(w=>w.fr===d.save);if(i>=0){S.words.splice(i,1);toast("Retiré du carnet.");}else{S.words.push({id:"W:"+dnorm(d.save)+":"+Date.now().toString(36),fr:d.save,en:d.en});toast("Ajouté à ton carnet.");}save();if(TOOL==="mine")draw();else{t.classList.toggle("on");t.textContent=t.classList.contains("on")?"★":"☆";}return;}
  if(d.look){lsSet("englishFlight.look",d.look);applyLook();draw();return;}
  if(d.mode){S.set.mode=d.mode;save();if(cur.view==="quiz"&&!cur.arg.done){cur.arg.opts={};draw();}else document.querySelectorAll(".modesw button").forEach(b=>b.classList.toggle("on",b.dataset.mode===d.mode));toast(d.mode==="easy"?"Mode choix multiples":"Mode écrit (plus difficile)");return;}
  if(d.opt!==undefined){check(d.opt);return;}
  if(d.topt!==undefined){testAnswer(d.topt);return;}
  if(d.prof){if(d.prof!==P.cur){P.cur=d.prof;saveP();loadState();C=null;T=null;toast("Profil : "+P.list.find(p=>p.id===P.cur).name);}draw();return;}
  const a=d.act;if(!a)return;
  if(a==="daily")daily();
  else if(a==="playall")playAll(d.rate?+d.rate:undefined);
  else if(a==="stopall")stopAll();
  else if(a==="trtoggle"){SHOWFR=!SHOWFR;document.querySelectorAll(".reader").forEach(r=>r.classList.toggle("showfr",SHOWFR));t.textContent=SHOWFR?"🇫🇷 Masquer la traduction":"🇫🇷 Afficher la traduction";}
  else if(a==="wrong"){const ids=Object.entries(S.items).filter(([id,v])=>v.last===0&&ITEMS[id]&&ITEMS[id].t!=="card"&&!READIDS.has(id)).map(([id])=>id);if(!ids.length)toast("Aucune erreur en attente. Bravo.");else startQuiz(shuffle(ids).slice(0,20),"Mes erreurs","home");}
  else if(a==="next"){const Q=cur.arg;Q.i++;Q.done=false;draw();}
  else if(a==="showopts"){const Q=cur.arg;Q.so=Q.so||{};Q.so[Q.i]=1;draw();}
  else if(a==="override"){const Q=cur.arg,id=Q.ids[Q.i];restore(id,Qprev);grade(id,true);Q.res[Q.i].ok=true;const fb=$(".fb");fb.className="fb ok";fb.querySelector("h3").textContent="Accepté";t.remove();}
  else if(a==="redo"){const Q=cur.arg;startQuiz(shuffle(Q.res.filter(r=>r&&!r.ok).map(r=>r.id)),"Mes erreurs",Q.from);}
  else if(a==="tstart"||a==="tagain"){newTest();draw();}
  else if(a==="cstart"){C.started=true;draw();}
  else if(a==="grprev"){const g=GROUPS.find(x=>x[0]===PHG),tt=today(),all=PH.filter(p=>p.g===PHG).map(p=>p.id),pri=id=>!st(id)?1:st(id).d<=tt?0:2;C={ids:shuffle(all).sort((x,y)=>pri(x)-pri(y)).slice(0,20),i:0,show:false,ok:0,end:false,started:true,title:g?g[1]+" "+g[2]:"Phrases"};TOOL="phr";draw();}
  else if(a==="minerev"){C={ids:shuffle(S.words.map(w=>w.id)).slice(0,20),i:0,show:false,ok:0,end:false,started:true,title:"Mon carnet"};TOOL="phr";draw();}
  else if(a==="cshow"){C.show=true;draw();}
  else if(a==="cok"||a==="cko"){grade(C.ids[C.i],a==="cok");if(a==="cok")C.ok++;C.i++;C.show=false;draw();}
  else if(a==="timer"){if(tId){stopTimer();t.textContent="Reprendre";return;}if(tLeft<=0)tLeft=60;t.textContent="Pause";tId=setInterval(()=>{tLeft--;const el=$("#tm");if(!el){stopTimer();return;}el.textContent=Math.floor(tLeft/60)+":"+String(tLeft%60).padStart(2,"0");if(tLeft<=0){stopTimer();$("#tb").textContent="Recommencer";toast("60 secondes : c'est fini. Recommence sans regarder tes notes.");}},1000);}
  else if(a==="install"){if(deferred){deferred.prompt();deferred.userChoice.finally(()=>{deferred=null;draw();});}}
  else if(a==="introdone"){lsSet("englishFlight.seenIntro","1");hist.length=0;cur={view:d.next||"home"};draw();}
  else if(a==="backup"){try{const b=new Blob([JSON.stringify({app:"English Flight",v:2,date:new Date().toISOString(),profile:(P.list.find(p=>p.id===P.cur)||{}).name,state:S})],{type:"application/json"});const u=URL.createObjectURL(b);const l=document.createElement("a");l.href=u;l.download="english-flight-sauvegarde-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(l);l.click();l.remove();S.lastBackup=Date.now();save();toast("Sauvegarde téléchargée.");setTimeout(()=>{URL.revokeObjectURL(u);draw();},800);}catch(e){toast("Téléchargement impossible ici : utilise « Copier ma progression ».");}}
  else if(a==="dprint"){try{window.print();}catch(e){toast("Impression impossible ici.");}}
  else if(a==="hiderem"){lsSet("englishFlight.remDone","1");draw();}
  else if(a==="hideinst"){lsSet("englishFlight.hideInstall","1");draw();}
  else if(a==="export"){const s=JSON.stringify(S);if(navigator.clipboard)navigator.clipboard.writeText(s).then(()=>toast("Progression copiée."),()=>{$("#imp").value=s;toast("Copie refusée : le texte est dans le champ ci-dessous.");});else{$("#imp").value=s;toast("Copie le texte du champ ci-dessous.");}}
  else if(a==="import"){try{let o=JSON.parse($("#imp").value);if(o&&o.state)o=o.state;if(!o||typeof o.items!=="object")throw 0;S=Object.assign(clone(DEF),o);S.set=Object.assign({},DEF.set,o.set||{});if(typeof S.prod!=="object"||!S.prod)S.prod={};save();toast("Progression importée.");draw();}catch(err){toast("Ce texte n'est pas un export valide.");}}
  else if(a==="reset"){if(t.dataset.sure){S=clone(DEF);C=null;T=null;save();toast("Profil réinitialisé.");draw();}else{t.dataset.sure="1";t.textContent="Confirmer la réinitialisation";t.style.color="var(--ko)";}}
  else if(a==="padd"){const id="p"+Date.now().toString(36);P.list.push({id,name:"Profil "+(P.list.length+1)});P.cur=id;saveP();loadState();C=null;T=null;draw();toast("Nouveau profil créé : renomme-le ci-dessous.");}
  else if(a==="pdel"){if(t.dataset.sure){try{localStorage.removeItem("englishFlight.p."+P.cur);}catch(e){}P.list=P.list.filter(p=>p.id!==P.cur);P.cur=P.list[0].id;saveP();loadState();C=null;T=null;draw();toast("Profil supprimé.");}else{t.dataset.sure="1";t.textContent="Confirmer la suppression";t.style.color="var(--ko)";}}
});
document.addEventListener("submit",e=>{if(e.target.id==="af"){e.preventDefault();check($("#ai").value);}if(e.target.id==="hs"){e.preventDefault();dq=$("#hsq").value;TOOL="dict";hist.length=0;cur={view:"cards"};draw();}});
document.addEventListener("keydown",e=>{
  if(cur.view!=="quiz"||!cur.arg)return;
  if(e.key==="Enter"&&cur.arg.done){const n=$("#nx");if(n&&document.activeElement.tagName!=="BUTTON"){e.preventDefault();n.click();}}
});
$("#back").onclick=back;
$("#gear").onclick=()=>go("settings");
$("#who").onclick=()=>go("settings");

if(!lsGet("englishFlight.seenIntro"))cur={view:"intro"};
window.__EF={TRANS,typoOf,easyOpts,morph,numConv,timeConv,okCount,lessonDone,forms,isRight,ITEMS,ORDER,BYLV,TB,LESSONS,sayText,shown};
draw();
