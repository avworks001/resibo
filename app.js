{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=window.ResiboParse;
const COLS=[["parking","Parking / Toll fees","#3b6fd6"],["lodging","Lodging","#8a5cc7"],["breakfast","Breakfast","#e8a33a"],["lunch","Lunch","#e07a3f"],["snacks","Snacks","#d6608a"],["dinner","Dinner","#b8452e"],["fuel","Fuel","#2f9c9c"],["rfid","RFID / Easytrip","#3a9d4f"],["others","Others","#7a858f"]];
const KEYS=COLS.map(c=>c[0]);
const colOf=k=>COLS.find(c=>c[0]===k)||COLS[8];
const EMB=!!document.getElementById('state');
const KEY='resibo-v2';
const rid=()=>Math.random().toString(36).slice(2,10);
const p2=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const today=()=>ymd(new Date());
const parseD=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d||1)};
const peso=n=>'₱'+Number(n||0).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
const num=n=>n?Number(n).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}):'';
const shortD=s=>{const [y,m,d]=s.split('-');return m+'/'+d+'/'+y.slice(2)};
const dayLabel=s=>parseD(s).toLocaleDateString('en-PH',{weekday:'short',month:'short',day:'numeric'});

function blank(){return {v:2,expenses:[],settings:{company:'',name:'',position:'',logo:''},lastPurpose:''}}
function migrate(d){
 const o=blank();if(!d||!Array.isArray(d.expenses))return o;
 o.settings=Object.assign(o.settings,d.settings||{});if(!/^data:image\/(png|jpeg);base64,/.test(o.settings.logo||''))o.settings.logo='';o.lastPurpose=String(d.lastPurpose||'');
 const old={Dining:'lunch',Transport:'fuel'};
 o.expenses=d.expenses.filter(e=>e&&/^\d{4}-\d{2}-\d{2}$/.test(e.date)&&isFinite(+e.amount)).map(e=>({
  id:String(e.id||rid()),t:+e.t||0,date:e.date,amount:Math.round(+e.amount*100)/100,
  col:KEYS.includes(e.col)?e.col:(old[e.category]||'others'),
  purpose:String(e.purpose??e.merchant??''),merchant:String(e.merchant||''),note:String(e.note||''),img:/^(a|i):[A-Za-z0-9_-]+$/.test(e.img||'')?e.img:''}));
 return o;
}
let S;
if(EMB){try{S=migrate(JSON.parse($('#state').textContent))}catch(e){S=blank()}}
else{try{S=migrate(JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('resibo-v1')))}catch(e){S=blank()}}

let month=today().slice(0,7),half='month';
function range(){const [y,m]=month.split('-').map(Number);const dim=new Date(y,m,0).getDate();return [month+'-'+p2(half==='h2'?16:1),month+'-'+p2(half==='h1'?15:dim)]}
function periodLabel(){const [a,b]=range(),A=parseD(a),B=parseD(b);return A.toLocaleDateString('en-PH',{month:'long'})+' '+A.getDate()+'–'+B.getDate()+', '+B.getFullYear()}
const inRange=e=>{const [a,b]=range();return e.date>=a&&e.date<=b};

const SHELL=`
<header class="top"><div class="brand"><svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><path d="M6 3h16v22l-2.7-2-2.6 2-2.7-2-2.7 2-2.6-2L6 25z" fill="#ffd23f"/><path d="M10 9h8M10 13h8M10 17h5" stroke="#16202a" stroke-width="2" stroke-linecap="round"/></svg>Resibo<small>expense report</small></div></header>
<main>
<section>
 <div class="paper">
  <div class="mnav"><button class="ib" id="prev" aria-label="Previous month">‹</button><b id="mon"></b><button class="ib" id="next" aria-label="Next month">›</button></div>
  <div class="chips" role="group" aria-label="Period"><button data-h="month">Whole month</button><button data-h="h1">1–15</button><button data-h="h2">16–end</button></div>
  <div class="dash"></div>
  <div class="tot"><span>GRAND TOTAL</span><div class="mono" id="total"></div></div>
  <div class="sub"><span id="count"></span><span id="plabel"></span></div>
  <div class="dash"></div>
  <div class="two"><button class="btn" id="openrep">Expense report</button><button class="btn" id="opengal">Receipts</button></div>
 </div>
 <div class="acts">
  <label class="btn main" for="cam"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>Scan receipt</label>
  <label class="btn" for="gal">Upload photo</label>
  <button class="btn" id="manual">Add manually</button>
  <button class="btn main hide" id="install" style="background:var(--paper);color:var(--ink);border-color:var(--line)">Install app on this phone</button>
 </div>
 <input type="file" id="cam" accept="image/*" capture="environment" class="hide">
 <input type="file" id="gal" accept="image/*" class="hide">
 <p class="status" id="status"></p>
 <p class="note" id="where"></p>
</section>
<section style="display:grid;gap:22px">
 <div class="card"><h2>By column</h2><div id="cats"></div></div>
 <div class="card"><h2>Entries</h2><div id="list"></div></div>
 <div class="tools">
  <button class="linkb" id="setts">Report details</button>
  <button class="linkb" id="backup">Backup</button>
  <label class="linkb" for="restore">Restore</label>
  <input type="file" id="restore" accept=".json,application/json" class="hide">
 </div>
</section>
</main>
<footer>© 2026 AVWORKS · Developed by A.Verador</footer>

<div class="ov" id="ov"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sh"><h3 id="sh">New entry</h3>
 <div class="crop hide" id="crop"><p class="note cnote">Drag the yellow corners around the receipt.</p>
  <div class="cwrap" id="cwrap"><canvas id="ccv"></canvas><div class="cbox" id="cbox"><i data-c="nw"></i><i data-c="ne"></i><i data-c="sw"></i><i data-c="se"></i></div></div>
  <div class="sbtns"><button type="button" class="btn" id="crot">Rotate</button><button type="button" class="btn" id="cfull">Use whole photo</button></div>
  <div class="sbtns"><button type="button" class="btn" id="ccancel">Cancel</button><button type="button" class="btn main" id="cok">Crop</button></div></div>
 <div class="prev hide" id="pv"><button type="button" class="thumb" id="rview" aria-label="View receipt photo"><img id="pimg" alt="Receipt photo"></button><div style="flex:1"><div id="pmsg"></div><div class="bar2 hide" id="pbar"><i></i></div>
  <div class="rbtns"><label class="linkb" for="ratt">Replace photo</label><button type="button" class="linkb del" id="rdel">Remove photo</button></div></div></div>
 <label class="btn attach hide" for="ratt" id="attach"><svg width="18" height="18" viewBox="0 0 28 28" aria-hidden="true"><path d="M6 3h16v22l-2.7-2-2.6 2-2.7-2-2.7 2-2.6-2L6 25z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>Attach receipt photo</label>
 <input type="file" id="ratt" accept="image/*" class="hide">
 <form id="f">
  <div class="two"><div><label for="fd">Date</label><input id="fd" type="date" required></div>
  <div><label for="fa">Amount (₱)</label><input id="fa" type="number" inputmode="decimal" step="0.01" min="0" required></div></div>
  <label for="fp">Purpose / destination</label><input id="fp" list="plist" autocomplete="off" placeholder="e.g. PM service – Lemery Doctors Hospital"><datalist id="plist"></datalist>
  <label>Goes under</label><div class="colpick" id="fc" role="radiogroup"></div>
  <label for="fm">Store / details</label><input id="fm" autocomplete="off" placeholder="e.g. Petron Sto. Tomas">
  <details class="raw hide" id="raw"><summary>What the scanner read</summary><pre id="rawt"></pre></details>
  <div class="sbtns"><button type="button" class="btn" id="cancel">Cancel</button><button type="submit" class="btn main" id="save">Save</button></div>
  <div class="sbtns"><button type="button" class="btn del hide" id="delb">Delete this entry</button></div>
 </form></div></div>

<div class="ov" id="sov"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sth"><h3 id="sth">Report details</h3>
 <form id="sf"><label>Company logo</label><div class="logo-row"><div class="logo-prev" id="lgp"><span>No logo</span></div><div class="logo-btns"><label class="btn" for="lgf">Choose logo</label><button type="button" class="btn del hide" id="lgx">Remove</button></div></div><input type="file" id="lgf" accept="image/*" class="hide">
 <label for="sc">Company</label><input id="sc" autocomplete="organization">
 <label for="sn">Name</label><input id="sn" autocomplete="name"><label for="sp">Position</label><input id="sp" autocomplete="organization-title">
 <div class="sbtns"><button type="button" class="btn" id="scl">Cancel</button><button type="submit" class="btn main">Save</button></div></form></div></div>

<div class="ov full" id="rov"><div class="sheet rep" role="dialog" aria-modal="true" aria-labelledby="rh">
 <div class="rbar"><h3 id="rh">Expense report</h3><button class="ib" id="rclose" aria-label="Close">✕</button></div>
 <div id="rhead" class="rhead"></div>
 <div class="scroll"><table class="form" id="rtab"></table></div>
 <p class="note">Entries on the same date with the same purpose are combined into one row. The PDF is sized for 8.5×13 (long) paper, landscape — print at <b>Actual size / 100%</b>.</p>
 <div class="rcopts" id="rcopts"><label class="chk"><input type="checkbox" id="rinc" checked> Attach receipt photos to the PDF <span id="rcnt"></span></label>
 <label class="lay" for="rlay">Receipts per page</label>
 <div class="laysel" id="rlay" role="radiogroup" aria-label="Receipts per page"><button type="button" data-l="auto">Auto <small>recommended</small></button><button type="button" data-l="1">1</button><button type="button" data-l="2">2</button><button type="button" data-l="4">4</button><button type="button" data-l="6">6</button></div>
 <p class="note laynote" id="laynote"></p>
 <button class="btn" id="rconly">Receipts only (PDF)</button></div>
 <div class="sbtns"><button class="btn main" id="rpdf">Save as PDF (8.5×13)</button><button class="btn hide" id="rshare">Share PDF</button></div>
 <div class="sbtns"><button class="btn" id="rimg">Save as image</button><button class="btn" id="rcsv">Save as CSV</button></div>
</div></div>

<div class="ov full" id="gov"><div class="sheet rep" role="dialog" aria-modal="true" aria-labelledby="gh">
 <div class="rbar"><h3 id="gh">Receipts</h3><button class="ib" id="gclose" aria-label="Close">✕</button></div>
 <p class="note gsub" id="gsub"></p><div class="glist" id="glist"></div></div></div>
<div class="ov full dark" id="vov"><div class="viewer"><button class="ib" id="vclose" aria-label="Close">✕</button><img id="vimg" alt="Receipt photo"><div class="vbar hide" id="vbar"><span id="vcap"></span><button class="btn" id="vopen">Open entry</button></div></div></div>
<div class="ov" id="cov"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="ch"><h3 id="ch">Restore backup?</h3>
 <p id="cmsg"></p><div class="sbtns"><button type="button" class="btn" id="cno">Cancel</button><button type="button" class="btn main" id="cyes">Replace my data</button></div></div></div>
<div class="toast" id="toast"><span id="tmsg"></span><button id="undo">Undo</button></div>`;
$('#root').innerHTML=SHELL;
$('#fc').innerHTML=COLS.map(c=>`<button type="button" role="radio" data-k="${c[0]}"><i style="background:${c[2]}"></i>${esc(c[1])}</button>`).join('');
let pick='others';
const setPick=k=>{pick=KEYS.includes(k)?k:'others';document.querySelectorAll('#fc button').forEach(b=>b.setAttribute('aria-checked',b.dataset.k===pick))};
document.querySelectorAll('#fc button').forEach(b=>b.onclick=()=>setPick(b.dataset.k));

