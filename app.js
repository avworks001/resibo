{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=window.ResiboParse;
const APP_VER='2.1';
const GCASH_QR='data:image/png;base64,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';
const CHANGES=[
 ['2.1','Dec 19, 2026','Backup settings: automatic Google Drive backup on every change, daily or weekly, and a reminder when a backup is due.'],
 ['2.0','Dec 15, 2026','Automatic backup to your own Google Drive, with receipt photos, and Restore from Drive on a new phone (website version).'],
 ['1.9','Dec 8, 2026','About page with AVWORKS info and GCash support.'],
 ['1.8','Dec 8, 2026','Rotate saved receipt photos from the gallery or the entry.'],
 ['1.7','Dec 8, 2026','Receipts per page for printing: Auto, 1, 2, 4 or 6. Receipts-only PDF. Long receipts split into parts.'],
 ['1.6','Dec 8, 2026','Receipts gallery for the selected period.'],
 ['1.5','Dec 7, 2026','Crop and save receipt photos; attach them to the PDF report.'],
 ['1.4','Dec 4, 2026','Yellow AVWORKS footer.'],
 ['1.3','Dec 4, 2026','Company logo on the report header.'],
 ['1.2','Dec 4, 2026','PDF sized for 8.5×13 (long) paper, landscape.'],
 ['1.1','Dec 4, 2026','Company expense report format: columns, name, position, period, sign-offs.'],
 ['1.0','Dec 3, 2026','First release: scan receipts, monthly totals, CSV export.']];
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
 <div class="bk hide" id="bk" role="status"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span id="bkt"></span><button type="button" class="btn" id="bkb">Back up now</button></div>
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
  <button class="linkb hide" id="gdlink">Backup settings</button>
  <button class="linkb" id="backup">Backup</button>
  <label class="linkb" for="restore">Restore</label>
  <input type="file" id="restore" accept=".json,application/json" class="hide">
 </div>
</section>
</main>
<footer>© 2026 AVWORKS · Developed by A.Verador · <button class="ver" id="about">About</button> · <button class="ver" id="ver" aria-label="Version ${APP_VER} — what’s new">v${APP_VER}</button></footer>
<div class="ov full" id="aov"><div class="sheet rep about" role="dialog" aria-modal="true" aria-labelledby="ah">
 <div class="rbar"><h3 id="ah">About</h3><button class="ib" id="aclose" aria-label="Close">✕</button></div>
 <div class="agrid">
  <section class="atile">
   <div class="abrand"><svg width="52" height="52" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="6" fill="#16202a"/><path d="M8 5h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5-2 1.5z" fill="#ffd23f"/><path d="M11 10h6M11 13h6M11 16h4" stroke="#16202a" stroke-width="1.6" stroke-linecap="round"/></svg>
    <div><small>AVWORKS</small><b>Resibo Expense Tracker</b><span>Version ${APP_VER}</span></div></div>
   <p class="adesc">Scan receipts, fill in your company expense report, and print it with the receipts on 8.5×13 paper.</p>
   <dl class="arows"><div><dt>Developer</dt><dd>A.Verador</dd></div><div><dt>Email</dt><dd>avworks001@gmail.com</dd></div><div><dt>Built with</dt><dd id="abuilt"></dd></div><div><dt>Your data</dt><dd id="adata"></dd></div></dl>
   <p class="afoot">© 2026 AVWORKS · Developed by A.Verador</p>
  </section>
  <section class="asup" aria-labelledby="sup">
   <h4 id="sup"><span aria-hidden="true">♥</span> Support AVWORKS Free Apps</h4>
   <div class="qr"><img alt="AVWORKS GCash QR code" src="${GCASH_QR}"></div>
   <p class="scan">Scan with GCash</p>
   <p class="short">Free to use, always. If this app saved you time on your expense report, consider a small tip via GCash ☕ — salamat po!</p>
   <p class="long">AVWORKS apps are free, built by one developer for clinics and imaging teams. If this tool saves you time, a small GCash tip helps keep the updates and new free apps coming. Any amount is appreciated — salamat po!</p>
   <button class="btn" id="aqr">Save QR to scan from gallery</button>
   <a class="btn main amail" id="amail" href="mailto:avworks001@gmail.com">Email avworks001@gmail.com</a>
  </section>
 </div></div></div>
<div class="ov" id="wov"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="wh"><h3 id="wh">What’s new</h3><ol class="chg" id="chg"></ol>
 <div class="sbtns"><button type="button" class="btn main" id="wclose">Close</button></div></div></div>

<div class="ov" id="ov"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sh"><h3 id="sh">New entry</h3>
 <div class="crop hide" id="crop"><p class="note cnote">Drag the yellow corners around the receipt.</p>
  <div class="cwrap" id="cwrap"><canvas id="ccv"></canvas><div class="cbox" id="cbox"><i data-c="nw"></i><i data-c="ne"></i><i data-c="sw"></i><i data-c="se"></i></div></div>
  <div class="sbtns"><button type="button" class="btn" id="crot">Rotate</button><button type="button" class="btn" id="cfull">Use whole photo</button></div>
  <div class="sbtns"><button type="button" class="btn" id="ccancel">Cancel</button><button type="button" class="btn main" id="cok">Crop</button></div></div>
 <div class="prev hide" id="pv"><button type="button" class="thumb" id="rview" aria-label="View receipt photo"><img id="pimg" alt="Receipt photo"></button><div style="flex:1"><div id="pmsg"></div><div class="bar2 hide" id="pbar"><i></i></div>
  <div class="rbtns"><button type="button" class="linkb" id="rrot">Rotate</button><label class="linkb" for="ratt">Replace photo</label><button type="button" class="linkb del" id="rdel">Remove photo</button></div></div></div>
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
<div class="ov full dark" id="vov"><div class="viewer"><button class="ib" id="vclose" aria-label="Close">✕</button><img id="vimg" alt="Receipt photo"><div class="vbar" id="vbar"><span id="vcap"></span><button class="btn" id="vrot"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 1-2.3-5.7M20 4v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Rotate</button><button class="btn" id="vopen">Open entry</button></div></div></div>
<div class="ov" id="dov"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="dh"><h3 id="dh"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-4px;margin-right:6px"><path d="M8 3h8l6 10-4 7H6l-4-7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 3l6 10h8M2 13h12l-4 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>Backup settings</h3>
 <div id="dbody"></div>
 <div class="sbtns"><button type="button" class="btn" id="dclose">Close</button></div></div></div>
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
 if(!EMB&&typeof gdMark==='function'){remChanged();gdMark();bkUpdate()}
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
$('#f').onsubmit=async ev=>{ev.preventDefault();gdGesture();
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
$('#delb').onclick=()=>{if(!editing)return;gdGesture();removed=editing;S.expenses=S.expenses.filter(x=>x!==editing);closeForm();render();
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
$('#sf').onsubmit=ev=>{ev.preventDefault();gdGesture();S.settings={company:$('#sc').value.trim(),name:$('#sn').value.trim(),position:$('#sp').value.trim(),logo:draftLogo};loadLogo();$('#sov').classList.remove('on');persist();if($('#rov').classList.contains('on'))renderReport()};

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
let vMode='form';
function openViewer(u,mode,cap){vMode=mode;$('#vimg').src=u;$('#vcap').textContent=cap||'';$('#vopen').classList.toggle('hide',mode!=='gallery');$('#vov').classList.add('on')}
$('#rview').onclick=()=>{if(thumbUrl)openViewer(thumbUrl,'form','')};
function loadUrl(u){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=u})}
async function rotatedBlob(u){const im=await loadUrl(u);const t=document.createElement('canvas');t.width=im.naturalWidth;t.height=im.naturalHeight;t.getContext('2d').drawImage(im,0,0);return jpeg(rot90(t),.9)}
let rotBusy=false;
/* in the form: rotation becomes the new photo, saved with the entry */
async function rotateInForm(){if(rotBusy||!thumbUrl)return;rotBusy=true;
 try{pendRc=await rotatedBlob(thumbUrl);rcRemoved=false;setThumb(URL.createObjectURL(pendRc));$('#pmsg').textContent='Rotated — tap Save to keep it.';if($('#vov').classList.contains('on'))$('#vimg').src=thumbUrl}
 catch(e){status('Couldn’t rotate the photo')}finally{rotBusy=false}}
$('#rrot').onclick=rotateInForm;
/* receipts gallery */
let galUrls=[],vEntry=null,vTile=null,galToken=0;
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
  t.onclick=()=>{const cur=t.querySelector('img').src;if(!cur)return;vEntry=e;vTile=t;openViewer(cur,'gallery',shortD(e.date)+' · '+peso(e.amount)+(e.purpose?' · '+e.purpose:''))};
 }
}
$('#opengal').onclick=openGallery;
$('#vrot').onclick=async()=>{
 if(vMode==='form'){await rotateInForm();return}
 const e=vEntry;if(rotBusy||!e||!e.img)return;rotBusy=true;const b=$('#vrot');b.disabled=true;
 try{const blob=await rotatedBlob($('#vimg').src);const ref=await RC.put(blob);const old=e.img;e.img=ref;persist();RC.del(old);
  const u=URL.createObjectURL(blob);galUrls.push(u);$('#vimg').src=u;if(vTile)vTile.querySelector('img').src=u;status('Rotated and saved')}
 catch(x){status(RC.can()?'Couldn’t save the rotated photo':'Photos can’t be saved in this view')}
 finally{rotBusy=false;b.disabled=false}};$('#gclose').onclick=closeGallery;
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
 deliver('resibo-backup-'+today()+'.json',new Blob([JSON.stringify(out)],{type:'application/json'}));if(!EMB){REMST.last=Date.now();remSave();bkUpdate()}};
