// PERSPECTIVE FILM — CLIENT PORTAL SYSTEM (backend)
// Google Apps Script web app. Deploy: Execute as "Me", Who has access "Anyone".
// Stores users (hashed passwords), sessions and each client's portal in Script Properties.

var P = PropertiesService.getScriptProperties();
var SESSION_DAYS = 30;

/* ---------- storage helpers (values are split into chunks; Properties limit is 9KB per value) ---------- */
var MEM = null;
function all() { if (!MEM) MEM = P.getProperties(); return MEM; }
function getJ(k) {
  var A = all(), n = A[k + '#n'];
  if (n === undefined || n === null) return null;
  var s = '';
  for (var i = 0; i < +n; i++) s += A[k + '#' + i] || '';
  return s ? JSON.parse(s) : null;
}
function putJ(k, obj) {
  var s = JSON.stringify(obj), size = 2500;
  var old = +(P.getProperty(k + '#n') || 0);
  var n = Math.max(1, Math.ceil(s.length / size));
  var props = {};
  for (var i = 0; i < n; i++) props[k + '#' + i] = s.substr(i * size, size);
  props[k + '#n'] = String(n);
  P.setProperties(props);
  var A = all(); for (var key in props) A[key] = props[key];
  for (var j = n; j < old; j++) { P.deleteProperty(k + '#' + j); delete A[k + '#' + j]; }
}
function delJ(k) {
  var A = all(), old = +(A[k + '#n'] || 0);
  for (var j = 0; j < old; j++) { P.deleteProperty(k + '#' + j); delete A[k + '#' + j]; }
  P.deleteProperty(k + '#n'); delete A[k + '#n'];
}

/* ---------- passwords & sessions ---------- */
function hashPw(salt, pw) {
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + pw, Utilities.Charset.UTF_8);
  return Utilities.base64Encode(b);
}
function newSalt() { return Utilities.getUuid().replace(/-/g, '').slice(0, 16); }
function makeUser(pw, role, clientId) { var s = newSalt(); return { salt: s, hash: hashPw(s, pw), role: role, clientId: clientId || null }; }

function session(token) {
  if (!token) return null;
  var s = getJ('session:' + token);
  if (!s) return null;
  if (s.exp < Date.now()) { delJ('session:' + token); return null; }
  var users = getJ('users') || {};
  var u = users[s.u];
  if (!u) return null;
  return { username: s.u, display: u.display || s.u, role: u.role, clientId: u.clientId };
}

/* ---------- first-run seed: Sam ---------- */
function seed() {
  if (getJ('users')) return;
  var users = {
    sam: { salt: 'f122a118cb565643', hash: '/NidUT+x6IHjZFG9rmrF6LdIsnRX5UFUytELAXTuaBA=', role: 'client', clientId: 'sam', display: 'Sam' }
  };
  putJ('users', users);
  putJ('clients', [{ id: 'sam', name: 'Samantha McGregor', username: 'Sam' }]);
  putJ('config:sam', {
    name: 'Samantha McGregor',
    subtitle: 'Monthly content, workout platform support & workout library. Everything for your project in one place.',
    stats: [{ v: '40+', l: 'Social pieces / month' }, { v: '8', l: 'Edited Reels / month' }, { v: '4', l: 'Workout classes / month' }],
    socials: {
      instagram: 'https://www.instagram.com/samnmcgregor/', facebook: '', tiktok: 'https://www.tiktok.com/@samnmcgregor',
      youtube: 'https://www.youtube.com/@samnmcgregor', website: 'https://sammcgregor.com/', google: ''
    },
    drives: [
      { t: 'Main Folder', d: 'Everything for your project', url: 'https://drive.google.com/drive/folders/1BBlm6cRMmsX4CargvojK-clomHfS037J?usp=sharing' },
      { t: 'Edited Content', d: 'Final photos & Reels, ready to post', url: 'https://drive.google.com/drive/folders/1MKbyIBIkOrFlxZptoG3zow8VrYxQkxgI?usp=drive_link' },
      { t: 'Workout Library', d: 'Finished workout videos', url: 'https://drive.google.com/drive/folders/10iZOSNUEHYOJxtVw9XiE3KSKksPlxsiT?usp=drive_link' },
      { t: 'Brand Assets', d: 'Logos, fonts, colours, music', url: 'https://drive.google.com/drive/folders/1w93v4vQthjKi0kY5bxhpmm8TibmP-ZyM?usp=drive_link' }
    ],
    contract: { title: 'Service Agreement — Amour It Inc. / Samantha McGregor', signed: 'Signed December 8, 2026', url: 'https://drive.google.com/file/d/1QMHa7q-WsYtjdFIwAbx59m80AtLGwanp/view?usp=drive_link' },
    notesTitle: "Sam's Notes",
    libraryTitle: 'Workout Library',
    sections: { process: true, plan: true, roadmap: true, drive: true, library: true, agreement: true, inspo: true, notes: true, legacy: true },
    legacyUrl: 'https://www.perspectivefilm.ca/cp-sam',
    legacySyncUrl: 'https://script.google.com/macros/s/AKfycbyvzd8Rh7VfxfPR8S4aT1lr5ZRnIFB-YBFNMY_TsgtDPBLJEhU5CWbz14wLF7FxawqhuQ/exec'
  });
}