const status=t=>{$('#status').textContent=t;if(t)setTimeout(()=>{if($('#status').textContent===t)$('#status').textContent=''},4000)};

/* ---------- storage ---------- */
let art=null,sample=null,dl=null,saveT=null;
const HEAD='<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Resibo Expense Tracker</title>\n<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">\n';
function persist(){
 if(art){clearTimeout(saveT);status('Saving…');saveT=setTimeout(publish,700);return}
 try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){status('Could not save on this device')}
}
async function publish(){
 const json=JSON.stringify(S).replace(/</g,'\\u003c');
 const doc='<!DOCTYPE html>\n<html lang="en">\n<head>\n'+HEAD+'<style id="css">'+$('#css').textContent+'</style>\n</head>\n<body>\n<div id="root"></div>\n<script type="application/json" id="state">'+json+'<\/script>\n<script id="parse">'+$('#parse').textContent+'<\/script>\n<script id="app">'+$('#app').textContent+'<\/script>\n</body>\n</html>';
 try{await art.publish(doc);status('Saved')}catch(e){status(e&&e.code==='conflict'?'Updated elsewhere — reloading':'Could not save ('+(e&&e.code||'error')+')')}
}

/* ---------- receipt photos ---------- */
let assets=null;
function tx(db,mode,fn){return new Promise((res,rej)=>{const t=db.transaction('rc',mode);const q=fn(t.objectStore('rc'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
let idbP=null;
function idb(){if(!idbP)idbP=new Promise((res,rej)=>{const r=indexedDB.open('resibo',1);r.onupgradeneeded=()=>r.result.createObjectStore('rc');r.onsuccess=()=>res(r.result);r.onerror=()=>{idbP=null;rej(r.error)}});return idbP}
const RC={
 can(){return EMB?!!assets:'indexedDB' in window},
 async put(blob){
  if(EMB){if(!assets)throw new Error('noassets');const r=await assets.upload(blob,{type:'image/jpeg'});return 'a:'+r.id}
  const k=rid()+rid();await tx(await idb(),'readwrite',s=>s.put(blob,k));return 'i:'+k},
 async blob(ref){if(ref.startsWith('i:'))return await tx(await idb(),'readonly',s=>s.get(ref.slice(2)))||null;return null},
 async url(ref){if(!ref)return '';if(ref.startsWith('a:'))return '/_blob/'+ref.slice(2);try{const b=await RC.blob(ref);return b?URL.createObjectURL(b):''}catch(e){return ''}},
 async del(ref){if(!ref)return;try{if(ref.startsWith('a:')){if(assets)await assets.delete(ref.slice(2))}else await tx(await idb(),'readwrite',s=>s.delete(ref.slice(2)))}catch(e){}},
 img(ref){return RC.url(ref).then(u=>new Promise(res=>{if(!u)return res(null);const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=u}))}
};
const RCIC='<svg class="rcic" width="13" height="13" viewBox="0 0 28 28" aria-label="Receipt photo saved"><path d="M6 3h16v22l-2.7-2-2.6 2-2.7-2-2.7 2-2.6-2L6 25z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/></svg>';

/* ---------- main screen ---------- */
function render(){
 const items=S.expenses.filter(inRange).sort((a,b)=>b.date.localeCompare(a.date)||b.t-a.t);
 const sum=items.reduce((a,e)=>a+e.amount,0);
 $('#mon').textContent=parseD(month+'-01').toLocaleDateString('en-PH',{month:'long',year:'numeric'});
 document.querySelectorAll('.chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.h===half));
 $('#total').textContent=peso(sum);
 $('#count').textContent=items.length+(items.length===1?' entry':' entries');
 $('#plabel').textContent=periodLabel();
 const by={};items.forEach(e=>by[e.col]=(by[e.col]||0)+e.amount);
 const mx=Math.max(1,...Object.values(by));
 $('#cats').innerHTML=items.length?COLS.filter(c=>by[c[0]]).map(c=>`<div class="cat"><span>${esc(c[1])}</span><div class="bar"><i style="width:${(by[c[0]]/mx*100).toFixed(1)}%;background:${c[2]}"></i></div><span class="mono">${esc(peso(by[c[0]]))}</span></div>`).join(''):`<p class="empty">Nothing recorded for ${esc(periodLabel())}.</p>`;
 let html='',cur='';
 items.forEach(e=>{if(e.date!==cur){cur=e.date;const dt=items.filter(x=>x.date===cur).reduce((a,x)=>a+x.amount,0);html+=`<div class="day"><span>${esc(dayLabel(cur))}</span><span class="mono">${esc(peso(dt))}</span></div>`}
  const c=colOf(e.col);
  html+=`<button class="row" data-id="${esc(e.id)}"><span class="dot" style="background:${c[2]}"></span><span><b>${esc(e.purpose||e.merchant||c[1])}</b><small>${e.img?RCIC:''}${esc(c[1])}${e.merchant?' · '+esc(e.merchant):''}</small></span><span class="mono">${esc(peso(e.amount))}</span></button>`});
 const nrc=items.filter(e=>e.img).length;$('#opengal').textContent=nrc?'Receipts ('+nrc+')':'Receipts';
 $('#list').innerHTML=html||`<p class="empty">Tap <b>Scan receipt</b> to add your first one.</p>`;
 document.querySelectorAll('.row').forEach(r=>r.onclick=()=>openForm(S.expenses.find(e=>e.id===r.dataset.id)));
}
document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{half=b.dataset.h;render()});
const shift=d=>{const [y,m]=month.split('-').map(Number);const n=new Date(y,m-1+d,1);month=n.getFullYear()+'-'+p2(n.getMonth()+1);render()};
$('#prev').onclick=()=>shift(-1);$('#next').onclick=()=>shift(1);

/* ---------- entry form ---------- */
let editing=null,scanning=false,pendRc=null,rcRemoved=false,thumbUrl='';
function setThumb(u){if(thumbUrl.startsWith('blob:')&&thumbUrl!==u)URL.revokeObjectURL(thumbUrl);thumbUrl=u||'';$('#pimg').src=thumbUrl;$('#pimg').classList.toggle('hide',!thumbUrl)}
function showRc(has,msg){$('#pv').classList.toggle('hide',!has);$('#attach').classList.toggle('hide',has||!RC.can());$('#pmsg').textContent=msg||'';$('.rbtns').classList.toggle('hide',!has)}
function purposes(){const seen=new Set(),out=[];[...S.expenses].sort((a,b)=>b.t-a.t).forEach(e=>{const p=(e.purpose||'').trim();if(p&&!seen.has(p.toLowerCase())){seen.add(p.toLowerCase());out.push(p)}});return out.slice(0,15)}
function openForm(e,fromScan){
 editing=e||null;$('#sh').textContent=e?'Edit entry':'New entry';
 $('#fd').value=e?.date||today();$('#fa').value=e?e.amount:'';
 $('#fp').value=e?e.purpose:S.lastPurpose||'';$('#fm').value=e?.merchant||'';setPick(e?.col||'others');
 $('#plist').innerHTML=purposes().map(p=>`<option value="${esc(p)}">`).join('');
 $('#delb').classList.toggle('hide',!e);$('#raw').classList.add('hide');
 pendRc=null;rcRemoved=false;setThumb('');cropShow(false);
 if(e&&e.img){showRc(true,'Receipt photo saved.');RC.url(e.img).then(u=>{if(editing===e)setThumb(u)})}else showRc(false);
 $('#ov').classList.add('on');
}
function closeForm(){$('#ov').classList.remove('on');scanning=false;pendRc=null;setThumb('');cropShow(false)}
$('#cancel').onclick=closeForm;$('#manual').onclick=()=>openForm(null);
$('#f').onsubmit=async ev=>{ev.preventDefault();
 const amt=Math.round(parseFloat($('#fa').value)*100)/100;if(!(amt>=0))return;
 const rec={date:$('#fd').value||today(),amount:amt,purpose:$('#fp').value.trim(),merchant:$('#fm').value.trim(),col:pick};
 let img=editing?.img||'';
 if(pendRc){const sb=$('#save');sb.disabled=true;sb.textContent='Saving photo…';
  try{const ref=await RC.put(pendRc);if(img)RC.del(img);img=ref}catch(e){status('The receipt photo couldn’t be saved — the entry was saved without it')}
  finally{sb.disabled=false;sb.textContent='Save'}}
 else if(rcRemoved&&img){RC.del(img);img=''}
 rec.img=img;
 if(editing)Object.assign(editing,rec);else S.expenses.push({id:rid(),t:Date.now(),note:'',...rec});
 if(rec.purpose)S.lastPurpose=rec.purpose;
 if(!inRange(rec)){month=rec.date.slice(0,7);const d=+rec.date.slice(8);if(half!=='month')half=d<=15?'h1':'h2'}
 closeForm();persist();render();if(!art)status('Saved');
};
let removed=null,tT=null;
$('#delb').onclick=()=>{if(!editing)return;removed=editing;S.expenses=S.expenses.filter(x=>x!==editing);closeForm();render();
 $('#tmsg').textContent='Entry deleted';$('#toast').classList.add('on');clearTimeout(tT);tT=setTimeout(()=>{$('#toast').classList.remove('on');if(removed&&removed.img)RC.del(removed.img);removed=null;persist()},5000)};
$('#undo').onclick=()=>{clearTimeout(tT);if(removed){S.expenses.push(removed);removed=null}$('#toast').classList.remove('on');render()};

/* ---------- settings ---------- */
let draftLogo='';
function showLogo(){const p=$('#lgp');p.innerHTML=draftLogo?'':'<span>No logo</span>';if(draftLogo){const i=new Image();i.alt='Company logo';i.src=draftLogo;p.appendChild(i)}$('#lgx').classList.toggle('hide',!draftLogo)}
function shrinkLogo(file){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const k=Math.min(1,600/img.width,300/img.height);const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*k));c.height=Math.max(1,Math.round(img.height*k));c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);let d=c.toDataURL('image/png');if(d.length>250000){const w=document.createElement('canvas');w.width=c.width;w.height=c.height;const x=w.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w.width,w.height);x.drawImage(c,0,0);d=w.toDataURL('image/jpeg',.85)}res(d)};img.onerror=()=>{URL.revokeObjectURL(u);rej()};img.src=u})}
$('#lgf').onchange=async ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;try{draftLogo=await shrinkLogo(f);showLogo()}catch(e){status('Could not open that image')}};
$('#lgx').onclick=()=>{draftLogo='';showLogo()};
let logoImg=null,logoReady=Promise.resolve();
function loadLogo(){logoImg=null;const src=S.settings.logo;if(!src){logoReady=Promise.resolve();return}logoReady=new Promise(r=>{const i=new Image();i.onload=()=>{logoImg=i;r()};i.onerror=()=>r();i.src=src})}
function openSet(){draftLogo=S.settings.logo||'';showLogo();$('#sc').value=S.settings.company;$('#sn').value=S.settings.name;$('#sp').value=S.settings.position;$('#sov').classList.add('on')}
$('#setts').onclick=openSet;$('#scl').onclick=()=>$('#sov').classList.remove('on');
$('#sf').onsubmit=ev=>{ev.preventDefault();S.settings={company:$('#sc').value.trim(),name:$('#sn').value.trim(),position:$('#sp').value.trim(),logo:draftLogo};loadLogo();$('#sov').classList.remove('on');persist();if($('#rov').classList.contains('on'))renderReport()};

