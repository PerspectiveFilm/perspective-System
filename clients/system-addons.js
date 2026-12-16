/* PERSPECTIVE FILM — add-ons for the login portal (System - Client Portal page).
   Loaded from the page's Header Code Injection; edit here and it goes live. */
(function(){
if(window.__pfSysAddons) return; window.__pfSysAddons=true;

/* 1) Ask before every delete (✕) */
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('[data-del],[data-idel],[data-ndel],[data-fdel]');
  if(!t) return;
  if(!confirm('Delete this? This cannot be undone.')){ e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
},true);

/* 2) Our Plan: in Edit mode, an "add" box (name + details) under the list */
var css=document.createElement('style');
css.textContent='.pfx-add{display:none;margin-top:22px;padding-top:18px;border-top:1px solid #e4e4e4;flex-direction:column;gap:10px}'+
 '.pfx-add.on{display:flex}.pfx-add textarea{min-height:60px;resize:vertical;line-height:1.5}'+
 '.pfx-add .smp-open{align-self:flex-end;border:0;cursor:pointer;font-family:inherit}'+
 '@media(max-width:860px){.pfx-add .smp-open{align-self:stretch}}'+
 /* 3) no sections in Our Plan */
 '#smp-todolist .smp-group>h3,#smp-todolist .smp-ghead,#smp-todolist #smp-addsec,#smp-todolist [data-add]{display:none !important}'+
 '#smp-todolist .smp-group{margin-top:4px !important}';
document.head.appendChild(css);
function fire(el,v){el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));}
function tick(){
  var list=document.getElementById('smp-todolist'); if(!list) return;
  var box=document.getElementById('pfx-add');
  if(!box){
    box=document.createElement('div');box.id='pfx-add';box.className='pfx-add';
    box.innerHTML='<input class="smp-in" id="pfx-t" placeholder="New item"><textarea class="smp-in" id="pfx-d" placeholder="Details (optional)"></textarea><button class="smp-open" id="pfx-go" type="button">+ Add</button>';
    list.parentNode.insertBefore(box,list.nextSibling);
    box.querySelector('#pfx-go').onclick=function(){
      var t=document.getElementById('pfx-t'), d=document.getElementById('pfx-d'), v=t.value.trim();
      if(!v){t.focus();return;}
      var adds=list.querySelectorAll('[data-add]'); if(!adds.length) return;
      var g=adds[adds.length-1].getAttribute('data-add');
      adds[adds.length-1].click();
      setTimeout(function(){
        var ts=list.querySelectorAll('[data-t^="'+g+'-"]'), ds=list.querySelectorAll('[data-det^="'+g+'-"]');
        if(ts.length) fire(ts[ts.length-1],v);
        if(ds.length&&d.value.trim()) fire(ds[ds.length-1],d.value.trim());
        t.value='';d.value='';
      },60);
    };
  }
  box.classList.toggle('on',list.classList.contains('editing'));
}
setInterval(tick,400);
})();
