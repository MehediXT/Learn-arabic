(function(){
"use strict";

/* ---------- data ---------- */
const BOOKS = [
  {n:1, key:"b1", name:"Book 1", ar:"الْجُزْءُ الْأَوَّلُ", blurb:"Your first words and sentences: this, that, where, whose, colours and counting.", list:window.BOOK1},
  {n:2, key:"b2", name:"Book 2", ar:"الْجُزْءُ الثَّانِي", blurb:"Verbs come alive: inna, kaana, present tense, orders and shy-letter verbs.", list:window.BOOK2},
  {n:3, key:"b3", name:"Book 3", ar:"الْجُزْءُ الثَّالِثُ", blurb:"Grow words from roots: tools, places, the ten verb families, if-sentences.", list:window.BOOK3}
];
const LESSONS = [];
BOOKS.forEach(b => b.list.forEach((l,i) => { l.book=b.n; l.key=b.key; l.num=i+1; LESSONS.push(l); }));
const BYID = Object.fromEntries(LESSONS.map(l => [l.id,l]));
const START = [
  {id:"letters", ar:"أ ب ت", title:"The 28 letters", sub:"See, hear and trace every letter"},
  {id:"vowels", ar:"بَ بِ بُ", title:"Vowel marks", sub:"Fatha, kasra, damma and friends"},
  {id:"reading", ar:"كَتَبَ", title:"First reading", sub:"Read real words, step by step"}
];

/* ---------- storage ---------- */
const store = {
  get(k,d){ try{ const v=localStorage.getItem("mpath:"+k); return v==null?d:JSON.parse(v); }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem("mpath:"+k, JSON.stringify(v)); }catch(e){} }
};
const S = {
  stars: store.get("stars",{}),
  start: store.get("start",{}),
  letters: store.get("letters",{}),
  srs: store.get("srs",{}),
  streak: store.get("streak",{last:null,count:0}),
  set: Object.assign({bn:true, rate:0.8, sound:true}, store.get("settings",{}))
};
const save = k => store.set(k==="set"?"settings":k, S[k]);

const today = () => { const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const addDays = (s,n) => { const d=new Date(s+"T12:00:00"); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); };
function touchStreak(){
  const t=today(), s=S.streak;
  if(s.last===t) return;
  s.count = (s.last===addDays(t,-1)) ? s.count+1 : 1;
  s.last=t; save("streak");
}

/* ---------- helpers ---------- */
const $ = (sel,root=document) => root.querySelector(sel);
const $$ = (sel,root=document) => [...root.querySelectorAll(sel)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const AR = /[؀-ۿ]/, LAT = /[A-Za-z]/;
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const toAr = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
// {{arabic}} or {{arabic|g}} -> tap-to-hear span
function fmt(s, say=true){
  return String(s).replace(/\{\{([^}|]+)(?:\|([gbop]))?\}\}/g, (m,t,c) =>
    `<span class="ar${say?" say":""}${c?" c-"+c:""}"${say?` data-say="${esc(t)}"`:""}>${esc(t)}</span>`);
}
function optHTML(s){
  if(s.includes("{{")) return {html:fmt(s,false), ar:false};
  if(AR.test(s) && !LAT.test(s)) return {html:`<span class="ar">${esc(s)}</span>`, ar:true};
  return {html:esc(s), ar:false};
}
const ICON = {
  play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
  learn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19c3-1 5-4 8-4s5 3 8 4"/><circle cx="7" cy="9" r="2"/><circle cx="17" cy="6" r="2"/><path d="M9 9h3l3-3"/></svg>',
  review:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="14" height="14" rx="3"/><path d="M7 3h11a3 3 0 0 1 3 3v11"/></svg>',
  games:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r="1" fill="currentColor"/><circle cx="18" cy="14" r="1" fill="currentColor"/></svg>',
  verbs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>',
  grammar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h11"/></svg>',
  quran:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5z"/><path d="M12 6v13"/><path d="M7 9.5h2M15 9.5h2"/></svg>',
  words:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h6a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4z"/><path d="M20 5h-4a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h5z"/></svg>',
  about:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/></svg>',
  parents:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M2.5 20c.5-4 3-6 5.5-6s5 2 5.5 6M14 20c.3-2.8 1.6-4.6 3-4.6s2.8 1.8 3.3 4.6"/></svg>'
};
const playBtn = (text, label="Listen") => `<button class="play" data-say="${esc(text)}" aria-label="${label}">${ICON.play}</button>`;
const starStr = n => "★".repeat(n) + `<i>${"★".repeat(3-n)}</i>`;

/* ---------- recorded audio ----------
   Every Arabic string in the site has a recording (made by tools/make_audio.py).
   Recordings are packed into a few dozen mp3 files; AUDIO_INDEX says where each one is.
   1) Web Audio: fetch + decode the pack, play the slice (works on any web host).
   2) <audio> element + seeking (works when index.html is opened from disk).
   3) The device's own voice, if a recording is missing. */
const normText = t => String(t).replace(/_+/g," ").replace(/\s+/g," ").trim();
function fnv(s){ let h=0x811c9dc5; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,0x01000193)>>>0; } return h.toString(36); }
const AUD = (() => {
  const idx=new Map(); let names=[];
  try{
    const A=window.AUDIO_INDEX;
    if(A){ names=A.b; A.d.split(",").forEach(r=>{ const p=r.split(":"); idx.set(p[0],[parseInt(p[1],36),parseInt(p[2],36)/1000,parseInt(p[3],36)/1000]); }); }
  }catch(e){}
  let ctx=null, useEl=location.protocol==="file:", token=0, cur=null, timer=null;
  const bufs=new Map(), els=new Map();
  const url = bi => "audio/"+names[bi]+".mp3";
  const context = () => { if(!ctx){ const C=window.AudioContext||window.webkitAudioContext; ctx=new C(); } if(ctx.state==="suspended") ctx.resume(); return ctx; };
  const buffer = bi => {
    if(!bufs.has(bi)) bufs.set(bi, fetch(url(bi)).then(r=>{ if(!r.ok) throw new Error("http "+r.status); return r.arrayBuffer(); })
      .then(ab=>new Promise((ok,bad)=>context().decodeAudioData(ab,ok,bad))));
    return bufs.get(bi);
  };
  function stop(){
    token++; clearTimeout(timer);
    if(cur){ try{ cur.stop(); }catch(e){} cur=null; }
    els.forEach(a=>{ try{ a.pause(); }catch(e){} });
  }
  function viaElement(bi,s,d,my){
    return new Promise(res=>{
      let a=els.get(bi); if(!a){ a=new Audio(url(bi)); a.preload="auto"; els.set(bi,a); }
      const go=()=>{ if(my!==token) return res(false);
        try{ a.currentTime=s; }catch(e){}
        a.play().then(()=>{ timer=setTimeout(()=>{ a.pause(); res(true); }, d*1000+60); }).catch(()=>res(false)); };
      if(a.readyState>=1) go(); else { a.addEventListener("loadedmetadata",go,{once:true}); a.addEventListener("error",()=>res(false),{once:true}); a.load(); }
    });
  }
  async function play(text){
    const e=idx.get(fnv(text)); if(!e) return false;
    stop(); const my=token, [bi,s,d]=e;
    if(!useEl){
      try{
        const c=context(), b=await buffer(bi);
        if(my!==token) return true;
        return await new Promise(res=>{ const src=c.createBufferSource(); src.buffer=b; src.connect(c.destination); src.onended=()=>res(true); src.start(0,s,Math.min(d,b.duration-s)); cur=src; });
      }catch(err){ bufs.delete(bi); useEl=true; }
    }
    return viaElement(bi,s,d,my);
  }
  function prefetch(texts){
    if(useEl) return;
    const seen=new Set();
    texts.forEach(t=>{ const e=idx.get(fnv(normText(t))); if(e && !seen.has(e[0]) && seen.size<3){ seen.add(e[0]); buffer(e[0]).catch(()=>bufs.delete(e[0])); } });
  }
  return {has:t=>idx.has(fnv(t)), play, stop, prefetch, count:()=>idx.size};
})();

/* ---------- speech: recordings first, device voice as backup ---------- */
const Speech = {
  voice:null, checked:false, qid:0,
  init(){
    if(!("speechSynthesis" in window)){ this.checked=true; return; }
    const pick = () => {
      const vs = speechSynthesis.getVoices();
      const ar = vs.filter(v=>/^ar/i.test(v.lang));
      const male = /hamed|naayf|maged|tarik|shakir|hamdan|fahed|taim|bassel|moaz|omar|saleh|laith|rami|jamal|ismael|hedi|abdullah|\bali\b|male/i;
      this.voice = ar.find(v=>male.test(v.name) && /SA/i.test(v.lang)) || ar.find(v=>male.test(v.name) && !/female/i.test(v.name))
        || ar.find(v=>/^ar[-_]SA/i.test(v.lang)) || ar[0] || null;
      if(vs.length) this.checked=true;
      const n=$("#voiceNote"); if(n) n.outerHTML = voiceNote();
    };
    pick(); speechSynthesis.addEventListener?.("voiceschanged", pick);
    setTimeout(()=>{ this.checked=true; pick(); }, 2500);
  },
  // returns a promise that resolves when the sound has finished
  speak(text, el){
    text = normText(text);
    if(!text) return Promise.resolve();
    if(window.speechSynthesis) speechSynthesis.cancel();
    if(el) el.classList.add("speaking");
    const off = () => { if(el) el.classList.remove("speaking"); };
    if(AUD.has(text)) return AUD.play(text).then(off, off);
    AUD.stop();
    if(!("speechSynthesis" in window)){ off(); toast("No recording for this one, and this browser cannot speak."); return Promise.resolve(); }
    return new Promise(res => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = this.voice ? this.voice.lang : "ar-SA";
      if(this.voice) u.voice = this.voice;
      u.rate = S.set.rate;
      const done = () => { off(); res(); };
      u.onend=done; u.onerror=done; setTimeout(done, 6000);
      speechSynthesis.speak(u);
    });
  },
  say(text, el){ this.qid++; return this.speak(text, el); },
  async queue(list){
    const my = ++this.qid;
    for(const t of list){ if(my!==this.qid) return; await this.speak(t); await new Promise(r=>setTimeout(r,250)); }
  },
  stop(){ this.qid++; AUD.stop(); if(window.speechSynthesis) speechSynthesis.cancel(); Ayah.stop(); }
};
// Qur'an verses are played from a real recitation (Mishary Alafasy, everyayah.com), never a computer voice
const Ayah = {
  a:null, el:null,
  url: vk => { const [s,v] = vk.split(":"); return `https://everyayah.com/data/Alafasy_64kbps/${String(s).padStart(3,"0")}${String(v).padStart(3,"0")}.mp3`; },
  stop(){ if(this.a){ this.a.pause(); this.a = null; } if(this.el){ this.el.classList.remove("speaking"); this.el = null; } },
  play(vk, el){
    Speech.qid++; AUD.stop(); if(window.speechSynthesis) speechSynthesis.cancel(); this.stop();
    const a = this.a = new Audio(this.url(vk)); this.el = el;
    if(el) el.classList.add("speaking");
    const done = () => { if(this.a === a) this.stop(); };
    a.onended = done; a.onerror = () => { done(); toast("Could not load the recitation. Check your internet connection."); };
    a.play().catch(() => { done(); toast("Could not play the recitation."); });
  }
};
function voiceNote(){
  const rec = AUD.count();
  const base = rec ? `${rec.toLocaleString()} Arabic recordings are built into the site, so sound works on every device. ` : "";
  if(Speech.voice) return `<p class="note" id="voiceNote">${base}Backup device voice: ${esc(Speech.voice.name)}.</p>`;
  if(rec) return `<p class="note" id="voiceNote">${base}If you hear nothing, check that the device is not muted and the volume is up.</p>`;
  return `<p class="note warn" id="voiceNote">No recordings were found and this device has no Arabic voice, so the sound may be silent.</p>`;
}

/* ---------- little sounds + celebration ---------- */
let actx=null;
function beep(good){
  if(!S.set.sound) return;
  try{
    actx = actx || new (window.AudioContext||window.webkitAudioContext)();
    const notes = good ? [523,659,784] : [220,185];
    notes.forEach((f,i) => {
      const o=actx.createOscillator(), g=actx.createGain(), t=actx.currentTime+i*0.09;
      o.type = good?"triangle":"sine"; o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(0.18,t+0.02); g.gain.exponentialRampToValueAtTime(0.0001,t+0.22);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t+0.25);
    });
  }catch(e){}
}
function confetti(big){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c=document.createElement("canvas"); c.className="confetti"; document.body.appendChild(c);
  const x=c.getContext("2d"), W=c.width=innerWidth, H=c.height=innerHeight;
  const cs=getComputedStyle(document.documentElement);
  const cols=["--start","--b1","--b2","--b3","--sun"].map(v=>cs.getPropertyValue(v).trim()||"#f90");
  const P=Array.from({length:big?160:80},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:4+Math.random()*6,c:cols[Math.floor(Math.random()*cols.length)],a:Math.random()*6}));
  let t=0; (function f(){ x.clearRect(0,0,W,H); P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=0.45;p.a+=0.2;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/2,p.r,p.r*0.6);x.restore();}); if(++t<110) requestAnimationFrame(f); else c.remove(); })();
}
let toastT;
function toast(msg){
  let t=$(".toast"); if(!t){ t=document.createElement("div"); t.className="toast"; t.setAttribute("role","status"); document.body.appendChild(t); }
  t.textContent=msg; t.hidden=false; clearTimeout(toastT); toastT=setTimeout(()=>t.hidden=true,2600);
}

/* ---------- review cards (Leitner boxes) ---------- */
const GAPS=[0,1,2,4,7,15,30];
function addCards(words){
  let added=0;
  words.forEach(w => { if(!S.srs[w[0]]){ S.srs[w[0]]={box:0,due:today()}; added++; } });
  if(added) save("srs");
}
const WORDMAP = {};
LESSONS.forEach(l => l.words.forEach(w => { if(!WORDMAP[w[0]]) WORDMAP[w[0]] = {w, l}; }));
// words added from the word bank: {arabic: {ar,en,bn,em,meta}}
const EXTRA = store.get("extra", {});
const saveExtra = () => store.set("extra", EXTRA);
const lookupWord = k => WORDMAP[k] || (EXTRA[k] ? {w:[EXTRA[k].ar, EXTRA[k].en, EXTRA[k].bn, EXTRA[k].em||""], l:null, meta:EXTRA[k].meta} : null);
function boxAdd(list){
  let n=0;
  list.forEach(w=>{ if(!S.srs[w.ar]){ S.srs[w.ar]={box:0,due:today()}; n++; } if(!WORDMAP[w.ar]) EXTRA[w.ar]={ar:w.ar,en:w.en,bn:w.bn||"",em:w.em||"",meta:w.meta||""}; });
  save("srs"); saveExtra(); updateBadge(); return n;
}
const dueCards = () => Object.keys(S.srs).filter(k => lookupWord(k) && S.srs[k].due <= today());