/* ---------- report ---------- */
function reportRows(){
 const items=S.expenses.filter(inRange).sort((a,b)=>a.date.localeCompare(b.date)||a.t-b.t);
 const rows=[],idx={};
 for(const e of items){const k=e.date+'|'+(e.purpose||'').trim().toLowerCase();let r=idx[k];
  if(!r){r=idx[k]={date:e.date,purpose:(e.purpose||'').trim()||e.merchant||'',v:{}};rows.push(r)}
  r.v[e.col]=(r.v[e.col]||0)+e.amount}
 rows.forEach(r=>r.total=KEYS.reduce((a,k)=>a+(r.v[k]||0),0));
 const tot={};KEYS.forEach(k=>tot[k]=rows.reduce((a,r)=>a+(r.v[k]||0),0));tot.total=rows.reduce((a,r)=>a+r.total,0);
 return {rows,tot};
}
function renderReport(){
 const st=S.settings,{rows,tot}=reportRows();
 $('#rhead').innerHTML=`<div class="cohead">${st.logo?'<img class="lg" alt="" src="'+esc(st.logo)+'">':''}<div class="co">${esc(st.company||'Company name')}</div></div>
  <dl><div><dt>Name</dt><dd>${esc(st.name)||'<button class="linkb" id="fillme">Add your name</button>'}</dd></div><div><dt>Position</dt><dd>${esc(st.position)}</dd></div><div><dt>Period of coverage</dt><dd>${esc(periodLabel())}</dd></div></dl>`;
 const fm=$('#fillme');if(fm)fm.onclick=openSet;
 const td=v=>`<td class="n">${esc(num(v))}</td>`;
 const body=rows.map(r=>`<tr><td>${esc(shortD(r.date))}</td><td class="pp">${esc(r.purpose)}</td>${KEYS.map(k=>td(r.v[k])).join('')}<td class="n b">${esc(num(r.total))}</td></tr>`).join('');
 const pad=Math.max(0,8-rows.length);
 $('#rtab').innerHTML=`<thead><tr><th rowspan="2">Date</th><th rowspan="2">Purpose / destination</th><th rowspan="2">Parking / toll fees</th><th rowspan="2">Lodging</th><th colspan="4">Meals</th><th rowspan="2">Fuel</th><th rowspan="2">RFID / Easytrip</th><th rowspan="2">Others</th><th rowspan="2">Grand total</th></tr><tr><th>Breakfast</th><th>Lunch</th><th>Snacks</th><th>Dinner</th></tr></thead>
 <tbody>${body}${Array(pad).fill('<tr>'+'<td>&nbsp;</td>'.repeat(13)+'</tr>').join('')}</tbody>
 <tfoot><tr><td colspan="2">TOTAL</td>${KEYS.map(k=>td(tot[k])).join('')}<td class="n b">${esc(num(tot.total))}</td></tr></tfoot>`;
}
const LAYNOTE={auto:'Fits as many receipts on each page as it can while keeping the print readable (about 80% of real receipt size or larger). Very long receipts are split into side-by-side parts.',
 '1':'One receipt per page, as large as the page allows. Best for long or faded receipts.','2':'Two side by side. Large and very easy to read.',
 '4':'Four in a row. Good for normal-length receipts.','6':'Six in a row. Saves the most paper — best for short receipts like tolls and parking.'};
