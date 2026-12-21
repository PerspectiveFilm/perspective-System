
(function(){
/* ============================================================
   PERSPECTIVE FILM — CLIENT PORTAL SYSTEM (front-end)
   One page for every client. Each client logs in and sees only their own portal.
   Admin sees all clients, edits everything, adds new clients.
============================================================ */
var API = "https://script.google.com/macros/s/AKfycbxiTPYAUyOGv5AymcMW6rKjYxwYSQSBKVBtD1bnpy6QOEguh83nbZ5oKaVMHCEMoi8H/exec";
var LOGO = "https://images.squarespace-cdn.com/content/v1/672817584c60e90673beb22f/4b3d3ea2-b028-48e8-b386-abdd0a3f012f/erer.png?format=500w";
var TK = 'pfp-token';

var root = document.getElementById('pfp-root');
if (!root) { root = document.createElement('div'); root.id = 'pfp-root'; var _p=document.currentScript && document.currentScript.parentNode; (_p && _p.tagName!=='HEAD' ? _p : document.body).appendChild(root); }
(function(){ var st=document.createElement('style'); st.textContent=
 '.smp-chip.c-scheduled{background:#e8f0ff;color:#2457c5}.smp-chip.c-posted,.smp-chip.c-active{background:#e3f5ea;color:#1f7a45}.smp-chip.c-paused{background:#fff4e0;color:#a26300}.smp-chip.c-ended{background:#eee;color:#666}'+
 '.pfp-typesel{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:4px}.pfp-typesel label{flex:1;min-width:180px;border:1px solid #ddd;border-radius:14px;padding:12px 14px;cursor:pointer;font-size:14px;display:flex;gap:8px;align-items:center;background:#fff}'+
 '.pfp-addform .pfp-typesel{grid-column:1/-1}'+
 '.pfp-namerow{display:flex;align-items:center;gap:18px}.pfp-namerow h1{margin:0}'+
 '.pfp-clogo{flex-shrink:0;display:block;width:72px;height:72px;border-radius:18px;background:transparent;padding:0;overflow:hidden;box-sizing:border-box}.pfp-clogo img{width:100%;height:100%;object-fit:cover;display:block;max-width:none}'+
 '@media(max-width:860px){.pfp-namerow{gap:12px}.pfp-clogo{width:52px;height:52px;border-radius:14px}}'+
 '.pfp-logoset{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:12px}.pfp-logoset .pfp-clogo{background:#f4f4f4}.pfp-logoset .pfp-nologo{font-size:13px;color:#888}'+
 '.pfp-upl{display:inline-flex;align-items:center;border:1.5px solid #111;border-radius:999px;padding:7px 16px;font-size:13px;font-weight:600;cursor:pointer;background:#fff}.pfp-upl input{display:none}'+
 '.pfp-crop{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px}'+
 '.pfp-cropbox{background:#fff;border-radius:24px;padding:24px;width:340px;max-width:100%;font-family:Inter,-apple-system,sans-serif;color:#111}.pfp-cropbox h3{margin:0 0 4px;font-size:20px;font-weight:600}.pfp-cropbox p{margin:0 0 14px;font-size:13px;color:#777}'+
 '.pfp-cropview{position:relative;width:280px;height:280px;margin:0 auto;border-radius:18px;overflow:hidden;cursor:grab;touch-action:none;background:#fff;background-image:linear-gradient(45deg,#eee 25%,transparent 25%,transparent 75%,#eee 75%),linear-gradient(45deg,#eee 25%,transparent 25%,transparent 75%,#eee 75%);background-size:16px 16px;background-position:0 0,8px 8px;box-shadow:inset 0 0 0 1.5px #111}'+
 '.pfp-cropview img{position:absolute;max-width:none;user-select:none;-webkit-user-drag:none;pointer-events:none}'+
 '.pfp-zoom{width:100%;margin:16px 0 6px;accent-color:#111}.pfp-cropbtns{display:flex;justify-content:flex-end;gap:12px;align-items:center;margin-top:8px}.pfp-cropbtns button{font-family:inherit;font-size:14px;font-weight:600;cursor:pointer;border-radius:999px;padding:10px 20px}.pfp-cropbtns [data-c=cancel]{background:#fff;border:1.5px solid #111;color:#111}.pfp-cropbtns [data-c=save]{background:#2e9e5b;border:0;color:#fff}'+
 '.pfp-mcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}.pfp-mcard{display:flex;flex-direction:column;align-items:flex-start;gap:4px;background:#f4f4f4;border:0;border-radius:18px;padding:16px 18px;cursor:pointer;font-family:inherit;text-align:left;color:#111;transition:.2s}.pfp-mcard:hover{background:#e9e9e9}.pfp-mcard b{font-family:Newsreader,Georgia,serif;font-weight:400;font-size:20px}.pfp-mcard span{font-size:13px;color:#6b6b6b}.pfp-mcard i{font-style:normal;margin-top:8px;font-size:12px;font-weight:600;background:#2e9e5b;color:#fff;border-radius:999px;padding:5px 14px}'+
 '.pfp-calmod{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:40px 16px;overflow-y:auto}.pfp-calbg{position:fixed;inset:0;background:rgba(0,0,0,.5)}.pfp-calwin{position:relative;background:#fff;border-radius:24px;padding:26px 28px;width:760px;max-width:100%;box-sizing:border-box;font-family:Inter,-apple-system,sans-serif;color:#111;box-shadow:0 20px 60px rgba(0,0,0,.25)}'+
 '.pfp-calx{border:0;background:#f0f0f0;width:36px;height:36px;border-radius:50%;cursor:pointer;font-size:15px;flex-shrink:0}.pfp-calwin .pfp-calhead{align-items:center}@media(max-width:860px){.pfp-calmod{padding:12px 8px}.pfp-calwin{padding:18px 16px;border-radius:20px}}'+
 '.pfp-calwin{width:900px !important}.pfp-calhead h3{font-size:34px !important;font-family:Newsreader,Georgia,serif !important;font-weight:400 !important;margin:0}.pfp-eyb{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#888;margin-bottom:4px}.pfp-cnt{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#888}.pfp-calwin .pfp-calhead{align-items:flex-start !important;margin-bottom:22px}'+
 '.pfp-glh{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:8px;margin-bottom:10px}.pfp-glh h4,.pfp-sch{font-family:Newsreader,Georgia,serif;font-weight:400;font-size:22px;margin:0}.pfp-sch{margin:26px 0 12px}'+
 '.pfp-leg{display:flex;gap:14px;font-size:12px;color:#555}.pfp-leg span{display:flex;align-items:center;gap:6px}.pfp-leg i{width:12px;height:12px;border-radius:4px;display:inline-block}'+
 '.t-photo{background:#e6e6e6}.t-video{background:#111}.t-carousel{background:#fff;box-shadow:inset 0 0 0 1.5px #111}'+
 '.pfp-grid{display:grid;grid-template-columns:repeat(7,1fr);border:1px solid #e4e4e4;border-radius:16px;overflow:hidden}.pfp-gd{font-size:10px;letter-spacing:1.5px;text-align:center;padding:8px 0;color:#888;background:#fafafa;border-bottom:1px solid #e4e4e4}'+
 '.pfp-gc{min-height:74px;border-right:1px solid #eee;border-bottom:1px solid #eee;padding:6px 8px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;box-sizing:border-box}.pfp-gc:nth-child(7n){border-right:0}.pfp-gc small{position:absolute;top:5px;left:7px;font-size:10px;color:#999}'+
 '.pfp-gc[data-act]{cursor:pointer}.pfp-gc b{font-family:Newsreader,Georgia,serif;font-weight:400;font-size:15px}.pfp-gc em{font-style:normal;font-size:9px;letter-spacing:1.5px;text-transform:uppercase;opacity:.7}.pfp-gc.t-video{color:#fff}.pfp-gc.t-video small{color:#aaa}.pfp-gc.empty{background:#fcfcfc}'+
 '.pfp-mnote{width:100%;box-sizing:border-box;margin-top:12px;min-height:52px;font-size:13px}.pfp-mnotev{margin:12px 0 0;font-size:13px;font-style:italic;color:#555;text-align:center}'+
 '.pfp-pcs{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:760px){.pfp-pcs{grid-template-columns:1fr}.pfp-gc{min-height:54px;padding:4px}.pfp-gc b{font-size:12px}.pfp-gc em{display:none}}'+
 '.pfp-pc{border:1px solid #e4e4e4;border-radius:18px;overflow:hidden;background:#fff;scroll-margin-top:20px}.pfp-pc.editing{box-shadow:0 0 0 1.5px #111}.pfp-pch{background:#111;color:#fff;text-align:center;font-size:11px;letter-spacing:2px;padding:9px 0}.pfp-pch b{font-family:Newsreader,Georgia,serif;font-weight:400;font-size:18px;letter-spacing:0;margin:0 4px}'+
 '.pfp-pcb{padding:14px 16px}.pfp-pcm{display:flex;justify-content:space-between;align-items:center;font-size:11px;letter-spacing:1.5px;font-weight:600;margin-bottom:10px}.pfp-tb{font-style:normal;font-size:10px;letter-spacing:1px;text-transform:uppercase;border-radius:999px;padding:3px 10px}.pfp-tb.t-video{color:#fff}'+
 '.pfp-chipbtn{border:1.5px solid #111;background:#fff;border-radius:999px;padding:4px 12px;font-size:11px;font-weight:600;letter-spacing:1px;text-transform:uppercase;cursor:pointer;font-family:inherit;color:#111}'+
 '.pfp-media{margin-top:12px;display:grid;gap:6px}.pfp-media.multi{grid-template-columns:1fr 1fr}.pfp-media a{position:relative;display:block;border-radius:12px;overflow:hidden;background:#f0f0f0;aspect-ratio:4/5}.pfp-media img{width:100%;height:100%;object-fit:cover;display:block}'+
 '.pfp-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:44px;height:44px;border-radius:12px;background:rgba(0,0,0,.7);color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px}.pfp-ext{position:absolute;top:8px;right:8px;width:26px;height:26px;border-radius:8px;background:rgba(0,0,0,.6);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center}'+
 '.pfp-links{min-height:44px !important;font-size:12px}'+
 '.pfp-actsel{width:auto !important;max-width:220px}.pfp-actday{font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#888;margin:16px 0 6px}.pfp-actday:first-child{margin-top:0}.pfp-actrow{display:flex;gap:12px;align-items:baseline;padding:9px 14px;background:#f4f4f4;border-radius:12px;margin-bottom:6px;font-size:14px}.pfp-acttime{color:#888;font-size:12px;min-width:62px}.pfp-actrow b{font-weight:600;white-space:nowrap}.pfp-actx{color:#333}@media(max-width:760px){.pfp-actrow{flex-wrap:wrap;gap:4px 10px}}'+
 '#pfp-root p.pfp-statnote,.smp p.pfp-statnote{margin:8px 0 0 !important;font-size:11px !important;line-height:1.45 !important;color:rgba(255,255,255,.55) !important;font-style:italic !important;max-width:640px}'+
 '.smp-soc.s-gdrive{background:#fff !important;display:flex;align-items:center;justify-content:center}'+
 '.pfp-grip{cursor:grab;color:#bbb;font-size:14px;letter-spacing:-3px;margin-right:-4px;user-select:none}[data-dk]{cursor:grab}.pfp-dragging{opacity:.4}.pfp-dropb{box-shadow:0 -3px 0 #2e9e5b;border-radius:16px}.pfp-dropa{box-shadow:0 3px 0 #2e9e5b;border-radius:16px}'+
 '.pfp-pdel{margin-left:auto;border:0;background:none;color:#b0b0b0;width:24px;height:24px;padding:0;display:flex;align-items:center;justify-content:center;border-radius:6px;cursor:pointer;flex-shrink:0}.pfp-pdel:hover{color:#c0392b;background:#fbe7e5}.pfp-pedit{margin-left:auto}.pfp-pedit:hover{color:#111 !important;background:#eee !important}.pfp-pedit+.pfp-pdel{margin-left:2px}.pfp-pdel svg{display:block;pointer-events:none}.smp-idate+.pfp-pdel{margin-left:10px}.pfp-ren{flex:1}'+
 '.pfp-autosave{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:18px;position:sticky;bottom:12px;background:#fff;border-radius:999px;padding:8px 8px 8px 18px;box-shadow:0 4px 20px rgba(0,0,0,.1);font-size:13px;color:#555}.pfp-autosave .pfp-big{margin:0 !important;width:auto !important}'+
 '.pfp-pcb>.smp-in,.pfp-pnform .smp-in{width:100%;box-sizing:border-box;margin-top:8px;display:block}.pfp-pcb>textarea.smp-in{min-height:120px;resize:vertical;line-height:1.5}.pfp-pcb>textarea.pfp-links{min-height:44px}.pfp-pcb .pfp-pg3 .smp-in{width:100%;box-sizing:border-box}'+
 '.pfp-gc.add:hover{background:#f6f6f6}.pfp-plus{opacity:0;font-size:22px;color:#aaa;transition:.15s}.pfp-gc.add:hover .pfp-plus{opacity:1}.pfp-gc.hasimg{background-size:cover;background-position:center;color:#fff}.pfp-gc.hasimg:before{content:"";position:absolute;inset:0;background:rgba(0,0,0,.45)}.pfp-gc.hasimg>*{position:relative}.pfp-gc.hasimg small{position:absolute;color:#fff}'+
 '.pfp-pch[data-act]{cursor:pointer}.pfp-back{border:0;background:none;padding:0;font-size:13px;color:#666;cursor:pointer;font-family:inherit;margin-bottom:6px}'+
 '.pfp-dayp{border:1px solid #e4e4e4;border-radius:20px;overflow:hidden;margin-bottom:16px}.pfp-dayp.editing{box-shadow:0 0 0 1.5px #111}.pfp-dayg{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)}.pfp-dayg.nomedia{grid-template-columns:1fr}.pfp-daymedia{background:#fff;display:flex;flex-direction:column;gap:2px}.pfp-daytxt{padding:18px 20px}'+
 '.pfp-bigm{position:relative;display:block;background:#f0f0f0;aspect-ratio:4/5;overflow:hidden}.pfp-bigm img{width:100%;height:100%;display:block;object-fit:cover}.pfp-bigm.vid{background:#000}.pfp-bigm iframe{width:100%;height:100%;border:0;display:block}'+
 '@media(max-width:760px){.pfp-dayg{grid-template-columns:1fr}}'+
 '.pfp-upbox{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:10px}.pfp-upprog{font-size:12px;color:#555}.pfp-uprev{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.pfp-upth{position:relative;width:76px;height:76px;border-radius:12px;overflow:hidden;background:#eee}.pfp-upth img{width:100%;height:100%;object-fit:cover}.pfp-upth button{position:absolute;top:4px;right:4px;width:22px;height:22px;border-radius:50%;border:0;background:rgba(0,0,0,.65);color:#fff;font-size:11px;cursor:pointer}.pfp-play.sm{width:26px;height:26px;font-size:10px;border-radius:8px}'+
 '.pfp-caltabs button{width:auto !important;padding:6px 14px !important}.pfp-calhead{display:flex;justify-content:space-between;align-items:baseline;margin:4px 0 14px}.pfp-calhead h3{margin:0;font-family:Newsreader,Georgia,serif;font-weight:400;font-size:22px}'+
 '.pfp-post{background:#f4f4f4;border-radius:18px;padding:16px 18px;margin-bottom:10px}.pfp-post.editing{background:#fff;box-shadow:0 0 0 1.5px #111}.pfp-post h4{margin:6px 0 4px;font-size:16px;font-weight:600}'+
 '.pfp-pmeta{display:flex;align-items:center;gap:10px;font-size:13px;color:#6b6b6b}.pfp-pmeta b{color:#111;font-weight:600}'+
 '.pfp-cap{white-space:pre-wrap;font-size:14px;line-height:1.55;margin:0;color:#111}'+
 '.pfp-pnotes{margin-top:10px;display:flex;flex-direction:column;gap:6px}.pfp-pnote{background:#fff;border-radius:12px;padding:8px 12px}.pfp-pnote p{margin:0;font-size:13px;white-space:pre-wrap}.pfp-pnote small{font-size:11px;color:#888}'+
 '.pfp-pbtns{display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap}.pfp-pbtns .smp-open{border:0;cursor:pointer;font-family:inherit}'+
 '.pfp-post.editing .smp-in,.pfp-pnform .smp-in{width:100%;box-sizing:border-box;margin-top:8px;display:block}.pfp-post textarea.smp-in{min-height:110px;resize:vertical;line-height:1.5}'+
 '.pfp-pg3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}.pfp-pg3 .smp-in{margin-top:0 !important}@media(max-width:860px){.pfp-pg3{grid-template-columns:1fr}}'+
 '#smp-todolist .smp-chev,#smp-todolist .smp-idet,#smp-todolist .smp-detedit{display:none !important}#smp-todolist .smp-item{cursor:default}#smp-todolist .smp-iwrap.open .smp-item{border-radius:16px}'+
 '.pfp-typesel label:has(input:checked){border-color:#111;box-shadow:0 0 0 1px #111}'+
 '.pfp-xrow{display:grid;grid-template-columns:1fr 1fr 1.4fr 1fr auto;gap:8px;margin-bottom:8px}@media(max-width:860px){.pfp-xrow{grid-template-columns:1fr 1fr}}';
 document.head.appendChild(st); })();

var S = { token:null, me:null, cid:null, cfg:null, data:null, clients:[], open:{}, cur:0, dirty:false,
          edit:{plan:false, months:false, inspo:false, notes:false, library:false}, adding:{note:false, inspo:false}, pw:false };

/* ---------- helpers ---------- */
function ls(k, v){ try{ if(v===undefined) return localStorage.getItem(k); if(v===null) localStorage.removeItem(k); else localStorage.setItem(k, v); }catch(e){ return null; } }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
function ok(u){ return !!u && String(u).indexOf('PASTE_')!==0; }
function $(id){ return document.getElementById(id); }
function clone(o){ return JSON.parse(JSON.stringify(o)); }
function today(){ return new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'}); }
function isAdmin(){ return S.me && S.me.role==='admin'; }
var CK='pfp-cache';
function saveCache(){ try{ if(!S.token||!S.me||S.remember===false) return; var c={t:S.token, me:S.me, clients:S.clients||[]}; if(!isAdmin() && S.cfg && S.data) c.client={id:S.cid, config:S.cfg, data:S.data}; localStorage.setItem(CK, JSON.stringify(c)); }catch(e){} }
function readCache(){ try{ var c=JSON.parse(localStorage.getItem(CK)||'null'); return c && c.t===S.token ? c : null; }catch(e){ return null; } }
function api(action, body){
  body = body || {}; body.action = action; body.token = S.token;
  return fetch(API, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(body)})
    .then(function(r){ return r.json(); })
    .then(function(r){ if(r && r.error==='auth' && action!=='login'){ signOut(true); throw new Error('auth'); } return r; });
}
function shell(main, nav){
  root.innerHTML = '<div class="smp" id="smp">' + (nav ? '<aside class="smp-nav">'+nav+'</aside>' : '') + '<main class="smp-main">'+main+'</main></div>';
  hideSW();
}
function hideSW(){ var r=$('smp'); if(r && !r.closest('#siteWrapper')){ var sw=$('siteWrapper'); if(sw) sw.style.display='none'; } }
document.addEventListener('DOMContentLoaded', hideSW); window.addEventListener('load', hideSW);
function toast(t){ var el=$('pfp-toast'); if(!el){ el=document.createElement('div'); el.id='pfp-toast'; document.body.appendChild(el); } el.textContent=t; el.className='on'; clearTimeout(el._t); el._t=setTimeout(function(){ el.className=''; }, 2200); }

/* ---------- top bar ---------- */
function topbar(){
  var left = isAdmin() && S.cid ? '<button class="pfp-link" data-act="home">← All clients</button>' : '<span class="pfp-brandsm">Perspective Film · Client Portal</span>';
  var right = '<span class="pfp-who">'+esc(S.me.display||S.me.username)+(isAdmin()?' · Admin':'')+'</span>' +
    '<button class="pfp-link" data-act="pw">Password</button><button class="pfp-pill" data-act="logout">Log out</button>';
  S.pw=false;
  return '<div class="pfp-top"><div>'+left+'</div><div class="pfp-topr">'+right+'</div></div>';
}

/* ---------- login ---------- */
function showLogin(needsSetup, mode, err){
  mode = mode || 'login';
  var setup = mode==='setup';
  var h = '<div class="pfp-login"><div class="smp-hero pfp-logincard">'+
    '<div class="smp-logorow"><img class="smp-logo" src="'+LOGO+'" alt="Perspective Film"><span class="smp-owner">Perspective Film</span></div>'+
    '<div class="smp-eyebrow">'+(setup?'First-time setup':'Client Portal')+'</div>'+
    '<h1>'+(setup?'Create admin account':'Sign in')+'</h1>'+
    '<p>'+(setup?'This is your own login to manage every client portal.':'Use the username and password you received from Perspective Film.')+'</p>'+
    '<form class="pfp-form" data-form="'+(setup?'setup':'login')+'">'+
      '<input class="pfp-in" name="username" placeholder="Username" autocomplete="username" autocapitalize="none" required>'+
      '<input class="pfp-in" name="password" type="password" placeholder="Password" autocomplete="'+(setup?'new-password':'current-password')+'" required>'+
      (setup?'':'<label class="pfp-remember"><input type="checkbox" name="remember" checked> Remember me</label>')+
      (err?'<div class="pfp-err">'+esc(err)+'</div>':'')+
      '<button class="pfp-btn" type="submit">'+(setup?'Create & sign in':'Sign in')+'</button>'+
    '</form>'+
    (needsSetup && !setup ? '<button class="pfp-link light" data-act="setup">First time? Set up the admin account</button>' : '')+
    (setup ? '<button class="pfp-link light" data-act="tologin">Back to sign in</button>' : '')+
  '</div></div>';
  shell(h);
  S._needsSetup = needsSetup;
  var f = root.querySelector('.pfp-in'); if(f) f.focus();
}
function afterLogin(r, remember){
  S.token = r.token; S.me = r.me; S.remember = remember!==false;
  if(S.remember){ ls(TK, r.token); } else { ls(TK, null); ls(CK, null); try{ sessionStorage.setItem(TK, r.token); }catch(e){} }
  useBundle(r.bundle);
}
function useBundle(b){
  b = b || {};
  if(isAdmin()){ S.clients = b.clients || S.clients || []; if(!S.cid) showDashboard(S.clients); }
  else if(b.client && b.client.config){ openClient(S.me.clientId, b.client); }
  else openClient(S.me.clientId);
  saveCache();
}
function signOut(silent){
  if(!silent && S.token) api('logout').catch(function(){});
  S.token=null; S.me=null; S.cid=null; S.cfg=null; S.data=null; ls(TK, null); ls(CK, null); try{ sessionStorage.removeItem(TK); }catch(e){}
  showLogin(false); checkSetup();
}
function checkSetup(){
  api('status').then(function(r){
    if(r.needsSetup && !S.me){ S._needsSetup=true; var c=root.querySelector('.pfp-logincard'); if(c && !c.querySelector('[data-act=setup]') && !root.querySelector('form[data-form=setup]')) c.insertAdjacentHTML('beforeend','<button class="pfp-link light" data-act="setup">First time? Set up the admin account</button>'); }
  }).catch(function(){});
}
function route(){
  if(isAdmin()) showDashboard(); else openClient(S.me.clientId);
}

/* ---------- admin dashboard ---------- */
function showDashboard(pre){
  S.cid=null; S.cfg=null; S.data=null;
  var p = pre ? Promise.resolve({clients:pre}) : (shell('<div class="pfp-loading">Loading clients…</div>'), api('listClients'));
  p.then(function(r){
    S.clients = r.clients || []; saveCache();
    var cards = S.clients.map(function(c){
      return '<div class="smp-drivecard pfp-ccard" data-act="open" data-id="'+esc(c.id)+'"><div><h3>'+esc(c.name)+'</h3><p>Login: '+esc(c.username)+'</p></div><span class="smp-open">Open</span></div>';
    }).join('');
    var h = topbar()+
      '<header class="smp-hero"><div class="smp-logorow"><img class="smp-logo" src="'+LOGO+'" alt="Perspective Film"><span class="smp-owner">Perspective Film</span></div>'+
      '<div class="smp-eyebrow">Admin</div><h1>Client Portals</h1><p>Every client logs in with their own username and password and only sees their own portal.</p>'+
      '<div class="smp-stats"><div class="smp-stat"><b>'+S.clients.length+'</b><span>Clients</span></div></div></header>'+
      '<section class="smp-sec"><h2>Clients</h2><div class="smp-grid2">'+(cards||'<span class="smp-muted">No clients yet.</span>')+'</div></section>'+
      '<section class="smp-sec"><h2>Add a client</h2><form class="pfp-addform" data-form="newclient">'+typePicker('content','ntype')+
        '<input class="smp-in" name="name" placeholder="Client / business name" required>'+
        '<input class="smp-in" name="username" placeholder="Their username" autocapitalize="none" required>'+
        '<input class="smp-in" name="password" placeholder="Their password (4+ characters)" required>'+
        '<button class="smp-open" type="submit">Create client</button></form>'+
        '<p class="smp-muted" style="margin-top:12px">Pick Content or Content &amp; Marketing. After creating, use Settings to add their links and turn sections on or off.</p></section>'+
      '<section class="smp-sec" id="pfp-activity"><div class="smp-planhead"><h2>Client Activity</h2><select class="smp-in pfp-actsel" data-actfilter="1"><option value="">All clients</option>'+S.clients.map(function(c){ return '<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>'; }).join('')+'</select></div><div id="pfp-actlist"><span class="smp-muted">Loading…</span></div></section>'+
      '<footer class="smp-foot">© Perspective Film · perspectivefilm.ca</footer>';
    shell(h); loadActivity('');
  }).catch(function(e){ if(e.message!=='auth') shell(topbar()+'<div class="pfp-loading">Could not load. Check your connection.</div>'); });
}
function loadActivity(cid){
  api('activity', cid?{clientId:cid}:{}).then(function(r){
    var box=$('pfp-actlist'); if(!box) return;
    if(!r.ok){ box.innerHTML='<span class="smp-muted">Activity will show here.</span>'; return; }
    var names={}; (S.clients||[]).forEach(function(c){ names[c.id]=c.name; });
    var it=r.items||[]; if(!it.length){ box.innerHTML='<span class="smp-muted">No client activity yet. It shows here when a client logs in or changes something.</span>'; return; }
    var day='', h='';
    it.slice(0,150).forEach(function(x){ var d=new Date(x.t), dl=d.toLocaleDateString('en-CA',{weekday:'short',month:'short',day:'numeric',timeZone:'America/Toronto'});
      if(dl!==day){ day=dl; h+='<div class="pfp-actday">'+dl+'</div>'; }
      h+='<div class="pfp-actrow"><span class="pfp-acttime">'+d.toLocaleTimeString('en-CA',{hour:'numeric',minute:'2-digit',timeZone:'America/Toronto'})+'</span><b>'+esc(names[x.c]||x.c)+'</b><span class="pfp-actx">'+esc(x.x)+'</span></div>'; });
    box.innerHTML=h;
  }).catch(function(){ var box=$('pfp-actlist'); if(box) box.innerHTML='<span class="smp-muted">Could not load activity.</span>'; });
}

/* ---------- open a client portal ---------- */
function defaultPlan(){
  return [
    {group:'Getting Started', items:[{t:'Agreement signed',done:false,date:''},{t:'First payment received',done:false,date:''},{t:'Kickoff meeting',done:false,date:''},{t:'Client portal set up',done:true,date:today()},{t:'Google Drive folders created',done:false,date:''}]},
    {group:'Pre-Production', items:[{t:'Content strategy & monthly plan',done:false,date:''},{t:'Shot list sent',done:false,date:''},{t:'Shoot date booked',done:false,date:''}]},
    {group:'Production', items:[{t:'Shoot day',done:false,date:''},{t:'Editing',done:false,date:''},{t:'Delivered to Google Drive',done:false,date:''}]}
  ];
}
function roadYear(){ var n=new Date(); return (S.cfg && S.cfg.year) || (n.getMonth()===11 ? n.getFullYear()+1 : n.getFullYear()); }
function defaultMonths(){
  var y=roadYear(), names=['January','February','March','April','May','June','July','August','September','October','November','December'];
  return names.map(function(n){ return {name:n+' '+y, status:'tbc', shoot:'TBC', location:'TBC', delivery:'TBC', focus:[], drive:''}; });
}
function openClient(id, pre){
  S.cid = id; S.open={}; S.cur=0; S.dirty=false; S.edit={plan:false,months:false,inspo:false,notes:false,library:false,logins:false,calendar:false,ads:false,results:false,cal:false}; S.calEdit=null; S.calNote=null; S.calOpen=null; var _om=document.getElementById('pfp-calmodal'); if(_om) _om.remove(); document.documentElement.style.overflow=''; S.showpw={}; S.adding={note:false,inspo:false};
  if(!pre) shell((S.me?topbar():'')+'<div class="pfp-loading">Loading portal…</div>');
  (pre ? Promise.resolve({ok:true, config:pre.config, data:pre.data}) : api('getClient',{clientId:id})).then(function(r){
    if(!r.ok){ shell(topbar()+'<div class="pfp-loading">'+esc(r.error||'Could not load')+'</div>'); return; }
    S.cfg = r.config; S.data = r.data || {};
    return ensureData().then(function(){
      S.cur = 0; for(var i=0;i<S.data.months.length;i++){ if(S.data.months[i].status!=='done'){ S.cur=i; break; } }
      renderPortal(); saveCache();
    });
  }).catch(function(e){ if(e.message!=='auth') shell(topbar()+'<div class="pfp-loading">Could not load. Check your connection.</div>'); });
}
function ensureData(){
  var d = S.data, keys=['plan','months','inspo','notes'];
  var missing = keys.filter(function(k){ return !d[k]; });
  var p = Promise.resolve(null);
  if(missing.length && ok(S.cfg.legacySyncUrl)){
    p = fetch(S.cfg.legacySyncUrl+'?t='+Date.now()).then(function(r){ return r.json(); }).catch(function(){ return null; });
  }
  return p.then(function(old){
    var imported=false;
    if(old){ missing.forEach(function(k){ if(old[k]){ d[k]=old[k]; imported=true; } }); }
    if(!d.plan) d.plan = defaultPlan();
    if(!d.months) d.months = defaultMonths();
    if(!d.inspo) d.inspo = [];
    if(!d.notes) d.notes = [];
    if(!d.library) d.library = [];
    if(imported && isAdmin()){ S.dirty=true; save(); }
    else if(imported){ api('initData',{clientId:S.cid, data:{plan:d.plan, months:d.months, inspo:d.inspo, notes:d.notes}}).catch(function(){}); }
  });
}

/* ---------- portal ---------- */
var LABEL={planned:'Planned',progress:'In Progress',done:'Delivered',tbc:'To Be Confirmed',scheduled:'Scheduled',posted:'Posted',active:'Active',paused:'Paused',ended:'Ended'};
function chip(s){ return '<span class="smp-chip c-'+esc(s)+'">'+esc(LABEL[s]||s)+'</span>'; }
var PROCESS=[
  {t:'Planning',d:"We agree the month's content strategy, script and what to film.",w:'Start of month'},
  {t:'Shot List',d:'We send you the shot list and what to prepare.',w:'About 1 week before'},
  {t:'Shoot Day',d:'We film your content.',w:'Confirmed date'},
  {t:'Editing',d:'Our team edits photos and videos.',w:'After the shoot'},
  {t:'Delivery',d:"Everything is uploaded to the month's Google Drive folder.",w:'Within the month'},
  {t:'Feedback',d:'You review and send changes; we update and re-upload.',w:'After delivery'},
  {t:'You Post',d:'You post the content on your own schedule.',w:'Ongoing'}
];
var PROCESS_MK=[
  {t:'Planning',d:"We agree the month's strategy, content and campaigns.",w:'Start of month'},
  {t:'Shoot Day',d:'We film your content.',w:'Confirmed date'},
  {t:'Editing',d:'Our team edits photos and videos.',w:'After the shoot'},
  {t:'Approval',d:'You review the content and posting calendar.',w:'Before posting'},
  {t:'Posting',d:'We schedule and post on your channels.',w:'All month'},
  {t:'Ads',d:'We run and optimize your ad campaigns.',w:'All month'},
  {t:'Results',d:'We share the monthly results and next steps.',w:'End of month'}
];
function proc(){ return S.cfg && S.cfg.type==='marketing' ? PROCESS_MK : PROCESS; }
var OFF_DEFAULT={logins:1,calendar:1,ads:1,results:1};
function secOn(sx,k){ sx=sx||{}; return OFF_DEFAULT[k] ? sx[k]===true : sx[k]!==false; }
function sec(k){ return secOn(S.cfg.sections,k); }
var TYPES={
  content:{label:'Content', sections:{process:true,plan:true,roadmap:true,drive:true,library:false,agreement:true,inspo:true,notes:true,logins:false,calendar:false,ads:false,results:false}},
  marketing:{label:'Content & Marketing', sections:{process:true,plan:true,roadmap:true,drive:true,library:false,agreement:true,inspo:true,notes:true,logins:true,calendar:true,ads:true,results:true}}
};
function typeLabel(t){ return TYPES[t] ? TYPES[t].label : ''; }
var XT={
  calendar:{title:'Posting Calendar', icon:'◷', cols:[['date','Date','e.g. Jan 12'],['platform','Platform','e.g. Instagram'],['t','Post','What we post']], status:['planned','scheduled','posted'], empty:'Posts will be added soon.'},
  ads:{title:'Ads & Campaigns', icon:'◎', cols:[['t','Campaign','e.g. January Promo'],['platform','Platform','e.g. Meta'],['budget','Budget','e.g. $300 / month']], status:['planned','active','paused','ended'], empty:'No campaigns yet.'},
  results:{title:'Monthly Results', icon:'↗', cols:[['month','Month','e.g. January'],['reach','Reach','e.g. 45K'],['followers','New followers','e.g. +320']], last:['leads','Leads / Sales','e.g. 18 leads'], empty:'Results are added at the end of each month.'}
};
function drawX(k){
  var X=XT[k], L=S.data[k]||(S.data[k]=[]), E=S.edit[k], box=$('pfp-x-'+k), b=$('pfp-xe-'+k); if(!box) return;
  if(b){ b.textContent=E?'✓ Done':'✎ Edit'; b.classList.toggle('on',E); }
  var lastKey=X.last?X.last[0]:'status';
  if(E){
    box.innerHTML = L.map(function(r,i){ return '<div class="pfp-xrow">'+X.cols.map(function(c){ return '<input class="smp-in" data-x="'+k+'|'+i+'|'+c[0]+'" value="'+esc(r[c[0]]||'')+'" placeholder="'+esc(c[2])+'">'; }).join('')+
      (X.last ? '<input class="smp-in" data-x="'+k+'|'+i+'|'+X.last[0]+'" value="'+esc(r[X.last[0]]||'')+'" placeholder="'+esc(X.last[2])+'">'
              : '<select class="smp-in" data-x="'+k+'|'+i+'|status">'+X.status.map(function(o){ return '<option value="'+o+'"'+(r.status===o?' selected':'')+'>'+(LABEL[o]||o)+'</option>'; }).join('')+'</select>')+
      '<button class="smp-x" data-xdel="'+k+'|'+i+'">✕</button></div>'; }).join('')+
      '<button class="smp-add" data-xadd="'+k+'">+ Add</button>';
    return;
  }
  var rows=L.filter(function(r){ return X.cols.some(function(c){ return r[c[0]]; }); });
  box.innerHTML = rows.length ? '<div class="smp-row h">'+X.cols.map(function(c){ return '<div>'+c[1]+'</div>'; }).join('')+'<div>'+(X.last?X.last[1]:'Status')+'</div></div>'+
    rows.map(function(r){ return '<div class="smp-row">'+X.cols.map(function(c){ return '<div>'+esc(r[c[0]]||'')+'</div>'; }).join('')+'<div>'+(X.last?esc(r[lastKey]||''):chip(r.status||X.status[0]))+'</div></div>'; }).join('')
    : '<span class="smp-muted">'+X.empty+'</span>';
}

function renderPortal(){
  var c=S.cfg, A=isAdmin();
  var nav = '<div class="smp-brand">Perspective<span>Film</span></div>'+
    (sec('process')?'<a href="#smp-process">↻ Process</a>':'')+
    (sec('plan')?'<a href="#smp-todo">✓ Our Plan</a>':'')+
    (sec('roadmap')?'<a href="#smp-plan">▦ '+roadYear()+' Roadmap</a>':'')+
    (sec('calendar')?'<a href="#pfp-xs-calendar">◷ Posting Calendar</a>':'')+
    ['ads','results'].map(function(k){ return sec(k)?'<a href="#pfp-xs-'+k+'">'+XT[k].icon+' '+XT[k].title+'</a>':''; }).join('')+
    (sec('library')?'<a href="#smp-library">▶ '+esc(c.libraryTitle||'Library')+'</a>':'')+
    (sec('inspo')?'<a href="#smp-inspo">★ Inspiration</a>':'')+
    (sec('notes')?'<a href="#smp-notes">✎ '+esc(c.notesTitle||'Notes')+'</a>':'')+
    (sec('logins')?'<a href="#smp-logins">⚿ Logins</a>':'')+
    (sec('agreement')?'<a href="#smp-terms">✎ Agreement</a>':'')+
    (A?'<a href="#smp-settings">⚙ Settings</a>':'');
  var edit = function(id){ return A ? '<button class="smp-editbtn" id="'+id+'">✎ Edit</button>' : ''; };
  var h = topbar()+
    '<header class="smp-hero"><div class="smp-logorow"><img class="smp-logo" src="'+LOGO+'" alt="Perspective Film"><span class="smp-owner">Perspective Film</span></div>'+
    '<div class="smp-eyebrow">Client Portal'+(c.type?' · '+esc(typeLabel(c.type)):'')+'</div><div class="pfp-namerow">'+(c.logo?'<span class="pfp-clogo"><img src="'+esc(c.logo)+'" alt=""></span>':'')+'<h1>'+esc(c.name)+'</h1></div><p>'+esc(c.subtitle||'')+'</p>'+
    ((c.stats||[]).filter(function(s){return s && s.v;}).length?'<div class="smp-stats" style="grid-template-columns:repeat('+Math.min(3,(c.stats||[]).filter(function(s){return s&&s.v;}).length)+',1fr)">'+(c.stats||[]).filter(function(s){return s && s.v;}).map(function(s){return '<div class="smp-stat"><b>'+esc(s.v)+'</b><span>'+esc(s.l)+'</span></div>';}).join('')+'</div>':'')+(c.statsNote?'<p class="pfp-statnote">'+esc(c.statsNote)+'</p>':'')+
    '<div class="smp-socials" id="smp-socials"></div></header>'+
    (sec('process')?'<section id="smp-process" class="smp-sec smp-compact"><h2>How Each Month Works</h2><div class="smp-flow">'+proc().map(function(s,i){return (i?'<span class="smp-farr">→</span>':'')+'<div class="smp-fstep" title="'+esc(s.d)+'"><i>'+(i+1)+'</i><div>'+esc(s.t)+'<small>'+esc(s.w)+'</small></div></div>';}).join('')+'</div></section>':'')+
    (sec('plan')?'<section id="smp-todo" class="smp-sec smp-main-plan"><div class="smp-planhead"><h2>Our Plan</h2><div class="smp-prog"><div class="smp-bar"><i id="smp-barfill"></i></div><span id="smp-progtxt"></span>'+'</div></div><div id="smp-todolist"></div></section>':'')+
    (sec('roadmap')?'<section id="smp-plan" class="smp-sec"><div class="smp-planhead"><h2>'+roadYear()+' Roadmap</h2><button class="smp-editbtn" id="smp-editm">✎ Edit</button></div><div class="smp-tabs" id="smp-tabs"></div><div class="smp-month" id="smp-month"></div></section>':'')+
    (sec('calendar')?'<section id="pfp-xs-calendar" class="smp-sec"><div class="smp-planhead"><h2>Posting Calendar</h2>'+(A?'<button class="smp-editbtn" data-act="calmonth">+ Month</button>':'')+'</div><div id="pfp-cal"></div></section>':'')+
    ['ads','results'].map(function(k){ return sec(k)?'<section id="pfp-xs-'+k+'" class="smp-sec"><div class="smp-planhead"><h2>'+XT[k].title+'</h2>'+edit('pfp-xe-'+k)+'</div><div id="pfp-x-'+k+'"></div></section>':''; }).join('')+
    (sec('library')?'<section id="smp-library" class="smp-sec"><div class="smp-planhead"><h2>'+esc(c.libraryTitle||'Library')+'</h2>'+edit('smp-editl')+'</div><div id="smp-lib"></div></section>':'')+
    (sec('inspo')?'<section id="smp-inspo" class="smp-sec"><div class="smp-planhead"><h2>Inspirational Content</h2>'+(A?edit('smp-editi'):'<button class="smp-editbtn" data-act="addinspo">+ Add link</button>')+'</div><p class="smp-muted">Content we love — the look and feel we\'re aiming for.</p><div id="smp-inspolist"></div></section>':'')+
    (sec('notes')?'<section id="smp-notes" class="smp-sec"><div class="smp-planhead"><h2>'+esc(c.notesTitle||'Notes')+'</h2>'+(A?edit('smp-editn'):'')+'</div><div id="smp-notelist"></div></section>':'')+
    (sec('logins')?'<section id="smp-logins" class="smp-sec"><div class="smp-planhead"><h2>Accounts &amp; Logins</h2>'+(A?edit('smp-editg'):'')+'</div><p class="smp-muted">Passwords stay hidden until you press Show.</p><div id="smp-loginlist"></div></section>':'')+
    (sec('agreement')?'<section id="smp-terms" class="smp-sec"><h2>Agreement</h2><div id="smp-agree"></div></section>':'')+
    (A?'<section id="smp-settings" class="smp-sec"><h2>Settings</h2><div id="pfp-settings"></div></section>':'')+
    '<div class="pfp-savemsg" id="smp-savemsg"></div>'+
    '<footer class="smp-foot">© Perspective Film · perspectivefilm.ca</footer>';
  shell(h, nav);
  drawSocials(); if(sec('plan')) drawPlan(); if(sec('roadmap')) drawMonth();  if(sec('library')) drawLibrary();
  if(sec('agreement')) drawAgreement(); if(sec('inspo')) drawInspo(); if(sec('notes')) drawNotes(); if(sec('logins')) drawLogins(); drawXAll(); if(A) drawSettings();
  bindNav();
}

function drawXAll(){ ['ads','results'].forEach(function(k){ if(sec(k)) drawX(k); }); if(sec('calendar')) drawCal(); }
/* ---------- posting calendar (months → posts with captions, client edits + notes) ---------- */
var MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
var CAL_ST=['planned','scheduled','posted'];
function uid(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
function calLock(){ S.edit.cal=!!(S.calEdit||S.calNote||S.calOpen); }
function drawCal(){
  var box=$('pfp-cal'); if(!box) return; var A=isAdmin(), C=S.data.cal||(S.data.cal=[]);
  if(!C.length){ box.innerHTML='<span class="smp-muted">'+(A?'No months yet — press + Month to start.':'Posts will be added soon.')+'</span>'; return; }
  box.innerHTML='<div class="pfp-mcards">'+C.map(function(x){ var n=(x.posts||[]).length; return '<button class="pfp-mcard" data-act="calm" data-id="'+esc(x.id)+'"><b>'+esc(x.name)+'</b><span>'+n+' post'+(n===1?'':'s')+'</span><i>Open</i></button>'; }).join('')+'</div>';
  drawCalModal();
}
var DOW=['SUN','MON','TUE','WED','THU','FRI','SAT'], MSH=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
var PTYPES={photo:'Photo',video:'Video',carousel:'Carousel'};
function pDay(p){ if(p.day) return +p.day; var n=parseInt(String(p.date||'').replace(/\D+/g,' ').trim(),10); return n||0; }
function driveId(u){ var r=String(u||'').match(/\/d\/([\w-]{10,})/)||String(u||'').match(/[?&]id=([\w-]{10,})/); return r?r[1]:''; }
function isVid(p,id){ var k=p.mk&&p.mk[id]; return k? k==='video' : (p.type||'photo')==='video'; }
function thumb(id,w){ return 'https://drive.google.com/thumbnail?id='+id+'&sz=w'+(w||800); }
var DAYN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function calPrev(){ var ta=$('pfp-ce-media'), box=$('pfp-ce-prev'); if(!ta||!box) return; var ids=ta.value.split(/\s+/).map(driveId).filter(Boolean);
  box.innerHTML=ids.map(function(id){ var v=S.calMk&&S.calMk[id]==='video'; return '<div class="pfp-upth"><img src="'+thumb(id,400)+'" alt="">'+(v?'<span class="pfp-play sm">▶</span>':'')+'<button type="button" data-act="calrm" data-id="'+id+'">✕</button></div>'; }).join(''); }
function calUpload(files){
  var arr=[].slice.call(files), prog=$('pfp-upprog'), say=function(t){ prog=$('pfp-upprog'); if(prog) prog.textContent=t; };
  function next(){ var f=arr.shift(); if(!f){ say('Upload complete ✓'); return; }
    say('Uploading '+f.name+'…');
    api('uploadStart',{clientId:S.cid, name:f.name, type:f.type||'application/octet-stream', size:f.size, origin:location.origin}).then(function(r){
      if(!r.ok) throw new Error(r.error||'could not start');
      return new Promise(function(res,rej){ var x=new XMLHttpRequest(); x.open('PUT', r.url);
        x.upload.onprogress=function(e){ if(e.lengthComputable) say('Uploading '+f.name+' — '+Math.round(e.loaded/e.total*100)+'%'); };
        x.onload=function(){ if(x.status>=200 && x.status<300){ try{ res(JSON.parse(x.responseText)); }catch(err){ rej(err); } } else rej(new Error('error '+x.status)); };
        x.onerror=function(){ rej(new Error('connection')); }; x.send(f); });
    }).then(function(df){ say('Finishing '+f.name+'…'); return api('uploadDone',{clientId:S.cid, fileId:df.id}); }).then(function(d){
      if(!d.ok) throw new Error(d.error||'could not finish');
      var ta=$('pfp-ce-media'); if(ta){ ta.value=(ta.value.trim()?ta.value.trim()+'\n':'')+'https://drive.google.com/file/d/'+d.id+'/view'; }
      (S.calMk=S.calMk||{})[d.id]=/^video/.test(d.mime||f.type)?'video':'image'; calPrev(); next();
    }).catch(function(e){ say('Upload failed: '+e.message); toast('Upload failed'); });
  }
  next();
}
function mediaBig(p){ return (p.media||[]).map(driveId).filter(Boolean).map(function(id){
  return isVid(p,id) ? '<div class="pfp-bigm vid"><iframe src="https://drive.google.com/file/d/'+id+'/preview" allow="autoplay; fullscreen" allowfullscreen></iframe></div>'
                     : '<a class="pfp-bigm" href="https://drive.google.com/file/d/'+id+'/view" target="_blank" rel="noopener"><img src="'+thumb(id,1600)+'" alt=""><span class="pfp-ext">↗</span></a>'; }).join(''); }
function postEditForm(p, A, dim){
  var ty=p.type||'photo', dd=pDay(p);
  return '<div class="pfp-pcb">'+
    (A?'<div class="pfp-pg3"><select class="smp-in" id="pfp-ce-day"><option value="">Day</option>'+Array.apply(null,{length:dim}).map(function(_,k){ return '<option value="'+(k+1)+'"'+(dd===k+1?' selected':'')+'>'+(k+1)+'</option>'; }).join('')+'</select>'+
      '<select class="smp-in" id="pfp-ce-type">'+Object.keys(PTYPES).map(function(k){ return '<option value="'+k+'"'+(ty===k?' selected':'')+'>'+PTYPES[k]+'</option>'; }).join('')+'</select>'+
      '<select class="smp-in" id="pfp-ce-st">'+CAL_ST.map(function(o){ return '<option value="'+o+'"'+((p.status||'planned')===o?' selected':'')+'>'+LABEL[o]+'</option>'; }).join('')+'</select></div>'+
      '<input class="smp-in" id="pfp-ce-plat" value="'+esc(p.platform||'')+'" placeholder="Platform (e.g. Instagram + Facebook)">'+
      '<div id="pfp-ce-prev" class="pfp-uprev"></div>':'')+
    '<textarea class="smp-in" id="pfp-ce-cap" placeholder="Caption">'+esc(p.caption||'')+'</textarea>'+
    (A?'<textarea class="smp-in pfp-links" id="pfp-ce-media" placeholder="Photo / video links (Google Drive, one per line)">'+esc((p.media||[]).join('\n'))+'</textarea>':'')+
    '<div class="pfp-pbtns">'+(A?'<button class="pfp-link red" data-act="calpdel" data-id="'+esc(p.id)+'">Delete post</button><span style="flex:1"></span>':'')+'<button class="pfp-link" data-act="calcancel">Cancel</button><button class="smp-open" data-act="calsave" data-id="'+esc(p.id)+'">Save</button></div></div>';
}
function calSorted(m){ return (m.posts||[]).map(function(p,i){ return {p:p,i:i}; }).sort(function(a,b){ return (pDay(a.p)||99)-(pDay(b.p)||99) || a.i-b.i; }).map(function(x,k){ x.p._n=k+1; return x.p; }); }
function drawCalModal(){
  var A=isAdmin(), C=S.data.cal||[], mod=$('pfp-calmodal');
  var m=C.filter(function(x){ return x.id===S.calOpen; })[0];
  if(!m){ if(mod) mod.remove(); document.documentElement.style.overflow=''; return; }
  if(!mod){ mod=document.createElement('div'); mod.id='pfp-calmodal'; mod.className='pfp-calmod'; ($('smp')||root).appendChild(mod); }
  document.documentElement.style.overflow='hidden';
  S.calCur=m.id; var P=calSorted(m), y=m.y, mi=m.mi, has=(y!=null&&mi!=null), dim=has?new Date(y,mi+1,0).getDate():31, first=has?new Date(y,mi,1).getDay():0;
  if(S.calDay){ var D=+S.calDay, DP=P.filter(function(p){ return pDay(p)===D; }), wdn=has?DAYN[new Date(y,mi,D).getDay()]:'';
    var hd='<div class="pfp-calhead"><div><button class="pfp-back" data-act="calback">← '+esc(m.name)+'</button><h3>'+wdn+' '+D+(has?' '+MONTHS[mi]:'')+'</h3><span class="pfp-cnt">'+DP.length+' post'+(DP.length===1?'':'s')+'</span></div><button class="pfp-calx" data-act="calclose" aria-label="Close">✕</button></div>';
    hd+= DP.length ? DP.map(function(p){
      if(S.calEdit===p.id) return '<div class="pfp-dayp editing">'+postEditForm(p,A,dim)+'</div>';
      var notes=(p.notes||[]).map(function(n){ return '<div class="pfp-pnote"><p>'+esc(n.text)+'</p><small>'+esc(n.by||'')+(n.d?' · '+esc(n.d):'')+'</small></div>'; }).join('');
      var nform=S.calNote===p.id?'<div class="pfp-pnform"><textarea class="smp-in" id="pfp-cn-txt" placeholder="Write a note about this post…"></textarea><div class="pfp-pbtns"><button class="pfp-link" data-act="calcancel">Cancel</button><button class="smp-open" data-act="calnotesave" data-id="'+esc(p.id)+'">Add note</button></div></div>':'';
      var mb=mediaBig(p);
      return '<div class="pfp-dayp"><div class="pfp-dayg'+(mb?'':' nomedia')+'">'+(mb?'<div class="pfp-daymedia">'+mb+'</div>':'')+'<div class="pfp-daytxt">'+
        '<div class="pfp-pcm"><span>POST '+p._n+(p.platform?' · '+esc(p.platform):'')+'</span><i class="pfp-tb t-'+(p.type||'photo')+'">'+esc(PTYPES[p.type||'photo'])+'</i></div>'+
        (p.status && p.status!=='planned'?'<div style="margin-bottom:8px">'+chip(p.status)+'</div>':'')+
        (p.caption?'<p class="pfp-cap">'+esc(p.caption)+'</p>':'<p class="pfp-cap" style="color:#999">No caption yet.</p>')+
        (notes?'<div class="pfp-pnotes">'+notes+'</div>':'')+nform+
        (S.calNote===p.id?'':'<div class="pfp-pbtns"><button class="pfp-chipbtn" data-act="caledit" data-id="'+esc(p.id)+'">Edit</button><button class="pfp-chipbtn" data-act="calnote" data-id="'+esc(p.id)+'">Note</button>'+(A?'<button class="pfp-chipbtn" data-act="calpdel" data-id="'+esc(p.id)+'">Delete</button>':'')+'</div>')+
        '</div></div></div>';
    }).join('') : '<p class="smp-muted">Nothing planned for this day yet.</p>';
    if(A) hd+='<div class="pfp-pbtns" style="margin-top:14px"><button class="smp-add" data-act="calpaddday">+ Add a post on this day</button></div>';
    var st0=mod.scrollTop; mod.innerHTML='<div class="pfp-calbg" data-act="calclose"></div><div class="pfp-calwin">'+hd+'</div>'; mod.scrollTop=st0; calPrev(); return;
  }
  var h='<div class="pfp-calhead"><div><div class="pfp-eyb">Social Media Content Calendar</div><h3>'+esc(m.name)+'</h3><span class="pfp-cnt">'+P.length+' post'+(P.length===1?'':'s')+'</span></div><button class="pfp-calx" data-act="calclose" aria-label="Close">✕</button></div>';
  /* at a glance */
  h+='<div class="pfp-glh"><h4>'+esc((m.name||'').split(' ')[0])+' at a Glance</h4><div class="pfp-leg">'+Object.keys(PTYPES).map(function(k){ return '<span><i class="t-'+k+'"></i>'+PTYPES[k]+'</span>'; }).join('')+'</div></div>';
  h+='<div class="pfp-grid">'+DOW.map(function(d){ return '<div class="pfp-gd">'+d+'</div>'; }).join('');
  for(var b=0;b<first;b++) h+='<div class="pfp-gc empty"></div>';
  for(var d=1; d<=dim; d++){
    var ps=P.filter(function(p){ return pDay(p)===d; });
    var th=ps.length && (ps[0].media||[]).map(driveId).filter(Boolean)[0];
    h+='<div class="pfp-gc'+(ps.length?' t-'+(ps[0].type||'photo'):'')+(th?' hasimg':'')+(A&&!ps.length?' add':'')+'"'+((ps.length||A)?' data-act="calday" data-id="'+d+'"':'')+(th?' style="background-image:url(\''+thumb(th,300)+'\')"':'')+'><small>'+d+'</small>'+ps.map(function(p){ return '<b>Post '+p._n+'</b><em>'+esc(PTYPES[p.type||'photo'])+'</em>'; }).join('')+(A&&!ps.length?'<span class="pfp-plus">+</span>':'')+'</div>';
  }
  h+='</div>';
  if(A) h+='<textarea class="smp-in pfp-mnote" data-calmnote="1" placeholder="Month notes for the client (promos, events)…">'+esc(m.note||'')+'</textarea>';
  else if(m.note) h+='<p class="pfp-mnotev">'+esc(m.note)+'</p>';
  /* schedule */
  h+='<h4 class="pfp-sch">Post Schedule</h4>';
  h+= P.length ? '<div class="pfp-pcs">'+P.map(function(p){
    var dd=pDay(p), wd=(has&&dd)?DOW[new Date(y,mi,dd).getDay()]:'', ty=p.type||'photo';
    var top='<div class="pfp-pch"'+(dd?' data-act="calday" data-id="'+dd+'"':'')+'>'+(dd?wd+' <b>'+dd+'</b> '+(has?MSH[mi]:''):'Date TBC')+'</div>';
    var media=(p.media||[]).filter(driveId);
    if(S.calEdit===p.id) return '<div class="pfp-pc editing" id="pfp-pc-'+esc(p.id)+'">'+top+postEditForm(p,A,dim)+'</div>';
    var notes=(p.notes||[]).map(function(n){ return '<div class="pfp-pnote"><p>'+esc(n.text)+'</p><small>'+esc(n.by||'')+(n.d?' · '+esc(n.d):'')+'</small></div>'; }).join('');
    var nform=S.calNote===p.id?'<div class="pfp-pnform"><textarea class="smp-in" id="pfp-cn-txt" placeholder="Write a note about this post…"></textarea><div class="pfp-pbtns"><button class="pfp-link" data-act="calcancel">Cancel</button><button class="smp-open" data-act="calnotesave" data-id="'+esc(p.id)+'">Add note</button></div></div>':'';
    return '<div class="pfp-pc" id="pfp-pc-'+esc(p.id)+'">'+top+'<div class="pfp-pcb">'+
      '<div class="pfp-pcm"><span>POST '+p._n+(p.platform?' · '+esc(p.platform):'')+'</span><i class="pfp-tb t-'+ty+'">'+esc(PTYPES[ty])+'</i></div>'+
      (p.status && p.status!=='planned'?'<div style="margin-bottom:6px">'+chip(p.status)+'</div>':'')+
      (p.caption?'<p class="pfp-cap">'+esc(p.caption)+'</p>':'<p class="pfp-cap" style="color:#999">No caption yet.</p>')+
      (notes?'<div class="pfp-pnotes">'+notes+'</div>':'')+nform+
      (S.calNote===p.id?'':'<div class="pfp-pbtns"><button class="pfp-chipbtn" data-act="caledit" data-id="'+esc(p.id)+'">Edit</button><button class="pfp-chipbtn" data-act="calnote" data-id="'+esc(p.id)+'">Note</button>'+(A?'<button class="pfp-chipbtn" data-act="calpdel" data-id="'+esc(p.id)+'">Delete</button>':'')+'</div>')+
      (media.length?'<div class="pfp-media'+(media.length>1?' multi':'')+'">'+media.map(function(u){ var mid=driveId(u); return '<a href="https://drive.google.com/file/d/'+mid+'/view" target="_blank" rel="noopener"><img loading="lazy" src="https://drive.google.com/thumbnail?id='+mid+'&sz=w800" alt="">'+(ty==='video'?'<span class="pfp-play">▶</span>':'')+'<span class="pfp-ext">↗</span></a>'; }).join('')+'</div>':'')+
      '</div></div>';
  }).join('')+'</div>' : '<span class="smp-muted">No posts for this month yet.</span>';
  if(A) h+='<div class="pfp-pbtns" style="margin-top:16px"><button class="smp-add" data-act="calpadd">+ Add post</button></div><div class="pfp-pbtns"><span style="flex:1"></span><button class="pfp-link red" data-act="calmdel">Delete this month</button></div>';
  var st=mod.scrollTop;
  mod.innerHTML='<div class="pfp-calbg" data-act="calclose"></div><div class="pfp-calwin">'+h+'</div>';
  mod.scrollTop=st; calPrev();
}
function calFind(pid){ var r=null; (S.data.cal||[]).forEach(function(m){ (m.posts||[]).forEach(function(p){ if(p.id===pid) r={m:m,p:p}; }); }); return r; }
function calClient(op, pid, extra, okmsg){
  var f=calFind(pid); if(!f) return; var body={clientId:S.cid, mid:f.m.id, pid:pid, op:op}; for(var k in extra) body[k]=extra[k];
  msg('Saving…');
  api('clientPost', body).then(function(r){ if(r.ok){ if(r.data && r.data.cal) S.data.cal=r.data.cal; S.calEdit=null; S.calNote=null; calLock(); drawCal(); saveCache(); msg('Saved ✓'); toast(okmsg); setTimeout(function(){ msg(''); },1600); } else { msg(''); toast(r.error||'Not saved'); } }).catch(function(){ msg(''); toast('Not saved — check connection'); });
}
function calAct(act, t){
  var A=isAdmin(), id=t.getAttribute('data-id'), C=S.data.cal||(S.data.cal=[]), f;
  if(act==='calm'){ S.calOpen=id; S.calDay=null; S.calEdit=null; S.calNote=null; calLock(); drawCal(); return true; }
  if(act==='calday'){ S.calDay=+id; S.calEdit=null; S.calNote=null; calLock(); drawCal(); var md=$('pfp-calmodal'); if(md) md.scrollTop=0; return true; }
  if(act==='calback'){ S.calDay=null; S.calEdit=null; S.calNote=null; calLock(); drawCal(); return true; }
  if(act==='calrm'){ var ta=$('pfp-ce-media'); if(ta){ ta.value=ta.value.split(/\s+/).filter(function(u){ return u && driveId(u)!==id; }).join('\n'); calPrev(); } return true; }
  if(act==='calpaddday' && A){ var md2=C.filter(function(x){ return x.id===S.calCur; })[0]; if(!md2) return true; var np2={id:uid(), day:S.calDay, type:'photo', platform:'Instagram', caption:'', media:[], status:'planned', notes:[], _new:1}; (md2.posts=md2.posts||[]).push(np2); S.calEdit=np2.id; S.calNote=null; S.calMk={}; calLock(); drawCal(); return true; }
  if(act==='calgo'){ var el=$('pfp-pc-'+id); if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); return true; }
  if(act==='calclose'){ S.calDay=null; if(S.calEdit && !confirm('Close without saving this post?')) return true; S.calOpen=null; S.calEdit=null; S.calNote=null; calLock(); drawCal(); return true; }
  if(act==='calmonth' && A){ var last=C[C.length-1], d=new Date(), mi=d.getMonth(), y=d.getFullYear();
    if(last && last.mi!=null){ mi=last.mi+1; y=last.y; if(mi>11){ mi=0; y++; } }
    var nm={id:uid(), name:MONTHS[mi]+' '+y, mi:mi, y:y, posts:[]}; C.push(nm); S.calOpen=nm.id; calLock(); S.dirty=true; save(); drawCal(); return true; }
  if(act==='calmdel' && A){ var cm=C.filter(function(x){ return x.id===S.calCur; })[0]; if(!cm || !sure(cm.name+' and all its posts')) return true; S.data.cal=C.filter(function(x){ return x!==cm; }); S.calOpen=null; calLock(); S.dirty=true; save(); drawCal(); return true; }
  if(act==='calpadd' && A){ var m=C.filter(function(x){ return x.id===S.calCur; })[0]; if(!m) return true; var np={id:uid(), day:'', type:'photo', platform:'Instagram', caption:'', media:[], status:'planned', notes:[], _new:1}; S.calMk={}; (m.posts=m.posts||[]).push(np); S.calEdit=np.id; S.calNote=null; calLock(); drawCal(); var ti=$('pfp-pc-'+np.id); if(ti) ti.scrollIntoView({block:'center'}); return true; }
  if(act==='caledit'){ S.calEdit=id; S.calNote=null; S.calMk={}; calLock(); drawCal(); return true; }
  if(act==='calnote'){ S.calNote=id; S.calEdit=null; calLock(); drawCal(); var tx=$('pfp-cn-txt'); if(tx) tx.focus(); return true; }
  if(act==='calcancel'){ var fc=S.calEdit&&calFind(S.calEdit); if(fc && fc.p._new) fc.m.posts=fc.m.posts.filter(function(p){ return p!==fc.p; }); S.calEdit=null; S.calNote=null; calLock(); drawCal(); return true; }
  if(act==='calpdel' && A){ f=calFind(id); if(!f || !sure('this post')) return true; f.m.posts=f.m.posts.filter(function(p){ return p.id!==id; }); S.calEdit=null; calLock(); S.dirty=true; save(); drawCal(); return true; }
  if(act==='calsave'){ f=calFind(id); if(!f) return true; var v=function(i){ var e=$(i); return e?e.value:null; };
    if(A){ f.p.day=v('pfp-ce-day')?+v('pfp-ce-day'):''; delete f.p.date; f.p.type=v('pfp-ce-type'); f.p.status=v('pfp-ce-st'); f.p.platform=v('pfp-ce-plat').trim(); f.p.caption=v('pfp-ce-cap'); f.p.media=v('pfp-ce-media').split(/\s+/).filter(driveId); f.p.mk=f.p.mk||{}; for(var mk in (S.calMk||{})) f.p.mk[mk]=S.calMk[mk]; delete f.p._new; S.calEdit=null; calLock(); S.dirty=true; save(); drawCal(); }
    else calClient('edit', id, {caption:v('pfp-ce-cap')}, 'Post updated');
    return true; }
  if(act==='calnotesave'){ var nt=($('pfp-cn-txt')||{}).value||''; if(!nt.trim()){ toast('Write a note first'); return true; }
    if(A){ f=calFind(id); if(!f) return true; (f.p.notes=f.p.notes||[]).push({text:nt.trim(), by:(S.me&&S.me.username)||'admin', d:today()}); S.calNote=null; calLock(); S.dirty=true; save(); drawCal(); }
    else calClient('note', id, {text:nt, d:today()}, 'Note added');
    return true; }
  return false;
}
/* socials */
var SOCNAMES={instagram:'Instagram',facebook:'Facebook',tiktok:'TikTok',youtube:'YouTube',website:'Website',google:'Google'};
var ICONS={
 instagram:'<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>',
 facebook:'<svg viewBox="0 0 24 24"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>',
 tiktok:'<svg viewBox="0 0 24 24"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.3V2h-3.4v13.7a2.9 2.9 0 1 1-2-2.8V9.4a6.3 6.3 0 1 0 5.4 6.3V8.8a8.2 8.2 0 0 0 4.8 1.5V6.9a4.8 4.8 0 0 1-1-.2z"/></svg>',
 youtube:'<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
 website:'<svg viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm7.9 7h-3.3a18 18 0 0 0-1.5-4.6A10 10 0 0 1 19.9 7zM12 2c.9 1.3 1.7 3 2.2 5H9.8c.5-2 1.3-3.7 2.2-5zM2.3 14a10 10 0 0 1 0-4h3.8a19 19 0 0 0 0 4H2.3zm.8 3h3.3c.4 1.7.9 3.3 1.5 4.6A10 10 0 0 1 3.1 17zM6.4 7H3.1a10 10 0 0 1 4.8-4.6C7.3 3.7 6.8 5.3 6.4 7zM12 22c-.9-1.3-1.7-3-2.2-5h4.4c-.5 2-1.3 3.7-2.2 5zm2.6-8H9.4a17 17 0 0 1 0-4h5.2a17 17 0 0 1 0 4zm.5 7.6c.6-1.3 1.1-2.9 1.5-4.6h3.3a10 10 0 0 1-4.8 4.6zm2.8-7.6a19 19 0 0 0 0-4h3.8a10 10 0 0 1 0 4h-3.8z"/></svg>',
 google:'<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A11.5 11.5 0 0 0 12 0 12 12 0 0 0 1.3 6.6l4 3.1c.9-2.8 3.6-4.9 6.7-4.9z"/></svg>'
};
function handle(k,u){
  if(k==='website') return u.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'');
  if(k==='google') return 'Google profile';
  var m=u.replace(/\/$/,'').split('?')[0].split('/').pop(); return m.charAt(0)==='@'?m:'@'+m;
}
function drawSocials(){
  var so=S.cfg.socials||{}, keys=Object.keys(ICONS).filter(function(k){ return ok(so[k]); });
  var dr=sec('drive') ? (S.cfg.drives||[]).filter(function(x){ return x && ok(x.url); }).slice(0,1) : [];
  var el=$('smp-socials'); if(!el) return;
  if(!keys.length && !dr.length){ el.style.display='none'; return; }
  el.style.display='';
  el.innerHTML = keys.map(function(k){
    return '<a class="smp-socwrap" href="'+esc(so[k])+'" target="_blank" rel="noopener"><span class="smp-soc s-'+k+'">'+ICONS[k]+'</span><span class="smp-soclbl"><b>'+SOCNAMES[k]+'</b>'+esc(handle(k,so[k]))+'</span></a>';
  }).join('') + dr.map(function(x){
    return '<a class="smp-socwrap" href="'+esc(x.url)+'" target="_blank" rel="noopener" title="'+esc(x.d||'')+'"><span class="smp-soc s-gdrive"><svg viewBox="0 0 87.3 78" width="16" height="15"><path d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3L27.5 53H0c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/><path d="M43.65 25L29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44A9.06 9.06 0 000 53h27.5z" fill="#00ac47"/><path d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 11.5z" fill="#ea4335"/><path d="M43.65 25L57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/><path d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/><path d="M73.4 26.5l-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25 59.8 53h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/></svg></span><span class="smp-soclbl"><b>Google Drive</b>Main Folder</span></a>';
  }).join('');
}

/* plan */
function drawPlan(){
  var box=$('smp-todolist'); if(!box) return;
  var PLAN=S.data.plan, E=S.edit.plan, tot=0, dn=0, A=isAdmin();
  box.className = E?'editing':'';
  var GROUPS = E ? PLAN.map(function(g,gi){ return {g:g, items:g.items.map(function(it,ii){ return {it:it,ii:ii,gi:gi}; })}; })
    : [{g:{group:''}, items:(function(){ var all=[]; PLAN.forEach(function(g,gi){ g.items.forEach(function(it,ii){ all.push({it:it,ii:ii,gi:gi}); }); }); return all.filter(function(o){ return o.it.done; }).concat(all.filter(function(o){ return !o.it.done; })); })()}];
  var h = GROUPS.map(function(G,gx){
    var g=G.g, gi=E?gx:0, items=G.items;
    var head = E ? '<div class="smp-ghead"><input class="smp-in g" data-g="'+gi+'" value="'+esc(g.group)+'"><button class="smp-mv" data-gup="'+gi+'">▲</button><button class="smp-mv" data-gdn="'+gi+'">▼</button><button class="smp-x" data-gdel="'+gi+'" title="Delete section">✕</button></div>' : '';
    return '<div class="smp-group">'+head+items.map(function(o){
      var it=o.it, ii=o.ii, key=o.gi+'-'+ii; tot++; if(it.done) dn++;
      var tick='<span class="smp-tick'+(A?'':' ro')+'" data-tick="'+key+'">'+(it.done?'✓':'')+'</span>';
      if(E) return '<div class="smp-item '+(it.done?'done':'todo')+'">'+tick+
        '<input class="smp-in" data-t="'+key+'" value="'+esc(it.t)+'"><input class="smp-in d" data-d="'+key+'" value="'+esc(it.date||'')+'" placeholder="Date">'+
        '<button class="smp-mv" data-up="'+key+'">▲</button><button class="smp-mv" data-dn="'+key+'">▼</button><button class="smp-x" data-del="'+key+'" title="Delete">✕</button></div>'+
        '<div class="smp-detedit"><textarea class="smp-in" data-det="'+key+'" placeholder="Details (optional) — shown when the item is clicked">'+esc(it.details||'')+'</textarea></div>';
      var open=!!S.open[key];
      return '<div class="smp-iwrap'+(open?' open':'')+(it.done?' isdone':'')+'"'+' draggable="true" data-dk="'+key+'" title="Drag to move"><div class="smp-item '+(it.done?'done':'todo')+'" data-open="'+key+'">'+'<span class="pfp-grip">⋮⋮</span>'+tick+'<span class="smp-itxt" data-ren="'+key+'" title="Double-click to edit">'+esc(it.t)+'</span>'+'<button class="pfp-pdel pfp-pedit" data-pedit="'+key+'" title="Edit text"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg></button><button class="pfp-pdel" data-pdel="'+key+'" title="Delete"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg></button>'+'<span class="smp-chev">⌄</span></div>'+
        (open?'<div class="smp-idet">'+(it.details?esc(it.details):'<span class="smp-nodet">No details yet.</span>')+'</div>':'')+'</div>';
    }).join('')+(E?'<button class="smp-add" data-add="'+gi+'">+ Add item</button>':'')+'</div>';
  }).join('');
  if(E) h += '<button class="smp-add sec" data-addsec="1">+ Add section</button>';
  else h += '<form class="pfp-qtask" data-form="addtask"><input class="smp-in" name="t" placeholder="Add another task" maxlength="200" autocomplete="off" required><button class="smp-open" type="submit">+ Add task</button></form>';
  box.innerHTML = h;
  $('smp-barfill').style.width = (tot?Math.round(dn/tot*100):0)+'%';
  $('smp-progtxt').textContent = dn+' of '+tot+' done';
  var b=$('smp-editbtn'); if(b){ b.textContent=E?'✓ Done':'✎ Edit'; b.classList.toggle('on',E); }
}
function ix(v){ var a=v.split('-'); return [+a[0],+a[1]]; }
function swap(arr,a,b){ if(b<0||b>=arr.length) return; var t=arr[a]; arr[a]=arr[b]; arr[b]=t; }

/* roadmap */
var STATUS_OPTS=['planned','progress','done','tbc'];
function drawMonth(){
  var M=S.data.months; if(!$('smp-tabs')) return;
  if(S.cur>=M.length) S.cur=0;
  $('smp-tabs').innerHTML = M.map(function(m,i){ return '<button data-mi="'+i+'" class="st-'+esc(m.status)+(i===S.cur?' on':'')+'" title="'+esc(m.name)+'">'+esc(String(m.name).slice(0,3))+'</button>'; }).join('');
  var m=M[S.cur]; if(!m){ $('smp-month').innerHTML=''; return; } if(!m.focus) m.focus=[];
  var E=S.edit.months, b=$('smp-editm'); if(b){ b.textContent=E?'✓ Done':'✎ Edit'; b.classList.toggle('on',E); }
  if(E){
    $('smp-month').innerHTML = '<div class="smp-mhead"><h3>'+esc(m.name)+'</h3>'+chip(m.status)+'</div><div class="smp-ekv">'+
      '<div class="smp-efield"><label>Status</label><select class="smp-in" data-mf="status">'+STATUS_OPTS.map(function(o){return '<option value="'+o+'"'+(m.status===o?' selected':'')+'>'+LABEL[o]+'</option>';}).join('')+'</select></div></div>'+
      '<div class="smp-efield" style="margin-bottom:6px"><label>Plan for the month</label></div>'+
      m.focus.map(function(f,fi){return '<div class="smp-erow"><input class="smp-in" data-ff="'+fi+'" value="'+esc(f)+'"><button class="smp-mv" data-fup="'+fi+'">▲</button><button class="smp-mv" data-fdn="'+fi+'">▼</button>'+(M.length>1?'<select class="smp-in smp-fmove" data-fmove="'+fi+'" title="Move to month"><option value="">Move to…</option>'+M.map(function(mm,mi){return mi===S.cur?'':'<option value="'+mi+'">'+esc(mm.name)+'</option>';}).join('')+'</select>':'')+'<button class="smp-x" data-fdel="'+fi+'">✕</button></div>';}).join('')+
      '<button class="smp-add" data-fadd="1">+ Add item</button>'+
      '<div class="smp-efield" style="margin-top:14px"><label>Google Drive folder link for this month</label><input class="smp-in" data-mf="drive" value="'+esc(ok(m.drive)?m.drive:'')+'" placeholder="Paste link"></div>';
  } else {
    $('smp-month').innerHTML = '<div class="smp-mhead"><h3>'+esc(m.name)+'</h3>'+chip(m.status)+'</div>'+
      (m.focus.length?'<ul class="smp-list">'+m.focus.map(function(f){return '<li>'+esc(f)+'</li>';}).join('')+'</ul>':'')+
      (ok(m.drive)?'<a class="smp-btn green" href="'+esc(m.drive)+'" target="_blank" rel="noopener">Open '+esc(m.name)+' folder</a>':'<span class="smp-muted">Folder will be added once the month is planned.</span>');
  }
}

/* drives & agreement */
function drawDrives(){
  var d=(S.cfg.drives||[]).filter(function(x){ return x && x.t; });
  $('smp-drives').innerHTML = d.length ? d.map(function(x){
    var live=ok(x.url);
    return '<a class="smp-drivecard" '+(live?'href="'+esc(x.url)+'" target="_blank" rel="noopener"':'style="opacity:.55;pointer-events:none"')+'><div><h3>'+esc(x.t)+'</h3><p>'+esc(live?(x.d||''):'Coming soon')+'</p></div><span class="smp-open">Open</span></a>';
  }).join('') : '<span class="smp-muted">Folders will be added soon.</span>';
}
function drawAgreement(){
  var k=S.cfg.contract||{};
  $('smp-agree').innerHTML = '<div class="smp-drivecard" style="cursor:default"><div><h3>'+esc(k.title||'Service Agreement')+'</h3><p>'+esc(k.signed||'')+'</p></div>'+
    (ok(k.url)?'<a class="smp-open" href="'+esc(k.url)+'" target="_blank" rel="noopener">Open PDF</a>':'<span class="smp-muted" style="margin:0">Coming soon</span>')+'</div>';
}

/* library */
function drawLibrary(){
  var L=S.data.library, E=S.edit.library, b=$('smp-editl'); if(b){ b.textContent=E?'✓ Done':'✎ Edit'; b.classList.toggle('on',E); }
  if(E){
    $('smp-lib').innerHTML = L.map(function(w,i){ return '<div class="pfp-lrow"><input class="smp-in" data-ln="'+i+'" value="'+esc(w.n||'')+'" placeholder="Name"><input class="smp-in" data-lt="'+i+'" value="'+esc(w.type||'')+'" placeholder="Type"><input class="smp-in" data-lm="'+i+'" value="'+esc(w.month||'')+'" placeholder="Month"><select class="smp-in" data-ls="'+i+'">'+STATUS_OPTS.map(function(o){return '<option value="'+o+'"'+(w.status===o?' selected':'')+'>'+LABEL[o]+'</option>';}).join('')+'</select><button class="smp-x" data-ldel="'+i+'">✕</button></div>'; }).join('')+
      '<button class="smp-add" data-ladd="1">+ Add item</button>';
  } else {
    $('smp-lib').innerHTML = L.length ? '<div class="smp-row h"><div>Name</div><div>Type</div><div>Month</div><div>Status</div></div>'+L.map(function(w){ return '<div class="smp-row"><div>'+esc(w.n)+'</div><div>'+esc(w.type)+'</div><div>'+esc(w.month)+'</div><div>'+chip(w.status||'planned')+'</div></div>'; }).join('') : '<span class="smp-muted">Nothing here yet.</span>';
  }
}

/* inspiration */
function drawInspo(){
  var I=S.data.inspo, E=S.edit.inspo, box=$('smp-inspolist'), b=$('smp-editi'); if(b){ b.textContent=E?'✓ Done':'✎ Edit'; b.classList.toggle('on',E); }
  if(E){
    box.innerHTML = I.map(function(x,i){ return '<div class="smp-iedit"><input class="smp-in" data-it="'+i+'" value="'+esc(x.t||'')+'" placeholder="Title"><input class="smp-in" data-iu="'+i+'" value="'+esc(x.url||'')+'" placeholder="Paste link"><input class="smp-in" data-in="'+i+'" value="'+esc(x.note||'')+'" placeholder="Note (optional)"><button class="smp-x" data-idel="'+i+'">✕</button></div>'; }).join('')+
      '<button class="smp-add" data-iadd="1">+ Add link</button>';
    return;
  }
  var form = S.adding.inspo ? '<form class="pfp-addbox" data-form="addinspo"><input class="smp-in" name="t" placeholder="Title (e.g. creator name)"><input class="smp-in" name="url" placeholder="Paste link" required><input class="smp-in" name="note" placeholder="What do you like about it? (optional)"><div class="pfp-row"><button class="smp-open" type="submit">Add</button><button class="pfp-link" type="button" data-act="addinspo">Cancel</button></div></form>' : '';
  var list = I.filter(function(x){ return x.url; });
  box.innerHTML = form + (list.length ? list.map(function(x){ return '<div class="smp-icard"><div><h3>'+esc(x.t||'Inspiration')+'</h3><p>'+esc(x.note||x.url)+'</p></div><a class="smp-open" href="'+esc(x.url)+'" target="_blank" rel="noopener">Open</a></div>'; }).join('') : '<span class="smp-muted">Links will be added soon.</span>');
}

/* notes */
function drawNotes(){
  var N=S.data.notes, E=S.edit.notes, box=$('smp-notelist'), b=$('smp-editn'); if(b){ b.textContent=E?'✓ Done':'✎ Edit'; b.classList.toggle('on',E); }
  if(E){
    box.innerHTML = N.map(function(n,i){ return '<div class="smp-nblock"><div class="smp-nedit"><input class="smp-in" data-nt="'+i+'" value="'+esc(n.t||'')+'" placeholder="Title"><input class="smp-in" data-nd="'+i+'" value="'+esc(n.d||'')+'" placeholder="Date"><button class="smp-x" data-ndel="'+i+'">✕</button></div><div class="smp-nedit"><textarea class="smp-in" data-nb="'+i+'" placeholder="Write the note…">'+esc(n.body||'')+'</textarea></div></div>'; }).join('')+
      '<button class="smp-add" data-nadd="1">+ Add note</button>';
    return;
  }
  var form = '<form class="pfp-qnote" data-form="addnote"><textarea class="smp-in" name="body" placeholder="Write a note…" required></textarea><button class="smp-open" type="submit">Add note</button></form>';
  box.innerHTML = form + (N.length ? N.map(function(n){ return '<div class="smp-note">'+(n.t?'<h3>'+esc(n.t)+'</h3>':'')+'<p>'+esc(n.body||'')+'</p>'+(n.d?'<small>'+esc(n.d)+'</small>':'')+'</div>'; }).join('') : '<span class="smp-muted">No notes yet.</span>');
}

/* logins */
var DOTS='••••••••••';
function drawLogins(){
  var L=S.data.logins||(S.data.logins=[]), E=S.edit.logins, box=$('smp-loginlist'), b=$('smp-editg'); if(!box) return; if(b){ b.textContent=E?'✓ Done':'✎ Edit'; b.classList.toggle('on',E); }
  if(E){
    box.innerHTML = L.map(function(x,i){ return '<div class="pfp-grow"><input class="smp-in" data-gt="'+i+'" value="'+esc(x.t||'')+'" placeholder="Platform (e.g. Instagram)"><input class="smp-in" data-gu="'+i+'" value="'+esc(x.u||'')+'" placeholder="Email / username" autocomplete="off"><input class="smp-in" data-gp="'+i+'" value="'+esc(x.p||'')+'" placeholder="Password" autocomplete="off"><button class="smp-x" data-gxdel="'+i+'">✕</button></div>'; }).join('')+
      '<button class="smp-add" data-gxadd="1">+ Add login</button>';
    return;
  }
  var list=L.filter(function(x){ return x.t||x.u; });
  box.innerHTML = list.length ? '<div class="pfp-logins">'+L.map(function(x,i){ if(!x.t&&!x.u) return ''; var sh=S.showpw&&S.showpw[i];
    return '<div class="pfp-lcard"><h3>'+esc(x.t||'Account')+'</h3>'+
      '<div class="pfp-lf"><span>Login</span><code>'+esc(x.u||'—')+'</code>'+(x.u?'<button class="pfp-lb" data-cp="u'+i+'">Copy</button>':'')+'</div>'+
      '<div class="pfp-lf"><span>Password</span><code>'+(x.p?(sh?esc(x.p):DOTS):'Not added yet')+'</code>'+(x.p?'<button class="pfp-lb" data-pwshow="'+i+'">'+(sh?'Hide':'Show')+'</button><button class="pfp-lb" data-cp="p'+i+'">Copy</button>':'')+'</div></div>'; }).join('')+'</div>' : '<span class="smp-muted">No logins yet.</span>';
}

/* settings (admin) */
var SECTION_LABELS={process:'How Each Month Works',plan:'Our Plan',roadmap:'Roadmap',drive:'Google Drive',library:'Library (e.g. Workout Library)',agreement:'Agreement',inspo:'Inspirational Content',notes:'Notes',logins:'Accounts & Logins',calendar:'Posting Calendar',ads:'Ads & Campaigns',results:'Monthly Results'};
function typePicker(cur, name){ return '<div class="pfp-typesel">'+Object.keys(TYPES).map(function(k){ return '<label><input type="radio" name="'+name+'" value="'+k+'"'+(cur===k?' checked':'')+'> '+TYPES[k].label+'</label>'; }).join('')+'</div>'; }
function drawSettings(){
  var c=S.cfg, el=$('pfp-settings'); if(!el) return;
  var cl=(S.clients||[]).filter(function(x){return x.id===S.cid;})[0]||{};
  var stats=(c.stats||[]).slice(); while(stats.length<3) stats.push({v:'',l:''});
  var drives=(c.drives||[]).slice();
  var so=c.socials||{}, sx=c.sections||{};
  var f=function(label,name,val,ph){ return '<div class="smp-efield"><label>'+label+'</label><input class="smp-in" name="'+name+'" value="'+esc(val||'')+'" placeholder="'+esc(ph||'')+'"></div>'; };
  el.innerHTML = '<form data-form="settings" class="pfp-settings">'+
    '<h3 class="pfp-sh">Package</h3>'+typePicker(c.type||'','ptype')+'<p class="smp-muted" style="margin-top:8px">Picking a package turns its sections on below. You can still switch any section on or off.</p>'+
    '<h3 class="pfp-sh">Basics</h3><div class="pfp-g2">'+f('Client name','name',c.name)+f('Roadmap year','year',c.year||'', String(roadYear()))+'</div>'+
    '<div class="smp-efield"><label>Subtitle</label><input class="smp-in" name="subtitle" value="'+esc(c.subtitle||'')+'"></div>'+
    '<h3 class="pfp-sh">Client logo</h3><div class="pfp-logoset">'+(c.logo?'<span class="pfp-clogo"><img src="'+esc(c.logo)+'" alt=""></span>':'<span class="pfp-nologo">No logo yet</span>')+
      '<label class="pfp-upl">'+(c.logo?'Change logo':'Upload logo')+'<input type="file" accept="image/*" data-logo="1"></label>'+
      (c.logo?'<button type="button" class="pfp-upl" data-act="logoedit">Crop / edit</button><button type="button" class="pfp-link red" data-act="logodel">Remove</button>':'')+'</div>'+
      '<p class="smp-muted">Shows next to the client name at the top. After choosing an image you can crop it, then press Save logo.</p>'+
    '<h3 class="pfp-sh">Package numbers (top boxes)</h3>'+stats.slice(0,3).map(function(s,i){ return '<div class="pfp-g2s">'+f('Number','sv'+i,s.v,'e.g. 40+')+f('Label','sl'+i,s.l,'e.g. Social pieces / month')+'</div>'; }).join('')+
    '<div class="smp-efield"><label>Note under the numbers (optional)</label><textarea class="smp-in" name="statsNote" rows="2" placeholder="e.g. Numbers may change depending on the monthly plan.">'+esc(c.statsNote||'')+'</textarea></div>'+
    '<h3 class="pfp-sh">Socials & website</h3><div class="pfp-g2">'+Object.keys(SOCNAMES).map(function(k){ return f(SOCNAMES[k],'so_'+k,ok(so[k])?so[k]:'','Paste link'); }).join('')+f('Google Drive','gdrive',((c.drives||[])[0]||{}).url||'','Paste main folder link')+'</div>'+
    '<h3 class="pfp-sh">Agreement</h3><div class="pfp-g3n">'+f('Title','ct',(c.contract||{}).title)+f('Signed line','cs',(c.contract||{}).signed,'e.g. Signed January 5, 2027')+f('PDF link','cu',(c.contract||{}).url,'Paste link')+'</div>'+
    '<h3 class="pfp-sh">Sections to show</h3><div class="pfp-checks">'+Object.keys(SECTION_LABELS).map(function(k){ return '<label class="pfp-check"><input type="checkbox" name="sec_'+k+'"'+(secOn(sx,k)?' checked':'')+'> '+SECTION_LABELS[k]+'</label>'; }).join('')+'</div>'+
    '<div class="pfp-g2">'+f('Notes section title','notesTitle',c.notesTitle,'e.g. Sam\'s Notes')+f('Library section title','libraryTitle',c.libraryTitle,'e.g. Workout Library')+'</div>'+
    '<div class="pfp-g2">'+f('Original portal page link','legacyUrl',c.legacyUrl,'e.g. https://www.perspectivefilm.ca/cp-sam')+f('Original portal save link (to import data)','legacySyncUrl',c.legacySyncUrl,'optional')+'</div>'+
    '<div class="pfp-autosave"><span id="pfp-cfgmsg">Changes save automatically.</span><button class="smp-open pfp-big" type="submit">Save now</button></div></form>'+
    '<form data-form="login" class="pfp-settings" style="margin-top:28px"><h3 class="pfp-sh">Client login</h3><div class="pfp-g2">'+
      '<div class="smp-efield"><label>Username</label><input class="smp-in" name="username" value="'+esc(cl.username||'')+'" autocapitalize="none"></div>'+
      '<div class="smp-efield"><label>New password</label><input class="smp-in" name="password" placeholder="Leave empty to keep current"></div></div>'+
      '<button class="smp-open" type="submit">Update login</button></form>'+
    '<div class="pfp-danger"><button class="pfp-link red" data-act="delclient">Delete this client</button></div>';
}

/* ---------- saving (admin) ---------- */
var saveT=null;
function msg(t){ var e=$('smp-savemsg'); if(e){ e.textContent=t||''; e.className='pfp-savemsg'+(t?' on':''); } }
function flashSaved(){ msg('Saved ✓'); clearTimeout(S._fl); S._fl=setTimeout(function(){ msg(''); },1200); }
window.addEventListener('beforeunload', function(e){ if(S.dirty || S.saving>0){ e.preventDefault(); e.returnValue=''; } });
function save(){
  if(!isAdmin()) return;
  clearTimeout(saveT);
  saveCache(); flashSaved();
  saveT=setTimeout(function(){
    if(!S.dirty) return; S.dirty=false; S.saving=(S.saving||0)+1;
    api('saveData',{clientId:S.cid, data:S.data}).then(function(r){
      S.saving--; if(r.ok){ saveCache(); } else { S.dirty=true; msg('Not saved — '+(r.error||'try again')); }
    }).catch(function(){ S.saving--; S.dirty=true; msg('Not saved — check connection'); });
  },250);
}
/* plan saving: admin saves everything, clients save only the plan (same rules as cp-sam) */
function savePlan(){
  if(isAdmin()){ S.dirty=true; save(); return; }
  clearTimeout(S._pt);
  saveCache(); flashSaved();
  S._pt=setTimeout(function(){ S.saving=(S.saving||0)+1; api('clientSavePlan',{clientId:S.cid, plan:S.data.plan}).then(function(r){ S.saving--; if(r.ok){ saveCache(); } else msg('Not saved — '+(r.error||'try again')); }).catch(function(){ S.saving--; msg('Not saved — check connection'); }); },250);
}
function refresh(){
  if(!S.cid || S.dirty || S.saving>0 || Object.keys(S.edit).some(function(k){ return S.edit[k]; }) || S.addPlan!=null || S.adding.note || S.adding.inspo) return;
  var ae=document.activeElement; if(ae && root.contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) return;
  api('getClient',{clientId:S.cid}).then(function(r){
    if(!r.ok || !r.data || S.dirty || S.saving>0) return;
    ['plan','months','inspo','notes','library','logins','calendar','cal','ads','results'].forEach(function(k){ if(r.data[k]) S.data[k]=r.data[k]; });
    if(sec('plan')) drawPlan(); if(sec('roadmap')) drawMonth(); if(sec('library')) drawLibrary(); if(sec('inspo')) drawInspo(); if(sec('notes')) drawNotes(); if(sec('logins')) drawLogins(); drawXAll();
    saveCache();
  }).catch(function(){});
}
setInterval(refresh, 20000);
document.addEventListener('visibilitychange', function(){ if(!document.hidden) refresh(); });

/* ---------- every delete asks twice ---------- */
function sure(what){ return confirm('Delete '+(what||'this')+'?') && confirm('Are you sure? This cannot be undone.'); }
document.addEventListener('click', function(e){
  var t=e.target.closest && e.target.closest('[data-del],[data-idel],[data-ndel],[data-fdel],[data-ldel],[data-gxdel],[data-xdel],[data-act="drvdel"],[data-act="logodel"],[data-act="calrm"]');
  if(!t || !root.contains(t)) return;
  if(!sure()){ e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
}, true);
/* ---------- Our Plan: drag to reorder, double-confirm delete, double-click rename ---------- */
function pk(k){ return String(k).split('-').map(Number); }
root.addEventListener('dragstart', function(e){ var w=e.target.closest && e.target.closest('[data-dk]'); if(!w) return; S.drag=w.getAttribute('data-dk'); w.classList.add('pfp-dragging'); try{ e.dataTransfer.effectAllowed='move'; e.dataTransfer.setData('text/plain', S.drag); }catch(err){} });
root.addEventListener('dragend', function(e){ S.drag=null; [].forEach.call(root.querySelectorAll('.pfp-dragging,.pfp-dropb,.pfp-dropa'),function(x){ x.classList.remove('pfp-dragging','pfp-dropb','pfp-dropa'); }); });
root.addEventListener('dragover', function(e){ if(!S.drag) return; var w=e.target.closest && e.target.closest('[data-dk]'); if(!w) return; e.preventDefault(); var r=w.getBoundingClientRect(), after=e.clientY>r.top+r.height/2;
  [].forEach.call(root.querySelectorAll('.pfp-dropb,.pfp-dropa'),function(x){ x.classList.remove('pfp-dropb','pfp-dropa'); }); w.classList.add(after?'pfp-dropa':'pfp-dropb'); });
root.addEventListener('drop', function(e){ if(!S.drag) return; var w=e.target.closest && e.target.closest('[data-dk]'); if(!w) return; e.preventDefault();
  var a=pk(S.drag), b=pk(w.getAttribute('data-dk')), r=w.getBoundingClientRect(), after=e.clientY>r.top+r.height/2; S.drag=null;
  var P=S.data.plan, src=P[a[0]], dst=P[b[0]]; if(!src||!dst) return;
  var order=function(g){ return g.items.map(function(it,i){ return {it:it,i:i}; }).sort(function(x,y){ return (y.it.done?1:0)-(x.it.done?1:0) || x.i-y.i; }).map(function(o){ return o.it; }); };
  var moving=src.items[a[1]], target=dst.items[b[1]]; if(!moving||!target||moving===target){ drawPlan(); return; }
  src.items=order(src).filter(function(x){ return x!==moving; });
  var dl=(src===dst)?src.items:order(dst), at=dl.indexOf(target)+(after?1:0); dl.splice(at,0,moving); dst.items=dl;
  drawPlan(); savePlan(); });
root.addEventListener('click', function(e){ var t=e.target.closest && e.target.closest('[data-pdel]'); if(!t) return; e.stopPropagation(); e.preventDefault();
  var a=pk(t.getAttribute('data-pdel')), g=S.data.plan[a[0]], it=g&&g.items[a[1]]; if(!it) return;
  if(!sure('"'+it.t+'"')) return;
  g.items.splice(a[1],1); drawPlan(); savePlan(); toast('Deleted'); }, true);
function planRename(t){ var a=pk(t.getAttribute('data-ren')), it=S.data.plan[a[0]].items[a[1]]; var dw=t.closest('[data-dk]'); if(dw) dw.setAttribute('draggable','false');
  t.outerHTML='<input class="smp-in pfp-ren" value="'+esc(it.t)+'">'; var inp=root.querySelector('.pfp-ren'); inp.focus(); inp.select(); var done=false;
  var fin=function(save){ if(done) return; done=true; if(save && inp.value.trim()) { it.t=inp.value.trim(); savePlan(); } drawPlan(); };
  inp.addEventListener('keydown',function(ev){ if(ev.key==='Enter'){ ev.preventDefault(); fin(true); } if(ev.key==='Escape') fin(false); });
  inp.addEventListener('blur',function(){ fin(true); });
  inp.addEventListener('click',function(ev){ ev.stopPropagation(); }); }
root.addEventListener('dblclick', function(e){ var t=e.target.closest && e.target.closest('[data-ren]'); if(t) planRename(t); });
root.addEventListener('click', function(e){ var b=e.target.closest && e.target.closest('[data-pedit]'); if(!b) return; e.stopPropagation(); e.preventDefault(); var t=root.querySelector('[data-ren="'+b.getAttribute('data-pedit')+'"]'); if(t) planRename(t); }, true);
/* ---------- settings autosave ---------- */
function inSettings(el){ return el && el.closest && el.closest('form[data-form="settings"]'); }
function cfgMsg(t){ var e=$('pfp-cfgmsg'); if(e) e.textContent=t; }
function cfgAutoSave(rerenderNow){
  clearTimeout(S._cfgT); cfgMsg('Saving…');
  S._cfgT=setTimeout(function(){
    if(!inSettings(root.querySelector('form[data-form="settings"]'))) return;
    collectSettings(); var snap=JSON.stringify(S.cfg);
    api('saveConfig',{clientId:S.cid, config:S.cfg}).then(function(r){
      if(!r.ok){ cfgMsg('Not saved — '+(r.error||'try again')); return; }
      cfgMsg('All changes saved ✓'); S.cfgStale=true; if(rerenderNow) cfgRefresh();
    }).catch(function(){ cfgMsg('Not saved — check connection'); });
  }, rerenderNow?150:700);
}
function cfgRefresh(){ if(!S.cfgStale) return; if(inSettings(document.activeElement) && /INPUT|TEXTAREA/.test(document.activeElement.tagName) && document.activeElement.type!=='checkbox' && document.activeElement.type!=='radio') return; S.cfgStale=false; var y=window.scrollY; renderPortal(); window.scrollTo(0,y); cfgMsg('All changes saved ✓'); }
root.addEventListener('input', function(e){ if(isAdmin() && inSettings(e.target) && !e.target.hasAttribute('data-logo')) cfgAutoSave(false); });
root.addEventListener('change', function(e){ var t=e.target; if(isAdmin() && inSettings(t) && !t.hasAttribute('data-logo') && (t.type==='checkbox'||t.type==='radio')) setTimeout(function(){ cfgAutoSave(true); },0); });
root.addEventListener('focusout', function(e){ if(inSettings(e.target)) setTimeout(cfgRefresh, 900); });
/* ---------- events ---------- */
function readSrc(file, cb){
  var rd=new FileReader(); rd.onload=function(){ var im=new Image(); im.onload=function(){
    var m=Math.min(1, 600/Math.max(im.width, im.height)), w=Math.max(1,Math.round(im.width*m)), h=Math.max(1,Math.round(im.height*m));
    var cv=document.createElement('canvas'); cv.width=w; cv.height=h; cv.getContext('2d').drawImage(im,0,0,w,h);
    var u=cv.toDataURL('image/png'); if(u.length>45000) u=cv.toDataURL('image/webp',0.85); cb(u);
  }; im.onerror=function(){ toast('Could not read that image'); }; im.src=rd.result; }; rd.readAsDataURL(file);
}
function saveLogo(logo, src){
  collectSettings(); S.cfg.logo=logo; S.cfg.logoSrc=src; toast(logo?'Saving logo…':'Removing logo…');
  api('saveConfig',{clientId:S.cid, config:S.cfg}).then(function(r){ if(r.ok){ toast(logo?'Logo saved':'Logo removed'); var y=window.scrollY; renderPortal(); window.scrollTo(0,y); } else toast(r.error||'Not saved'); }).catch(function(){ toast('Not saved — check connection'); });
}
function openCrop(src){
  var V=280, OUT=320, im=new Image();
  im.onload=function(){
    var W=im.width, H=im.height, base=V/Math.max(W,H), z=1, ox=0, oy=0;
    var ov=document.createElement('div'); ov.className='pfp-crop';
    ov.innerHTML='<div class="pfp-cropbox"><h3>Crop logo</h3><p>Drag to move · use the slider to zoom</p><div class="pfp-cropview"><img alt=""></div>'+
      '<input type="range" min="0.3" max="5" step="0.01" value="1" class="pfp-zoom"><div class="pfp-cropbtns"><button type="button" class="pfp-link" data-c="cancel">Cancel</button><button type="button" class="smp-open" data-c="save">Save logo</button></div></div>';
    document.body.appendChild(ov);
    var view=ov.querySelector('.pfp-cropview'), img=view.querySelector('img'), zr=ov.querySelector('.pfp-zoom'); img.src=src;
    function draw(){ var sc=base*z; img.style.width=(W*sc)+'px'; img.style.height=(H*sc)+'px'; img.style.left=(V/2-W*sc/2+ox)+'px'; img.style.top=(V/2-H*sc/2+oy)+'px'; }
    draw();
    zr.oninput=function(){ z=+zr.value; draw(); };
    var drag=null;
    view.addEventListener('pointerdown',function(e){ drag={x:e.clientX,y:e.clientY,ox:ox,oy:oy}; view.setPointerCapture(e.pointerId); e.preventDefault(); });
    view.addEventListener('pointermove',function(e){ if(!drag) return; ox=drag.ox+e.clientX-drag.x; oy=drag.oy+e.clientY-drag.y; draw(); });
    view.addEventListener('pointerup',function(){ drag=null; });
    view.addEventListener('wheel',function(e){ e.preventDefault(); z=Math.min(5,Math.max(0.3,z*(e.deltaY<0?1.06:0.94))); zr.value=z; draw(); },{passive:false});
    ov.addEventListener('click',function(e){
      var c=e.target.getAttribute && e.target.getAttribute('data-c'); if(!c && e.target!==ov) return;
      if(c==='save'){ var r=OUT/V, sc=base*z, cv=document.createElement('canvas'); cv.width=OUT; cv.height=OUT;
        cv.getContext('2d').drawImage(im,(V/2-W*sc/2+ox)*r,(V/2-H*sc/2+oy)*r,W*sc*r,H*sc*r);
        var u=cv.toDataURL('image/png'); if(u.length>60000) u=cv.toDataURL('image/webp',0.9); saveLogo(u, src); }
      ov.remove();
    });
  };
  im.src=src;
}
root.addEventListener('change', function(e){
  var t=e.target, f, P;
  if(t.hasAttribute && t.hasAttribute('data-actfilter')){ var bx=$('pfp-actlist'); if(bx) bx.innerHTML='<span class="smp-muted">Loading…</span>'; loadActivity(t.value); return; }
  if(t.hasAttribute && t.hasAttribute('data-logo') && t.files && t.files[0]){ readSrc(t.files[0], openCrop); t.value=''; return; }
  if(t.hasAttribute && t.hasAttribute('data-calup') && t.files && t.files.length){ calUpload(t.files); t.value=''; return; }
  if(t.hasAttribute && t.hasAttribute('data-calmnote') && isAdmin()){ var cm=(S.data.cal||[]).filter(function(x){ return x.id===S.calOpen; })[0]; if(cm){ cm.note=t.value; S.dirty=true; save(); } return; }
  if(t.name==='ptype' && TYPES[t.value]){ f=t.form; P=TYPES[t.value].sections; Object.keys(P).forEach(function(k){ var cb=f.elements['sec_'+k]; if(cb) cb.checked=P[k]; }); }
});
root.addEventListener('input', function(e){
  var t=e.target, a, d=S.data; if(!d) return;
  if(!isAdmin() && !(t.hasAttribute('data-g')||t.hasAttribute('data-t')||t.hasAttribute('data-d')||t.hasAttribute('data-det')||(S.edit.months && (t.hasAttribute('data-mf')||t.hasAttribute('data-ff'))))) return;
  var g=function(n){ return t.getAttribute(n); };
  if(g('data-g')!==null) d.plan[+g('data-g')].group=t.value;
  else if(g('data-t')!==null){ a=ix(g('data-t')); d.plan[a[0]].items[a[1]].t=t.value; }
  else if(g('data-d')!==null){ a=ix(g('data-d')); d.plan[a[0]].items[a[1]].date=t.value; }
  else if(g('data-det')!==null){ a=ix(g('data-det')); d.plan[a[0]].items[a[1]].details=t.value; }
  else if(g('data-mf')!==null){ d.months[S.cur][g('data-mf')]=t.value; if(g('data-mf')==='status') drawMonth(); }
  else if(g('data-ff')!==null) d.months[S.cur].focus[+g('data-ff')]=t.value;
  else if(g('data-it')!==null) d.inspo[+g('data-it')].t=t.value;
  else if(g('data-iu')!==null) d.inspo[+g('data-iu')].url=t.value.trim();
  else if(g('data-in')!==null) d.inspo[+g('data-in')].note=t.value;
  else if(g('data-nt')!==null) d.notes[+g('data-nt')].t=t.value;
  else if(g('data-nd')!==null) d.notes[+g('data-nd')].d=t.value;
  else if(g('data-nb')!==null) d.notes[+g('data-nb')].body=t.value;
  else if(g('data-ln')!==null) d.library[+g('data-ln')].n=t.value;
  else if(g('data-lt')!==null) d.library[+g('data-lt')].type=t.value;
  else if(g('data-lm')!==null) d.library[+g('data-lm')].month=t.value;
  else if(g('data-ls')!==null) d.library[+g('data-ls')].status=t.value;
  else if(g('data-gt')!==null) d.logins[+g('data-gt')].t=t.value;
  else if(g('data-gu')!==null) d.logins[+g('data-gu')].u=t.value.trim();
  else if(g('data-gp')!==null) d.logins[+g('data-gp')].p=t.value;
  else if(g('data-x')!==null){ a=g('data-x').split('|'); d[a[0]][+a[1]][a[2]]=t.value; }
  else return;
  if(isAdmin()) S.dirty=true;
});

root.addEventListener('click', function(e){
  var t=e.target.closest('button,[data-act],[data-open],[data-tick],[data-mi]'); if(!t || !root.contains(t)) return;
  var act=t.getAttribute('data-act'), d=S.data, A=isAdmin(), a, k;
  /* general actions */
  if(act==='logout'){ signOut(); return; }
  if(act==='setup'){ showLogin(true,'setup'); return; }
  if(act==='tologin'){ showLogin(S._needsSetup,'login'); return; }
  if(act==='home'){ showDashboard(); return; }
  if(act==='open'){ openClient(t.getAttribute('data-id')); return; }
  if(act==='pw'){ S.pw=!S.pw; var ob=root.querySelector('.pfp-pwbox'); if(ob) ob.remove(); var top=root.querySelector('.pfp-top'); if(S.pw && top) top.insertAdjacentHTML('afterend','<div class="pfp-pwbox"><input class="smp-in" type="password" id="pfp-pwold" placeholder="Current password" autocomplete="current-password"><input class="smp-in" type="password" id="pfp-pwnew" placeholder="New password" autocomplete="new-password"><button class="smp-open" data-act="pwsave">Save</button><button class="pfp-link" data-act="pw">Cancel</button></div>'); return; }
  if(act==='pwsave'){ api('changePassword',{old:$('pfp-pwold').value, password:$('pfp-pwnew').value}).then(function(r){ if(r.ok){ toast('Password changed'); S.pw=false; var b=root.querySelector('.pfp-pwbox'); if(b) b.remove(); } else toast(r.error||'Not changed'); }); return; }
  if(act==='addplan'){ S.addPlan=+t.getAttribute('data-g'); drawPlan(); var pi=root.querySelector('.pfp-qplan input'); if(pi) pi.focus(); return; }
  if(act==='cancelplan'){ S.addPlan=null; drawPlan(); return; }
  if(act==='addnote'){ S.adding.note=!S.adding.note; drawNotes(); return; }
  if(act==='addinspo'){ S.adding.inspo=!S.adding.inspo; drawInspo(); return; }
  if(act && act.indexOf('cal')===0 && calAct(act,t)) return;
  if(act==='logodel'){ saveLogo('', ''); return; }
  if(act==='logoedit'){ openCrop(S.cfg.logoSrc||S.cfg.logo); return; }
  if(act==='drvadd'){ collectSettings(); S.cfg.drives=(S.cfg.drives||[]).concat([{t:'',d:'',url:''}]); drawSettings(); return; }
  if(act==='drvdel'){ collectSettings(); S.cfg.drives.splice(+t.getAttribute('data-i'),1); drawSettings(); cfgAutoSave(true); return; }
  if(act==='delclient'){
    if(!sure(S.cfg.name+' and their whole portal')) return;
    api('deleteClient',{clientId:S.cid}).then(function(r){ if(r.ok){ toast('Client deleted'); showDashboard(); } else toast(r.error||'Not deleted'); }); return;
  }
  /* month tabs */
  if(t.hasAttribute('data-mi')){ S.cur=+t.getAttribute('data-mi'); drawMonth(); return; }
  /* edit toggles */
  if(t.id==='smp-editbtn'){ S.edit.plan=!S.edit.plan; drawPlan(); if(!S.edit.plan) savePlan(); return; }
  if(t.id==='smp-editm'){ S.edit.months=!S.edit.months; drawMonth(); if(!S.edit.months){ if(A){ S.dirty=true; save(); } else { saveCache(); flashSaved(); S.saving=(S.saving||0)+1; api('clientSaveMonths',{clientId:S.cid, months:S.data.months}).then(function(r){ S.saving--; if(!r.ok) msg('Not saved — '+(r.error||'try again')); }).catch(function(){ S.saving--; msg('Not saved — check connection'); }); } } return; }
  if(t.id==='smp-editi'){ S.edit.inspo=!S.edit.inspo; drawInspo(); if(!S.edit.inspo){ S.dirty=true; save(); } return; }
  if(t.id==='smp-editn'){ S.edit.notes=!S.edit.notes; drawNotes(); if(!S.edit.notes){ S.dirty=true; save(); } return; }
  if(t.id==='smp-editl'){ S.edit.library=!S.edit.library; drawLibrary(); if(!S.edit.library){ S.dirty=true; save(); } return; }
  if(t.id==='smp-editg'){ S.edit.logins=!S.edit.logins; drawLogins(); if(!S.edit.logins){ S.dirty=true; save(); } return; }
  if(t.id && t.id.indexOf('pfp-xe-')===0){ k=t.id.slice(7); S.edit[k]=!S.edit[k]; if(!S.edit[k]) d[k]=(d[k]||[]).filter(function(r){ return Object.keys(r).some(function(f){ return f!=='status' && String(r[f]).trim(); }); }); drawX(k); if(!S.edit[k]){ S.dirty=true; save(); } return; }
  if(t.hasAttribute('data-pwshow')){ k=+t.getAttribute('data-pwshow'); S.showpw[k]=!S.showpw[k]; drawLogins(); return; }
  if(t.hasAttribute('data-cp')){ var cv=t.getAttribute('data-cp'), lx=(d.logins||[])[+cv.slice(1)]||{}, val=cv[0]==='u'?lx.u:lx.p; try{ navigator.clipboard.writeText(val||'').then(function(){ var o=t.textContent; t.textContent='Copied'; setTimeout(function(){ t.textContent=o; },1200); }); }catch(err){} return; }
  /* plan */
  if(t.hasAttribute('data-tick')){
    a=ix(t.getAttribute('data-tick')); var it=d.plan[a[0]].items[a[1]]; it.done=!it.done; if(it.done && !it.date) it.date=today();
    if(it.done){ d.plan[a[0]].items.splice(a[1],1); var lg=-1, li=-1; d.plan.forEach(function(gr,gi){ gr.items.forEach(function(x,xi){ if(x.done){ lg=gi; li=xi; } }); });
      if(lg<0) d.plan[0].items.unshift(it); else d.plan[lg].items.splice(li+1,0,it); }
    drawPlan(); savePlan(); return;
  }
  if(t.hasAttribute('data-open') && !S.edit.plan){ k=t.getAttribute('data-open'); S.open[k]=!S.open[k]; drawPlan(); return; }
  if(!A && !S.edit.plan && !S.edit.months) return;
  var g=function(n){ return t.getAttribute(n); }, redraw=null;
  if(g('data-del')){ a=ix(g('data-del')); d.plan[a[0]].items.splice(a[1],1); redraw=drawPlan; }
  else if(g('data-up')){ a=ix(g('data-up')); swap(d.plan[a[0]].items,a[1],a[1]-1); redraw=drawPlan; }
  else if(g('data-dn')){ a=ix(g('data-dn')); swap(d.plan[a[0]].items,a[1],a[1]+1); redraw=drawPlan; }
  else if(g('data-add')){ d.plan[+g('data-add')].items.push({t:'New item',done:false,date:''}); redraw=drawPlan; }
  else if(g('data-gdel')){ k=+g('data-gdel'); if(!sure('the section "'+d.plan[k].group+'" and all its items')) return; d.plan.splice(k,1); redraw=drawPlan; }
  else if(g('data-gup')){ k=+g('data-gup'); swap(d.plan,k,k-1); redraw=drawPlan; }
  else if(g('data-gdn')){ k=+g('data-gdn'); swap(d.plan,k,k+1); redraw=drawPlan; }
  else if(g('data-addsec')){ d.plan.push({group:'New section',items:[{t:'New item',done:false,date:''}]}); redraw=drawPlan; }
  else if(g('data-fup')){ k=+g('data-fup'); swap(d.months[S.cur].focus,k,k-1); redraw=drawMonth; }
  else if(g('data-fdn')){ k=+g('data-fdn'); swap(d.months[S.cur].focus,k,k+1); redraw=drawMonth; }
  else if(g('data-fdel')){ d.months[S.cur].focus.splice(+g('data-fdel'),1); redraw=drawMonth; }
  else if(g('data-fadd')){ d.months[S.cur].focus.push('New item'); redraw=drawMonth; }
  else if(g('data-idel')){ d.inspo.splice(+g('data-idel'),1); redraw=drawInspo; }
  else if(g('data-iadd')){ d.inspo.push({t:'',url:'',note:''}); redraw=drawInspo; }
  else if(g('data-ndel')){ d.notes.splice(+g('data-ndel'),1); redraw=drawNotes; }
  else if(g('data-nadd')){ d.notes.unshift({t:'',d:today(),body:''}); redraw=drawNotes; }
  else if(g('data-ldel')){ d.library.splice(+g('data-ldel'),1); redraw=drawLibrary; }
  else if(g('data-ladd')){ d.library.push({n:'',type:'',month:'',status:'planned'}); redraw=drawLibrary; }
  else if(g('data-gxdel')){ d.logins.splice(+g('data-gxdel'),1); redraw=drawLogins; }
  else if(g('data-gxadd')){ (d.logins=d.logins||[]).push({t:'',u:'',p:''}); redraw=drawLogins; }
  else if(g('data-xadd')){ k=g('data-xadd'); (d[k]=d[k]||[]).push(XT[k].status?{status:XT[k].status[0]}:{}); drawX(k); if(A) S.dirty=true; return; }
  else if(g('data-xdel')){ a=g('data-xdel').split('|'); d[a[0]].splice(+a[1],1); drawX(a[0]); if(A) S.dirty=true; return; }
  if(redraw){ if(A) S.dirty=true; redraw(); if(redraw===drawPlan && !S.edit.plan) savePlan(); }
});

function collectSettings(){
  var f=root.querySelector('form[data-form="settings"]'); if(!f) return;
  var v=function(n){ var el=f.elements[n]; return el ? String(el.value).trim() : ''; };
  var c=S.cfg;
  c.name=v('name')||c.name; c.subtitle=v('subtitle'); c.year=v('year')?+v('year'):undefined;
  c.statsNote=v('statsNote');
  c.stats=[0,1,2].map(function(i){ return {v:v('sv'+i), l:v('sl'+i)}; }).filter(function(s){ return s.v||s.l; });
  c.socials={}; Object.keys(SOCNAMES).forEach(function(k){ c.socials[k]=v('so_'+k); });
  var rest=(c.drives||[]).slice(1); c.drives=[{t:((c.drives||[])[0]||{}).t||'Main Folder', d:((c.drives||[])[0]||{}).d||'', url:v('gdrive')}].concat(rest);
  c.contract={title:v('ct'), signed:v('cs'), url:v('cu')};
  c.sections={}; Object.keys(SECTION_LABELS).forEach(function(k){ c.sections[k]=!!(f.elements['sec_'+k] && f.elements['sec_'+k].checked); });
  var pt=f.querySelector('input[name="ptype"]:checked'); if(pt) c.type=pt.value;
  c.notesTitle=v('notesTitle'); c.libraryTitle=v('libraryTitle'); c.legacyUrl=v('legacyUrl'); c.legacySyncUrl=v('legacySyncUrl');
}

root.addEventListener('submit', function(e){
  var f=e.target, kind=f.getAttribute('data-form'); if(!kind) return;
  e.preventDefault();
  var v=function(n){ return f.elements[n] ? String(f.elements[n].value).trim() : ''; };
  var btn=f.querySelector('[type=submit]'); if(btn){ btn.disabled=true; }
  var done=function(){ if(btn) btn.disabled=false; };
  if(kind==='login' && !S.me){
    if(btn) btn.textContent='Signing in…';
    var rem = f.elements.remember ? f.elements.remember.checked : true;
    api('login',{username:v('username'), password:f.elements.password.value, remember:rem}).then(function(r){ done(); if(r.ok) afterLogin(r, rem); else showLogin(S._needsSetup,'login',r.error); }).catch(function(){ done(); showLogin(S._needsSetup,'login','Could not connect. Try again.'); });
  } else if(kind==='setup'){
    api('setupAdmin',{username:v('username'), password:f.elements.password.value}).then(function(r){ done(); if(r.ok) afterLogin(r); else showLogin(true,'setup',r.error); });
  } else if(kind==='newclient'){
    var nt=(f.querySelector('input[name="ntype"]:checked')||{}).value||'content';
    api('createClient',{name:v('name'), username:v('username'), password:v('password')}).then(function(r){
      if(!r.ok){ done(); toast(r.error||'Not created'); return; }
      var id=r.id; S.clients.push({id:id,name:v('name'),username:v('username')});
      return api('getClient',{clientId:id}).then(function(g){
        var cfg=(g&&g.config)||{name:v('name')}; cfg.type=nt; cfg.sections=clone(TYPES[nt].sections);
        return api('saveConfig',{clientId:id, config:cfg});
      }).then(function(){ done(); toast('Client created'); openClient(id); });
    }).catch(function(){ done(); toast('Could not connect'); });
  } else if(kind==='settings'){
    collectSettings();
    api('saveConfig',{clientId:S.cid, config:S.cfg}).then(function(r){ done(); if(r.ok){ toast('Settings saved'); var y=window.scrollY; renderPortal(); window.scrollTo(0,y); } else toast(r.error||'Not saved'); });
  } else if(kind==='login' && S.me){
    api('setClientLogin',{clientId:S.cid, username:v('username'), password:v('password')}).then(function(r){ done(); if(r.ok){ toast('Login updated'); (S.clients||[]).forEach(function(c){ if(c.id===S.cid) c.username=v('username'); }); f.elements.password.value=''; } else toast(r.error||'Not updated'); });
  } else if(kind==='addtask'){
    var nt={t:v('t'), done:false, date:''}; if(v('det')) nt.details=v('det');
    if(!S.data.plan.length) S.data.plan.push({group:'Our Plan', items:[]});
    S.data.plan[S.data.plan.length-1].items.push(nt);
    done(); drawPlan(); savePlan(); toast('Task added');
  } else if(kind==='addplan'){
    var pg=+f.getAttribute('data-g');
    api('clientAdd',{clientId:S.cid, kind:'plan', g:pg, item:{t:v('t')}, base:S.data.plan}).then(function(r){ done(); if(r.ok){ if(r.data && r.data.plan) S.data.plan=r.data.plan; S.addPlan=null; drawPlan(); saveCache(); toast('Item added'); } else toast(r.error||'Not added'); }).catch(function(){ done(); toast('Could not connect'); });
  } else if(kind==='addnote' || kind==='addinspo'){
    var item = kind==='addnote' ? {t:v('t'), body:v('body'), d:today()} : {t:v('t'), url:v('url'), note:v('note')};
    if(isAdmin()){
      if(kind==='addnote') S.data.notes.unshift(item); else S.data.inspo.push(item);
      S.dirty=true; save(); done();
      if(kind==='addnote'){ S.adding.note=false; drawNotes(); } else { S.adding.inspo=false; drawInspo(); }
      return;
    }
    api('clientAdd',{clientId:S.cid, kind:kind==='addnote'?'note':'inspo', item:item, base:(kind==='addnote'?S.data.notes:S.data.inspo).filter(function(x){return !x.by;})}).then(function(r){
      done();
      if(r.ok){ if(r.data){ S.data.notes=r.data.notes||S.data.notes; S.data.inspo=r.data.inspo||S.data.inspo; } toast(kind==='addnote'?'Note added':'Link added'); if(kind==='addnote'){ S.adding.note=false; drawNotes(); } else { S.adding.inspo=false; drawInspo(); } }
      else toast(r.error||'Not added');
    }).catch(function(){ done(); toast('Could not connect'); });
  }
});

/* nav scroll */
function bindNav(){
  var links=root.querySelectorAll('.smp-nav a');
  Array.prototype.forEach.call(links,function(a){ a.onclick=function(e){ e.preventDefault(); var t=document.querySelector(a.getAttribute('href')); if(t) t.scrollIntoView({behavior:'smooth'}); }; });
  if(links[0]) links[0].classList.add('on');
}
window.addEventListener('scroll',function(){
  var links=root.querySelectorAll('.smp-nav a'); if(!links.length) return;
  var pos=null;
  Array.prototype.forEach.call(links,function(a){ var t=document.querySelector(a.getAttribute('href')); if(t && t.getBoundingClientRect().top<160) pos=a; });
  Array.prototype.forEach.call(links,function(a){ a.classList.toggle('on', a===(pos||links[0])); });
},{passive:true});

/* ---------- start ---------- */
function boot(){
  S.token = ls(TK);
  if(!S.token){ try{ S.token = sessionStorage.getItem(TK); if(S.token) S.remember=false; }catch(e){} }
  if(S.token){
    var c = readCache();
    if(c){ S.me=c.me; S.clients=c.clients||[]; if(isAdmin()) showDashboard(S.clients); else if(c.client) openClient(c.client.id, c.client); }
    else shell('<div class="pfp-loading">Loading…</div>');
    api('me').then(function(r){
      if(!r.ok){ signOut(true); return; }
      S.me=r.me;
      if(c){ /* already showing: just refresh quietly */
        if(isAdmin()){ S.clients=(r.bundle&&r.bundle.clients)||S.clients; if(!S.cid) showDashboard(S.clients); saveCache(); }
        else if(r.bundle && r.bundle.client && r.bundle.client.data && !S.dirty && !(S.saving>0) && !Object.keys(S.edit||{}).some(function(k){ return S.edit[k]; })){ var cfgChanged=JSON.stringify(S.cfg)!==JSON.stringify(r.bundle.client.config); S.cfg=r.bundle.client.config; var nd=r.bundle.client.data; ['plan','months','inspo','notes','library','logins','calendar','cal','ads','results'].forEach(function(k){ if(nd[k]) S.data[k]=nd[k]; }); if(cfgChanged){ var y=window.scrollY; renderPortal(); window.scrollTo(0,y); } else { if(sec('plan')) drawPlan(); if(sec('roadmap')) drawMonth(); if(sec('library')) drawLibrary(); if(sec('inspo')) drawInspo(); if(sec('notes')) drawNotes(); if(sec('logins')) drawLogins(); drawXAll(); } saveCache(); }
      } else useBundle(r.bundle);
    }).catch(function(e){ if(e.message!=='auth' && !c) showLogin(false,'login','Could not connect. Refresh to try again.'); });
  } else {
    showLogin(false); checkSetup();
  }
}
document.addEventListener('change',function(e){var t=e.target; if(!t||!t.hasAttribute||!t.hasAttribute('data-fmove')||!S.edit.months) return; e.stopPropagation(); var to=t.value; if(to==='') return; var M=S.data.months, fi=+t.getAttribute('data-fmove'), it=M[S.cur].focus.splice(fi,1)[0]; var dst=M[+to]; if(!dst.focus) dst.focus=[]; dst.focus.push(it); drawMonth(); if(isAdmin()){ S.dirty=true; save(); } else { saveCache(); S.saving=(S.saving||0)+1; api('clientSaveMonths',{clientId:S.cid, months:S.data.months}).then(function(r){ S.saving--; if(!r.ok) msg('Not saved — '+(r.error||'try again')); }).catch(function(){ S.saving--; msg('Not saved — check connection'); }); } msg('Moved to '+dst.name);},true);
(function(){var st=document.createElement('style'); st.textContent='#pfp-root select.smp-fmove{width:auto !important;flex:0 0 auto !important;max-width:120px !important;font-size:12px !important;padding:6px !important;margin-left:6px !important}'; document.head.appendChild(st);})();
boot();
})();