/* ---------- shell ---------- */
const NAV = [["home","Learn","learn"],["quran","Qur’an","quran"],["review","Review","review"],["games","Games","games"],["verbs","Verbs","verbs"],["words","Words","words"],["grammar","Grammar","grammar"],["about","About","about"]];
function shell(){
  document.getElementById("app").innerHTML = `
  <header class="top"><div class="wrap">
    <a class="brand" href="#home"><span class="mark">م</span><span><b>Madinah Arabic Path</b><small>Arabic for little learners</small></span></a>
    <nav class="nav" aria-label="Main">${NAV.map(n=>`<a href="#${n[0]}" data-nav="${n[0]}">${ICON[n[2]]}<span>${n[1]}</span>${n[0]==="review"?'<span class="badge" id="dueBadge" hidden></span>':""}</a>`).join("")}</nav>
  </div></header>
  <main class="wrap" id="main" tabindex="-1"></main>`;
}
function updateBadge(){
  const b=$("#dueBadge"); if(!b) return; const n=dueCards().length;
  b.hidden = !n; b.textContent = n>99?"99+":n;
}

/* ---------- router ---------- */
const VIEWS = {};
function route(){
  const h = (location.hash||"#home").slice(1) || "home";
  let key=h, arg=null;
  if(h.startsWith("lesson-")){ key="lesson"; arg=h.slice(7); }
  else if(h.startsWith("game-")){ key="game"; arg=h.slice(5); }
  else if(h.startsWith("gram-")){ key="gram"; arg=h.slice(5); }
  else if(h.startsWith("qset-")){ key="qset"; arg=h.slice(5); }
  if(key==="parents") key="about";
  const fn = VIEWS[key] || VIEWS.home;
  Speech.stop();
  if(heroStop){ try{ heroStop(); }catch(e){} heroStop=null; }
  const main=$("#main"); main.innerHTML=""; window.scrollTo(0,0);
  fn(main, arg);
  main.classList.remove("pg"); void main.offsetWidth; main.classList.add("pg");
  const navKey = ({lesson:"home",letters:"home",vowels:"home",reading:"home",game:"games",gram:"grammar",qset:"quran"})[key] || key;
  $$(".nav a").forEach(a => a.classList.toggle("on", a.dataset.nav===navKey));
  updateBadge();
}

/* ---------- 3D HERO ---------- */
let heroStop = null;
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function startHero(sec){
  const T = window.THREE, canvas = sec && $("#h3d", sec);
  if(!T || !canvas){ sec && sec.classList.add("no3d"); return null; }
  let renderer;
  try{ renderer = new T.WebGLRenderer({canvas, antialias:true, alpha:true, powerPreference:"high-performance"}); }
  catch(e){ sec.classList.add("no3d"); return null; }
  sec.classList.add("is3d");
  const still = reduceMotion();
  const disposables = [];
  const keep = x => (disposables.push(x), x);
  const scene = new T.Scene();
  scene.fog = new T.FogExp2(0x0b1030, 0.028);
  const camera = new T.PerspectiveCamera(42, 1, 0.1, 300);
  camera.position.set(0, 1.2, 11);
  scene.add(new T.AmbientLight(0xbfc8ff, 0.65));
  const key = new T.DirectionalLight(0xffffff, 0.85); key.position.set(5, 7, 9); scene.add(key);
  const warm = new T.PointLight(0xffb347, 1.8, 26); warm.position.set(0, 0.6, 2.6); scene.add(warm);
  const rim = new T.PointLight(0x6f7dff, 1.2, 30); rim.position.set(-6, -3, -4); scene.add(rim);
  const world = new T.Group(); scene.add(world);

  const canvasTex = (w, h, draw) => { const c=document.createElement("canvas"); c.width=w; c.height=h; draw(c.getContext("2d"), w, h); const t=keep(new T.CanvasTexture(c)); t.anisotropy=4; return t; };
  const dot = canvasTex(64, 64, (x,w) => { const g=x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,"rgba(255,255,255,1)"); g.addColorStop(.3,"rgba(255,255,255,.8)"); g.addColorStop(1,"rgba(255,255,255,0)"); x.fillStyle=g; x.fillRect(0,0,64,64); });

  // stars: two layers drifting at different speeds
  const starLayer = (n, rMin, rMax, size, color) => {
    const pos = new Float32Array(n*3);
    for(let i=0;i<n;i++){ const r=rMin+Math.random()*(rMax-rMin), th=Math.random()*Math.PI*2, ph=Math.acos(2*Math.random()-1);
      pos[i*3]=r*Math.sin(ph)*Math.cos(th); pos[i*3+1]=r*Math.cos(ph)*.6; pos[i*3+2]=r*Math.sin(ph)*Math.sin(th)-20; }
    const g = keep(new T.BufferGeometry()); g.setAttribute("position", new T.BufferAttribute(pos,3));
    const mat = keep(new T.PointsMaterial({size, map:dot, color, transparent:true, opacity:.9, depthWrite:false, blending:T.AdditiveBlending}));
    const pts = new T.Points(g, mat); scene.add(pts); return pts;
  };
  const stars1 = starLayer(700, 30, 90, .35, 0xffffff), stars2 = starLayer(260, 18, 40, .5, 0xffd27a);

  // a golden crescent moon
  const moon = new T.Sprite(keep(new T.SpriteMaterial({transparent:true, depthWrite:false, map:canvasTex(256,256,(x)=>{
    const g=x.createRadialGradient(128,128,40,128,128,128); g.addColorStop(0,"rgba(255,210,110,.55)"); g.addColorStop(1,"rgba(255,200,90,0)"); x.fillStyle=g; x.fillRect(0,0,256,256);
    x.fillStyle="#ffd36e"; x.beginPath(); x.arc(128,128,62,0,Math.PI*2); x.fill();
    x.globalCompositeOperation="destination-out"; x.beginPath(); x.arc(156,108,56,0,Math.PI*2); x.fill(); })})));
  moon.scale.set(3.2, 3.2, 1); scene.add(moon);

  // shooting stars
  const streakTex = canvasTex(256, 16, (x)=>{ const g=x.createLinearGradient(0,0,256,0); g.addColorStop(0,"rgba(255,255,255,0)"); g.addColorStop(.85,"rgba(255,240,200,.9)"); g.addColorStop(1,"rgba(255,255,255,1)"); x.fillStyle=g; x.fillRect(0,6,256,4); });
  const streaks = [0,1].map(() => { const sp = new T.Sprite(keep(new T.SpriteMaterial({map:streakTex, transparent:true, opacity:0, depthWrite:false, blending:T.AdditiveBlending}))); sp.scale.set(4.5,.28,1); sp.material.rotation = -.42; scene.add(sp); sp.userData = {start:-99}; return sp; });
  let nextStreak = 1.5;

  // sparkle bursts when a letter is tapped
  const bursts = [];
  const burst = (at, color) => {
    const n = 46, pos = new Float32Array(n*3), vel = [];
    for(let i=0;i<n;i++){ pos.set([at.x,at.y,at.z], i*3); const a=Math.random()*Math.PI*2, b=Math.random()*Math.PI-Math.PI/2, sp=2+Math.random()*3; vel.push(new T.Vector3(Math.cos(a)*Math.cos(b)*sp, Math.sin(b)*sp+1.5, Math.sin(a)*Math.cos(b)*sp)); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(pos,3));
    const mat = new T.PointsMaterial({size:.28, map:dot, color, transparent:true, depthWrite:false, blending:T.AdditiveBlending});
    const pts = new T.Points(g, mat); scene.add(pts); bursts.push({pts, vel, born:clock});
  };

  // glowing halo behind the book
  const halo = new T.Sprite(keep(new T.SpriteMaterial({map:canvasTex(256,256,(x)=>{ const g=x.createRadialGradient(128,128,0,128,128,128); g.addColorStop(0,"rgba(255,200,90,.85)"); g.addColorStop(.35,"rgba(255,150,60,.35)"); g.addColorStop(1,"rgba(255,120,40,0)"); x.fillStyle=g; x.fillRect(0,0,256,256); }), transparent:true, depthWrite:false, blending:T.AdditiveBlending})));
  halo.scale.set(9, 9, 1); halo.position.set(0, 0, -1.2); world.add(halo);

  // the open book
  const book = new T.Group(); world.add(book);
  const pageTex = (title, lines) => canvasTex(512, 660, (x,w,h) => {
    const g=x.createLinearGradient(0,0,w,0); g.addColorStop(0,"#fff6e2"); g.addColorStop(1,"#f3e3bf"); x.fillStyle=g; x.fillRect(0,0,w,h);
    x.strokeStyle="#c8a25e"; x.lineWidth=6; x.strokeRect(26,26,w-52,h-52); x.lineWidth=2; x.strokeRect(38,38,w-76,h-76);
    x.fillStyle="#7a4a12"; x.textAlign="center"; x.direction="rtl"; x.font='700 76px "Noto Naskh Arabic","Amiri",serif'; x.fillText(title, w/2, 160);
    x.fillStyle="#3b2a14"; x.font='500 42px "Noto Naskh Arabic","Amiri",serif';
    lines.forEach((t,i)=>x.fillText(t, w/2, 270+i*86));
  });
  const cream = keep(new T.MeshStandardMaterial({color:0xf4e7c8, roughness:.9}));
  const coverMat = keep(new T.MeshStandardMaterial({color:0xe06c12, roughness:.55, metalness:.15}));
  const mkPage = (tex, side) => {
    const piv = new T.Group();
    const geo = keep(new T.BoxGeometry(2.05, 2.7, .07));
    const face = keep(new T.MeshStandardMaterial({map:tex, roughness:.85}));
    const mesh = new T.Mesh(geo, [cream, cream, cream, cream, face, cream]);
    mesh.position.x = side*1.04; piv.add(mesh);
    const cg = keep(new T.BoxGeometry(2.2, 2.86, .09)); const cover = new T.Mesh(cg, coverMat);
    cover.position.set(side*1.1, 0, -.09); piv.add(cover);
    piv.rotation.y = -side*.42; book.add(piv); return piv;
  };
  const fontReady = (document.fonts && document.fonts.load) ? Promise.race([document.fonts.load('700 120px "Noto Naskh Arabic"'), new Promise(r=>setTimeout(r,1500))]) : Promise.resolve();
  book.rotation.x = -.32; book.scale.setScalar(.95);

  // the 28 letter tiles in orbit
  const ring = new T.Group(); ring.rotation.set(.3, 0, -.12); world.add(ring);
  const COLORS = ["#0f9c93","#f07a12","#5664f5","#db3f76","#e2a400"];
  const tiles = [];
  const tileGeo = keep(new T.BoxGeometry(.95, .95, .24));
  const sideMats = COLORS.map(c => keep(new T.MeshStandardMaterial({color:new T.Color(c).multiplyScalar(.7), roughness:.4, metalness:.2})));
  const ease = t => 1 - Math.pow(1 - Math.min(Math.max(t,0),1), 3);
  fontReady.then(() => {
    if(!renderer) return;
    mkPage(pageTex("بِسْمِ اللهِ", ["الرَّحْمَنِ الرَّحِيمِ", "اقْرَأْ بِاسْمِ رَبِّكَ", "الَّذِي خَلَقَ"]), 1);
    mkPage(pageTex("اقْرَأْ", ["أ ب ت ث", "ج ح خ د", "ذ ر ز س"]), -1);
    LETTERS.forEach((L, i) => {
      const ci = i % COLORS.length, col = COLORS[ci];
      const tex = canvasTex(256, 256, (x, w) => {
        const g = x.createLinearGradient(0,0,w,w); g.addColorStop(0, col); g.addColorStop(1, new T.Color(col).multiplyScalar(.72).getStyle());
        x.fillStyle = g; const r = 46; x.beginPath(); x.moveTo(r,0); x.arcTo(w,0,w,w,r); x.arcTo(w,w,0,w,r); x.arcTo(0,w,0,0,r); x.arcTo(0,0,w,0,r); x.fill();
        x.fillStyle = "rgba(255,255,255,.18)"; x.beginPath(); x.ellipse(w*.35, w*.22, w*.32, w*.12, -.4, 0, Math.PI*2); x.fill();
        x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = '700 150px "Noto Naskh Arabic","Amiri",serif';
        x.shadowColor = "rgba(0,0,0,.25)"; x.shadowBlur = 8; x.shadowOffsetY = 4; x.fillText(L[0], w/2, w/2 + 18);
      });
      const face = keep(new T.MeshStandardMaterial({map:tex, roughness:.35, metalness:.1}));
      const side = sideMats[ci];
      const m = new T.Mesh(tileGeo, [side, side, side, side, face, face]);
      const band = i % 3, radius = 3.35 + band*.8;
      m.userData = { i, L, radius, a0: i/28*Math.PI*2 + band*.4, speed: [.16,.12,.085][band], y0: Math.sin(i*1.7)*.38,
        from: new T.Vector3((Math.random()-.5)*40, (Math.random()-.5)*20, -40 - Math.random()*30), delay: .15 + i*.045, pop: -10 };
      m.position.copy(m.userData.from); ring.add(m); tiles.push(m);
    });
    t0 = performance.now(); if(still) frame(performance.now());
  });

  // layout
  let wide = true;
  const fit = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if(!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h, false);
    camera.aspect = w / h; wide = w > 760;
    world.position.set(wide ? 4.8 : 0, wide ? .1 : -2.2, 0);
    moon.position.set(wide ? 7.2 : 3.2, wide ? 4.4 : 1.2, -6);
    world.scale.setScalar(wide ? .92 : .9);
    camera.position.z = wide ? 11.5 : 16; camera.updateProjectionMatrix();
  };
  fit();
  const ro = new ResizeObserver(fit); ro.observe(canvas);

  // pointer: parallax tilt, hover cursor, tap to hear
  let tx = 0, ty = 0, hoverAt = 0;
  const ray = new T.Raycaster(), ndc = new T.Vector2();
  const pick = e => { const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX-r.left)/r.width)*2-1, -((e.clientY-r.top)/r.height)*2+1); ray.setFromCamera(ndc, camera); const hit = ray.intersectObjects(tiles, false)[0]; return hit && hit.object; };
  const onMove = e => {
    const r = sec.getBoundingClientRect(); tx = ((e.clientX-r.left)/r.width - .5) * .5; ty = ((e.clientY-r.top)/r.height - .5) * .3;
    if(performance.now() - hoverAt > 60){ hoverAt = performance.now(); canvas.style.cursor = pick(e) ? "pointer" : ""; }
  };
  const chip = $("#hchip", sec); let chipT;
  const onDown = e => {
    const t = pick(e); if(!t) return;
    t.userData.pop = clock; const L = t.userData.L;
    burst(t.getWorldPosition(new T.Vector3()), new T.Color(COLORS[t.userData.i % COLORS.length]).lerp(new T.Color(0xffffff), .35));
    Speech.say(L[1]);
    chip.innerHTML = `<span class="ar">${L[0]}</span><span><b>${esc(L[2])}</b><small class="ar">${esc(L[1])}</small></span>`;
    chip.hidden = false; chip.classList.remove("show"); void chip.offsetWidth; chip.classList.add("show");
    clearTimeout(chipT); chipT = setTimeout(()=>{ chip.hidden = true; }, 2600);
    if(still) requestAnimationFrame(frame);
  };
  sec.addEventListener("pointermove", onMove); canvas.addEventListener("pointerdown", onDown);

  // animation loop, paused when off-screen or hidden
  let raf = 0, visible = true, t0 = performance.now(), clock = 0;
  const q = new T.Quaternion(), camQ = new T.Quaternion();
  function frame(now){
    raf = 0;
    clock = (now - t0) / 1000;
    const t = still ? 4 : clock;
    world.rotation.y += (tx - world.rotation.y) * .05; world.rotation.x += (ty - world.rotation.x) * .05;
    book.position.y = Math.sin(t*1.1) * .14; book.rotation.y = Math.sin(t*.45) * .16;
    halo.material.opacity = .85 + Math.sin(t*1.6) * .12;
    stars1.rotation.y = t * .006; stars2.rotation.y = -t * .012; stars2.material.opacity = .7 + Math.sin(t*2.3) * .25;
    camera.getWorldQuaternion(camQ);
    for(const m of tiles){
      const u = m.userData, a = u.a0 + u.speed * t;
      const target = new T.Vector3(Math.cos(a)*u.radius, u.y0 + Math.sin(t*.9 + u.i)*.16, Math.sin(a)*u.radius);
      const k = still ? 1 : ease((t - u.delay) / 1.6);
      m.position.lerpVectors(u.from, target, k);
      // face the viewer, with a gentle wobble and a spin when tapped
      ring.getWorldQuaternion(q); m.quaternion.copy(q.invert().multiply(camQ));
      const p = (clock - u.pop) / .9, popping = p >= 0 && p < 1;
      m.rotateY(Math.sin(t*.7 + u.i) * .35 + (popping ? ease(p) * Math.PI * 2 : 0) + (1-k) * 6);
      m.rotateZ(Math.sin(t + u.i) * .1);
      m.scale.setScalar((popping ? 1 + Math.sin(p*Math.PI) * .9 : 1) * (.4 + .6*k));
    }
    moon.position.y += Math.sin(t*.5) * .002; moon.material.rotation = Math.sin(t*.3) * .08;
    if(!still){
      if(clock > nextStreak){ const sp = streaks.find(x => clock - x.userData.start > 1.2); if(sp){ sp.userData.start = clock; sp.userData.from = new T.Vector3(-14 + Math.random()*16, 6 + Math.random()*3, -10 - Math.random()*6); } nextStreak = clock + 2.5 + Math.random()*4; }
      for(const sp of streaks){ const k = (clock - sp.userData.start) / 1.1;
        if(k >= 0 && k <= 1){ sp.position.copy(sp.userData.from).add(new T.Vector3(k*14, -k*6, 0)); sp.material.opacity = Math.sin(k*Math.PI); } else sp.material.opacity = 0; }
    }
    for(let bi = bursts.length - 1; bi >= 0; bi--){
      const B = bursts[bi], age = clock - B.born, arr = B.pts.geometry.attributes.position.array, dt = 1/60;
      B.vel.forEach((v,i) => { v.y -= 4.5*dt; arr[i*3] += v.x*dt; arr[i*3+1] += v.y*dt; arr[i*3+2] += v.z*dt; });
      B.pts.geometry.attributes.position.needsUpdate = true; B.pts.material.opacity = Math.max(0, 1 - age/1.1);
      if(age > 1.1){ scene.remove(B.pts); B.pts.geometry.dispose(); B.pts.material.dispose(); bursts.splice(bi,1); }
    }
    renderer.render(scene, camera);
    const popping = tiles.some(m => clock - m.userData.pop < 1) || bursts.length > 0;
    if(visible && (!still || popping)) raf = requestAnimationFrame(frame);
  }
  const resume = () => { if(!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting && !document.hidden; if(visible) resume(); }, {threshold:.02});
  io.observe(sec);
  const onVis = () => { visible = !document.hidden; if(visible) resume(); };
  document.addEventListener("visibilitychange", onVis);
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf); raf = 0; io.disconnect(); ro.disconnect(); clearTimeout(chipT);
    document.removeEventListener("visibilitychange", onVis);
    sec.removeEventListener("pointermove", onMove); canvas.removeEventListener("pointerdown", onDown);
    disposables.forEach(d => d.dispose && d.dispose());
    renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); renderer = null;
  };
}
// a soft galaxy of Arabic letters floating behind every page
function startBackground(){
  const T = window.THREE; if(!T || reduceMotion()) return;
  const c = document.createElement("canvas"); c.id = "bg3d"; c.setAttribute("aria-hidden","true"); document.body.prepend(c);
  let r; try{ r = new T.WebGLRenderer({canvas:c, alpha:true, antialias:true}); }catch(e){ c.remove(); return; }
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(50, 1, .1, 100); cam.position.z = 14;
  const group = new T.Group(); scene.add(group);
  const COLS = ["#0f9c93","#f07a12","#5664f5","#db3f76","#e2a400"], cache = {};
  const tex = (ch, col) => { const k = ch+col; if(cache[k]) return cache[k];
    const cv = document.createElement("canvas"); cv.width = cv.height = 128; const x = cv.getContext("2d");
    x.textAlign = "center"; x.textBaseline = "middle"; x.font = '700 92px "Noto Naskh Arabic","Amiri",serif';
    x.shadowColor = col; x.shadowBlur = 14; x.fillStyle = col; x.fillText(ch, 64, 72);
    return cache[k] = new T.CanvasTexture(cv); };
  const dark = () => document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  const sprites = [];
  for(let i = 0; i < 44; i++){
    const L = LETTERS[i % 28][0], col = COLS[i % COLS.length];
    const sp = new T.Sprite(new T.SpriteMaterial({map:tex(L, col), transparent:true, depthWrite:false}));
    const z = -14 + Math.random()*16, size = 1.1 + (z + 14) / 16 * 1.6;
    sp.position.set((Math.random()-.5)*34, (Math.random()-.5)*22, z); sp.scale.set(size, size, 1);
    sp.userData = {vy: .004 + Math.random()*.008, vr: (Math.random()-.5)*.006, depth: (z + 14) / 16};
    group.add(sp); sprites.push(sp);
  }
  let mx = 0, my = 0, raf = 0, lastY = scrollY;
  addEventListener("pointermove", e => { mx = (e.clientX / innerWidth - .5) * 2; my = (e.clientY / innerHeight - .5) * 2; }, {passive:true});
  const fit = () => { r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); r.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
  fit(); addEventListener("resize", fit);
  const frame = () => {
    raf = 0;
    const op = dark() ? .2 : .14, scrollDy = (scrollY - lastY) * .004; lastY = scrollY;
    cam.position.x += (mx*1.2 - cam.position.x) * .03; cam.position.y += (-my*.8 - cam.position.y) * .03; cam.lookAt(0, 0, -4);
    for(const sp of sprites){ const u = sp.userData;
      sp.position.y += u.vy + scrollDy * (.4 + u.depth); sp.material.rotation += u.vr; sp.material.opacity = op * (.5 + u.depth*.5);
      if(sp.position.y > 12){ sp.position.y = -12; sp.position.x = (Math.random()-.5)*34; } else if(sp.position.y < -12){ sp.position.y = 12; } }
    r.render(scene, cam);
    if(!document.hidden) raf = requestAnimationFrame(frame);
  };
  document.addEventListener("visibilitychange", () => { if(!document.hidden && !raf) raf = requestAnimationFrame(frame); });
  raf = requestAnimationFrame(frame);
}