let lay='auto';try{lay=localStorage.getItem('resibo-lay')||'auto'}catch(e){}
function setLay(l){lay=LAYNOTE[l]?l:'auto';try{localStorage.setItem('resibo-lay',lay)}catch(e){}document.querySelectorAll('#rlay button').forEach(b=>b.setAttribute('aria-checked',b.dataset.l===lay));$('#laynote').textContent=LAYNOTE[lay]}
document.querySelectorAll('#rlay button').forEach(b=>b.onclick=()=>setLay(b.dataset.l));
$('#openrep').onclick=()=>{renderReport();const n=rcEntries().length;$('#rcnt').textContent='('+n+' photo'+(n===1?'':'s')+')';$('#rcopts').classList.toggle('hide',!n);setLay(lay);$('#rov').classList.add('on')};
$('#rclose').onclick=()=>$('#rov').classList.remove('on');

/* one page of the form, 13 x 8.5 in landscape (long bond) at 300 dpi */
const PER=18;
function drawPage(rows,tot,page,pages){
 const st=S.settings,W=2600,H=1700,K=1.5,M=80;
 const c=document.createElement('canvas');c.width=W*K;c.height=H*K;const x=c.getContext('2d');x.scale(K,K);
 x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#000';x.strokeStyle='#000';x.lineWidth=2;x.textBaseline='middle';
 const F=(s,w)=>x.font=(w||400)+' '+s+'px Arial, Helvetica, sans-serif';
 const fit=(t,w)=>{t=String(t);if(x.measureText(t).width<=w)return t;while(t.length&&x.measureText(t+'…').width>w)t=t.slice(0,-1);return t+'…'};
 const txt=(t,X,Y,al,w)=>{x.textAlign=al||'left';x.fillText(w?fit(t,w):t,X,Y)};
 const X0=M,TW=W-2*M,RX=X0+TW;
 let cx0=X0+120,cw=1180;
 if(logoImg){const mh=170,mw=420,k=Math.min(mw/logoImg.width,mh/logoImg.height);const lw=logoImg.width*k,lh=logoImg.height*k;x.drawImage(logoImg,X0,70+(mh-lh)/2,lw,lh);cx0=X0+lw+36;cw=1340-40-cx0}
 F(42);const co=(st.company||'').split(/\s+/).filter(Boolean);let line='';const lines=[];
 for(const w of co){if(x.measureText(line+' '+w).width>cw&&line){lines.push(line);line=w}else line=line?line+' '+w:w}if(line)lines.push(line);
 if(logoImg){F(lines.length>2?34:40);lines.slice(0,3).forEach((l,i)=>txt(l,cx0,155+(i-(Math.min(lines.length,3)-1)/2)*48,'left',cw))}else lines.slice(0,3).forEach((l,i)=>txt(l,i?X0:X0+120,120+i*52));
 const box=(X,Y,w,h,lab,val)=>{x.strokeRect(X,Y,w,h);F(22);txt(lab,X+12,Y+h/2);const lw=x.measureText(lab).width;F(30);txt(val||'',X+lw+26,Y+h/2,'left',w-lw-38)};
 box(1340,100,RX-1340,62,'NAME:',st.name);
 box(1340,205,500,60,'POSITION:',st.position);box(1840,205,RX-1840,60,'PERIOD OF COVERAGE:',periodLabel());
 F(50,700);txt('EXPENSE REPORT',X0+60,305);
 if(pages>1){F(22);txt('Page '+page+' of '+pages,RX,305,'right')}
 const top=340,fh=66,yF=H-M-fh,tH=yF-40-top,h1=52,h2=46,rowH=(tH-h1-h2)/(PER+1);
 const pr=[54,203,86,63,68,62,62,55,70,63,61,116],sum=pr.reduce((a,b)=>a+b);
 const xs=[X0];pr.forEach(p=>xs.push(xs[xs.length-1]+p/sum*TW));
 const yH=top,yB=top+h1+h2;x.strokeRect(X0,yH,TW,tH);
 const hd=['DATE','PURPOSE / DESTINATION','PARKING /\nTOLL FEES','LODGING',null,null,null,null,'FUEL','RFID /\nEASYTRIP','OTHERS','GRAND\nTOTAL'];
 hd.forEach((h,i)=>{if(!h)return;const cx=(xs[i]+xs[i+1])/2,ls=h.split('\n'),g=i===11;F(g?30:21,g?700:400);ls.forEach((l,j)=>txt(l,cx,yH+(h1+h2)/2+(j-(ls.length-1)/2)*(g?34:25),'center'))});
 F(23);txt('MEALS',(xs[4]+xs[8])/2,yH+h1/2,'center');
 x.beginPath();x.moveTo(xs[4],yH+h1);x.lineTo(xs[8],yH+h1);
 F(20);['Breakfast','Lunch','Snacks','Dinner'].forEach((m,i)=>txt(m,(xs[4+i]+xs[5+i])/2,yH+h1+h2/2,'center'));
 for(let i=1;i<pr.length;i++){x.moveTo(xs[i],(i>4&&i<8)?yH+h1:yH);x.lineTo(xs[i],yH+tH)}
 for(let r=0;r<=PER;r++){const y=yB+r*rowH;x.moveTo(X0,y);x.lineTo(RX,y)}
 x.stroke();
 const cell=(v,j,y,b)=>{if(v){F(24,b?700:400);txt(num(v),xs[j+1]-9,y,'right',xs[j+1]-xs[j]-14)}};
 rows.forEach((r,i)=>{const y=yB+i*rowH+rowH/2;F(24);
  txt(shortD(r.date),(xs[0]+xs[1])/2,y,'center');txt(r.purpose,xs[1]+9,y,'left',xs[2]-xs[1]-18);
  KEYS.forEach((k,j)=>cell(r.v[k],j+2,y));cell(r.total,11,y,true)});
 const ty=yB+PER*rowH+rowH/2;F(21);
 if(tot){txt('TOTAL',X0+10,ty);KEYS.forEach((k,j)=>cell(tot[k],j+2,ty,true));cell(tot.total,11,ty,true)}
 else txt('Continued on next page',X0+10,ty);
 const fp=[300,235,93,342],fs=fp.reduce((a,b)=>a+b),fx=[X0];fp.forEach(p=>fx.push(fx[fx.length-1]+p/fs*TW));
 x.strokeRect(X0,yF,TW,fh);x.beginPath();for(let i=1;i<4;i++){x.moveTo(fx[i],yF);x.lineTo(fx[i],yF+fh)}x.stroke();
 F(19);txt('SUBMITTED BY:',fx[0]+12,yF+fh/2);F(26);txt(st.name||'',fx[0]+180,yF+fh/2,'left',fx[1]-fx[0]-190);
 F(19);txt('AUDITTED BY:',fx[1]+12,yF+fh/2);txt('APPROVED BY:',fx[3]+12,yF+fh/2);
 return c;
}
function reportPages(){/* call after await logoReady */
 const {rows,tot}=reportRows();const pages=Math.max(1,Math.ceil(rows.length/PER)),out=[];
 for(let p=0;p<pages;p++)out.push(drawPage(rows.slice(p*PER,p*PER+PER),p===pages-1?tot:null,p+1,pages));
 return out;
}
let pdfP=null;
function loadPdf(){if(window.jspdf)return Promise.resolve();if(pdfP)return pdfP;pdfP=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=res;s.onerror=()=>{pdfP=null;rej(new Error('offline'))};document.head.appendChild(s)});return pdfP}
const rcEntries=()=>S.expenses.filter(e=>inRange(e)&&e.img).sort((a,b)=>a.date.localeCompare(b.date)||a.t-b.t);
const PG={W:13,H:8.5,M:.4,G:.22,top:1.3,MINW:1.8,SPLITW:2.4};
const cellW=n=>(PG.W-2*PG.M-PG.G*(n-1))/n,cellH=()=>PG.H-PG.M-PG.top-.12;
const fitW=(c,n)=>Math.min(cellW(n),cellH()*c.width/c.height);
function toCanvas(im){const t=document.createElement('canvas');t.width=im.naturalWidth;t.height=im.naturalHeight;t.getContext('2d').drawImage(im,0,0);return t}
/* long receipts in Auto: cut into parts printed side by side, with a small overlap so no line is lost */
function pieces(e,c){
 if(lay!=='auto'||!c)return [{e,c,part:1,parts:1}];
 const seg=Math.floor(c.width*cellH()/PG.SPLITW);if(c.height<=seg*1.08)return [{e,c,part:1,parts:1}];
 const ov=Math.round(seg*.04),k=Math.ceil((c.height-ov)/(seg-ov)),step=Math.ceil((c.height-ov)/k),out=[];
 for(let i=0;i<k;i++){const y=i*step,h=Math.min(c.height-y,step+ov),o=document.createElement('canvas');o.width=c.width;o.height=h;o.getContext('2d').drawImage(c,0,y,c.width,h,0,0,c.width,h);out.push({e,c:o,part:i+1,parts:k})}
 return out;
}
function planPages(items){
 const pages=[];let i=0;
 while(i<items.length){
  let n;if(lay!=='auto')n=+lay;
  else{n=1;for(const t of [6,4,2]){const grp=items.slice(i,i+t);if(grp.every(x=>!x.c||fitW(x.c,t)>=PG.MINW)){n=t;break}}
   /* keep every part of a split receipt on the same page */
   const last=items[Math.min(i+n,items.length)-1];if(last&&last.part<last.parts&&n>1){let m=n;while(m>1&&items[i+m-1].part<items[i+m-1].parts&&items[i+m-1].part>1)m--;if(items[i+m-1].part<items[i+m-1].parts&&m>1)m--;if(m>=1&&m<n){const q=items.slice(i,i+m);if(q.length)n=m}}}
  pages.push({n,items:items.slice(i,i+n)});i+=n;
 }
 return pages;
}
async function addReceiptPages(doc,first){
 const items=[];for(const e of rcEntries()){const im=await RC.img(e.img);items.push(...pieces(e,im?toCanvas(im):null))}
 const pages=planPages(items),M=PG.M,top=PG.top,ch=cellH();
 pages.forEach((pg,p)=>{
  if(!(first&&p===0))doc.addPage([8.5,13],'landscape');
  doc.setFont('helvetica','bold');doc.setFontSize(16);doc.text('RECEIPTS',M,M+.25);
  doc.setFont('helvetica','normal');doc.setFontSize(10);
  doc.text([S.settings.name,periodLabel()].filter(Boolean).join('  ·  ')+(pages.length>1?'   (page '+(p+1)+' of '+pages.length+')':''),PG.W-M,M+.25,{align:'right'});
  doc.setLineWidth(.01);doc.line(M,M+.4,PG.W-M,M+.4);
  const n=pg.n,cw=cellW(n),fs=n>=6?8:n>=4?9.5:11;
  pg.items.forEach(({e,c:src,part,parts},j)=>{const x0=M+j*(cw+PG.G);
   doc.setFont('helvetica','bold');doc.setFontSize(fs);
   const head=part>1?'(continued)':shortD(e.date)+' · '+colOf(e.col)[1]+' · P '+num(e.amount);
   doc.text(doc.splitTextToSize(head,cw)[0],x0,top-.24);
   doc.setFont('helvetica','normal');doc.setFontSize(fs-1.5);
   const sub=parts>1?'Part '+part+' of '+parts+(part===1&&(e.purpose||e.merchant)?' · '+(e.purpose||e.merchant):''):(e.purpose||e.merchant||'');
   doc.text(doc.splitTextToSize(sub,cw)[0]||'',x0,top-.07);
   if(src){const c=scaled(src,n<=2?2000:1400),k=Math.min(cw/c.width,ch/c.height),w=c.width*k,h=c.height*k,xi=x0+(cw-w)/2;
    doc.addImage(c.toDataURL('image/jpeg',.85),'JPEG',xi,top+.05,w,h);doc.rect(xi,top+.05,w,h)}
   else{doc.rect(x0,top+.05,cw,1);doc.text('Photo not available',x0+.1,top+.6)}
  });
 });
}
async function pdfBlob(receiptsOnly){
 await logoReady;await loadPdf();const doc=new window.jspdf.jsPDF({orientation:'landscape',unit:'in',format:[8.5,13],compress:true});
 if(receiptsOnly){await addReceiptPages(doc,true);return doc.output('blob')}
 reportPages().forEach((c,i)=>{if(i)doc.addPage([8.5,13],'landscape');doc.addImage(c.toDataURL('image/jpeg',0.92),'JPEG',0,0,13,8.5)});
 if($('#rinc').checked&&rcEntries().length)await addReceiptPages(doc,false);
 return doc.output('blob');
}
const fname=ext=>{const [a,b]=range();return 'Expense Report '+a+' to '+b+'.'+ext};
function reportCsv(){
 const st=S.settings,{rows,tot}=reportRows(),q=v=>'"'+String(v??'').replace(/"/g,'""')+'"',f=v=>v?v.toFixed(2):'';
 const L=[[q(st.company)],[],['"NAME:"',q(st.name)],['"POSITION:"',q(st.position),'"PERIOD OF COVERAGE:"',q(periodLabel())],[],['"EXPENSE REPORT"'],
  ['DATE','PURPOSE / DESTINATION','PARKING / TOLL FEES','LODGING','MEALS - Breakfast','MEALS - Lunch','MEALS - Snacks','MEALS - Dinner','FUEL','RFID / EASYTRIP','OTHERS','GRAND TOTAL'].map(q)];
 rows.forEach(r=>L.push([shortD(r.date),q(r.purpose),...KEYS.map(k=>f(r.v[k])),f(r.total)]));
 L.push(['TOTAL','',...KEYS.map(k=>f(tot[k])),f(tot.total)]);
 L.push([],['"SUBMITTED BY:"',q(st.name),'"AUDITTED BY:"','','"APPROVED BY:"']);
 return '﻿'+L.map(r=>r.join(',')).join('\r\n');
}
async function deliver(name,blob){
 if(art||dl){if(!dl){status('Saving files isn’t available here');return}
  try{await dl.save({filename:name,data:blob});status('Saved '+name)}catch(e){status(e&&e.code==='host_unavailable'?'Open this page in a browser to save files':e&&e.code==='declined'?'':'Could not save the file')}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);
}
const toPng=c=>new Promise(r=>c.toBlob(r,'image/png'));
$('#rconly').onclick=async()=>{const b=$('#rconly');b.disabled=true;b.textContent='Making PDF…';
 try{await deliver(fname('pdf').replace('Expense Report','Receipts'),await pdfBlob(true))}catch(e){status(e.message==='offline'?'Making a PDF needs internet the first time':'Could not make the PDF')}
 finally{b.disabled=false;b.textContent='Receipts only (PDF)'}};
$('#rpdf').onclick=async()=>{const b=$('#rpdf');b.disabled=true;b.textContent='Making PDF…';
 try{await deliver(fname('pdf'),await pdfBlob())}catch(e){status(e.message==='offline'?'Making a PDF needs internet the first time':'Could not make the PDF')}
 finally{b.disabled=false;b.textContent='Save as PDF (8.5×13)'}};
$('#rimg').onclick=async()=>{await logoReady;const ps=reportPages();for(let i=0;i<ps.length;i++)await deliver(ps.length>1?fname('png').replace('.png',' p'+(i+1)+'.png'):fname('png'),await toPng(ps[i]))};
$('#rcsv').onclick=()=>deliver(fname('csv'),new Blob([reportCsv()],{type:'text/csv'}));
if(!EMB&&navigator.canShare){$('#rshare').classList.remove('hide');
 $('#rshare').onclick=async()=>{let f;try{f=new File([await pdfBlob()],fname('pdf'),{type:'application/pdf'})}catch(e){status('Sharing the PDF needs internet the first time');return}
  if(navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Expense report'})}catch(e){}}else deliver(f.name,f)}}

/* ---------- scanning ---------- */
const PROMPT=`You read receipts from the Philippines for a company expense report. Look at the attached photo and reply with ONLY a JSON object:
{"merchant": store name as printed (short), "date": "YYYY-MM-DD" or null, "time": "HH:MM" 24-hour or null, "total": final amount paid as a number (amount due / grand total after discounts and VAT, not cash tendered or change), "column": one of ${JSON.stringify(KEYS)}, "note": main items, under 50 characters}
Column rules: "parking" = parking fees and expressway tolls (NLEX, SLEX, Skyway, CAVITEX, TPLEX, STAR, CALAX); "lodging" = hotel, inn, room; "fuel" = gasoline or diesel; "rfid" = Easytrip or Autosweep RFID load; food and drinks go by the receipt time: before 10:30 "breakfast", 10:30–14:30 "lunch", 14:30–17:30 "snacks", after 17:30 "dinner", "lunch" if no time; "others" for anything else.
If the photo is not a receipt reply {"error":"not a receipt"}.`;
async function askClaude(blob){
 const opts={images:[blob],modelTier:'default',cache:false};
 if(typeof sample.json==='function'){try{return await sample.json(PROMPT,opts)}catch(e){if(e&&e.code)throw e}}
 const r=await sample(PROMPT,opts);const m=(r.text||'').match(/\{[\s\S]*\}/);if(!m)throw new Error('parse');return JSON.parse(m[0]);
}
let tessP=null,worker=null,onProg=()=>{};
function loadTess(){if(tessP)return tessP;tessP=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';s.onload=res;s.onerror=()=>{tessP=null;rej(new Error('offline'))};document.head.appendChild(s)});return tessP}
async function getWorker(){if(worker)return worker;await loadTess();worker=await Tesseract.createWorker('eng',1,{logger:m=>onProg(m)});return worker}
function fill(r){
 if(r.merchant)$('#fm').value=String(r.merchant).slice(0,60)+(r.note?' – '+String(r.note).slice(0,50):'');
 const tot=parseFloat(String(r.total??'').replace(/[^0-9.]/g,''));if(tot>=0)$('#fa').value=tot.toFixed(2);
 if(/^\d{4}-\d{2}-\d{2}$/.test(r.date||''))$('#fd').value=r.date;
 if(KEYS.includes(r.column))setPick(r.column);
 return [!r.merchant&&'store',!(tot>=0)&&'total',!r.date&&'date'].filter(Boolean);
}
/* crop */
let src=null,box=[0,0,1,1],cropFor='scan';
function cropShow(on){$('#crop').classList.toggle('hide',!on);$('#f').classList.toggle('hide',on);if(on){$('#pv').classList.add('hide');$('#attach').classList.add('hide')}}
function fileCanvas(file,max){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);
 img.onload=()=>{const k=Math.min(1,max/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c)};
 img.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('image'))};img.src=u})}