let pending=null;
$('#restore').onchange=async ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;
 try{const d=JSON.parse(await f.text());if(!Array.isArray(d.expenses))throw 0;pending=migrate(d);pending._rc=d.receipts&&typeof d.receipts==='object'?d.receipts:{};
  $('#cmsg').textContent='This backup has '+pending.expenses.length+' entries. It will replace the '+S.expenses.length+' here.';$('#cov').classList.add('on')}
 catch(e){status('That file isn’t a Resibo backup')}};
$('#cno').onclick=()=>{pending=null;$('#cov').classList.remove('on')};
$('#cyes').onclick=async()=>{$('#cov').classList.remove('on');if(!pending)return;const p=pending,rc=p._rc||{},dp=p._drive||null;delete p._rc;delete p._drive;pending=null;
 if(!EMB){try{const db=await idb();await tx(db,'readwrite',s=>s.clear());
  const ims=p.expenses.filter(e=>e.img&&e.img.startsWith('i:'));let k=0;
  for(const e of ims){k++;
   if(dp){const id=dp[e.img];if(!id){e.img='';continue}status('Restoring receipt photos '+k+' of '+ims.length+'…');
    try{const b=await gdApi('GET','https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(id)+'?alt=media',null,null,'blob');await tx(db,'readwrite',s=>s.put(b,e.img.slice(2)))}catch(x){e.img=''}}
   else{const d=rc[e.img];if(typeof d==='string'&&/^data:image\/(jpeg|png);base64,/.test(d)){const b=await (await fetch(d)).blob();await tx(db,'readwrite',s=>s.put(b,e.img.slice(2)))}else e.img=''}}
  if(dp){GD.st.photos={};for(const e of p.expenses)if(e.img&&dp[e.img])GD.st.photos[e.img]=dp[e.img];GD.save()}
 }catch(x){p.expenses.forEach(e=>e.img='')}}
 S=p;persist();render();status('Backup restored')};

/* ---------- Google Drive backup (phone version, each person's own Google account) ---------- */
const GD_ID=String((window.RESIBO_CONFIG&&window.RESIBO_CONFIG.googleClientId)||'').trim();
const GD_OK=!EMB&&/\.apps\.googleusercontent\.com$/.test(GD_ID)&&(location.protocol==='https:'||location.hostname==='localhost');
const GD_FILE='Resibo backup.json',GD_FOLDER='Resibo Backups',GAPI='https://www.googleapis.com';
const GD={st:{},token:'',exp:0,client:null,loadP:null,res:null,rej:null,
 save(){try{localStorage.setItem('resibo-gd',JSON.stringify(GD.st))}catch(e){}},
 on(){return GD_OK&&!!GD.st.email}};
try{GD.st=JSON.parse(localStorage.getItem('resibo-gd'))||{}}catch(e){GD.st={}}
const gdValid=()=>!!GD.token&&Date.now()<GD.exp;
function gdLoad(){
 if(window.google&&google.accounts&&google.accounts.oauth2)return Promise.resolve();
 if(GD.loadP)return GD.loadP;
 GD.loadP=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=res;s.onerror=()=>{GD.loadP=null;rej(new Error('offline'))};document.head.appendChild(s)});
 return GD.loadP;
}
/* ask Google for access; call it straight from a tap so the sign-in window isn't blocked */
function gdAsk(prompt){
 return new Promise((res,rej)=>{
  if(!(window.google&&google.accounts&&google.accounts.oauth2)){rej(new Error('notloaded'));return}
  if(!GD.client)GD.client=google.accounts.oauth2.initTokenClient({client_id:GD_ID,
   scope:'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.email',
   callback:r=>{const f=r&&r.access_token?GD.res:GD.rej;GD.res=GD.rej=null;if(r&&r.access_token){GD.token=r.access_token;GD.exp=Date.now()+((+r.expires_in||3600)-120)*1000;f&&f(r.access_token);if(gdDirty&&gdDue())gdSoon(800)}else f&&f(new Error((r&&r.error)||'denied'))},
   error_callback:e=>{const f=GD.rej;GD.res=GD.rej=null;f&&f(new Error((e&&e.type)||'popup'))}});
  GD.res=res;GD.rej=rej;
  const o={prompt};if(GD.st.email)o.login_hint=GD.st.email;GD.client.requestAccessToken(o);
 });
}
function gdGesture(){if(GD.on()&&gdDue()&&!gdValid()&&window.google&&google.accounts&&google.accounts.oauth2)gdAsk('').catch(()=>{})}
async function gdApi(method,url,body,headers,as){
 if(!gdValid())throw new Error('auth');
 const r=await fetch(url,{method,body,headers:Object.assign({Authorization:'Bearer '+GD.token},headers||{})});
 if(r.status===401){GD.token='';throw new Error('auth')}
 if(r.status===404)throw new Error('missing');
 if(!r.ok)throw new Error('http'+r.status);
 return as==='blob'?r.blob():as==='none'?null:r.json();
}
const gdQ=q=>gdApi('GET',GAPI+'/drive/v3/files?spaces=drive&orderBy=modifiedTime%20desc&fields=files(id,name,modifiedTime,size)&q='+encodeURIComponent(q));
const qs=v=>"'"+String(v).replace(/\\/g,'\\\\').replace(/'/g,"\\'")+"'";
async function gdFolder(){
 if(GD.st.folderId){try{const f=await gdApi('GET',GAPI+'/drive/v3/files/'+GD.st.folderId+'?fields=id,trashed');if(!f.trashed)return f.id}catch(e){if(e.message==='auth')throw e}}
 const found=await gdQ('name='+qs(GD_FOLDER)+" and mimeType='application/vnd.google-apps.folder' and trashed=false");
 const id=found.files&&found.files[0]?found.files[0].id:(await gdApi('POST',GAPI+'/drive/v3/files?fields=id',JSON.stringify({name:GD_FOLDER,mimeType:'application/vnd.google-apps.folder'}),{'Content-Type':'application/json'})).id;
 GD.st.folderId=id;GD.save();return id;
}
async function gdCreate(name,blob,type,parent){
 const b='resibo'+rid()+rid(),meta=JSON.stringify({name,parents:[parent]});
 const body=new Blob(['--'+b+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+meta+'\r\n--'+b+'\r\nContent-Type: '+type+'\r\n\r\n',blob,'\r\n--'+b+'--'],{type:'multipart/related; boundary='+b});
 return (await gdApi('POST',GAPI+'/upload/drive/v3/files?uploadType=multipart&fields=id',body,{'Content-Type':'multipart/related; boundary='+b})).id;
}
async function gdPut(id,name,blob,type,parent){
 if(id){try{await gdApi('PATCH',GAPI+'/upload/drive/v3/files/'+id+'?uploadType=media&fields=id',blob,{'Content-Type':type});return id}catch(e){if(e.message!=='missing')throw e}}
 return gdCreate(name,blob,type,parent);
}
const SCHED={off:['Off',0,'Only when you tap Back up now.'],change:['Every change',0,'Backs up a few seconds after you add, edit or delete an entry.'],daily:['Daily',864e5,'Once a day — after your first change of the day.'],weekly:['Weekly',6048e5,'Once a week — after your first change of the week.']};
const gdMode=()=>SCHED[GD.st.mode]?GD.st.mode:(GD.st.auto===false?'off':'change');
const gdDue=()=>{const m=gdMode();if(m==='off')return false;if(m==='change')return true;return !GD.st.last||Date.now()-GD.st.last>=SCHED[m][1]};
let gdDirty=!!GD.st.pending,gdBusy=false,gdT=null;
function setDirty(v){gdDirty=v;GD.st.pending=v;GD.save()}
function gdSoon(ms){clearTimeout(gdT);gdT=setTimeout(()=>gdSync(false),ms)}
function gdMark(){if(!GD.on())return;setDirty(true);if(gdDue()&&gdValid())gdSoon(2500);gdNote();bkUpdate()}
async function gdSync(manual){
 if(!GD.on())return;
 if(gdBusy){setDirty(true);return}
 if(!gdValid()){setDirty(true);gdNote();bkUpdate();return}
 gdBusy=true;gdDirty=false;bkUpdate();gdNote('Backing up to Google Drive…');
 try{
  const folder=await gdFolder(),photos=GD.st.photos||(GD.st.photos={});
  const need=S.expenses.filter(e=>e.img&&e.img.startsWith('i:')&&!photos[e.img]);let k=0;
  for(const e of need){k++;if(need.length>1)gdNote('Backing up receipt photos '+k+' of '+need.length+'…');
   const b=await RC.blob(e.img);if(!b)continue;photos[e.img]=await gdCreate('Receipt '+e.date+' '+e.img.slice(2)+'.jpg',b,'image/jpeg',folder);GD.save()}
  const used=new Set(S.expenses.map(e=>e.img));
  for(const r of Object.keys(photos))if(!used.has(r)){gdApi('DELETE',GAPI+'/drive/v3/files/'+photos[r],null,null,'none').catch(()=>{});delete photos[r]}
  const data=JSON.stringify(Object.assign({},S,{app:'Resibo Expense Tracker',ver:APP_VER,savedAt:new Date().toISOString(),drivePhotos:photos}));
  GD.st.fileId=await gdPut(GD.st.fileId,GD_FILE,new Blob([data],{type:'application/json'}),'application/json',folder);
  GD.st.last=Date.now();GD.st.pending=gdDirty;GD.save();gdNote();if(manual)status('Backed up to Google Drive');
  }catch(e){setDirty(true);gdNote(e.message==='auth'?'':e.message==='offline'||!navigator.onLine?'Offline — will back up to Google Drive when you’re online':'Google Drive backup didn’t finish — it will try again');if(manual&&e.message!=='auth')status('Google Drive backup failed')}
 finally{gdBusy=false;bkUpdate();if($('#dov').classList.contains('on'))renderDrive();if(gdDirty&&gdValid()&&gdDue())gdSoon(15000)}
}
const ago=t=>{const m=Math.round((Date.now()-t)/60000),h=Math.round(m/60),d=Math.round(m/1440);return m<1?'just now':m<60?m+' min ago':h<24?h+(h===1?' hour':' hours')+' ago':d<7?d+(d===1?' day':' days')+' ago':new Date(t).toLocaleDateString('en-PH',{month:'short',day:'numeric'})};
function gdNote(msg){
 if(EMB)return;const w=$('#where');
 if(msg){w.textContent=msg;return}
 if(!GD.on()){w.textContent=GD_OK?'Your entries are saved only on this phone. Use Backup, or turn on Google Drive in Backup settings.':'Your entries are saved only on this phone. Use Backup to keep a copy.';return}
 const m=gdMode(),tag=m==='off'?' · automatic backup off':' · automatic: '+SCHED[m][0].toLowerCase();
 w.textContent=(GD.st.last?'Backed up to Google Drive ('+GD.st.email+') · '+ago(GD.st.last):'Google Drive connected ('+GD.st.email+') — not backed up yet')+tag;
}
const chips=(id,opts,cur)=>`<div class="laysel" id="${id}" role="radiogroup">${Object.entries(opts).map(([k,v])=>`<button type="button" role="radio" data-k="${k}" aria-checked="${k===cur}">${esc(v[0])}</button>`).join('')}</div>`;
function renderDrive(){
 const b=$('#dbody');let h='<h4 class="bh">Google Drive</h4>';
 if(!GD_OK)h+='<p class="note left">Automatic Google Drive backup isn’t switched on for this copy of the app yet.</p>';
 else if(!GD.on())h+=`<p>Back up your entries and receipt photos to <b>your own Google Drive</b>, automatically.</p>
  <ul class="dlist"><li>Sign in with your own Google account. Each person’s backups stay in their own Drive.</li><li>Resibo can only see the files it creates — a folder called <b>Resibo Backups</b>. It can’t see anything else in your Drive.</li><li>On a new phone, connect the same Google account and tap <b>Restore from Drive</b>.</li></ul>
  <button class="btn main wide" id="dcon">Connect Google Drive</button><p class="err" id="derr"></p>`;
 else{const m=gdMode();h+=`<dl class="arows drows"><div><dt>Account</dt><dd>${esc(GD.st.email)}</dd></div><div><dt>Last backup</dt><dd>${GD.st.last?esc(ago(GD.st.last)):'Not yet'}${GD.st.pending&&!gdBusy?' · changes waiting':''}</dd></div><div><dt>In your Drive</dt><dd>Folder “${GD_FOLDER}” · ${Object.keys(GD.st.photos||{}).length} receipt photos</dd></div></dl>
  <h5 class="bsub">Automatic backup</h5>${chips('dmode',SCHED,m)}<p class="note left" id="dmnote">${esc(SCHED[m][2])}</p>
  <div class="sbtns"><button class="btn main" id="dnow">Back up now</button><button class="btn" id="drest">Restore from Drive</button></div>
  <p class="note left">Backups run while the app is open. Google access lasts about an hour, so a Google window may flash briefly when a backup starts after that.</p>
  <button class="linkb del" id="ddis">Disconnect Google Drive</button><p class="err" id="derr"></p>`}
 if(!GD.on())h+=`<h4 class="bh">Backup file reminder</h4><p class="note left">Shows a reminder on the main screen when it’s time to save a backup file to your phone.</p>
  ${chips('rmode',REM,REMST.every)}<p class="note left">${REMST.last?'Last backup file: '+esc(ago(REMST.last)):'No backup file saved yet.'}</p>
  <div class="sbtns"><button class="btn" id="bfile">Save backup file now</button><label class="btn" for="restore">Restore from file</label></div>`;
 b.innerHTML=h;
 document.querySelectorAll('#rmode button').forEach(x=>x.onclick=()=>{REMST.every=x.dataset.k;remSave();bkUpdate();renderDrive()});
 const bf=$('#bfile');if(bf)bf.onclick=()=>$('#backup').click();
 const c=$('#dcon');
 if(c){c.disabled=true;c.textContent='Loading Google sign-in…';
  gdLoad().then(()=>{c.disabled=false;c.textContent='Connect Google Drive'},()=>{c.textContent='Connect Google Drive';$('#derr').textContent='Can’t reach Google right now — check your internet and try again.';c.disabled=false;c.onclick=()=>renderDrive()});
  c.onclick=gdConnect;return}
 if(!GD.on())return;
 document.querySelectorAll('#dmode button').forEach(x=>x.onclick=()=>{GD.st.mode=x.dataset.k;delete GD.st.auto;GD.save();renderDrive();gdNote();bkUpdate();if(gdDirty&&gdDue())gdTap(()=>gdSync(false))});
 $('#dnow').onclick=()=>gdTap(()=>gdSync(true));
 $('#drest').onclick=()=>gdTap(gdRestore);
 $('#ddis').onclick=()=>{try{if(GD.token)google.accounts.oauth2.revoke(GD.token,()=>{})}catch(e){}GD.st={};GD.token='';gdDirty=false;GD.save();gdNote();bkUpdate();renderDrive();status('Google Drive disconnected — your Drive files were kept')};
 gdLoad().catch(()=>{});
}
/* reminder banner + backup-file reminder */
const REM={off:['Off',0],weekly:['Weekly',6048e5],monthly:['Monthly',2592e6]};
let REMST={every:'weekly',last:0,since:0,changed:0};try{Object.assign(REMST,JSON.parse(localStorage.getItem('resibo-rem'))||{})}catch(e){}
if(!REM[REMST.every])REMST.every='weekly';
function remSave(){try{localStorage.setItem('resibo-rem',JSON.stringify(REMST))}catch(e){}}
function remChanged(){REMST.changed=Date.now();if(!REMST.since)REMST.since=REMST.changed;remSave()}
function bkUpdate(){
 if(EMB)return;const bn=$('#bk');let txt='',act='';
 if(GD.on()){if(gdMode()!=='off'&&gdDirty&&gdDue()&&!gdValid()&&!gdBusy){txt=GD.st.last?'Google Drive backup is due — last one was '+ago(GD.st.last)+'.':'Your entries aren’t backed up to Google Drive yet.';act='drive'}}
 else if(REMST.every!=='off'&&S.expenses.length&&REMST.changed>(REMST.last||0)&&Date.now()-(REMST.last||REMST.since||Date.now())>=REM[REMST.every][1]){
  txt=REMST.last?'Time to back up — your last backup file was '+ago(REMST.last)+'.':'You haven’t saved a backup yet. Keep a copy in case you change phones.';act='file'}
 bn.classList.toggle('hide',!txt);$('#bkt').textContent=txt;bn.dataset.act=act;
}
$('#bkb').onclick=()=>{const a=$('#bk').dataset.act;if(a==='drive')gdTap(()=>gdSync(true));else if(a==='file')$('#backup').click()};
/* run a Drive action from a tap: renew access first if needed (popup must start inside the tap) */
function gdTap(fn){
 const e=$('#derr');if(e)e.textContent='';
 if(gdValid()){fn();return}
 if(!(window.google&&google.accounts&&google.accounts.oauth2)){gdLoad().then(()=>{if(e)e.textContent='Google sign-in is ready — tap the button again.'},()=>{if(e)e.textContent='Can’t reach Google right now — check your internet.'});return}
 gdAsk('').then(fn,x=>{if(e)e.textContent=x.message==='popup_closed'?'Sign-in window was closed.':'Couldn’t connect to Google: '+x.message});
}
async function gdConnect(){
 const er=$('#derr');er.textContent='';
 let tok;try{tok=await gdAsk('consent')}catch(e){er.textContent=e.message==='popup_closed'?'Sign-in window was closed.':e.message==='popup_failed_to_open'?'The sign-in window was blocked — allow pop-ups for this site and try again.':'Couldn’t connect: '+e.message;return}
 try{
  const u=await (await fetch(GAPI+'/oauth2/v3/userinfo',{headers:{Authorization:'Bearer '+tok}})).json();
  GD.st={email:u.email||'your Google account',mode:'change',photos:{}};GD.save();
  const ex=await gdQ('name='+qs(GD_FILE)+' and trashed=false');
  if(ex.files&&ex.files.length&&!S.expenses.length){renderDrive();gdNote();await gdRestore();return}
  if(ex.files&&ex.files.length){GD.st.fileId=ex.files[0].id;
   try{const d=await gdApi('GET',GAPI+'/drive/v3/files/'+ex.files[0].id+'?alt=media');const dp=d&&d.drivePhotos||{},mine=new Set(S.expenses.map(e=>e.img));
    for(const r of Object.keys(dp))if(mine.has(r))GD.st.photos[r]=dp[r]}catch(x){}
   GD.save()}
  renderDrive();setDirty(true);gdSync(true);
 }catch(e){er.textContent='Connected, but Google Drive didn’t answer: '+e.message}
}
async function gdRestore(){
 const er=$('#derr');if(er)er.textContent='';
 try{
  const ex=await gdQ('name='+qs(GD_FILE)+' and trashed=false');const f=ex.files&&ex.files[0];
  if(!f){if(er)er.textContent='No Resibo backup found in this Google Drive yet.';return}
  const d=await gdApi('GET',GAPI+'/drive/v3/files/'+f.id+'?alt=media');
  if(!d||!Array.isArray(d.expenses))throw new Error('That backup file couldn’t be read');
  pending=migrate(d);pending._drive=d.drivePhotos&&typeof d.drivePhotos==='object'?d.drivePhotos:{};GD.st.fileId=f.id;GD.save();
  const when=d.savedAt?new Date(d.savedAt).toLocaleString('en-PH',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'}):'';
  $('#cmsg').textContent='Google Drive backup'+(when?' from '+when:'')+' has '+pending.expenses.length+' entries. It will replace the '+S.expenses.length+' on this phone.';
  $('#dov').classList.remove('on');$('#cov').classList.add('on');
 }catch(e){if(er)er.textContent='Couldn’t restore: '+e.message}
}
if(!EMB){$('#gdlink').classList.remove('hide');bkUpdate();setInterval(bkUpdate,60000);if(GD.on())gdLoad().catch(()=>{})}
$('#gdlink').onclick=()=>{renderDrive();$('#dov').classList.add('on')};
$('#dclose').onclick=()=>$('#dov').classList.remove('on');
addEventListener('online',()=>{if(gdDirty&&gdValid())gdSoon(1000)});

/* ---------- version ---------- */
$('#chg').innerHTML=CHANGES.map(c=>`<li><b>v${esc(c[0])}</b> <span>${esc(c[1])}</span><p>${esc(c[2])}</p></li>`).join('');
$('#ver').onclick=()=>$('#wov').classList.add('on');$('#wclose').onclick=()=>$('#wov').classList.remove('on');
$('#wov').onclick=e=>{if(e.target.id==='wov')$('#wov').classList.remove('on')};

/* ---------- about ---------- */
$('#abuilt').textContent=EMB?'HTML & JavaScript · Claude (receipt reading) · jsPDF':'HTML & JavaScript · Tesseract.js (on-phone receipt reading) · jsPDF';
$('#adata').textContent=EMB?'Saved with this page in your Claude account':'Saved only on this phone — use Backup to keep a copy';
$('#amail').href='mailto:avworks001@gmail.com?subject='+encodeURIComponent('Resibo Expense Tracker v'+APP_VER);
$('#amail').addEventListener('click',()=>{try{navigator.clipboard.writeText('avworks001@gmail.com').then(()=>status('Email address copied'),()=>{})}catch(e){}});
$('#aqr').onclick=async()=>{const b=await (await fetch(GCASH_QR)).blob();deliver('AVWORKS GCash QR.png',b)};
$('#about').onclick=()=>$('#aov').classList.add('on');$('#aclose').onclick=()=>$('#aov').classList.remove('on');

/* ---------- boot ---------- */
loadLogo();
$('#where').textContent=EMB?'Your entries are saved with this page.':'Your entries are saved only on this phone. Use Backup to keep a copy.';
render();
if(!EMB){gdNote();bkUpdate()}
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