// 3D tilt for cards everywhere, and a spin when a word is tapped
const TILT = ".word,.wcard,.lt,.chap,.qset,.game,.rcard,.stat,.famchip,.mark,.opt,.qword,.ex,.lhead,.flash";
let tiltEl = null;
function tiltSetup(){
  if(reduceMotion()) return;
  const reset = el => { el.style.setProperty("--rx","0deg"); el.style.setProperty("--ry","0deg"); };
  document.addEventListener("pointermove", e => {
    if(e.pointerType === "touch") return;
    const el = e.target.closest && e.target.closest(TILT);
    if(el !== tiltEl){ if(tiltEl) reset(tiltEl); tiltEl = el; }
    if(!el) return;
    const b = el.getBoundingClientRect(), k = Math.min(1, 260 / Math.max(b.width, 1));
    el.style.setProperty("--ry", ((e.clientX - b.left) / b.width - .5) * 16 * k + "deg");
    el.style.setProperty("--rx", -((e.clientY - b.top) / b.height - .5) * 14 * Math.min(1, 160 / Math.max(b.height, 1)) + "deg");
  }, {passive:true});
  document.addEventListener("click", e => {
    const el = e.target.closest && e.target.closest(".word,.wcard,.lt,.rcard,.qword .wsay");
    if(!el) return; el.classList.remove("spin3d"); void el.offsetWidth; el.classList.add("spin3d");
  });
}

// gentle 3D tilt on the home cards
function homeMotion(m){
  if(reduceMotion()) return;
  $$(".tilts > .tile", m).forEach(el => {
    el.addEventListener("pointermove", e => { const r=el.getBoundingClientRect(); el.style.setProperty("--ry", ((e.clientX-r.left)/r.width - .5) * 14 + "deg"); el.style.setProperty("--rx", -((e.clientY-r.top)/r.height - .5) * 12 + "deg"); });
    el.addEventListener("pointerleave", () => { el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg"); });
  });
  const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("rise"); io.unobserve(e.target); } }), {threshold:.15});
  $$(".stop, .tilts > .tile", m).forEach(el => io.observe(el));
}

/* ---------- HOME ---------- */
function nextLesson(){
  for(const s of START) if(!S.start[s.id]) return {href:"#"+s.id, label:s.title};
  for(const l of LESSONS) if(!S.stars[l.id]) return {href:"#lesson-"+l.id, label:`${BOOKS[l.book-1].name}, step ${l.num}: ${l.title}`};
  return {href:"#review", label:"Review your words"};
}
VIEWS.home = (m) => {
  const stars = Object.values(S.stars).reduce((a,b)=>a+b,0);
  const words = Object.keys(S.srs).length;
  const nx = nextLesson();
  const streak = (S.streak.last===today()||S.streak.last===addDays(today(),-1)) ? S.streak.count : 0;
  const trailHTML = (items, k) => `<div class="trail" data-trail>${items.map((it,i)=>{
      const isStart = !it.book, href = isStart ? "#"+it.id : "#lesson-"+it.id;
      const got = isStart ? (S.start[it.id]?3:0) : (S.stars[it.id]||0);
      const isNext = href===nx.href;
      const x = [0,1,2,1,0,-1,-2,-1][i%8];
      return `<a class="stop k-${k} ${got?"":"todo"} ${isNext?"next":""}" href="${href}" style="--x:calc(${x+2} * var(--step))">
        <span class="disc" aria-hidden="true">${isStart ? esc(it.ar.split(" ")[0]) : toAr(it.num)}</span>
        <span class="lbl"><span class="ar">${esc(it.ar)}</span><small>${isStart?"":"Step "+it.num+" · "}${esc(it.title)}</small>${got?`<span class="stars" aria-label="${got} stars">${starStr(got)}</span>`:""}</span>
      </a>`;}).join("")}<svg class="path" aria-hidden="true"><path d=""/></svg></div>`;
  m.innerHTML = `<div class="view">
    <section class="hero3d" id="hero3d">
      <canvas id="h3d" role="img" aria-label="Arabic letters flying in orbit around an open book. Tap a letter to hear its name."></canvas>
      <div class="hero-copy">
        <div class="hello say" data-say="أَهْلًا وَسَهْلًا" title="Tap to hear">أَهْلًا وَسَهْلًا</div>
        <h1>Welcome, little learner!</h1>
        <p class="lead">Learn the language of the Qur’an the Madinah way: hear a word, say it, see the picture, then play. A little every day.</p>
        <div class="row"><a class="btn warm" href="${nx.href}">Continue: ${esc(nx.label)}</a>${dueCards().length?`<a class="btn glass" href="#review">Review ${dueCards().length} words</a>`:""}</div>
        <p class="hint3d">Tap a flying letter to hear its name</p>
      </div>
      <div class="abc" aria-hidden="true">${"أ ب ت ث ج ح خ د".split(" ").map(c=>`<span>${c}</span>`).join("")}</div>
      <div class="hchip" id="hchip" aria-live="polite" hidden></div>
    </section>
    <section class="stats tilts">
      <div class="tile stat"><b>${stars}</b><span>stars earned</span></div>
      <div class="tile stat"><b>${words}</b><span>words collected</span></div>
      <div class="tile stat"><b>${Object.keys(S.letters).length}/28</b><span>letters traced</span></div>
      <div class="tile stat"><b>${streak}</b><span>day streak</span></div>
    </section>
    <section class="explore tilts">
      <a class="tile chap k-b1" href="#quran"><span class="cn">٧٠٠</span><span class="ct"><b>Qur’an core words</b><span class="ar">كَلِمَاتُ الْقُرْآنِ</span><small>The 700 most common words of the Qur’an, in 35 sets, each with a verse. Learn them and recognise 85% of the words you read in the Qur’an.</small></span></a>
      <a class="tile chap k-start" href="#words"><span class="cn">٤٠٠٠+</span><span class="ct"><b>Word bank</b><span class="ar">الْمُفْرَدَاتُ</span><small>${(QW.length+EW.length+COURSE.length+HW.length+KW.length).toLocaleString()} words: picture words, the Qur’an, the hadith books, everyday Arabic and the lessons</small></span></a>
      <a class="tile chap k-b2" href="#grammar"><span class="cn">${toAr(GB.length)}</span><span class="ct"><b>Grammar book</b><span class="ar">الْقَوَاعِدُ</span><small>Every rule explained in detail, with Qur’an examples and a check after each chapter</small></span></a>
    </section>
    <section class="k-start">
      <div class="section-head"><span class="chip">Start here</span><h2>Letters and sounds</h2><span class="ar">الْحُرُوفُ</span></div>
      ${trailHTML(START,"start")}
    </section>
    ${BOOKS.map(b=>`<section class="k-${b.key}">
      <div class="section-head"><span class="chip">${b.name}</span><h2>${esc(b.blurb.split(":")[0])}</h2><span class="ar">${b.ar}</span></div>
      <p class="muted">${esc(b.blurb)}</p>
      ${trailHTML(b.list,b.key)}
    </section>`).join("")}
  </div>`;
  drawTrails();
  heroStop = startHero($("#hero3d", m));
  homeMotion(m);
};
function drawTrails(){
  const step = innerWidth<520 ? 14 : 34;
  document.documentElement.style.setProperty("--step", step+"px");
  $$("[data-trail]").forEach(t => {
    const r=t.getBoundingClientRect(), pts=$$(".disc",t).map(d=>{const b=d.getBoundingClientRect();return [b.left-r.left+b.width/2,b.top-r.top+b.height/2];});
    let d=""; pts.forEach((p,i)=>{ if(!i){ d=`M${p[0]} ${p[1]}`; return; } const q=pts[i-1], my=(q[1]+p[1])/2; d+=` C${q[0]} ${my} ${p[0]} ${my} ${p[0]} ${p[1]}`; });
    $("path",t).setAttribute("d",d);
  });
}
addEventListener("resize", () => { if($("[data-trail]")) drawTrails(); });