function rot90(c){const o=document.createElement('canvas');o.width=c.height;o.height=c.width;const x=o.getContext('2d');x.translate(o.width,0);x.rotate(Math.PI/2);x.drawImage(c,0,0);return o}
function autoBox(c){
 const w=160,h=Math.max(1,Math.round(c.height*w/c.width)),t=document.createElement('canvas');t.width=w;t.height=h;const x=t.getContext('2d');x.drawImage(c,0,0,w,h);
 const p=x.getImageData(0,0,w,h).data,L=new Float32Array(w*h);let sum=0,mx=0;
 for(let i=0;i<w*h;i++){const v=.299*p[i*4]+.587*p[i*4+1]+.114*p[i*4+2];L[i]=v;sum+=v;if(v>mx)mx=v}
 const th=Math.max(sum/(w*h),mx*.72),cols=new Array(w).fill(0),rows=new Array(h).fill(0);
 for(let y=0;y<h;y++)for(let x2=0;x2<w;x2++)if(L[y*w+x2]>th){cols[x2]++;rows[y]++}
 const span=(a,n,f)=>{let s0=-1,e0=-1;for(let i=0;i<a.length;i++)if(a[i]>n*f){if(s0<0)s0=i;e0=i}return [s0,e0]};
 const [x0,x1]=span(cols,h,.25),[y0,y1]=span(rows,w,.25);
 if(x0<0||y0<0)return [.03,.03,.97,.97];
 const b=[Math.max(0,x0/w-.02),Math.max(0,y0/h-.02),Math.min(1,(x1+1)/w+.02),Math.min(1,(y1+1)/h+.02)];
 const area=(b[2]-b[0])*(b[3]-b[1]);return area<.12||area>.97?[.03,.03,.97,.97]:b;
}
function drawCrop(){
 const cv=$('#ccv'),wrap=$('#cwrap');const maxW=Math.max(200,wrap.parentNode.clientWidth-28),maxH=Math.max(240,innerHeight*.56);
 const k=Math.min(maxW/src.width,maxH/src.height);cv.width=Math.round(src.width*k);cv.height=Math.round(src.height*k);
 const x=cv.getContext('2d');x.drawImage(src,0,0,cv.width,cv.height);
 const [a,b,c,d]=box,W=cv.width,H=cv.height;x.fillStyle='rgba(0,0,0,.55)';
 x.fillRect(0,0,W,b*H);x.fillRect(0,d*H,W,H-d*H);x.fillRect(0,b*H,a*W,(d-b)*H);x.fillRect(c*W,b*H,W-c*W,(d-b)*H);
 const cb=$('#cbox').style;cb.left=(14+a*W)+'px';cb.top=(14+b*H)+'px';cb.width=((c-a)*W)+'px';cb.height=((d-b)*H)+'px';
}
{let drag=null;const wrap=$('#cwrap');
 wrap.addEventListener('pointerdown',e=>{if(!src)return;const r=$('#ccv').getBoundingClientRect();const c=e.target.dataset&&e.target.dataset.c;
  const px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
  if(!c&&!(px>box[0]&&px<box[2]&&py>box[1]&&py<box[3]))return;
  drag={c:c||'move',px,py,b:box.slice(),r};wrap.setPointerCapture(e.pointerId);e.preventDefault()});
 wrap.addEventListener('pointermove',e=>{if(!drag)return;const r=drag.r,dx=(e.clientX-r.left)/r.width-drag.px,dy=(e.clientY-r.top)/r.height-drag.py,b=drag.b.slice(),m=.08,cl=v=>Math.min(1,Math.max(0,v));
  if(drag.c==='move'){const w=b[2]-b[0],h=b[3]-b[1];b[0]=Math.min(1-w,Math.max(0,b[0]+dx));b[1]=Math.min(1-h,Math.max(0,b[1]+dy));b[2]=b[0]+w;b[3]=b[1]+h}
  else{if(drag.c.includes('w'))b[0]=Math.min(cl(b[0]+dx),b[2]-m);if(drag.c.includes('e'))b[2]=Math.max(cl(b[2]+dx),b[0]+m);if(drag.c.includes('n'))b[1]=Math.min(cl(b[1]+dy),b[3]-m);if(drag.c.includes('s'))b[3]=Math.max(cl(b[3]+dy),b[1]+m)}
  box=b;drawCrop()});
 const end=()=>{drag=null};wrap.addEventListener('pointerup',end);wrap.addEventListener('pointercancel',end);
 addEventListener('resize',()=>{if(src&&!$('#crop').classList.contains('hide'))drawCrop()})}