/* ---------- request handling ---------- */
function doGet() { return out({ ok: true, service: 'Perspective Film portal' }); }

var READS = { status: 1, login: 1, me: 1, getClient: 1, listClients: 1, logout: 1, page: 1 };
function doPost(e) {
  var b = {};
  try { b = JSON.parse(e.postData.contents || '{}'); } catch (x) {}
  var lock = null;
  if (!READS[b.action] || !getJ('users')) { lock = LockService.getScriptLock(); lock.waitLock(15000); MEM = null; }
  try {
    seed();
    return out(handle(b));
  } catch (err) {
    return out({ ok: false, error: String(err && err.message || err) });
  } finally {
    if (lock) lock.releaseLock();
  }
}

/* everything the page needs after login, in one trip */
function bundle(me) {
  if (me.role === 'admin') return { clients: getJ('clients') || [] };
  return { client: { id: me.clientId, config: getJ('config:' + me.clientId), data: getJ('data:' + me.clientId) } };
}

function handle(b) {
  var a = b.action;
  var users = getJ('users') || {};
  var hasAdmin = Object.keys(users).some(function (k) { return users[k].role === 'admin'; });

  if (a === 'status') return { ok: true, needsSetup: !hasAdmin };

  if (a === 'setupAdmin') {
    if (hasAdmin) return { ok: false, error: 'Admin already set up' };
    var un = String(b.username || '').trim();
    if (!un || String(b.password || '').length < 4) return { ok: false, error: 'Enter a username and a password (4+ characters)' };
    var key = un.toLowerCase();
    if (users[key]) return { ok: false, error: 'That username is taken' };
    users[key] = makeUser(String(b.password), 'admin'); users[key].display = un;
    putJ('users', users);
    return login(key, String(b.password), users, true);
  }

  if (a === 'login') {
    var lr = login(String(b.username || '').trim().toLowerCase(), String(b.password || ''), users, b.remember !== false);
    if (lr.ok && b.page) lr.page = pageFor(lr.me, String(b.page));
    if (lr.ok && lr.me && lr.me.role === 'client') { logAct(lr.me.clientId, lr.me.username, 'Logged in'); putJ('seen:' + lr.me.username, Date.now()); }
    return lr;
  }

  var me = session(b.token);
  if (!me) return { ok: false, error: 'auth' };

  if (a === 'logout') { delJ('session:' + b.token); return { ok: true }; }
  if (a === 'me') {
    if (me.role === 'client') { var ls = getJ('seen:' + me.username) || 0; if (Date.now() - ls > 30 * 60 * 1000) { logAct(me.clientId, me.username, 'Opened the portal'); putJ('seen:' + me.username, Date.now()); } }
    return { ok: true, me: me, bundle: bundle(me) };
  }
  if (a === 'page') return pageFor(me, String(b.page || ''));

  if (a === 'changePassword') {
    var u = users[me.username];
    if (hashPw(u.salt, String(b.old || '')) !== u.hash) return { ok: false, error: 'Current password is wrong' };
    if (String(b.password || '').length < 4) return { ok: false, error: 'New password needs 4+ characters' };
    var nu = makeUser(String(b.password), u.role, u.clientId); nu.display = u.display;
    users[me.username] = nu; putJ('users', users);
    if (me.role === 'client') logAct(me.clientId, me.username, 'Changed their password');
    return { ok: true };
  }

  var isAdmin = me.role === 'admin';
  var cid = String(b.clientId || '');
  var canSee = isAdmin || (cid && cid === me.clientId);
  var mine = !isAdmin && canSee;

  if (a === 'activity') {
    if (!isAdmin) return { ok: false, error: 'forbidden' };
    var al = getJ('activity') || [];
    if (b.clientId) al = al.filter(function (x) { return x.c === b.clientId; });
    return { ok: true, items: al.slice(0, 300) };
  }

  if (a === 'getClient') {
    if (!canSee) return { ok: false, error: 'forbidden' };
    var cfg = getJ('config:' + cid);
    if (!cfg) return { ok: false, error: 'Client not found' };
    return { ok: true, config: cfg, data: getJ('data:' + cid) };
  }

  if (a === 'clientAdd') {
    if (!canSee) return { ok: false, error: 'forbidden' };
    var d = getJ('data:' + cid) || {};
    var item = b.item || {};
    var base = Array.isArray(b.base) ? b.base.slice(0, 300) : [];
    if (b.kind === 'note') { d.notes = d.notes || base; d.notes.unshift({ t: String(item.t || '').slice(0, 120), d: String(item.d || '').slice(0, 30), body: String(item.body || '').slice(0, 4000), by: me.username }); }
    else if (b.kind === 'plan') { d.plan = d.plan || base; var pg = d.plan[+b.g]; var pt = String(item.t || '').trim().slice(0, 200); if (!pg || !pt) return { ok: false, error: 'Could not add' }; pg.items.push({ t: pt, done: false, date: '', by: me.username }); }
    else if (b.kind === 'inspo') { d.inspo = d.inspo || base; d.inspo.push({ t: String(item.t || '').slice(0, 120), url: String(item.url || '').slice(0, 500), note: String(item.note || '').slice(0, 300), by: me.username }); }
    else return { ok: false, error: 'Unknown item' };
    putJ('data:' + cid, d);
    if (mine) logAct(cid, me.username, b.kind === 'note' ? 'Added a note: "' + String(item.t || item.body || '').slice(0, 60) + '"' : b.kind === 'plan' ? 'Added a task: "' + String(item.t || '').slice(0, 60) + '"' : 'Added inspiration: "' + String(item.t || '').slice(0, 60) + '"');
    return { ok: true, data: d };
  }

  if (a === 'clientSavePlan') {
    if (!canSee) return { ok: false, error: 'forbidden' };
    if (!Array.isArray(b.plan) || JSON.stringify(b.plan).length > 200000) return { ok: false, error: 'Could not save' };
    var sd = getJ('data:' + cid) || {};
    var oldPlan = sd.plan || [];
    sd.plan = b.plan;
    putJ('data:' + cid, sd);
    if (mine) planDiff(oldPlan, b.plan).forEach(function (m) { logAct(cid, me.username, m); });
    return { ok: true };
  }

  if (a === 'clientSaveMonths') {
    if (!canSee) return { ok: false, error: 'forbidden' };
    if (!Array.isArray(b.months) || JSON.stringify(b.months).length > 200000) return { ok: false, error: 'Could not save' };
    var md = getJ('data:' + cid) || {};
    md.months = b.months;
    putJ('data:' + cid, md);
    if (mine) logAct(cid, me.username, 'Edited the Roadmap');
    return { ok: true };
  }

  if (a === 'clientTick') {
    if (!canSee) return { ok: false, error: 'forbidden' };
    var td = getJ('data:' + cid) || {};
    if (!td.plan && Array.isArray(b.base)) td.plan = b.base;
    var tg = td.plan && td.plan[+b.g], ti = tg && tg.items[+b.i];
    if (!ti) return { ok: false, error: 'Item not found - refresh the page' };
    ti.done = !!b.done; if (ti.done && !ti.date) ti.date = String(b.date || '').slice(0, 30);
    putJ('data:' + cid, td);
    if (mine) logAct(cid, me.username, (ti.done ? 'Ticked "' : 'Unticked "') + String(ti.t).slice(0, 60) + '"');
    return { ok: true, data: td };
  }

  if (a === 'clientPost') {
    if (!canSee) return { ok: false, error: 'forbidden' };
    var pd = getJ('data:' + cid) || {};
    var mo = (pd.cal || []).filter(function (m) { return m.id === b.mid; })[0];
    var po = mo && (mo.posts || []).filter(function (p) { return p.id === b.pid; })[0];
    if (!po) return { ok: false, error: 'Post not found - refresh the page' };
    if (b.op === 'edit') { if (b.t != null) po.t = String(b.t).slice(0, 200); if (b.caption != null) po.caption = String(b.caption).slice(0, 5000); po.editedBy = me.username; }
    else if (b.op === 'note') { var tx = String(b.text || '').trim().slice(0, 2000); if (!tx) return { ok: false, error: 'Empty note' }; (po.notes = po.notes || []).push({ text: tx, by: me.username, d: String(b.d || '').slice(0, 30) }); }
    else return { ok: false, error: 'Unknown' };
    putJ('data:' + cid, pd);
    if (mine) { var pdn = (mo.name || '') + (po.day ? ' · day ' + po.day : ''); logAct(cid, me.username, b.op === 'edit' ? 'Edited a post caption (' + pdn + ')' : 'Added a note on a post (' + pdn + '): "' + String(b.text || '').slice(0, 60) + '"'); }
    return { ok: true, data: pd };
  }

  if (a === 'uploadStart') {
    if (!isAdmin) return { ok: false, error: 'forbidden' };
    var meta = { name: String(b.name || 'upload').slice(0, 200), mimeType: String(b.type || 'application/octet-stream'), parents: [uploadFolder(cid).getId()] };
    var hd = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Upload-Content-Type': meta.mimeType, Origin: String(b.origin || 'https://www.perspectivefilm.ca') };
    if (b.size) hd['X-Upload-Content-Length'] = String(b.size);
    var ur = UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable', { method: 'post', contentType: 'application/json', payload: JSON.stringify(meta), headers: hd, muteHttpExceptions: true });
    if (ur.getResponseCode() !== 200) return { ok: false, error: 'Upload could not start (' + ur.getResponseCode() + ')' };
    var hh = ur.getAllHeaders();
    return { ok: true, url: hh['Location'] || hh['location'] };
  }

  if (a === 'uploadDone') {
    if (!isAdmin) return { ok: false, error: 'forbidden' };
    var uf = DriveApp.getFileById(String(b.fileId || ''));
    uf.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return { ok: true, id: uf.getId(), mime: uf.getMimeType() };
  }

  if (a === 'initData') {
    if (!canSee) return { ok: false, error: 'forbidden' };
    var cur = getJ('data:' + cid) || {}, inc = b.data || {}, changed = false;
    ['plan', 'months', 'inspo', 'notes', 'library'].forEach(function (k) { if (!cur[k] && inc[k]) { cur[k] = inc[k]; changed = true; } });
    if (changed) putJ('data:' + cid, cur);
    return { ok: true, data: cur };
  }

  if (!isAdmin) return { ok: false, error: 'forbidden' };

  if (a === 'listClients') {
    return { ok: true, clients: getJ('clients') || [] };
  }
  if (a === 'saveData') {
    if (!getJ('config:' + cid)) return { ok: false, error: 'Client not found' };
    putJ('data:' + cid, b.data || {});
    return { ok: true };
  }
  if (a === 'saveConfig') {
    if (!getJ('config:' + cid)) return { ok: false, error: 'Client not found' };
    putJ('config:' + cid, b.config || {});
    var list = getJ('clients') || [];
    list.forEach(function (c) { if (c.id === cid && b.config && b.config.name) c.name = b.config.name; });
    putJ('clients', list);
    return { ok: true };
  }
  if (a === 'createClient') {
    var name = String(b.name || '').trim(), uname = String(b.username || '').trim(), pw = String(b.password || '');
    if (!name || !uname || pw.length < 4) return { ok: false, error: 'Enter a name, a username and a password (4+ characters)' };
    if (users[uname.toLowerCase()]) return { ok: false, error: 'That username is taken' };
    var id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'client';
    var clients = getJ('clients') || [], base = id, n = 2;
    while (clients.some(function (c) { return c.id === id; })) id = base + '-' + (n++);
    users[uname.toLowerCase()] = makeUser(pw, 'client', id); users[uname.toLowerCase()].display = uname;
    putJ('users', users);
    clients.push({ id: id, name: name, username: uname }); putJ('clients', clients);
    putJ('config:' + id, {
      name: name, subtitle: 'Everything for your project in one place.',
      stats: [], socials: {}, drives: [], contract: { title: 'Service Agreement', signed: '', url: '' },
      notesTitle: 'Notes', libraryTitle: 'Library',
      sections: { process: true, plan: true, roadmap: true, drive: true, library: false, agreement: true, inspo: true, notes: true, legacy: false },
      legacyUrl: '', legacySyncUrl: ''
    });
    return { ok: true, id: id };
  }
  if (a === 'setClientLogin') {
    var clients2 = getJ('clients') || [];
    var c = clients2.filter(function (x) { return x.id === cid; })[0];
    if (!c) return { ok: false, error: 'Client not found' };
    var newName = String(b.username || c.username).trim(), newPw = String(b.password || '');
    var oldKey = String(c.username).toLowerCase(), newKey = newName.toLowerCase();
    if (newKey !== oldKey && users[newKey]) return { ok: false, error: 'That username is taken' };
    var cu = users[oldKey] || makeUser(newPw || Utilities.getUuid(), 'client', cid);
    if (newPw) { if (newPw.length < 4) return { ok: false, error: 'Password needs 4+ characters' }; cu = makeUser(newPw, 'client', cid); }
    cu.display = newName;
    delete users[oldKey]; users[newKey] = cu; putJ('users', users);
    c.username = newName; putJ('clients', clients2);
    return { ok: true };
  }
  if (a === 'deleteClient') {
    var cl = getJ('clients') || [];
    var target = cl.filter(function (x) { return x.id === cid; })[0];
    if (!target) return { ok: false, error: 'Client not found' };
    delete users[String(target.username).toLowerCase()]; putJ('users', users);
    putJ('clients', cl.filter(function (x) { return x.id !== cid; }));
    delJ('config:' + cid); delJ('data:' + cid);
    return { ok: true };
  }
  return { ok: false, error: 'Unknown action' };
}

