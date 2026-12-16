/* PERSPECTIVE FILM — add-ons for the login portal (System - Client Portal page).
   Loaded from the page's Header Code Injection; edit here and it goes live. */
(function(){
if(window.__pfSysAddons) return; window.__pfSysAddons=true;
/* Ask before every delete (✕) */
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('[data-del],[data-idel],[data-ndel],[data-fdel]');
  if(!t) return;
  if(!confirm('Delete this? This cannot be undone.')){ e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
},true);
})();