function cutCanvas(){const [a,b,c,d]=box,sx=Math.round(a*src.width),sy=Math.round(b*src.height),sw=Math.max(1,Math.round((c-a)*src.width)),sh=Math.max(1,Math.round((d-b)*src.height));
 const o=document.createElement('canvas');o.width=sw;o.height=sh;o.getContext('2d').drawImage(src,sx,sy,sw,sh,0,0,sw,sh);return o}
function scaled(c,max,up){const k=up?max/Math.max(c.width,c.height):Math.min(1,max/Math.max(c.width,c.height));if(k===1)return c;const o=document.createElement('canvas');o.width=Math.round(c.width*k);o.height=Math.round(c.height*k);o.getContext('2d').drawImage(c,0,0,o.width,o.height);return o}
function grayed(c){const o=scaled(c,Math.min(2200,Math.max(c.width,c.height)*2),true),x=o.getContext('2d'),d=x.getImageData(0,0,o.width,o.height),p=d.data;
 for(let i=0;i<p.length;i+=4){let g=.299*p[i]+.587*p[i+1]+.114*p[i+2];g=(g-128)*1.5+138;g=g<0?0:g>255?255:g;p[i]=p[i+1]=p[i+2]=g}x.putImageData(d,0,0);return o}
const jpeg=(c,q)=>new Promise(r=>c.toBlob(r,'image/jpeg',q));
async function startCrop(file,mode){
 cropFor=mode;
 try{src=await fileCanvas(file,2400)}catch(e){status('Couldn’t open that photo');if(mode==='scan')closeForm();return}
 box=autoBox(src);cropShow(true);requestAnimationFrame(drawCrop);
}
$('#crot').onclick=()=>{src=rot90(src);box=autoBox(src);drawCrop()};
$('#cfull').onclick=()=>{box=[0,0,1,1];finishCrop()};
$('#cok').onclick=()=>finishCrop();
$('#ccancel').onclick=()=>{src=null;if(cropFor==='scan'&&!editing){closeForm();return}cropShow(false);
 const has=!!pendRc||(!!editing?.img&&!rcRemoved);showRc(has,has?(pendRc?'New receipt photo — tap Save.':'Receipt photo saved.'):'')};