/* protected portal pages: HTML files named page_<clientId> in this project */
function pageFor(me, pid) {
  if (!/^[a-z0-9_]+$/.test(pid)) return { ok: false, error: 'Unknown page' };
  if (me.role !== 'admin' && me.clientId !== pid) return { ok: false, error: 'This login is not for this portal' };
  try { return { ok: true, html: HtmlService.createHtmlOutputFromFile('page_' + pid).getContent() }; }
  catch (x) { return { ok: false, error: 'Portal not found' }; }
}

function login(key, pw, users, remember) {
  var u = users[key];
  if (!u || hashPw(u.salt, pw) !== u.hash) { Utilities.sleep(600); return { ok: false, error: 'Wrong username or password' }; }
  // clean up expired sessions now and then
  if (Math.random() < 0.1) Object.keys(all()).forEach(function (k) {
    if (k.indexOf('session:') === 0 && /#n$/.test(k)) {
      var sk = k.slice(0, -2), sv = getJ(sk);
      if (sv && sv.exp < Date.now()) delJ(sk);
    }
  });
  var token = Utilities.getUuid() + Utilities.getUuid().replace(/-/g, '');
  putJ('session:' + token, { u: key, exp: Date.now() + (remember ? 90 : 1) * 864e5 });
  var me = { username: key, display: u.display || key, role: u.role, clientId: u.clientId };
  return { ok: true, token: token, me: me, bundle: bundle(me) };
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}


