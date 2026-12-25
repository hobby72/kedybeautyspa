<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Services - Kedy Beauty</title>
<meta name="theme-color" content="#050505">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<link rel="manifest" href="/manifest.json">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Poppins:wght@300;400;500;600&display=swap">
<style>
:root{--bg:#050505;--card:#111;--line:#232323;--text:#f5f5f5;--muted:#a6a6a6;--pink:#ff2a85;--purple:#b026ff;--grad:linear-gradient(135deg,var(--pink),var(--purple));--serif:'Playfair Display',serif;--sans:'Poppins',sans-serif}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
body{background:var(--bg);color:var(--text);font-family:var(--sans);line-height:1.6;padding-bottom:calc(92px + env(safe-area-inset-bottom))}
a{color:inherit;text-decoration:none}img{max-width:100%;display:block}
h1,h2,h3{font-family:var(--serif);line-height:1.2}h2{font-size:1.6rem;margin-bottom:16px}
.wrap{max-width:1080px;margin:0 auto;padding:0 18px}section{margin-top:40px}
header{position:sticky;top:0;z-index:20;background:rgba(5,5,5,.9);backdrop-filter:blur(12px);border-bottom:1px solid var(--line);padding-top:env(safe-area-inset-top)}
header .wrap{display:flex;align-items:center;justify-content:space-between;height:60px;gap:10px}
.logo{font-family:var(--serif);font-size:1.15rem}
.top{display:flex;gap:16px;align-items:center;font-size:.9rem}.top a.link{display:none;color:var(--muted)}.top a.on{color:var(--pink)}
.top .btn{display:none}
.logo{display:flex;align-items:center;gap:8px;white-space:nowrap}.logo img{width:34px;height:34px;border-radius:50%;object-fit:cover}.logo span{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.lang-btn{background:transparent;border:1px solid var(--pink);color:var(--pink);border-radius:50px;padding:6px 12px;font:600 .75rem var(--sans);cursor:pointer;white-space:nowrap}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:50px;padding:12px 22px;background:var(--grad);color:#fff;font:600 .9rem var(--sans);cursor:pointer}
.btn.ghost{background:transparent;border:1px solid var(--pink)}.btn.small{padding:8px 16px;font-size:.8rem}
.card{background:var(--card);border:1px solid var(--line);border-radius:20px;overflow:hidden}.pad{padding:18px}
.muted{color:var(--muted)}.price{color:var(--pink);font-weight:600}
.between{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:10px}
.grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}
.svc-card{cursor:pointer;display:flex;flex-direction:column;transition:transform .2s,border-color .2s}
.svc-card:hover{border-color:var(--pink);transform:translateY(-2px)}
.svc-card .pad{display:flex;flex-direction:column;flex:1}
.svc-card .more{color:var(--pink);font-size:.8rem;font-weight:600;margin-top:8px}
.img-placeholder{width:100%;aspect-ratio:4/3;background:linear-gradient(135deg,#1a1a22,#111118);display:grid;place-items:center;color:var(--muted);font-family:var(--serif);font-size:1.8rem}
nav.tabs{position:fixed;left:0;right:0;bottom:0;z-index:30;display:grid;grid-template-columns:repeat(5,1fr);align-items:end;background:rgba(12,12,12,.96);backdrop-filter:blur(14px);border-top:1px solid var(--line);padding:8px 4px calc(8px + env(safe-area-inset-bottom))}
nav.tabs a,nav.tabs button{display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:0;color:var(--muted);font:500 .68rem var(--sans);cursor:pointer}
nav.tabs svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
nav.tabs .on{color:var(--pink)}
nav.tabs .fab i{display:grid;place-items:center;width:58px;height:58px;margin-top:-30px;border-radius:50%;background:var(--grad);color:#fff;box-shadow:0 6px 22px rgba(255,42,133,.45)}
.overlay{position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.75);display:none;align-items:flex-end;justify-content:center}.overlay.open{display:flex}
.sheet{background:var(--card);border:1px solid var(--line);border-radius:26px 26px 0 0;width:100%;max-width:560px;max-height:92vh;overflow:auto;padding:0 0 calc(24px + env(safe-area-inset-bottom))}
.sheet-inner{padding:20px}
.sheet-hero{width:100%;height:220px;object-fit:cover;display:block}
.sheet-placeholder{width:100%;height:160px;background:linear-gradient(135deg,#1a1a22,#111118);display:grid;place-items:center;font-family:var(--serif);font-size:2.2rem;color:var(--muted)}
.sheet-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:18px 20px 0}
.sheet-head h2{margin:0;font-size:1.5rem}
.detail-desc{white-space:pre-line;color:var(--muted);margin-top:14px;font-size:.92rem;line-height:1.6}
.detail-actions{display:flex;gap:10px;margin-top:18px}.detail-actions .btn{flex:1}
label{display:block;font-size:.8rem;color:var(--muted);margin-top:12px}
input,select,textarea{width:100%;background:#0a0a0a;border:1px solid var(--line);border-radius:12px;color:var(--text);font:400 16px var(--sans);padding:11px 13px;margin-top:4px;color-scheme:dark}
.radios{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.radios label{margin:0;cursor:pointer}
.radios input{position:absolute;opacity:0;width:1px}
.radios span{display:block;border:1px solid var(--line);border-radius:50px;padding:7px 14px;color:var(--text)}
.radios input:checked+span{background:var(--grad);border-color:transparent}
@media(min-width:800px){body{padding-bottom:40px}nav.tabs{display:none}.top a.link{display:inline}.top .btn{display:inline-flex}.overlay{align-items:center}.sheet{border-radius:26px}.sheet-hero{height:260px}}
</style>
</head>
<body>
<header><div class="wrap"><a class="logo" href="/index.html"><img src="https://res.cloudinary.com/zurqqtid/image/upload/v1797954151/kedy-beauty-logo.png" alt="" width="34" height="34"><span>Kedy Beauty</span></a>
<div class="top">
<a class="link" href="/index.html" data-i18n="home">Home</a>
<a class="link on" href="/services.html" data-i18n="menu">Menu</a>
<a class="link" href="/gallery.html" data-i18n="gallery">Gallery</a>
<a class="link" href="/contact.html" data-i18n="contact">Contact</a>
<a class="link" href="/about.html" data-i18n="about">About</a>
<button class="lang-btn" id="langBtn">EN | አማ</button>
<button class="btn small" data-book data-i18n="bookNow">Book Now</button>
</div></div></header>

<main class="wrap">
<section><h1 data-i18n="ourServices">Our Services</h1></section>
<section class="grid" id="list" style="margin-top:18px"><p class="muted" data-i18n="loading">Loading...</p></section>
</main>

<nav class="tabs">
<a href="/index.html"><svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg><span data-i18n="home">Home</span></a>
<a class="on" href="/services.html"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span data-i18n="menu">Menu</span></a>
<button class="fab" type="button" data-book><i><svg viewBox="0 0 24 24"><path d="M5 5h14v15H5zM5 10h14M9 3v4M15 3v4"/></svg></i><span data-i18n="bookNow">Book</span></button>
<a href="/gallery.html"><svg viewBox="0 0 24 24"><path d="M4 4h16v16H4zM4 16l5-5 4 4 3-3 4 4"/></svg><span data-i18n="gallery">Gallery</span></a>
<a href="/contact.html"><svg viewBox="0 0 24 24"><path d="M6 3h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 014 5a2 2 0 012-2"/></svg><span data-i18n="contact">Contact</span></a>
</nav>

<div class="overlay" id="detail" role="dialog" aria-modal="true">
  <div class="sheet">
    <div class="sheet-head"><h2 id="d-name">Service</h2><button type="button" class="btn ghost small" id="closeDetail" data-i18n="close">Close</button></div>
    <div id="d-media"></div>
    <div class="sheet-inner">
      <p class="muted" id="d-cat"></p>
      <p class="price" id="d-price" style="font-size:1.2rem;margin-top:4px"></p>
      <p class="detail-desc" id="d-desc"></p>
      <div class="detail-actions"><button class="btn" id="d-book" data-i18n="bookService">Book this service</button></div>
    </div>
  </div>
</div>

<div class="overlay" id="sheet" role="dialog" aria-modal="true">
<form class="sheet" id="bookForm">
<div class="sheet-inner">
<div class="between" style="margin:0"><h2 style="margin:0" data-i18n="bookVisit">Book a visit</h2><button type="button" class="btn ghost small" id="closeSheet" data-i18n="close">Close</button></div>
<label><span data-i18n="service">Service</span><select name="service" required></select></label>
<label><span data-i18n="date">Date</span><input type="date" name="date" required></label>
<label><span data-i18n="name">Name</span><input name="name" required maxlength="80"></label>
<label data-i18n="preferredTime">Preferred time</label>
<div class="radios">
<label><input type="radio" name="time" value="Morning"><span data-i18n="morning">Morning</span></label>
<label><input type="radio" name="time" value="Afternoon"><span data-i18n="afternoon">Afternoon</span></label>
<label><input type="radio" name="time" value="Evening"><span data-i18n="evening">Evening</span></label>
<label><input type="radio" name="time" value="Flexible" checked><span data-i18n="flexible">Flexible</span></label>
</div>
<label><span data-i18n="notes">Notes</span><textarea name="notes" rows="3" maxlength="500"></textarea></label>
<button class="btn" style="width:100%;margin-top:16px" id="sendBtn" data-i18n="sendBooking">Send booking</button>
<p class="muted" id="bookMsg" role="status" style="margin-top:10px;font-size:.85rem"></p>
</div>
</form></div>

<script src="/i18n.js"></script>
<script>
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang=localStorage.getItem('kedyLang')||'en';
let dataPromise, services=[], currentDetail=null;

function t(key){return (window.KEDY_I18N[lang]&&window.KEDY_I18N[lang][key])||window.KEDY_I18N.en[key]||key}
// Forgives spacing, punctuation, brackets and Amharic letters that sound the same
const norm=v=>String(v||'').normalize('NFC').toLowerCase()
  .replace(/[\u1210-\u1216\u1280-\u1286]/g,c=>String.fromCharCode(0x1200+c.charCodeAt(0)%8))
  .replace(/[\u1220-\u1226]/g,c=>String.fromCharCode(0x1230+c.charCodeAt(0)%8))
  .replace(/[\u12D0-\u12D6]/g,c=>String.fromCharCode(0x12A0+c.charCodeAt(0)%8))
  .replace(/[\u1338-\u133E]/g,c=>String.fromCharCode(0x1340+c.charCodeAt(0)%8))
  .replace(/[^\p{L}\p{N}]/gu,'');
const parts=n=>{const m=String(n||'').match(/^([^(]*)\(([^)]*)\)/);return [n,m&&m[1],m&&m[2]].map(norm).filter(Boolean)};
function findEnglish(name){
  const list=Object.entries(window.KEDY_SERVICE_EN||{});
  for(const p of parts(name)){
    const hit=list.find(([k,v])=>norm(k)===p)||list.find(([k,v])=>parts(k).includes(p)||norm(v.name)===p);
    if(hit)return hit[1];
  }
  return {};
}
function translateService(s){
  if(lang==='am')return s;
  const en=findEnglish(s.name);
  return {...s,name:s.name_en||en.name||s.name,category:en.category||s.category,description:s.description_en||en.description||s.description};
}
function applyStatic(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n)});
  $('#langBtn').textContent=lang==='en'?'EN | አማ':'አማ | EN';
}
function getData(){
  if(!dataPromise)dataPromise=fetch('/api/data').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})
    .then(d=>({services:d.services||[],gallery:d.gallery||[]})).catch(e=>{dataPromise=null;throw e});
  return dataPromise;
}
function renderList(){
  $('#list').innerHTML=services.map((raw,i)=>{
    const s=translateService(raw);
    const media=s.image?'<img loading="lazy" src="'+esc(s.image)+'" alt="'+esc(s.name)+'">':'<div class="img-placeholder">'+esc((s.name||'K')[0])+'</div>';
    return '<article class="card svc-card" data-index="'+i+'">'+media+
      '<div class="pad"><h3>'+esc(s.name)+'</h3><p class="muted">'+esc(s.category||'')+'</p>'+
      '<div class="between"><span class="price">'+esc(s.price||'')+'</span></div>'+
      '<p class="more">'+t('tapDetails')+'</p></div></article>';
  }).join('')||'<p class="muted">'+t('noServices')+'</p>';
}
function openDetail(raw){
  const s=translateService(raw); currentDetail=raw;
  $('#d-name').textContent=s.name;
  $('#d-cat').textContent=s.category||'';
  $('#d-price').textContent=s.price||'';
  $('#d-desc').textContent=s.description||'';
  $('#d-media').innerHTML=s.image?'<img class="sheet-hero" src="'+esc(s.image)+'" alt="'+esc(s.name)+'">':'<div class="sheet-placeholder">'+esc((s.name||'K')[0])+'</div>';
  $('#d-book').onclick=()=>openSheet(translateService(raw).name);
  $('#detail').classList.add('open');
}
function closeDetail(){$('#detail').classList.remove('open')}

const sheet=$('#sheet'),form=$('#bookForm'),select=form.elements.service,msg=$('#bookMsg');
async function openSheet(service){
  closeDetail();
  sheet.classList.add('open');msg.textContent='';
  const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());
  form.elements.date.min=d.toISOString().slice(0,10);
  let names=[];
  try{names=(await getData()).services.map(s=>translateService(s).name)}catch(e){}
  const chosen=service||select.value;
  if(chosen&&!names.includes(chosen)&&chosen!==t('notSure'))names.unshift(chosen);
  select.innerHTML='<option value="">'+t('chooseService')+'</option>'+[...names,t('notSure')].map(n=>'<option>'+esc(n)+'</option>').join('');
  select.value=chosen||'';
}
const closeSheet=()=>sheet.classList.remove('open');