async function finishCrop(){
 const cut=cutCanvas();src=null;cropShow(false);
 pendRc=await jpeg(scaled(cut,1400),.8);rcRemoved=false;setThumb(URL.createObjectURL(pendRc));
 showRc(true,RC.can()?'':'Photos can’t be saved in this view.');
 if(cropFor==='scan')readReceipt(cut);else $('#pmsg').textContent='New receipt photo — tap Save.';
}
$('#rdel').onclick=()=>{if(pendRc)pendRc=null;else rcRemoved=true;setThumb('');showRc(false)};
$('#rview').onclick=()=>{if(!thumbUrl)return;$('#vbar').classList.add('hide');$('#vimg').src=thumbUrl;$('#vov').classList.add('on')};
/* receipts gallery */
let galUrls=[],vEntry=null,galToken=0;
function closeGallery(){galToken++;$('#gov').classList.remove('on');galUrls.forEach(u=>URL.revokeObjectURL(u));galUrls=[]}
async function openGallery(){
 const tok=++galToken;galUrls.forEach(u=>URL.revokeObjectURL(u));galUrls=[];
 const list=S.expenses.filter(e=>inRange(e)&&e.img).sort((a,b)=>b.date.localeCompare(a.date)||b.t-a.t);
 $('#gsub').textContent=periodLabel()+' · '+list.length+(list.length===1?' photo':' photos')+' · tap a photo to enlarge';
 const g=$('#glist');
 g.innerHTML=list.length?list.map(e=>`<button class="gtile" data-id="${esc(e.id)}"><span class="gimg"><img alt="Receipt, ${esc(shortD(e.date))}"></span><b class="mono">${esc(peso(e.amount))}</b><small>${esc(shortD(e.date))} · ${esc(colOf(e.col)[1])}</small><small>${esc(e.purpose||e.merchant||'')}</small></button>`).join('')
  :`<p class="empty">No receipt photos for ${esc(periodLabel())}.<br>Scan a receipt, or open an entry and tap <b>Attach receipt photo</b>.</p>`;
 $('#gov').classList.add('on');
 for(const t of g.querySelectorAll('.gtile')){
  const e=S.expenses.find(x=>x.id===t.dataset.id);if(!e)continue;
  const u=await RC.url(e.img);if(tok!==galToken){if(u.startsWith('blob:'))URL.revokeObjectURL(u);return}
  if(u.startsWith('blob:'))galUrls.push(u);
  const im=t.querySelector('img');if(u){im.src=u;im.onerror=()=>t.querySelector('.gimg').classList.add('miss')}else t.querySelector('.gimg').classList.add('miss');
  t.onclick=()=>{if(!u)return;vEntry=e;$('#vimg').src=u;$('#vcap').textContent=shortD(e.date)+' · '+peso(e.amount)+(e.purpose?' · '+e.purpose:'');$('#vbar').classList.remove('hide');$('#vov').classList.add('on')};
 }
}
$('#opengal').onclick=openGallery;$('#gclose').onclick=closeGallery;
$('#vopen').onclick=()=>{const e=vEntry;$('#vov').classList.remove('on');closeGallery();if(e&&S.expenses.includes(e))openForm(e)};
$('#vclose').onclick=()=>$('#vov').classList.remove('on');
$('#vov').onclick=e=>{if(e.target.id==='vov'||e.target.classList.contains('viewer'))$('#vov').classList.remove('on')};
$('#ratt').onchange=ev=>{const f=ev.target.files[0];ev.target.value='';if(f)startCrop(f,'attach')};

