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
function visibleList(){
  var ls=document.querySelectorAll('[id="smp-todolist"]');
  for(var i=0;i<ls.length;i++){ if(ls[i].offsetParent) return ls[i]; }
  return ls[ls.length-1]||null;
}
function doneFirst(list){
  /* Edit mode: show done items at the top (pairs: .smp-item + its .smp-detedit) */
  if(!list.classList.contains('editing')) return;
  [].forEach.call(list.querySelectorAll('.smp-group'),function(g){
    g.style.display='flex';g.style.flexDirection='column';
    var kids=g.children, n=0, d=0, prevDone=false;
    for(var i=0;i<kids.length;i++){
      var k=kids[i];
      if(k.classList.contains('smp-item')){prevDone=k.classList.contains('done');}
      var isItemPart=k.classList.contains('smp-item')||k.classList.contains('smp-detedit');
      if(!isItemPart){k.style.order=-100000+i;continue;} /* headers stay first */
      k.style.order=(prevDone?0:10000)+i;
    }
  });
}
function tick(){
  var list=visibleList(); if(!list) return;
  doneFirst(list);
  var box=document.getElementById('pfx-add');
  if(box && box.previousSibling!==list){ box.parentNode&&box.parentNode.removeChild(box); box=null; }
  if(!box){
    box=document.createElement('div');box.id='pfx-add';box.className='pfx-add';
    box.innerHTML='<input class="smp-in" id="pfx-t" placeholder="New task"><textarea class="smp-in" id="pfx-d" placeholder="Details (optional)"></textarea><button class="smp-open" id="pfx-go" type="button">+ Add task</button>';
    list.parentNode.insertBefore(box,list.nextSibling);
    box.querySelector('#pfx-go').onclick=function(){
      var t=document.getElementById('pfx-t'), d=document.getElementById('pfx-d'), v=t.value.trim();
      if(!v){t.focus();return;}
      var list=visibleList(), eb=document.getElementById('smp-editbtn');
      var wasEditing=list.classList.contains('editing');
      if(!wasEditing && eb){ eb.click(); list=visibleList(); }
      var adds=list.querySelectorAll('[data-add]'); if(!adds.length) return;
      var g=adds[adds.length-1].getAttribute('data-add');
      adds[adds.length-1].click();
      setTimeout(function(){
        var ts=list.querySelectorAll('[data-t^="'+g+'-"]'), ds=list.querySelectorAll('[data-det^="'+g+'-"]');
        if(ts.length) fire(ts[ts.length-1],v);
        if(ds.length&&d.value.trim()) fire(ds[ds.length-1],d.value.trim());
        t.value='';d.value='';
        if(!wasEditing && eb) setTimeout(function(){ eb.click(); },60);
      },60);
    };
  }
  box.classList.add('on');
}
setInterval(tick,300);
})();