document.addEventListener('click',e=>{
  const card=e.target.closest('.svc-card');
  if(card){openDetail(services[Number(card.dataset.index)]);return}
  const b=e.target.closest('[data-book]');
  if(b){openSheet(b.dataset.book);return}
  if(e.target===sheet||e.target.id==='closeSheet')closeSheet();
  if(e.target===detail||e.target.id==='closeDetail')closeDetail();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSheet();closeDetail()}});

form.addEventListener('submit',async e=>{
  e.preventDefault();
  const body=Object.fromEntries(new FormData(form)),btn=$('#sendBtn');
  btn.disabled=true;msg.textContent=t('loading');
  const win=window.open('','_blank');
  try{
    const r=await fetch('/api/book',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    const out=await r.json();
    if(!r.ok||!out.ok)throw new Error();
    const text=['Booking request - Kedy Beauty','Service: '+body.service,'Date: '+body.date,'Time: '+body.time,'Name: '+body.name,'Notes: '+(body.notes||'-')].join('\n');
    const url='https://t.me/KedyBeautyAdmin?text='+encodeURIComponent(text);
    form.reset();
    msg.innerHTML=t('bookSaved')+' <a class="price" target="_blank" rel="noopener" href="'+esc(url)+'">'+t('openTelegram')+'</a>';
    if(win){win.opener=null;win.location.href=url}else location.href=url;
  }catch(err){
    if(win)win.close();
    msg.textContent=t('couldNotSend');
  }finally{btn.disabled=false}
});

$('#langBtn').addEventListener('click',()=>{
  lang=lang==='en'?'am':'en';
  localStorage.setItem('kedyLang',lang);
  applyStatic();
  renderList();
  if(currentDetail&&$('#detail').classList.contains('open'))openDetail(currentDetail);
});

if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js');
applyStatic();
getData().then(({services:list})=>{
  services=list;renderList();
}).catch(()=>{$('#list').innerHTML='<p class="muted">'+t('couldNotLoad')+'</p>'});
</script>
</body>
</html>