async function readReceipt(cut){
 const msg=$('#pmsg'),bar=$('#pbar');scanning=true;const say=t=>msg.innerHTML='<span class="spin"></span>'+esc(t);
 const done=miss=>{msg.textContent=miss.length?'Couldn’t find the '+miss.join(', ')+' — please fill '+(miss.length>1?'them':'it')+' in.':'Done — check the amount, date and column, then Save.'};
 $('#save').disabled=true;
 try{
  if(EMB){
   if(!sample){msg.innerHTML='<span class="err">Receipt reading isn’t available here — fill in the details below.</span>';return}
   say('Reading receipt…');const r=await askClaude(await jpeg(scaled(cut,1600),.85));if(!scanning)return;
   if(!r||r.error){msg.innerHTML='<span class="err">Couldn’t read a receipt in that photo. Enter it below or try a clearer shot.</span>';return}
   done(fill(r));
  }else{
   say(worker?'Reading receipt…':'Getting the scanner ready (first time only)…');bar.classList.remove('hide');bar.firstChild.style.width='0';
   onProg=m=>{if(m.status==='recognizing text'){say('Reading receipt…');bar.firstChild.style.width=Math.round(m.progress*100)+'%'}};
   const w=await getWorker();const {data}=await w.recognize(grayed(cut));if(!scanning)return;
   const r=P.parseReceipt(data.text);
   $('#rawt').textContent=data.text;$('#raw').classList.remove('hide');
   done(fill({merchant:r.merchant,total:r.total,date:r.date,column:r.column}));
  }
 }catch(e){
  const c=e&&e.code;
  msg.innerHTML='<span class="err">'+(e&&e.message==='offline'?'The scanner needs internet the first time. ':c==='not_granted'?'Receipt reading was not allowed. ':c==='rate_limited'?'Too many scans just now — wait a minute. ':'Couldn’t read that photo. ')+'You can type it in below.</span>';
  if(c==='not_granted')sample=null;
 }finally{$('#save').disabled=false;bar.classList.add('hide')}
}
function onFile(ev){const file=ev.target.files[0];ev.target.value='';if(!file)return;openForm(null,true);startCrop(file,'scan')}
$('#cam').onchange=onFile;$('#gal').onchange=onFile;

/* ---------- backup ---------- */
const b64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.onerror=()=>r('');f.readAsDataURL(b)});
$('#backup').onclick=async()=>{
 const out=JSON.parse(JSON.stringify(S));
 if(!EMB){out.receipts={};for(const e of S.expenses)if(e.img&&e.img.startsWith('i:')){try{const b=await RC.blob(e.img);if(b)out.receipts[e.img]=await b64(b)}catch(x){}}}
 deliver('resibo-backup-'+today()+'.json',new Blob([JSON.stringify(out)],{type:'application/json'}))};
let pending=null;
$('#restore').onchange=async ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;
 try{const d=JSON.parse(await f.text());if(!Array.isArray(d.expenses))throw 0;pending=migrate(d);pending._rc=d.receipts&&typeof d.receipts==='object'?d.receipts:{};
  $('#cmsg').textContent='This backup has '+pending.expenses.length+' entries. It will replace the '+S.expenses.length+' here.';$('#cov').classList.add('on')}
 catch(e){status('That file isn’t a Resibo backup')}};
$('#cno').onclick=()=>{pending=null;$('#cov').classList.remove('on')};
$('#cyes').onclick=async()=>{$('#cov').classList.remove('on');if(!pending)return;const p=pending,rc=p._rc||{};delete p._rc;pending=null;
 if(!EMB){try{const db=await idb();await tx(db,'readwrite',s=>s.clear());
  for(const e of p.expenses)if(e.img&&e.img.startsWith('i:')){const d=rc[e.img];if(typeof d==='string'&&/^data:image\/(jpeg|png);base64,/.test(d)){const b=await (await fetch(d)).blob();await tx(db,'readwrite',s=>s.put(b,e.img.slice(2)))}else e.img=''}}catch(x){p.expenses.forEach(e=>e.img='')}}
 S=p;persist();render();status('Backup restored')};

/* ---------- boot ---------- */
loadLogo();
$('#where').textContent=EMB?'Your entries are saved with this page.':'Your entries are saved only on this phone. Use Backup to keep a copy.';
render();
if(EMB){(async()=>{
 const W=window.claude;if(!W||!W.use){$('#where').textContent='Saving isn’t available in this view.';return}
 [art,sample,dl,assets]=await Promise.all(['artifact','sample','downloads','assets'].map(n=>W.use(n).catch(()=>null)));
 if(sample){try{const l=await sample.limits();if(!l||!l.images)sample=null}catch(e){}}
 if(!art)$('#where').textContent='Saving isn’t available in this view.';
})()}else{
 let deferred=null;
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('#install').classList.remove('hide')});
 $('#install').onclick=async()=>{if(!deferred)return;deferred.prompt();await deferred.userChoice;deferred=null;$('#install').classList.add('hide')};
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
}