/* ---------- LESSON ---------- */
VIEWS.lesson = (m, id) => {
  const L = BYID[id]; if(!L){ location.hash="#home"; return; }
  const B = BOOKS[L.book-1];
  const idx = LESSONS.indexOf(L), next = LESSONS[idx+1];
  m.innerHTML = `<div class="view k-${L.key}">
    <section class="lhead">
      <a class="back" href="#home">← ${B.name} · Step ${L.num} of ${B.list.length}</a>
      <div class="ar say" data-say="${esc(L.ar)}">${esc(L.ar)}</div>
      <h1>${esc(L.title)}</h1>
      <p class="goal">${esc(L.goal)}</p>
    </section>
    <div class="steps" role="tablist">
      <button data-step="words" role="tab"><span class="n">1</span>New words</button>
      <button data-step="rule" role="tab"><span class="n">2</span>The rule</button>
      <button data-step="practice" role="tab"><span class="n">3</span>Practice</button>
    </div>
    <section id="stepBox"></section>
  </div>`;
  const box=$("#stepBox",m);
  AUD.prefetch([L.ar, ...L.words.map(w=>w[0])]);
  const show = st => {
    $$(".steps button",m).forEach(b=>b.classList.toggle("on",b.dataset.step===st));
    if(st==="words") renderWords();
    if(st==="rule") renderRule();
    if(st==="practice") runQuiz(box, buildQuiz(L), res => finishLesson(res));
  };
  $$(".steps button",m).forEach(b=>b.onclick=()=>show(b.dataset.step));
  function renderWords(){
    addCards(L.words); updateBadge();
    box.innerHTML = `<div class="view">
      <div class="row"><button class="btn small" id="playAll">${ICON.play} Play all words</button><span class="muted">Tap a card to hear it. Say it out loud after the voice.</span></div>
      <div class="words">${L.words.map(w=>`<button class="word" data-say="${esc(w[0])}">
        <span class="em ${w[3]?"":"none"}" aria-hidden="true">${w[3]||esc(w[0].replace(/[ً-ْ]/g,"").slice(0,1))}</span>
        <span class="ar">${esc(w[0])}</span><span class="en">${esc(w[1])}</span>${S.set.bn?`<span class="bn">${esc(w[2])}</span>`:""}</button>`).join("")}</div>
      <div class="row"><button class="btn" data-goto="rule">Next: the rule →</button></div></div>`;
    $("#playAll",box).onclick = () => Speech.queue(L.words.map(w=>w[0]));
  }
  function renderRule(){
    box.innerHTML = `<div class="view">
      <div class="tile card rule">${fmt(L.rule)}</div>
      <h2>Listen and read</h2>
      <div class="examples">${L.ex.map(e=>`<div class="ex">${playBtn(e[0])}<span class="ar say" data-say="${esc(e[0])}">${esc(e[0])}</span><span class="en">${esc(e[1])}</span></div>`).join("")}</div>
      <div class="row"><button class="btn" data-goto="practice">Start practice →</button><span class="muted">Tip: every coloured Arabic word can be tapped.</span></div></div>`;
  }
  box.addEventListener("click", e => { const g=e.target.closest("[data-goto]"); if(g) show(g.dataset.goto); });
  function finishLesson(res){
    const stars = res.score>=0.9?3:res.score>=0.7?2:1;
    const prev=S.stars[L.id]||0; if(stars>prev){ S.stars[L.id]=stars; save("stars"); }
    touchStreak(); confetti(stars===3); beep(true);
    box.innerHTML = `<div class="tile done">
      <div class="big-stars" aria-label="${stars} of 3 stars">${starStr(stars)}</div>
      <h2>${["","Good try!","Great job!","Excellent! مُمْتَازٌ"][stars]}</h2>
      <p class="muted">You got ${res.right} of ${res.total} right the first time.</p>
      <div class="row" style="justify-content:center">
        <button class="btn ghost" data-goto="practice">Practise again</button>
        ${next?`<a class="btn warm" href="#lesson-${next.id}">Next: ${esc(next.title)} →</a>`:`<a class="btn warm" href="#review">Review your words →</a>`}
      </div></div>`;
  }
  show("words");
};

/* ---------- quiz engine ---------- */
function distractors(w, pool, n=3){
  const others = shuffle(pool.filter(x => x[0]!==w[0] && x[1]!==w[1]));
  let out = others.slice(0,n);
  if(out.length<n){
    const extra = shuffle(LESSONS.flatMap(l=>l.words)).filter(x => x[0]!==w[0] && !out.some(o=>o[0]===x[0]));
    out = out.concat(extra.slice(0,n-out.length));
  }
  return out;
}
function buildQuiz(L){
  const pool = L.words.filter(w => w[0].split(" ").length<=3);
  const vocab = shuffle(pool).slice(0, Math.min(6, pool.length)).map((w,i) => {
    const kinds = w[3] ? ["pic","listen","meaning"] : ["listen","meaning","toAr"];
    return {kind:kinds[i%3], w, opts:shuffle([w, ...distractors(w,pool)])};
  });
  const mc = (L.qs||[]).map(q => ({kind:"mc", ...q, order:shuffle(q.o.map((t,i)=>i))}));
  const bl = (L.build||[]).slice(0,2).map(b => ({kind:"build", ar:b[0], en:b[1]}));
  const first = vocab.shift();
  const mid = shuffle([...vocab, ...mc]);
  return [first, ...mid, ...bl].filter(Boolean);
}
function runQuiz(box, qs, done){
  let i=0, right=0;
  const render = () => {
    if(i>=qs.length){ done({right, total:qs.length, score: qs.length? right/qs.length : 1}); return; }
    const q=qs[i];
    box.innerHTML = `<div class="quiz">
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${qs.length}" aria-valuenow="${i}"><i style="width:${i/qs.length*100}%"></i></div>
      <div class="tile qbox" id="qbox"></div><div id="fb"></div></div>`;
    const qb=$("#qbox",box);
    let firstTry=true;
    const answer = (ok, explain, sayText) => {
      if(ok && firstTry) right++;
      beep(ok);
      if(sayText) Speech.say(sayText);
      $("#fb",box).innerHTML = `<div class="feedback ${ok?"good":"bad"}" role="status">
        <div>${ok?"✓ Correct!":"✗ Not quite."}${explain?`<p>${fmt(explain,false)}</p>`:""}</div>
        <button class="btn ${ok?"good":""}" id="cont">Continue</button></div>`;
      $("#cont",box).onclick = () => { i++; render(); };
      $("#cont",box).focus();
    };
    if(q.kind==="build") return buildQ(qb, q, answer);
    let stem="", options=[], correctIdx=0;
    const w=q.w;
    if(q.kind==="pic"){
      stem = `<p class="qtext">What is this called in Arabic?</p><div class="qbig" aria-label="${esc(w[1])}">${w[3]}</div>`;
      options = q.opts.map(o=>({html:`<span class="ar">${esc(o[0])}</span>`, ar:true, ok:o[0]===w[0]}));
    } else if(q.kind==="listen"){
      stem = `<p class="qtext">Listen. What does it mean?</p><div class="row" style="justify-content:center"><button class="btn" data-say="${esc(w[0])}" id="lis">${ICON.play} Play the word</button></div>`;
      options = q.opts.map(o=>({html:`${o[3]?`<span class="em">${o[3]}</span>`:""}<span>${esc(o[1])}${S.set.bn?` <span class="bn muted">· ${esc(o[2])}</span>`:""}</span>`, ok:o[0]===w[0]}));
    } else if(q.kind==="meaning"){
      stem = `<p class="qtext">What does this mean?</p><div class="qbig ar say" data-say="${esc(w[0])}">${esc(w[0])}</div>`;
      options = q.opts.map(o=>({html:`<span>${esc(o[1])}${S.set.bn?` <span class="bn muted">· ${esc(o[2])}</span>`:""}</span>`, ok:o[0]===w[0]}));
    } else if(q.kind==="toAr"){
      stem = `<p class="qtext">Which word means “${esc(w[1])}”${S.set.bn?` <span class="bn muted">(${esc(w[2])})</span>`:""}?</p>`;
      options = q.opts.map(o=>({html:`<span class="ar">${esc(o[0])}</span>`, ar:true, ok:o[0]===w[0]}));
    } else {
      stem = `<p class="qtext">${fmt(q.q)}</p>`;
      options = q.order.map(k => { const o=optHTML(q.o[k]); return {html:o.html, ar:o.ar, ok:k===q.a}; });
    }
    qb.innerHTML = stem + `<div class="opts">${options.map((o,k)=>`<button class="opt ${o.ar?"ar":""}" data-k="${k}">${o.html}</button>`).join("")}</div>`;
    if(q.kind==="listen") setTimeout(()=>Speech.say(w[0]),250);
    $$(".opt",qb).forEach(b => b.onclick = () => {
      const o=options[+b.dataset.k];
      if(o.ok){
        $$(".opt",qb).forEach(x=>x.disabled=true); b.classList.add("right");
        answer(true, q.kind==="mc"?q.x:null, w?w[0]:null);
      } else {
        b.classList.add("wrong"); b.disabled=true;
        if(firstTry){ firstTry=false; beep(false); toast("Try again!"); }
      }
    });
  };
  render();
}
function buildQ(qb, q, answer){
  const toks = q.ar.split(" ");
  let order = shuffle(toks.map((t,i)=>i));
  if(toks.length>1) while(order.every((v,i)=>v===i)) order=shuffle(order);
  const picked=[];
  qb.innerHTML = `<p class="qtext">Build the sentence: “${esc(q.en)}”</p>
    <div class="slot" id="slot" aria-label="Your sentence"></div>
    <div class="bank" id="bank">${order.map(k=>`<button class="tok" data-k="${k}">${esc(toks[k])}</button>`).join("")}</div>
    <div class="row"><button class="btn" id="chk" disabled>Check</button><button class="btn ghost small" data-say="${esc(q.ar)}">${ICON.play} Hint: listen</button></div>`;
  const slot=$("#slot",qb), chk=$("#chk",qb);
  let tries=0;
  const draw = () => {
    slot.innerHTML = picked.map((k,j)=>`<button class="tok" data-j="${j}">${esc(toks[k])}</button>`).join("");
    $$("#bank .tok",qb).forEach(b=>b.classList.toggle("used", picked.includes(+b.dataset.k)));
    chk.disabled = picked.length!==toks.length;
  };
  $("#bank",qb).onclick = e => { const b=e.target.closest(".tok"); if(!b||b.classList.contains("used")) return; picked.push(+b.dataset.k); draw(); };
  slot.onclick = e => { const b=e.target.closest(".tok"); if(!b) return; picked.splice(+b.dataset.j,1); draw(); };
  chk.onclick = () => {
    const ok = picked.map(k=>toks[k]).join(" ") === q.ar;
    if(ok){ chk.disabled=true; $$(".tok",qb).forEach(t=>t.disabled=true); answer(tries===0, null, q.ar); }
    else { tries++; beep(false); toast("Almost! Try a different order."); picked.length=0; draw(); }
  };
}

