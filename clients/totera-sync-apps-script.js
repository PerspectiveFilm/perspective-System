// Totera portal save link — paste into script.google.com, Deploy > Web app (Execute as: Me, Access: Anyone)
var PIN = "1234";
function doGet(){
  var p = PropertiesService.getScriptProperties().getProperty("plan");
  return out({plan: p ? JSON.parse(p) : null});
}
function doPost(e){
  var b = JSON.parse(e.postData.contents);
  if (b.pin !== PIN) return out({ok:false, error:"pin"});
  PropertiesService.getScriptProperties().setProperty("plan", JSON.stringify(b.plan));
  return out({ok:true});
}
function out(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)}