/* ---------- uploads: Drive folder per client ---------- */
function uploadFolder(cid) {
  var rootId = getJ('upfolder'), root = null;
  try { if (rootId) root = DriveApp.getFolderById(rootId); } catch (e) { root = null; }
  if (!root) { root = DriveApp.createFolder('Perspective Portal Uploads'); putJ('upfolder', root.getId()); }
  var key = 'upfolder:' + cid, fid = getJ(key), f = null;
  try { if (fid) f = DriveApp.getFolderById(fid); } catch (e) { f = null; }
  if (!f) { var cfg = getJ('config:' + cid) || {}; f = root.createFolder(cfg.name || cid); putJ(key, f.getId()); }
  return f;
}
function authorizeUploads() { DriveApp.getRootFolder(); UrlFetchApp.fetch('https://www.google.com', { muteHttpExceptions: true }); return 'ok'; }

/* ---------- client activity log ---------- */
function logAct(cid, user, text) {
  try {
    var al = getJ('activity') || [];
    al.unshift({ t: new Date().toISOString(), c: String(cid || ''), u: String(user || ''), x: String(text || '').slice(0, 200) });
    if (al.length > 500) al.length = 500;
    putJ('activity', al);
  } catch (e) {}
}
function planDiff(oldP, newP) {
  var flat = function (p) { var o = []; (p || []).forEach(function (g) { (g.items || []).forEach(function (i) { o.push(i); }); }); return o; };
  var A = flat(oldP), B = flat(newP), out = [];
  var key = function (i) { return String(i.t || ''); };
  var am = {}, bm = {}; A.forEach(function (i) { am[key(i)] = i; }); B.forEach(function (i) { bm[key(i)] = i; });
  var added = B.filter(function (i) { return !am[key(i)]; }), removed = A.filter(function (i) { return !bm[key(i)]; });
  if (added.length === 1 && removed.length === 1 && A.length === B.length) out.push('Renamed a task: "' + key(removed[0]).slice(0, 50) + '" → "' + key(added[0]).slice(0, 50) + '"');
  else {
    added.forEach(function (i) { out.push('Added a task: "' + key(i).slice(0, 60) + '"'); });
    removed.forEach(function (i) { out.push('Deleted a task: "' + key(i).slice(0, 60) + '"'); });
  }
  B.forEach(function (i) { var o = am[key(i)]; if (o && !!o.done !== !!i.done) out.push((i.done ? 'Ticked "' : 'Unticked "') + key(i).slice(0, 60) + '"'); });
  if (!out.length) { var ao = A.map(key).filter(function (k) { return bm[k]; }).join('|'), bo = B.map(key).filter(function (k) { return am[k]; }).join('|'); if (ao !== bo) out.push('Moved tasks in Our Plan'); }
  return out.slice(0, 5);
}