/* ---------- LETTERS ---------- */
const formsOf = (ch, joins) => joins ? [ch, ch+"ـ", "ـ"+ch+"ـ", "ـ"+ch] : [ch, ch, "ـ"+ch, "ـ"+ch];
VIEWS.letters = (m) => {
  m.innerHTML = `<div class="view k-start">
    <section class="lhead"><a class="back" href="#home">← Start here</a><div class="ar say" data-say="الْحُرُوفُ الْعَرَبِيَّةُ">الْحُرُوفُ</div><h1>The 28 letters</h1>
    <p class="goal">Arabic is read from right to left. Tap a letter to hear it, see its shapes and trace it with your finger.</p></section>
    <div class="lgrid">${LETTERS.map((L,i)=>`<button class="lt ${S.letters[L[0]]?"seen":""}" data-i="${i}"><span class="ar">${L[0]}</span><small>${esc(L[2])}</small></button>`).join("")}</div>
    <div class="tile card rule">${fmt(`<h3>Good to know</h3>
      <p>Letters change shape a little when they hold hands with their neighbours. Six letters never hold the hand of the letter after them: {{ا}} {{د}} {{ذ}} {{ر}} {{ز}} {{و}}.</p>
      <p>The {{ء}} (hamza) is a little catch in the throat. It often sits on a chair: {{أ}} {{إ}} {{ؤ}} {{ئ}}.</p>
      <p>{{ة}} (taa marbuta) is the girl sign at the end of a word. You will meet it in Book 1.</p>`)}</div>
    <div class="row"><a class="btn warm" href="#game-letters">Play Letter Pop →</a><a class="btn" href="#vowels">Next: vowel marks →</a></div>
  </div>`;
  $(".lgrid",m).onclick = e => { const b=e.target.closest(".lt"); if(b) openLetter(+b.dataset.i); };
  if(!S.start.letters){ S.start.letters=1; save("start"); }
};
function openLetter(i){
  const L=LETTERS[i], f=formsOf(L[0],L[4]);
  const ov=document.createElement("div"); ov.className="overlay"; ov.setAttribute("role","dialog"); ov.setAttribute("aria-label",L[2]);
  const syl = ["َ","ِ","ُ"].map(v=>L[0]+v);
  ov.innerHTML = `<div class="sheet k-start">
    <button class="btn ghost small x" data-close>Close ✕</button>
    <div class="ldetail">
      <div style="display:grid;gap:14px">
        <div class="biglet say" data-say="${esc(L[1])}">${L[0]}</div>
        <h2 style="text-align:center">${esc(L[2])} <span class="ar muted">${esc(L[1])}</span></h2>
        <p style="text-align:center">Sounds like: <b>${esc(L[3])}</b></p>
        <div class="row" style="justify-content:center"><button class="btn small" data-say="${esc(L[1])}">${ICON.play} Name</button><button class="btn small warm" id="syl">${ICON.play} ${syl.join(" ")}</button></div>
        <div class="forms">${["alone","start","middle","end"].map((n,k)=>`<div><span class="ar">${f[k]}</span><small>${n}</small></div>`).join("")}</div>
        <div class="exw" data-say="${esc(L[5])}"><span class="em">${L[8]}</span><span><span class="ar">${esc(L[5])}</span><br><b>${esc(L[6])}</b>${S.set.bn?` <span class="bn muted">${esc(L[7])}</span>`:""}</span></div>
      </div>
      <div class="trace"><canvas id="tr" width="600" height="600" aria-label="Tracing pad"></canvas>
        <p class="muted" style="text-align:center">Trace the grey letter with your finger or mouse.</p>
        <div class="row"><button class="btn ghost small" id="clr">Clear</button><button class="btn small" id="prev">→ Previous</button><button class="btn small" id="nxt">Next ←</button></div></div>
    </div></div>`;
  document.body.appendChild(ov);
  const close = () => { ov.remove(); $$(".lt").forEach(b => b.classList.toggle("seen", !!S.letters[LETTERS[+b.dataset.i][0]])); };
  ov.addEventListener("click", e => { if(e.target===ov || e.target.closest("[data-close]")) close(); });
  ov.addEventListener("keydown", e => { if(e.key==="Escape") close(); });
  $("#syl",ov).onclick = () => Speech.queue(syl);
  $("#prev",ov).onclick = () => { ov.remove(); openLetter((i+27)%28); };
  $("#nxt",ov).onclick = () => { ov.remove(); openLetter((i+1)%28); };
  $("[data-close]",ov).focus();
  Speech.say(L[1]);
  // tracing pad
  const cv=$("#tr",ov), cx=cv.getContext("2d");
  const cs=getComputedStyle(document.documentElement);
  const paint = () => {
    cx.clearRect(0,0,600,600);
    cx.fillStyle=cs.getPropertyValue("--line").trim(); cx.textAlign="center"; cx.textBaseline="middle";
    cx.font=`430px ${cs.getPropertyValue("--f-ar")}`; cx.fillText(L[0],300,280);
  };
  paint(); document.fonts && document.fonts.ready.then(paint);
  let drawing=false, strokes=0;
  const pos = e => { const r=cv.getBoundingClientRect(); return [(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*600/r.height]; };
  cv.onpointerdown = e => { drawing=true; cv.setPointerCapture(e.pointerId); const [x,y]=pos(e); cx.beginPath(); cx.moveTo(x,y);
    cx.strokeStyle=cs.getPropertyValue("--start").trim(); cx.lineWidth=34; cx.lineCap="round"; cx.lineJoin="round"; };
  cv.onpointermove = e => { if(!drawing) return; const [x,y]=pos(e); cx.lineTo(x,y); cx.stroke(); };
  cv.onpointerup = () => { if(!drawing) return; drawing=false; strokes++;
    if(strokes===1 && !S.letters[L[0]]){ S.letters[L[0]]=1; save("letters"); beep(true); toast(`Well done! You traced ${L[2]}.`); } };
  $("#clr",ov).onclick = () => { paint(); };
}

/* ---------- VOWELS ---------- */
const MOUTH = {
  open:'<svg class="mouth" viewBox="0 0 84 60"><ellipse cx="42" cy="30" rx="22" ry="20" fill="var(--b3)"/><ellipse cx="42" cy="34" rx="12" ry="9" fill="var(--surface)" opacity=".5"/></svg>',
  smile:'<svg class="mouth" viewBox="0 0 84 60"><path d="M8 22 Q42 56 76 22 Q42 38 8 22z" fill="var(--b3)"/></svg>',
  round:'<svg class="mouth" viewBox="0 0 84 60"><circle cx="42" cy="30" r="14" fill="var(--b3)"/><circle cx="42" cy="30" r="6" fill="var(--surface)" opacity=".5"/></svg>',
  stop:'<svg class="mouth" viewBox="0 0 84 60"><rect x="12" y="26" width="60" height="8" rx="4" fill="var(--b3)"/></svg>',
  double:'<svg class="mouth" viewBox="0 0 84 60"><rect x="12" y="18" width="60" height="8" rx="4" fill="var(--b3)"/><rect x="12" y="34" width="60" height="8" rx="4" fill="var(--b3)"/></svg>'
};
VIEWS.vowels = (m) => {
  let li=1, mk=0;
  m.innerHTML = `<div class="view k-start">
    <section class="lhead"><a class="back" href="#home">← Start here</a><div class="ar say" data-say="الْحَرَكَاتُ">الْحَرَكَاتُ</div><h1>Vowel marks</h1>
    <p class="goal">Letters are like cars and the little marks are their engines. A mark tells the letter which sound to make.</p></section>
    <div class="tile card" style="display:grid;gap:16px">
      <div class="vshow"><div class="big" id="vbig"></div><div id="vinfo" style="display:grid;gap:8px"></div></div>
      <div><h3>1. Pick a letter</h3><div class="picker" id="lp">${LETTERS.map((L,i)=>`<button data-i="${i}" aria-label="${esc(L[2])}">${L[0]}</button>`).join("")}</div></div>
      <div><h3>2. Pick a mark</h3><div class="marks" id="mp">${MARKS.map((M,k)=>`<button class="mark" data-k="${k}"><span class="ar">ب${M.m}</span><b>${esc(M.en)}</b><small>${esc(M.say)}</small></button>`).join("")}</div></div>
    </div>
    <h2>All the sounds of <span id="lname"></span></h2>
    <div class="rgrid" id="allv"></div>
    <div class="row"><a class="btn" href="#reading">Next: first reading →</a></div>
  </div>`;
  const draw = (speak) => {
    const L=LETTERS[li], M=MARKS[mk], s=L[0]+M.m;
    $("#vbig",m).textContent=s; $("#vbig",m).dataset.say=s; $("#vbig",m).classList.add("say");
    $("#vinfo",m).innerHTML = `${MOUTH[M.mouth]}<h3>${esc(M.en)} <span class="ar muted">${esc(M.ar)}</span></h3><p>${esc(M.hint)}</p><div class="row"><button class="btn small" data-say="${esc(s)}">${ICON.play} Hear it</button></div>`;
    $$("#lp button",m).forEach(b=>b.classList.toggle("on",+b.dataset.i===li));
    $$("#mp .mark",m).forEach(b=>{ b.classList.toggle("on",+b.dataset.k===mk); b.querySelector(".ar").textContent=L[0]+MARKS[+b.dataset.k].m; });
    $("#lname",m).innerHTML = `<span class="ar">${L[0]}</span>`;
    $("#allv",m).innerHTML = MARKS.map(X=>`<button class="tile rcard" data-say="${esc(L[0]+X.m)}"><span class="ar">${L[0]+X.m}</span><span class="meaning">${esc(X.en)}<span class="bn">${esc(X.say)}</span></span></button>`).join("");
    if(speak) Speech.say(s);
  };
  $("#lp",m).onclick = e => { const b=e.target.closest("button"); if(!b) return; li=+b.dataset.i; draw(true); };
  $("#mp",m).onclick = e => { const b=e.target.closest(".mark"); if(!b) return; mk=+b.dataset.k; draw(true); };
  draw(false);
  if(!S.start.vowels){ S.start.vowels=1; save("start"); }
};

/* ---------- READING ---------- */
VIEWS.reading = (m) => {
  let lv=0;
  m.innerHTML = `<div class="view k-start">
    <section class="lhead"><a class="back" href="#home">← Start here</a><div class="ar say" data-say="اقْرَأْ">اقْرَأْ</div><h1>First reading</h1>
    <p class="goal">Read the word yourself first. Then tap it to hear it and see what it means.</p></section>
    <div class="tabs" id="rt">${READING.map((r,i)=>`<button data-i="${i}">${i+1}. ${esc(r.t)}</button>`).join("")}</div>
    <p class="note" id="rd"></p>
    <div class="rgrid" id="rg"></div>
    <div class="row"><button class="btn ghost" id="rall">Show all meanings</button><a class="btn warm" href="#lesson-b1-1">Start Book 1 →</a></div>
  </div>`;
  const draw = () => {
    const R=READING[lv];
    $$("#rt button",m).forEach(b=>b.classList.toggle("on",+b.dataset.i===lv));
    $("#rd",m).textContent=R.d;
    $("#rg",m).innerHTML = R.w.map((w,i)=>`<button class="tile rcard" data-r="${i}"><span class="ar">${esc(w[0])}</span><span class="meaning" hidden>${esc(w[1])}${S.set.bn?`<span class="bn">${esc(w[2])}</span>`:""}</span><span class="muted" data-hint>Tap to check</span></button>`).join("");
  };
  $("#rt",m).onclick = e => { const b=e.target.closest("button"); if(!b) return; lv=+b.dataset.i; draw(); };
  $("#rg",m).onclick = e => { const b=e.target.closest(".rcard"); if(!b) return; const w=READING[lv].w[+b.dataset.r];
    $(".meaning",b).hidden=false; const h=$("[data-hint]",b); if(h) h.remove(); Speech.say(w[0], $(".ar",b)); };
  $("#rall",m).onclick = () => $$("#rg .rcard",m).forEach(b=>{ $(".meaning",b).hidden=false; const h=$("[data-hint]",b); if(h) h.remove(); });
  draw();
  if(!S.start.reading){ S.start.reading=1; save("start"); }
};

/* ---------- REVIEW ---------- */
VIEWS.review = (m) => {
  let due = shuffle(dueCards());
  const total = Object.keys(S.srs).length;
  if(!due.length){
    m.innerHTML = `<div class="view"><div class="tile empty">
      <div class="qbig" aria-hidden="true">🌙</div>
      <h2>${total?"All done for today!":"Your word box is empty"}</h2>
      <p class="muted">${total?`You have ${total} words in your box. Come back tomorrow and the ones you need to practise will be waiting.`:"Open a lesson and look at its new words. They are added here so you can practise them every day."}</p>
      <a class="btn warm" href="${nextLesson().href}">Go to the next lesson</a></div></div>`;
    return;
  }
  let n=0, knew=0; const misses={}; due=due.slice(0,20);
  const draw = () => {
    if(!due.length){ touchStreak(); confetti(true); m.innerHTML = `<div class="view"><div class="tile done"><div class="big-stars">★★★</div><h2>Review finished!</h2><p class="muted">You knew ${knew} of ${n} cards.</p><a class="btn warm" href="#home">Back to the trail</a></div></div>`; updateBadge(); return; }
    const k=due[0], {w,l,meta}=lookupWord(k), c=S.srs[k];
    m.innerHTML = `<div class="view">
      <div class="row"><h1>Review</h1><span class="muted">${due.length} left · box ${c.box+1} of ${GAPS.length}</span></div>
      <div class="tile flash k-${l?l.key:"start"}">
        <div class="ar say" data-say="${esc(w[0])}">${esc(w[0])}</div>
        ${playBtn(w[0])}
        <div class="back" id="back" hidden>${w[3]?`<span class="em">${w[3]}</span>`:""}<b>${esc(w[1])}</b>${S.set.bn?`<span class="bn muted">${esc(w[2])}</span>`:""}<small class="muted">${l?`${BOOKS[l.book-1].name}, step ${l.num}`:"Word bank"+(meta?" · "+esc(meta):"")}</small></div>
        <button class="btn" id="flip">Show the meaning</button>
        <div class="row" id="grade" hidden><button class="btn ghost" id="no">Not yet</button><button class="btn good" id="yes">I knew it!</button></div>
      </div></div>`;
    setTimeout(()=>Speech.say(w[0]),200);
    $("#flip",m).onclick = () => { $("#back",m).hidden=false; $("#grade",m).hidden=false; $("#flip",m).hidden=true; $("#yes",m).focus(); };
    $("#yes",m).onclick = () => { c.box=Math.min(c.box+1,GAPS.length-1); c.due=addDays(today(),GAPS[c.box]); save("srs"); knew++; n++; due.shift(); beep(true); draw(); };
    $("#no",m).onclick = () => {
      c.box=0; c.due=today(); save("srs"); n++;
      misses[k]=(misses[k]||0)+1; due.shift();
      if(misses[k]<2) due.push(k);   // show it once more at the end of this session
      draw();
    };
  };
  draw();
};

/* ---------- GAMES ---------- */
VIEWS.games = (m) => {
  m.innerHTML = `<div class="view"><div class="section-head"><h1>Games</h1><span class="ar">أَلْعَابٌ</span></div>
    <p class="muted">Play with the letters and words you have learned.</p>
    <div class="games">
      <a class="tile game k-b2" href="#game-memory"><span class="ico">🃏</span><h3>Memory match</h3><p class="muted">Flip cards and match each Arabic word with its picture.</p></a>
      <a class="tile game k-start" href="#game-letters"><span class="ico">ب</span><h3>Letter pop</h3><p class="muted">Hear a letter, then pop the right bubble.</p></a>
      <a class="tile game k-b1" href="#game-build"><span class="ico">جُمْلَةٌ</span><h3>Sentence builder</h3><p class="muted">Put the words in the right order, from right to left.</p></a>
    </div></div>`;
};
VIEWS.game = (m, g) => (GAMES[g]||VIEWS.games)(m);
function learnedWords(){
  let ws = Object.keys(S.srs).map(k=>lookupWord(k)&&lookupWord(k).w).filter(Boolean);
  if(ws.length<6) ws = ws.concat(window.BOOK1.slice(0,6).flatMap(l=>l.words));
  return ws;
}
const GAMES = {
  memory(m){
    const pool = shuffle(learnedWords().filter(w=>w[3] && w[0].split(" ").length===1));
    const pick=[]; pool.forEach(w=>{ if(pick.length<6 && !pick.some(p=>p[3]===w[3]||p[0]===w[0])) pick.push(w); });
    const cards = shuffle(pick.flatMap((w,i)=>[{i,t:"ar",w},{i,t:"pic",w}]));
    let open=[], found=0, moves=0, lock=false;
    m.innerHTML = `<div class="view"><a href="#games">← Games</a><div class="row"><h1>Memory match</h1><span class="muted" id="mv">0 moves</span></div>
      <div class="mem">${cards.map((c,k)=>`<button class="mc" data-k="${k}" aria-label="Card ${k+1}"><span class="in"><span class="f">؟</span><span class="b">${c.t==="ar"?`<span class="ar">${esc(c.w[0])}</span>`:`<span class="em">${c.w[3]}</span>`}</span></span></button>`).join("")}</div>
      <div class="row"><button class="btn ghost" id="newMem">New game</button></div></div>`;
    $("#newMem",m).onclick = () => GAMES.memory(m);
    $(".mem",m).onclick = e => {
      const b=e.target.closest(".mc"); if(!b||lock||b.classList.contains("up")||b.classList.contains("ok")) return;
      const c=cards[+b.dataset.k]; b.classList.add("up"); if(c.t==="ar") Speech.say(c.w[0]); open.push(b);
      if(open.length===2){
        moves++; $("#mv",m).textContent=moves+" moves";
        const [a,d]=open.map(x=>cards[+x.dataset.k]);
        if(a.i===d.i){ open.forEach(x=>{x.classList.remove("up");x.classList.add("ok");}); open=[]; found++; beep(true); Speech.say(a.w[0]);
          if(found===pick.length){ touchStreak(); confetti(true); toast(`You found them all in ${moves} moves!`); } }
        else { lock=true; setTimeout(()=>{ open.forEach(x=>x.classList.remove("up")); open=[]; lock=false; },900); }
      }
    };
  },
  letters(m){
    let round=0, score=0;
    const next = () => {
      if(round===10){ touchStreak(); confetti(score>=8); m.innerHTML=`<div class="view"><a href="#games">← Games</a><div class="tile done"><div class="big-stars">${starStr(score>=9?3:score>=6?2:1)}</div><h2>${score} out of 10!</h2><div class="row" style="justify-content:center"><button class="btn warm" id="again">Play again</button><a class="btn ghost" href="#letters">Study the letters</a></div></div></div>`; $("#again",m).onclick=()=>{round=0;score=0;next();}; return; }
      const ans = LETTERS[Math.floor(Math.random()*28)];
      const opts = shuffle([ans, ...shuffle(LETTERS.filter(x=>x!==ans)).slice(0,3)]);
      m.innerHTML = `<div class="view"><a href="#games">← Games</a><div class="row"><h1>Letter pop</h1><span class="muted">Round ${round+1} of 10 · ${score} points</span></div>
        <div class="tile qbox" style="max-width:520px;width:100%;margin:0 auto"><p class="qtext" style="text-align:center">Which letter is <b>${esc(ans[2])}</b>?</p>
        <div class="row" style="justify-content:center"><button class="btn" id="hear">${ICON.play} Hear it again</button></div>
        <div class="bubbles">${opts.map((o,k)=>`<button class="bub" data-k="${k}" aria-label="${esc(o[2])}">${o[0]}</button>`).join("")}</div></div></div>`;
      const play=()=>Speech.queue([ans[1], ans[0]+"َ"]); play(); $("#hear",m).onclick=play;
      let first=true;
      $(".bubbles",m).onclick = e => { const b=e.target.closest(".bub"); if(!b||b.disabled) return; const o=opts[+b.dataset.k];
        if(o===ans){ b.classList.add("right"); if(first) score++; beep(true); round++; $$(".bub",m).forEach(x=>x.disabled=true); setTimeout(next,700); }
        else { b.classList.add("wrong"); b.disabled=true; first=false; beep(false); } };
    };
    next();
  },
  build(m){
    const reached = LESSONS.filter(l=>S.stars[l.id]);
    const src = (reached.length?reached:window.BOOK1.slice(0,4)).flatMap(l=>l.build.map(b=>({kind:"build",ar:b[0],en:b[1]})));
    const qs = shuffle(src).slice(0,5);
    m.innerHTML = `<div class="view"><a href="#games">← Games</a><h1>Sentence builder</h1><div id="gb"></div></div>`;
    runQuiz($("#gb",m), qs, res => { touchStreak(); confetti(res.score===1);
      $("#gb",m).innerHTML = `<div class="tile done"><div class="big-stars">${starStr(res.score>=.9?3:res.score>=.6?2:1)}</div><h2>${res.right} of ${res.total} on the first try</h2><div class="row" style="justify-content:center"><button class="btn warm" id="again">Play again</button></div></div>`;
      $("#again",m).onclick = () => GAMES.build(m); });
  }
};

/* ---------- VERB MACHINE ---------- */
const PAST = {h:"َ",hma:"َا",hm:"ُوا",hi:"َتْ",hmaf:"َتَا",hn:"ْنَ",a:"ْتَ",atma:"ْتُمَا",atm:"ْتُمْ",ai:"ْتِ",atmaf:"ْتُمَا",atn:"ْتُنَّ",ana:"ْتُ",nhn:"ْنَا"};
const PRE = {h:"يَ",hma:"يَ",hm:"يَ",hi:"تَ",hmaf:"تَ",hn:"يَ",a:"تَ",atma:"تَ",atm:"تَ",ai:"تَ",atmaf:"تَ",atn:"تَ",ana:"أَ",nhn:"نَ"};
const RAF = {h:"ُ",hma:"َانِ",hm:"ُونَ",hi:"ُ",hmaf:"َانِ",hn:"ْنَ",a:"ُ",atma:"َانِ",atm:"ُونَ",ai:"ِينَ",atmaf:"َانِ",atn:"ْنَ",ana:"ُ",nhn:"ُ"};
const NASB = {h:"َ",hma:"َا",hm:"ُوا",hi:"َ",hmaf:"َا",hn:"ْنَ",a:"َ",atma:"َا",atm:"ُوا",ai:"ِي",atmaf:"َا",atn:"ْنَ",ana:"َ",nhn:"َ"};
const JAZM = Object.assign({}, NASB, {h:"ْ",hi:"ْ",a:"ْ",ana:"ْ",nhn:"ْ"});
const SECOND = ["a","atma","atm","ai","atmaf","atn"];
const TENSES = [
  {k:"past", t:"Past", ar:"الْمَاضِي", d:"He wrote, I wrote…"},
  {k:"pres", t:"Present", ar:"الْمُضَارِعُ", d:"He writes, I write…"},
  {k:"amr", t:"Command", ar:"الْأَمْرُ", d:"Write! (only for “you”)"},
  {k:"nahy", t:"Don’t!", ar:"النَّهْيُ", d:"لَا + verb with sukun"},
  {k:"lan", t:"Will never", ar:"لَنْ", d:"لَنْ makes the verb mansoob"},
  {k:"lam", t:"Did not", ar:"لَمْ", d:"لَمْ makes the verb majzoom"}
];
function conj(v, tense, p){
  const [r,pv,prv]=v, F=r[0], A=r[1], Lr=r[2];
  const stem = F+"ْ"+A+prv+Lr;
  if(tense==="past") return F+"َ"+A+pv+Lr+PAST[p];
  if(tense==="pres") return PRE[p]+stem+RAF[p];
  if(tense==="lan") return "لَنْ "+PRE[p]+stem+NASB[p];
  if(tense==="lam") return "لَمْ "+PRE[p]+stem+JAZM[p];
  if(!SECOND.includes(p)) return null;
  if(tense==="nahy") return "لَا "+PRE[p]+stem+JAZM[p];
  if(tense==="amr") return (prv==="ُ"?"اُ":"اِ")+stem+JAZM[p];
}
VIEWS.verbs = (m) => {
  let vi=0, ti=0;
  m.innerHTML = `<div class="view k-b2">
    <section class="lhead"><div class="ar say" data-say="تَصْرِيفُ الْأَفْعَالِ">تَصْرِيفُ الْأَفْعَالِ</div><h1>Verb Machine</h1>
    <p class="goal">Pick a verb and a time. The machine shows every person. Tap a row to hear it.</p></section>
    <div class="row"><label for="vsel"><b>Verb</b></label><select id="vsel">${VERBS.map((v,i)=>`<option value="${i}">${conj(v,"past","h")} · ${esc(v[3])}</option>`).join("")}</select></div>
    <div class="tabs" id="vt">${TENSES.map((t,i)=>`<button data-i="${i}">${esc(t.t)}</button>`).join("")}</div>
    <p class="note" id="vd"></p>
    <div class="scroll"><table class="vtable" id="vtab"></table></div>
    <p class="muted">${fmt("These are “sound” verbs. Verbs with shy letters (like {{قَالَ}} and {{دَعَا}}) change more: see Book 2, steps 15 and 16, and Grammar → Verbs with shy letters.")}</p>
  </div>`;
  const draw = () => {
    const v=VERBS[vi], T=TENSES[ti];
    $$("#vt button",m).forEach(b=>b.classList.toggle("on",+b.dataset.i===ti));
    $("#vd",m).innerHTML = `<span class="ar">${esc(T.ar)}</span> · ${esc(T.d)} · <b>${esc(v[3])}</b>${S.set.bn?` <span class="bn muted">(${esc(v[4])})</span>`:""}`;
    $("#vtab",m).innerHTML = PERSONS.map((p,i)=>{ const f=conj(v,T.k,p[3]); if(!f) return "";
      const gap = (i%3===0 && i>0) ? '<tr class="gap"><td colspan="3"></td></tr>' : "";
      return gap+`<tr data-say="${esc(p[0]+" "+f)}"><td><small>${esc(p[1])}${S.set.bn?` · <span class="bn">${esc(p[2])}</span>`:""}</small></td><td><span class="ar pr">${p[0]}</span></td><td><span class="ar">${f}</span></td></tr>`; }).join("");
  };
  $("#vsel",m).onchange = e => { vi=+e.target.value; draw(); };
  $("#vt",m).onclick = e => { const b=e.target.closest("button"); if(!b) return; ti=+b.dataset.i; draw(); };
  draw();
};

/* ---------- GRAMMAR BOOK ---------- */
const GB = window.GBOOK || [];
S.gdone = store.get("gdone", {});
const LVL = {1:["Book 1 level","k-b1","Nouns, sentences, pronouns, idaafa, numbers, the past verb"],2:["Book 2 level","k-b2","Present verb, commands, moods, inna, kaana, weak verbs"],3:["Book 3 level","k-b3","Verb forms, derived nouns, passive, exception, conditions"]};
VIEWS.grammar = (m) => {
  const done = GB.filter(c=>S.gdone[c.id]).length;
  m.innerHTML = `<div class="view">
    <section class="lhead k-b2"><div class="ar say" data-say="الْقَوَاعِدُ">الْقَوَاعِدُ</div><h1>Grammar book</h1>
      <p class="goal">${GB.length} chapters that explain every rule in the Madinah books in detail: each family of words together, every member with its own rules, sentence-by-sentence breakdowns, Qur’an examples, common mistakes and a check at the end. ${done} of ${GB.length} chapters checked.</p></section>
    <section class="k-b3"><div class="section-head"><span class="chip">Word families</span><h2>Sisters and families, each in one place</h2></div>
      <p class="muted">Arabic grammar groups words that work the same way into “families” (أَخَوَات, sisters). Start here to see a whole family together.</p>
      <div class="fams">${GB.filter(c=>c.fam).map(c=>`<a class="famchip" href="#gram-${c.id}"><span class="ar">${esc(c.ar.split("(")[0].trim())}</span><span>${esc(c.t)}</span></a>`).join("")}</div></section>
    ${[1,2,3].map(n=>`<section class="${LVL[n][1]}"><div class="section-head"><span class="chip">${LVL[n][0]}</span><h2>${esc(LVL[n][2])}</h2></div>
      <div class="chapters">${GB.filter(c=>c.lvl===n).map((c,i)=>`<a class="tile chap" href="#gram-${c.id}"><span class="cn">${toAr(GB.indexOf(c)+1)}</span><span class="ct"><b>${esc(c.t)}</b><span class="ar">${esc(c.ar)}</span><small>${esc(c.sum)}</small></span>${S.gdone[c.id]?'<span class="ok" aria-label="checked">✓</span>':""}</a>`).join("")}</div></section>`).join("")}
    <section><div class="section-head"><h2>Quick tables</h2><span class="ar">جَدَاوِلُ</span></div>
    <p class="muted">The most-used tables on one page for quick look-up.</p>
    ${GRAMMAR.map(g=>`<details class="g"><summary><span>${esc(g.t)}</span><span class="ar">${esc(g.ar)}</span></summary><div class="gtable scroll">${fmt(g.html)}</div></details>`).join("")}</section>
  </div>`;
};
VIEWS.gram = (m, id) => {
  const c = GB.find(x=>x.id===id); if(!c){ location.hash="#grammar"; return; }
  const i = GB.indexOf(c), prev=GB[i-1], next=GB[i+1];
  m.innerHTML = `<div class="view ${LVL[c.lvl][1]}">
    <section class="lhead"><a class="back" href="#grammar">← Grammar book · chapter ${i+1} of ${GB.length} · ${LVL[c.lvl][0]}</a>
      <div class="ar say" data-say="${esc(c.ar)}">${esc(c.ar)}</div><h1>${esc(c.t)}</h1><p class="goal">${esc(c.sum)}</p></section>
    <nav class="tile card toc" aria-label="In this chapter"><b>In this chapter</b><ol id="toc"></ol></nav>
    <article class="tile card rule gtable gbody" id="gbody">${fmt(c.body)}</article>
    <h2>Examples</h2>
    <div class="examples">${c.ex.map(e=>`<div class="ex">${playBtn(e[0])}<span class="ar say" data-say="${esc(e[0])}">${esc(e[0])}</span><span class="en">${esc(e[1])}</span></div>`).join("")}</div>
    ${c.warn?`<p class="note warn"><b>Watch out:</b> ${fmt(c.warn)}</p>`:""}
    <section id="gq"><div class="row"><button class="btn" id="gcheck">Check yourself (${c.qs.length} questions)</button></div></section>
    <div class="row">${prev?`<a class="btn ghost" href="#gram-${prev.id}">← ${esc(prev.t)}</a>`:""}${next?`<a class="btn warm" href="#gram-${next.id}">${esc(next.t)} →</a>`:""}</div>
  </div>`;
  AUD.prefetch([c.ar, ...c.ex.map(e=>e[0])]);
  const heads = $$("#gbody h3", m);
  const labels = heads.map((h,k) => {
    h.innerHTML = h.innerHTML.replace(/^\s*[\d–-]+\.\s*/, "");   // drop hand-written "1." numbers
    const label = h.textContent.trim();
    h.id = "sec"+k; h.insertAdjacentHTML("afterbegin", `<span class="secn">${k+1}</span>`);
    return label;
  });
  $("#toc",m).innerHTML = labels.map((t,k)=>`<li><button data-sec="${k}">${esc(t)}</button></li>`).join("") + `<li><button data-sec="ex">Examples</button></li><li><button data-sec="quiz">Check yourself</button></li>`;
  $("#toc",m).onclick = e => { const b=e.target.closest("[data-sec]"); if(!b) return;
    const t = b.dataset.sec==="ex" ? $(".examples",m) : b.dataset.sec==="quiz" ? $("#gq",m) : $("#sec"+b.dataset.sec,m);
    t && t.scrollIntoView({behavior:"smooth", block:"start"}); };
  $("#gcheck",m).onclick = () => {
    const qs = c.qs.map(q=>({kind:"mc", ...q, order:shuffle(q.o.map((t,k)=>k))}));
    runQuiz($("#gq",m), qs, res => {
      if(res.score>=0.6){ S.gdone[c.id]=1; store.set("gdone",S.gdone); touchStreak(); confetti(res.score===1); }
      $("#gq",m).innerHTML = `<div class="tile done"><div class="big-stars">${starStr(res.score>=.99?3:res.score>=.6?2:1)}</div><h2>${res.right} of ${res.total} right</h2>
        <div class="row" style="justify-content:center"><button class="btn ghost" id="again">Try again</button>${next?`<a class="btn warm" href="#gram-${next.id}">Next chapter →</a>`:""}</div></div>`;
      $("#again",m).onclick = () => VIEWS.gram(m,id);
    });
  };
};

/* ---------- QUR'AN CORE WORDS ---------- */
const QC = (window.QCORE||[]).map((r,i) => ({ar:r[0], en:r[1], bn:r[2], root:r[3], n:r[4], kind:r[5], cum:r[6], vk:r[7], verse:r[8], wi:r[9], tr:r[10], rank:i+1}));
const QC_TOTAL = window.QCORE_TOTAL || 1;
const QSET = 20, QSETS = Math.ceil(QC.length/QSET);
S.qdone = store.get("qdone", {});
const KIND = {N:"noun", V:"verb", P:"small word", PN:"name"};
const surahRef = vk => { const [s,v]=vk.split(":"); return `${(window.SURAHS||[])[s-1]||"Surah "+s} ${s}:${v}`; };
const qsetWords = k => QC.slice(k*QSET, (k+1)*QSET);
function qCoverage(){
  let n=0; Object.keys(S.qdone).forEach(k=>qsetWords(+k).forEach(w=>n+=w.n));
  return Math.round(1000*n/QC_TOTAL)/10;
}
function verseHTML(w){
  return w.verse.split(" ").map((x,i)=> i===w.wi ? `<mark>${esc(x)}</mark>` : esc(x)).join(" ");
}
VIEWS.quran = (m) => {
  const cov = qCoverage(), done = Object.keys(S.qdone).length;
  const next = [...Array(QSETS).keys()].find(k=>!S.qdone[k]);
  const marks = [[100,"top 100"],[300,"top 300"],[500,"top 500"]].map(([n,l])=>({l, pct:QC[n-1].cum}));
  m.innerHTML = `<div class="view k-b1">
    <section class="lhead"><div class="ar say" data-say="كَلِمَاتُ الْقُرْآنِ">كَلِمَاتُ الْقُرْآنِ</div><h1>Qur’an core words</h1>
      <p class="goal">A small number of words make up most of the Qur’an. Learn the 700 most common words, 20 at a time, and you will recognise about 85 out of every 100 words you read in the Qur’an.</p></section>
    <section class="tile card qmeter">
      <div class="row" style="justify-content:space-between"><h2>You recognise about <span class="big">${cov}%</span> of the words</h2><span class="muted">${done} of ${QSETS} sets finished</span></div>
      <div class="qbar" role="img" aria-label="${cov}% of the words of the Qur’an"><i style="width:${cov/QC[QC.length-1].cum*100}%"></i>
        ${marks.map(x=>`<span class="qmark" style="left:${x.pct/QC[QC.length-1].cum*100}%"><b>${x.pct}%</b><small>${x.l}</small></span>`).join("")}</div>
      <p class="muted">How it is counted: every word of the Qur’an (77,429 in all) is traced back to its dictionary form, using the Quranic Arabic Corpus. The top 100 forms already make up ${QC[99].cum}% of the text.</p>
      ${next!==undefined?`<div class="row"><a class="btn warm" href="#qset-${next+1}">${done?"Continue":"Start"} with set ${next+1} →</a></div>`:`<p class="note">Mabrook! You finished all 700 words. Keep them fresh in the Review box.</p>`}
    </section>
    <div class="qsets">${[...Array(QSETS).keys()].map(k=>{ const ws=qsetWords(k), a=ws[0], z=ws[ws.length-1], st=S.qdone[k]||0;
      return `<a class="tile qset ${st?"done":""}" href="#qset-${k+1}"><span class="cn">${toAr(k+1)}</span><span class="ct"><b>Set ${k+1}</b><small>words ${a.rank}–${z.rank} · reach ${z.cum}%</small><span class="ar">${ws.slice(0,3).map(w=>esc(w.ar.split(" ")[0])).join(" · ")}</span></span>${st?`<span class="stars">${starStr(st)}</span>`:""}</a>`; }).join("")}</div>
    <p class="muted">Sources: word counts from the Quranic Arabic Corpus (corpus.quran.com); word meanings from Quran.com word by word; verse translations: Sahih International.</p>
  </div>`;
};
VIEWS.qset = (m, arg) => {
  const k = (+arg||1) - 1; if(k<0 || k>=QSETS){ location.hash="#quran"; return; }
  const ws = qsetWords(k), a=ws[0], z=ws[ws.length-1];
  const gain = Math.round((z.cum - (k? QC[k*QSET-1].cum : 0))*10)/10;
  m.innerHTML = `<div class="view k-b1">
    <section class="lhead"><a class="back" href="#quran">← Qur’an core words · set ${k+1} of ${QSETS}</a>
      <div class="ar">${ws.slice(0,4).map(w=>esc(w.ar.split(" ")[0])).join(" · ")}</div>
      <h1>Words ${a.rank}–${z.rank}</h1>
      <p class="goal">${k?`These 20 words add ${gain}% of the Qur’an. After this set you know the words that make up ${z.cum}% of it.`:`These 20 words alone make up ${z.cum}% of all the words in the Qur’an!`}</p></section>
    <div class="row"><button class="btn small" id="qplay">${ICON.play} Play all</button><button class="btn small warm" id="qprac">Practise this set</button><button class="btn small ghost" id="qadd">Add to my review box</button></div>
    <div id="qquiz"></div>
    <div class="qlist">${ws.map(w=>`<article class="tile qword">
      <div class="qhead"><span class="qrank">#${w.rank}</span>
        <button class="wsay" data-say="${esc(w.ar)}"><span class="ar">${esc(w.ar)}</span></button>
        <div class="qmean"><b>${esc(w.en)}</b>${S.set.bn&&w.bn?`<span class="bn">${esc(w.bn)}</span>`:""}
        <small class="muted">${KIND[w.kind]||""}${w.root?` · root <bdi class="ar">${esc(w.root)}</bdi>`:""} · ${w.n.toLocaleString()}× in the Qur’an</small></div></div>
      <blockquote class="qverse"><p class="ar say" data-ayah="${w.vk}" title="Tap to hear the recitation">${verseHTML(w)}</p><p>${esc(w.tr)}</p>
        <div class="row qvfoot"><cite>${esc(surahRef(w.vk))}</cite><button class="btn small ghost" data-ayah="${w.vk}">${ICON.play} Listen (Mishary Alafasy)</button></div></blockquote>
    </article>`).join("")}</div>
    <div class="row">${k?`<a class="btn ghost" href="#qset-${k}">← Set ${k}</a>`:""}${k+1<QSETS?`<a class="btn warm" href="#qset-${k+2}">Set ${k+2} →</a>`:""}</div>
  </div>`;
  $("#qplay",m).onclick = () => Speech.queue(ws.map(w=>w.ar));
  $("#qadd",m).onclick = () => { const n=boxAdd(ws.map(w=>({ar:w.ar,en:w.en,bn:w.bn,meta:`Qur’an word #${w.rank}`}))); toast(n?`Added ${n} words to your review box.`:"These words are already in your box."); };
  $("#qprac",m).onclick = () => {
    const pool = ws.map(w=>[w.ar, w.en, w.bn, ""]);
    const vq = shuffle(ws).slice(0,4).map(w => {
      const wrong = shuffle(ws.filter(x=>x.en!==w.en)).slice(0,2).map(x=>x.en);
      return {kind:"mc", q:`<span class="qverse-q ar">${verseHTML(w)}</span><br>What does the marked word mean here?`, o:[w.en, ...wrong], a:0, x:`${w.ar}: ${w.en} (${surahRef(w.vk)})`, order:shuffle([0,1,2])};
    });
    const qs = shuffle([...vocabQuiz(pool, 8), ...vq]);
    const box = $("#qquiz",m); box.scrollIntoView({behavior:"smooth", block:"start"});
    runQuiz(box, qs, res => {
      const st = res.score>=0.9?3:res.score>=0.7?2:1;
      if(st > (S.qdone[k]||0)){ S.qdone[k]=st; store.set("qdone", S.qdone); }
      touchStreak(); confetti(st===3);
      box.innerHTML = `<div class="tile done"><div class="big-stars">${starStr(st)}</div><h2>${res.right} of ${res.total} right</h2>
        <p class="muted">You now recognise about ${qCoverage()}% of the words of the Qur’an.</p>
        <div class="row" style="justify-content:center"><button class="btn ghost" id="qagain">Practise again</button>${k+1<QSETS?`<a class="btn warm" href="#qset-${k+2}">Next set →</a>`:""}</div></div>`;
      $("#qagain",m).onclick = () => $("#qprac",m).click();
    });
  };
};

/* ---------- WORD BANK ---------- */
const stripAr = s => String(s).replace(/[ً-ْٰـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه");
const COURSE = LESSONS.flatMap(l => l.words.map(w => ({ar:w[0], en:w[1], bn:w[2], em:w[3], meta:`${BOOKS[l.book-1].name}, step ${l.num}`, grp:l.key})));
const QW = (window.QWORDS||[]).map((r,i) => ({ar:r[0], en:r[1], bn:r[2], root:r[3], n:r[4], meta:`${r[4]}× in the Qur’an`, rank:i+1, kind:r[5]}));
const EW = (window.EWORDS||[]).map(r => ({ar:r[0], en:r[1], bn:r[2], pl:r[5], meta:r[5]?`plural ${r[5]}`:"", topic:r[3], pos:r[4]}));
const KW = (window.KWORDS||[]).map(r => ({ar:r[0], en:r[1], bn:"", topic:r[2], em:r[3], pl:r[4]}));
const HW = (window.HWORDS||[]).map((r,i) => ({ar:r[0], en:r[1], bn:r[2], topic:r[3], hn:(window.HCOUNTS||[])[i]||0, order:i}));
const HD = (window.HADITHS||[]).map(r => ({ar:r[0], en:r[1], bn:r[2], meta:r[3], long:true}));
const WSETS = {
  picture:{name:"Picture words", list:KW, blurb:"The first everyday words a child needs, with pictures and plurals, sorted by topic: family, body, home, food, animals, school, nature and more."},
  quran:{name:"Qur’an words", list:QW, blurb:"Every word that appears at least twice in the Qur’an, most common first. To learn the most common 700 step by step, use the Qur’an tab."},
  hadith:{name:"Hadith words", list:HW, blurb:"Key words and phrases of the hadith books, with how often each appears in Sahih al-Bukhari, Sahih Muslim and Riyad as-Salihin (16,674 hadiths)."},
  sayings:{name:"Short hadiths", list:HD, blurb:"Famous short hadiths to read, hear and learn by heart, with their sources."},
  everyday:{name:"Everyday words", list:EW, blurb:"Common words of modern Arabic, chosen by how often they are used."},
  course:{name:"Course words", list:COURSE, blurb:"All the words from the lessons, with pictures."}
};
let WSTATE = {set:"picture", q:"", f:"all", shown:48};
VIEWS.words = (m) => {
  const total = QW.length+EW.length+COURSE.length+HW.length+KW.length;
  m.innerHTML = `<div class="view">
    <section class="lhead k-start"><div class="ar say" data-say="الْمُفْرَدَاتُ">الْمُفْرَدَاتُ</div><h1>Word bank</h1>
      <p class="goal">${total.toLocaleString()} words to read, each with its meaning. Tap a word to hear it, add words to your review box, or practise a set.</p></section>
    <div class="tabs" id="wtabs">${Object.entries(WSETS).map(([k,v])=>`<button data-k="${k}">${esc(v.name)} (${v.list.length.toLocaleString()})</button>`).join("")}</div>
    <p class="muted" id="wblurb"></p>
    <div class="row wctl">
      <input type="search" id="wsearch" placeholder="Search Arabic, English or বাংলা" aria-label="Search words" value="${esc(WSTATE.q)}">
      <select id="wfilter" aria-label="Filter"></select>
    </div>
    <div class="row"><span class="muted" id="wcount"></span>
      <button class="btn small" id="wplay">${ICON.play} Play these</button>
      <button class="btn small warm" id="wprac">Practise these</button>
      <button class="btn small ghost" id="wadd">Add these to my review box</button></div>
    <div id="wquiz"></div>
    <div class="wgrid" id="wgrid"></div>
    <div class="row" style="justify-content:center"><button class="btn ghost" id="wmore">Show more</button></div>
  </div>`;
  const filters = () => {
    if(WSTATE.set==="quran") return [["all","All, most common first"],["t100","Top 100"],["t500","Top 500"],["t1000","Top 1000"],["rest","Beyond 1000"],["N","Nouns and adjectives"],["V","Verbs"],["P","Small words (particles, pronouns)"],["PN","Names"]];
    if(WSTATE.set==="picture"){ const t=[...new Set(KW.map(w=>w.topic))]; return [["all","All topics"], ...t.map(x=>["topic:"+x,x])]; }
    if(WSTATE.set==="hadith"){ const t=[...new Set(HW.map(w=>w.topic))]; return [["all","All, by topic"],["common","Most common first"], ...t.map(x=>["topic:"+x,x])]; }
    if(WSTATE.set==="sayings") return [["all","All"]];
    if(WSTATE.set==="everyday"){ const t=[...new Set(EW.map(w=>w.topic))]; return [["all","All topics"],["pos:n","Naming words (nouns)"],["pos:a","Describing words"],["pos:v","Doing words (verbs)"], ...t.filter(x=>!/words/.test(x)).map(x=>["topic:"+x,x])]; }
    return [["all","All books"],["b1","Book 1"],["b2","Book 2"],["b3","Book 3"]];
  };
  const current = () => {
    let L = WSETS[WSTATE.set].list, f=WSTATE.f;
    if(WSTATE.set==="quran"){
      if(f==="t100") L=L.filter(w=>w.rank<=100); else if(f==="t500") L=L.filter(w=>w.rank<=500); else if(f==="t1000") L=L.filter(w=>w.rank<=1000);
      else if(f==="rest") L=L.filter(w=>w.rank>1000); else if(f!=="all") L=L.filter(w=>w.kind===f);
    } else if(WSTATE.set==="picture"){
      if(f.startsWith("topic:")) L=L.filter(w=>w.topic===f.slice(6));
    } else if(WSTATE.set==="hadith"){
      if(f==="common") L=[...L].sort((a,b)=>b.hn-a.hn); else if(f.startsWith("topic:")) L=L.filter(w=>w.topic===f.slice(6));
    } else if(WSTATE.set==="sayings"){
    } else if(WSTATE.set==="everyday"){
      if(f.startsWith("pos:")) L=L.filter(w=>w.pos===f.slice(4)); else if(f.startsWith("topic:")) L=L.filter(w=>w.topic===f.slice(6));
    } else if(f!=="all") L=L.filter(w=>w.grp===f);
    const q=WSTATE.q.trim().toLowerCase();
    if(q){ const qa=stripAr(q); L=L.filter(w => (AR.test(q) ? stripAr(w.ar).includes(qa) : (w.en.toLowerCase().includes(q) || w.bn.includes(q)))); }
    return L;
  };
  const card = w => { const inBox=!!S.srs[w.ar];
    return `<div class="tile wcard${w.long||w.ar.length>22?" long":""}"><button class="wsay" data-say="${esc(w.ar)}">${w.em?`<span class="em" aria-hidden="true">${w.em}</span>`:""}<span class="ar">${esc(w.ar)}</span></button>
      <span class="en">${esc(w.en)}</span>${S.set.bn&&w.bn?`<span class="bn">${esc(w.bn)}</span>`:""}${metaHTML(w)}
      <button class="wadd ${inBox?"in":""}" data-add="${esc(w.ar)}" aria-label="${inBox?"In your review box":"Add to review box"}" title="${inBox?"In your review box":"Add to review box"}">${inBox?"✓":"+"}</button></div>`; };
  const draw = () => {
    $$("#wtabs button",m).forEach(b=>b.classList.toggle("on",b.dataset.k===WSTATE.set));
    $("#wblurb",m).textContent = WSETS[WSTATE.set].blurb;
    const fs=filters(); if(!fs.some(f=>f[0]===WSTATE.f)) WSTATE.f="all";
    $("#wfilter",m).innerHTML = fs.map(f=>`<option value="${esc(f[0])}" ${f[0]===WSTATE.f?"selected":""}>${esc(f[1])}</option>`).join("");
    const L=current(), page=L.slice(0,WSTATE.shown);
    $("#wcount",m).textContent = L.length ? `Showing ${page.length.toLocaleString()} of ${L.length.toLocaleString()} words` : "No words match. Try another spelling or filter.";
    $("#wgrid",m).innerHTML = page.map(card).join("");
    $("#wmore",m).hidden = page.length>=L.length;
    AUD.prefetch(page.slice(0,6).map(w=>w.ar));
  };
  // words in the box are kept by their Arabic text; course words already map to lessons
  const addToBox = list => { let n=0; list.forEach(w=>{ if(!S.srs[w.ar]){ S.srs[w.ar]={box:0,due:today()}; n++; } EXTRA[w.ar]=w; }); save("srs"); saveExtra(); updateBadge(); return n; };
  $("#wtabs",m).onclick = e => { const b=e.target.closest("button"); if(!b) return; WSTATE={set:b.dataset.k,q:"",f:"all",shown:48}; $("#wsearch",m).value=""; $("#wquiz",m).innerHTML=""; draw(); };
  $("#wfilter",m).onchange = e => { WSTATE.f=e.target.value; WSTATE.shown=48; draw(); };
  let st; $("#wsearch",m).oninput = e => { clearTimeout(st); st=setTimeout(()=>{ WSTATE.q=e.target.value; WSTATE.shown=48; draw(); },200); };
  $("#wmore",m).onclick = () => { WSTATE.shown+=48; draw(); };
  $("#wgrid",m).addEventListener("click", e => { const a=e.target.closest("[data-add]"); if(!a) return;
    const w=current().find(x=>x.ar===a.dataset.add); if(w && addToBox([w])) toast("Added to your review box."); draw(); });
  $("#wplay",m).onclick = () => Speech.queue(current().slice(0,Math.min(WSTATE.shown,20)).map(w=>w.ar));
  $("#wadd",m).onclick = () => { const n=addToBox(current().slice(0,WSTATE.shown)); toast(n?`Added ${n} words to your review box.`:"These words are already in your box."); draw(); };
  $("#wprac",m).onclick = () => {
    const pool = current().slice(0, Math.max(WSTATE.shown, 12)).map(w=>[w.ar, w.en, w.bn, w.em||""]);
    if(pool.length<4){ toast("Pick a bigger set to practise."); return; }
    const box=$("#wquiz",m); box.scrollIntoView({behavior:"smooth",block:"start"});
    runQuiz(box, vocabQuiz(pool,10), res => { touchStreak(); confetti(res.score>=.9);
      box.innerHTML=`<div class="tile done"><div class="big-stars">${starStr(res.score>=.9?3:res.score>=.7?2:1)}</div><h2>${res.right} of ${res.total} right</h2><div class="row" style="justify-content:center"><button class="btn warm" id="wagain">Practise again</button><button class="btn ghost" id="wclose">Close</button></div></div>`;
      $("#wagain",m).onclick=()=>$("#wprac",m).click(); $("#wclose",m).onclick=()=>box.innerHTML=""; });
  };
  draw();
};
function metaHTML(w){
  if(w.hn!==undefined) return `<small class="meta">${w.hn>=3?`about ${w.hn.toLocaleString()}× in the hadith books`:"hadith term"} · ${esc(w.topic)}</small>`;
  if(w.n) return `<small class="meta">#${w.rank} · ${w.n}× in the Qur’an${w.root?` · root <bdi class="ar">${esc(w.root)}</bdi>`:""}</small>`;
  if(w.pl) return `<small class="meta">plural <bdi class="ar">${esc(w.pl)}</bdi>${w.em!==undefined&&w.topic?` · ${esc(w.topic)}`:""}</small>`;
  if(w.em!==undefined && w.topic) return `<small class="meta">${esc(w.topic)}</small>`;
  return w.meta ? `<small class="meta">${esc(w.meta)}</small>` : "";
}
function vocabQuiz(pool, n){
  return shuffle(pool).slice(0,n).map((w,i) => {
    const kinds = w[3] ? ["pic","listen","meaning"] : ["listen","meaning","toAr"];
    const others = shuffle(pool.filter(x=>x[0]!==w[0] && x[1]!==w[1])).slice(0,3);
    return {kind:kinds[i%3], w, opts:shuffle([w, ...others])};
  });
}

/* ---------- ABOUT US ---------- */
VIEWS.about = (m) => {
  m.innerHTML = `<div class="view">
    <section class="lhead k-b2"><div class="ar say" data-say="مَنْ نَحْنُ">مَنْ نَحْنُ</div><h1>About us</h1>
      <p class="goal">Why this website exists, and who made it.</p></section>
    <div class="tile card prose about">
      <h2>Assalamu alaikum, I’m Mehedi 👋</h2>
      <p>I made <b>Madinah Arabic Path</b> because learning Arabic should not feel hard or boring. Many of us want to understand the Qur’an, but big grammar books and long word lists make people give up.</p>
      <p>So I built an <b>easier way to learn Arabic</b>: small steps, pictures, sounds, games and stars, the way a child learns. It follows the famous Madinah books (<i>Durus al-Lughah al-‘Arabiyyah</i> by Dr. V. Abdur Rahim), so every step leads to real understanding.</p>
      <h3>What makes it easy</h3>
      <ul class="about-list">
        <li><span>👂</span><b>Hear it first.</b> Tap any Arabic word to hear it, then say it out loud.</li>
        <li><span>🖼️</span><b>See it.</b> Words come with pictures, so you remember the meaning, not just a translation.</li>
        <li><span>🪜</span><b>One small step at a time.</b> Each lesson teaches one idea and repeats what you learned before.</li>
        <li><span>🎮</span><b>Play to practise.</b> Quizzes, games and stars make practice fun.</li>
        <li><span>🔁</span><b>Never forget.</b> The Review box brings each word back just before you would forget it.</li>
        <li><span>📖</span><b>Learn the Qur’an’s words.</b> The 700 most common words cover 85% of the words you read in the Qur’an.</li>
      </ul>
      <h3>Free for everyone</h3>
      <p>This website is free, with no sign-up. Share it with your family and friends, so that more people can learn the language of the Qur’an, in sha Allah.</p>
      <p class="sharebox"><span>Share this link:</span> <code id="siteLink">https://mehedixt.github.io/Learn-arabic/</code> <button class="btn small" id="copyLink">Copy link</button></p>
      <p>Found a mistake, or have an idea? Tell me on <a href="https://github.com/MehediXT/Learn-arabic/issues" target="_blank" rel="noopener">GitHub</a>.</p>
      <p class="dua ar say" data-say="رَبِّ زِدْنِي عِلْمًا">رَبِّ زِدْنِي عِلْمًا</p>
      <p class="muted" style="text-align:center">“My Lord, increase me in knowledge.” (Ta-Ha 20:114)</p>
      <details class="g credits"><summary><span>Thanks and sources</span></summary><div class="gtable">
      <ul class="sources"><li>Madinah Arabic Books 1–3 and their keys and workbooks</li><li>LQ Toronto handouts for Madina Books 1, 2 and 3</li><li>Madina Grammar Notes 1 and 2, ARIC class notes (AbdurRahman.org)</li><li>Sharh Madeenah (Husayn Aal ‘Ali)</li><li>Vocabulary of Madinah Arabic 1–2–3, Madina Books Glossary</li>
      <li>Qur’an words: Quranic Arabic Corpus (corpus.quran.com), meanings from Quran.com word by word, verse translations: Sahih International</li>
      <li>Everyday words: Wiktionary (via kaikki.org), ranked with the FrequencyWords Arabic list and checked by hand</li>
      <li>Hadith words: counted in Sahih al-Bukhari, Sahih Muslim, Riyad as-Salihin and al-Nawawi’s Forty</li>
      <li>Audio: words and sentences recorded with the male neural voice “Hamed” (Microsoft, ar-SA); Qur’an verses play the recitation of Sheikh Mishary Alafasy (everyayah.com)</li></ul></div></details>
    </div>
    <div class="tile card set">
      <h2>Settings</h2>
      ${voiceNote()}
      <div class="row"><button class="btn small" data-say="بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ">${ICON.play} Test the voice</button></div>
      <label for="rate">Voice speed <input type="range" id="rate" min="0.5" max="1.1" step="0.05" value="${S.set.rate}"> <span id="rateV">${S.set.rate<0.75?"slow":S.set.rate<0.95?"normal":"fast"}</span></label>
      <label for="bn"><input type="checkbox" id="bn" ${S.set.bn?"checked":""}> Show Bangla meanings (বাংলা অর্থ)</label>
      <label for="snd"><input type="checkbox" id="snd" ${S.set.sound?"checked":""}> Play sound effects</label>
      <p class="muted">Progress is saved in this browser on this device.</p>
      <div class="row" id="resetRow"><button class="btn ghost small" id="reset">Reset all progress</button></div>
    </div>
  </div>`;
  const cp = $("#copyLink",m);
  if(cp) cp.onclick = () => { const t = $("#siteLink",m).textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(()=>toast("Link copied. Paste it to share!"), ()=>{ const r=document.createRange(); r.selectNodeContents($("#siteLink",m)); const sel=getSelection(); sel.removeAllRanges(); sel.addRange(r); toast("Press Ctrl+C to copy the link."); }); };
  $("#rate",m).oninput = e => { S.set.rate=+e.target.value; save("set"); $("#rateV",m).textContent = S.set.rate<0.75?"slow":S.set.rate<0.95?"normal":"fast"; };
  $("#bn",m).onchange = e => { S.set.bn=e.target.checked; save("set"); };
  $("#snd",m).onchange = e => { S.set.sound=e.target.checked; save("set"); };
  $("#reset",m).onclick = () => {
    $("#resetRow",m).innerHTML = `<span><b>Delete all stars, traced letters and review words?</b></span><button class="btn small" style="background:var(--bad)" id="yesReset">Yes, reset</button><button class="btn ghost small" id="noReset">Keep my progress</button>`;
    $("#noReset",m).onclick = () => route();
    $("#yesReset",m).onclick = () => { ["stars","start","letters","srs"].forEach(k=>{ S[k]={}; save(k); }); Object.keys(EXTRA).forEach(k=>delete EXTRA[k]); saveExtra(); S.gdone={}; store.set("gdone",{}); S.qdone={}; store.set("qdone",{}); S.streak={last:null,count:0}; save("streak"); toast("Progress reset."); route(); };
  };
};

/* ---------- global events ---------- */
document.addEventListener("click", e => {
  const ay = e.target.closest("[data-ayah]");
  if(ay){ const blk = ay.closest(".qverse"); Ayah.play(ay.dataset.ayah, blk ? blk.querySelector("p.ar") : ay); return; }
  const s = e.target.closest("[data-say]");
  if(s){ const tgt = s.classList.contains("say") ? s : (s.querySelector(".ar")||s); Speech.say(s.dataset.say, tgt); }
});
addEventListener("hashchange", route);

/* ---------- boot ---------- */
shell(); Speech.init(); route(); startBackground(); tiltSetup();
})();
