/* PERSPECTIVE FILM — CLIENT PORTAL SAVE SCRIPT (same for every client)
   One copy per client:
   1. script.google.com → New project → paste all of this → Save.
   2. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone. Deploy.
   3. Copy the Web App URL into that client's settings as syncUrl.            */
function doGet(){
  var s = PropertiesService.getScriptProperties().getProperty('data');
  return out(s ? JSON.parse(s) : {});
}
function doPost(e){
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try{
    var d = JSON.parse(e.postData.contents);
    var keep = {}; ['plan','months','inspo','notes'].forEach(function(k){ if(d[k]) keep[k]=d[k]; });
    PropertiesService.getScriptProperties().setProperty('data', JSON.stringify(keep));
    return out({ok:true});
  } finally { lock.releaseLock(); }
}
function out(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
