/* =====================================================================
   PERSPECTIVE FILM — CLIENT PORTAL MASTER  (no client info in here)
   Each client page sets window.PF_PORTAL = {...} in its Header Code
   Injection, then loads this file. Change this file once → every
   portal updates.
===================================================================== */
(function(){
if(window.__pfPortalLoaded) return; window.__pfPortalLoaded=true;

var CSS = ".smp{--bg:#f7f3ee;--card:#fff;--ink:#2b2622;--muted:#8a8079;--accent:#a8876b;--sage:#8fa08a;--line:#e8e0d7;\n  display:flex;gap:32px;font-family:'Helvetica Neue',Arial,sans-serif;color:var(--ink);background:var(--bg);\n  padding:32px;border-radius:20px;max-width:1400px;margin:0 auto;box-sizing:border-box;line-height:1.5}\n.smp *{box-sizing:border-box}\n.smp a{color:inherit;text-decoration:none}\n.smp h1,.smp h2,.smp h3,.smp p{margin:0;font-family:inherit;color:inherit;letter-spacing:0;text-transform:none}\n.smp .smp-nav{position:sticky;top:100px;align-self:flex-start;width:210px;flex-shrink:0;display:flex;flex-direction:column;gap:4px}\n.smp .smp-brand{font-size:18px;font-weight:700;margin-bottom:18px}\n.smp .smp-brand span{color:var(--accent);margin-left:3px}\n.smp .smp-nav a{padding:10px 14px;border-radius:10px;font-size:14px;color:var(--muted);transition:.2s}\n.smp .smp-nav a:hover{background:#ececec;color:var(--ink)}\n.smp .smp-nav a.on{background:var(--ink);color:#fff}\n.smp .smp-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:28px}\n.smp .smp-hero{background:var(--ink);color:#fff;border-radius:18px;padding:36px}\n.smp .smp-logo{display:block;height:44px;width:auto;max-width:240px;object-fit:contain;margin:0 0 22px;filter:brightness(0) invert(1)}\n.smp .smp-logorow{display:flex;align-items:center;gap:16px;margin-bottom:26px}\n.smp .smp-logorow .smp-logo{margin:0 !important}\n.smp .smp-owner{color:#fff;font-size:20px;font-family:'Newsreader',Georgia,serif;font-weight:400;letter-spacing:-.01em;line-height:1.2;padding-left:16px;border-left:1px solid rgba(255,255,255,.25)}\n.smp .smp-owner small{display:block;font-size:12px;font-weight:400;color:#a8a8a8}\n.smp .smp-eyebrow{font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8c8c8c;margin-bottom:8px}\n.smp .smp-hero h1{font-size:34px;font-weight:600;line-height:1.2;color:#fff}\n.smp .smp-hero p{color:#a8a8a8;margin-top:8px;font-size:15px}\n.smp .smp-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:24px}\n.smp .smp-stat{background:rgba(255,255,255,.08);border-radius:12px;padding:14px}\n.smp .smp-stat b{display:block;font-size:22px;color:#fff}\n.smp .smp-stat span{font-size:12px;color:#a8a8a8}\n.smp .smp-sec{background:var(--card);border-radius:18px;padding:28px;border:1px solid var(--line);scroll-margin-top:100px}\n.smp .smp-sec h2{font-size:22px;font-weight:600;margin-bottom:18px}\n.smp .smp-muted{color:var(--muted);font-size:14px;margin-bottom:14px}\n.smp .smp-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}\n.smp .smp-grid2{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}\n.smp .smp-card{background:var(--bg);border-radius:14px;padding:18px}\n.smp .smp-card h3{font-size:16px;font-weight:600;margin-bottom:6px}\n.smp .smp-card p{font-size:14px;color:var(--muted)}\n.smp .smp-note{margin-top:16px;padding:14px 18px;border-left:4px solid var(--accent);background:#f7f7f7;border-radius:8px;font-size:14px}\n.smp .smp-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px;counter-reset:s}\n.smp .smp-steps li{display:flex;gap:16px;align-items:flex-start;padding:16px;background:var(--bg);border-radius:14px;margin:0}\n.smp .smp-steps li:before{counter-increment:s;content:counter(s);flex-shrink:0;width:34px;height:34px;border-radius:50%;background:var(--ink);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:14px}\n.smp .smp-steps h3{font-size:15px;font-weight:600}\n.smp .smp-steps p{font-size:14px;color:var(--muted)}\n.smp .smp-steps small{display:inline-block;margin-top:6px;font-size:12px;color:var(--accent);font-weight:600}\n.smp .smp-flow{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\n.smp .smp-fstep{display:flex;align-items:center;gap:8px;background:var(--bg);border-radius:30px;padding:7px 14px 7px 7px;font-size:13px;font-weight:600}\n.smp .smp-fstep i{font-style:normal;width:22px;height:22px;border-radius:50%;background:var(--ink);color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px}\n.smp .smp-fstep small{display:block;font-weight:400;color:var(--muted);font-size:11px;line-height:1.2}\n.smp .smp-farr{color:var(--accent);font-size:14px}\n.smp .smp-main-plan{border:2px solid var(--ink)}\n.smp .smp-planhead{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:8px}\n.smp .smp-planhead h2{margin:0}\n.smp .smp-prog{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--muted)}\n.smp .smp-bar{width:160px;height:8px;background:#e9e9e9;border-radius:8px;overflow:hidden}\n.smp .smp-bar i{display:block;height:100%;background:#4caf6a;border-radius:8px;transition:width .4s}\n.smp .smp-group{margin-top:18px}\n.smp .smp-group h3{font-size:12px;text-transform:uppercase;letter-spacing:1.5px;color:var(--muted);font-weight:600;margin-bottom:8px}\n.smp .smp-item{display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:12px;margin-bottom:6px;background:var(--bg)}\n.smp .smp-tick{width:26px;height:26px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700}\n.smp .smp-item.done .smp-tick{background:#4caf6a;color:#fff}\n.smp .smp-item.done{opacity:.4}\n.smp .smp-item.done .smp-itxt{text-decoration:line-through}\n.smp .smp-item.todo{background:#fff;border:1px solid var(--line)}\n.smp .smp-item.todo .smp-tick{border:2px solid #cfcfcf}\n.smp .smp-itxt{font-size:14px;font-weight:500;flex:1}\n.smp .smp-idate{font-size:12px;color:var(--muted);white-space:nowrap}\n.smp .smp-compact{padding:16px 20px}\n.smp .smp-compact h2{font-size:14px;margin-bottom:10px;color:var(--muted);text-transform:uppercase;letter-spacing:1.5px}\n.smp .smp-compact .smp-flow{gap:4px;flex-wrap:nowrap;overflow-x:auto}\n.smp .smp-compact .smp-fstep{padding:4px 10px 4px 4px;font-size:12px;gap:6px;white-space:nowrap}\n.smp .smp-compact .smp-fstep i{width:18px;height:18px;font-size:10px}\n.smp .smp-compact .smp-fstep small{display:none}\n.smp .smp-compact .smp-farr{font-size:11px}\n.smp .smp-editbtn{border:1px solid var(--ink);background:#fff;color:var(--ink);border-radius:8px;padding:6px 14px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit}\n.smp .smp-editbtn.on{background:#4caf6a;border-color:#4caf6a;color:#fff}\n.smp .smp-item .smp-tick{cursor:pointer}\n.smp .smp-item.todo .smp-tick:hover{border-color:#4caf6a}\n.smp .smp-item.done:hover{opacity:.7}\n.smp .editing .smp-item{opacity:1 !important}\n.smp .editing .smp-item.done .smp-itxt{text-decoration:none}\n.smp .editing .smp-tick{cursor:pointer}\n.smp .smp-in{flex:1;border:1px solid var(--line);border-radius:8px;padding:7px 10px;font-size:14px;font-family:inherit;color:var(--ink);background:#fff;min-width:0}\n.smp .smp-in.d{flex:0 0 90px;font-size:12px}\n.smp .smp-in.g{font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;width:100%}\n.smp .smp-x{border:0;background:#fbe7e5;color:#b4533f;width:30px;height:30px;border-radius:8px;cursor:pointer;font-size:14px;flex-shrink:0}\n.smp .smp-mv{border:0;background:#ececec;color:var(--ink);width:26px;height:30px;border-radius:8px;cursor:pointer;font-size:11px;flex-shrink:0}\n.smp .smp-ghead{display:flex;gap:8px;align-items:flex-start}\n.smp .smp-add{border:1px dashed #cfcfcf;background:transparent;color:var(--muted);border-radius:10px;padding:9px 14px;font-size:13px;cursor:pointer;width:100%;text-align:left;font-family:inherit;margin-top:2px}\n.smp .smp-add:hover{color:var(--ink);border-color:var(--ink)}\n.smp .smp-add.sec{margin-top:18px;text-align:center;font-weight:600}\n.smp .smp-savemsg{font-size:12px;color:var(--muted);margin-top:10px;min-height:16px;text-align:right}\n.smp .smp-open{background:#4caf6a;color:#fff !important;padding:8px 16px;border-radius:8px;font-size:13px;font-weight:600;white-space:nowrap;flex-shrink:0}\n.smp .smp-drivecard:hover .smp-open{background:#3f9a5b}\n.smp .smp-btn.green{background:#4caf6a}\n.smp .smp-efield{display:flex;flex-direction:column;gap:4px}\n.smp .smp-efield label{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:var(--muted)}\n.smp .smp-ekv{display:grid;grid-template-columns:150px 1fr 1fr 1fr;gap:10px;margin-bottom:14px}\n.smp .smp-erow{display:flex;gap:8px;margin-bottom:6px}\n.smp select.smp-in{flex:none;width:100%}\n@media(max-width:860px){.smp .smp-ekv{grid-template-columns:1fr 1fr}}\n.smp .smp-socials{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}\n.smp .smp-soc{display:flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:12px;background:rgba(255,255,255,.1);transition:.2s}\n.smp .smp-soc:hover{transform:translateY(-2px)}\n.smp .smp-soc svg{width:20px;height:20px;fill:#fff}\n.smp .s-instagram{background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fdf497 5%,#fd5949 45%,#d6249f 60%,#285AEB 90%)}\n.smp .s-facebook{background:#1877F2}\n.smp .s-tiktok{background:#000;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)}\n.smp .s-tiktok svg{filter:drop-shadow(-1.5px -1px 0 #25F4EE) drop-shadow(1.5px 1px 0 #FE2C55)}\n.smp .s-youtube{background:#FF0000}\n.smp .s-website{background:var(--accent)}\n.smp .s-google{background:#fff}\n.smp .smp-socials{gap:10px !important}\n.smp .smp-socwrap{display:flex;align-items:center;gap:10px;padding:6px 14px 6px 6px;border-radius:999px;background:rgba(255,255,255,.06);opacity:.6;transition:opacity .2s,transform .2s,background .2s;text-decoration:none}\n.smp .smp-socwrap:hover{opacity:1;transform:translateY(-2px);background:rgba(255,255,255,.12)}\n.smp .smp-socwrap.off{cursor:not-allowed}\n.smp .smp-socwrap .smp-soc{width:34px;height:34px;flex-shrink:0}\n.smp .smp-socwrap .smp-soc svg{width:17px;height:17px}\n.smp .smp-soclbl{color:#fff;font-size:13px;line-height:1.2}\n.smp .smp-soclbl b{display:block;font-size:11px;font-weight:500;color:#a8a8a8}\n.smp .smp-icard{display:flex;justify-content:space-between;align-items:center;gap:12px;background:var(--bg);border-radius:14px;padding:16px 18px;margin-bottom:8px}\n.smp .smp-icard h3{font-size:15px;font-weight:600}\n.smp .smp-icard p{font-size:13px;color:var(--muted);word-break:break-all}\n.smp .smp-iedit{display:grid;grid-template-columns:1fr 1.4fr 1fr 30px;gap:8px;margin-bottom:8px;align-items:center}\n@media(max-width:860px){.smp .smp-iedit{grid-template-columns:1fr 30px}.smp .smp-iedit .smp-in{grid-column:1}}\n.smp .smp-note{background:var(--bg);border-radius:18px;padding:16px 18px;margin-bottom:8px}\n.smp .smp-note h3{font-size:15px;font-weight:600;margin-bottom:4px}\n.smp .smp-note p{font-size:14px;color:var(--ink);white-space:pre-wrap;line-height:1.55}\n.smp .smp-note small{display:block;font-size:12px;color:var(--muted);margin-top:6px}\n.smp .smp-nedit{display:grid;grid-template-columns:1fr 120px 30px;gap:8px;margin-bottom:6px}\n.smp textarea.smp-in{grid-column:1 / 3;min-height:80px;resize:vertical;line-height:1.5}\n.smp .smp-nblock{margin-bottom:14px}\n.smp .smp-iwrap{margin-bottom:6px}\n.smp .smp-iwrap .smp-item{margin-bottom:0;cursor:pointer}\n.smp .smp-iwrap.open .smp-item{border-radius:16px 16px 0 0}\n.smp .smp-chev{color:var(--muted);font-size:16px;line-height:1;transition:transform .2s;margin-left:4px}\n.smp .smp-iwrap.open .smp-chev{transform:rotate(180deg)}\n.smp .smp-idet{background:#fff;border:1.5px solid var(--line);border-top:0;border-radius:0 0 16px 16px;padding:12px 16px 14px 54px;font-size:14px;line-height:1.55;white-space:pre-wrap;color:var(--ink)}\n.smp .smp-iwrap.isdone .smp-idet{opacity:.6}\n.smp .smp-nodet{color:var(--muted)}\n.smp .smp-detedit{margin:-2px 0 10px 40px}\n.smp .smp-detedit textarea{width:100%;min-height:54px;resize:vertical;font-size:13px;line-height:1.45}\n.smp .smp-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px}\n.smp .smp-tabs button{border:1px solid var(--line);background:#fff;padding:5px 0;width:46px;text-align:center;border-radius:8px;font-size:12px;font-weight:600;position:relative;cursor:pointer;color:var(--ink);font-family:inherit}\n.smp .smp-tabs button.on{background:var(--ink);color:#fff;border-color:var(--ink)}\n.smp .smp-tabs{gap:6px !important}\n.smp .smp-tabs button.st-done:after,.smp .smp-tabs button.st-progress:after,.smp .smp-tabs button.st-planned:after{content:'';position:absolute;top:-3px;right:-3px;width:8px;height:8px;border-radius:50%;background:#cfcfcf;border:2px solid #fff}\n.smp .smp-tabs button.st-done:after{background:#4caf6a}\n.smp .smp-tabs button.st-progress:after{background:#e0a531}\n.smp .smp-mhead{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px}\n.smp .smp-mhead h3{font-size:20px;font-weight:600}\n.smp .smp-chip{display:inline-block;padding:5px 12px;border-radius:30px;font-size:12px;font-weight:600}\n.smp .c-planned{background:#ececec;color:#555555}\n.smp .c-progress{background:#fdf0d9;color:#9a6b12}\n.smp .c-done{background:#e3ece0;color:#4f6b48}\n.smp .c-tbc{background:#eee;color:#777}\n.smp .smp-kv{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px}\n.smp .smp-kv div{background:var(--bg);border-radius:12px;padding:12px 14px}\n.smp .smp-kv span{display:block;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:var(--muted)}\n.smp .smp-kv b{font-size:15px;font-weight:600}\n.smp .smp-list{margin:0 0 16px;padding-left:20px;font-size:14px}\n.smp .smp-list li{margin-bottom:4px}\n.smp .smp-btn{display:inline-flex;align-items:center;gap:8px;background:var(--ink);color:#fff !important;padding:10px 18px;border-radius:10px;font-size:13px;font-weight:600}\n.smp .smp-btn.ghost{background:transparent;color:var(--ink) !important;border:1px solid var(--line)}\n.smp .smp-drivecard{display:flex;justify-content:space-between;align-items:center;gap:12px;background:var(--bg);border-radius:14px;padding:18px;transition:.2s}\n.smp .smp-drivecard:hover{background:#ececec}\n.smp .smp-drivecard h3{font-size:15px;font-weight:600}\n.smp .smp-drivecard p{font-size:13px;color:var(--muted)}\n.smp .smp-drivecard .arr{font-size:20px;color:var(--accent)}\n.smp .smp-row{display:grid;grid-template-columns:2fr 1fr 1fr 110px;gap:12px;align-items:center;padding:12px 4px;border-bottom:1px solid var(--line);font-size:14px}\n.smp .smp-row.h{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:var(--muted)}\n.smp .smp-row:last-child{border-bottom:0}\n.smp .smp-terms{margin:0;padding-left:20px;font-size:14px}\n.smp .smp-terms li{margin-bottom:8px}\n.smp .smp-contact{display:flex;gap:12px;flex-wrap:wrap;align-items:center}\n.smp .smp-contact p{width:100%;font-size:14px;color:var(--muted);margin-bottom:6px}\n.smp .smp-foot{text-align:center;font-size:12px;color:var(--muted)}\n@media(max-width:860px){\n  .smp{flex-direction:column;padding:16px;gap:16px}\n  .smp .smp-nav{position:sticky;top:0;z-index:5;width:100%;flex-direction:row;overflow-x:auto;background:var(--bg);padding:8px 0}\n  .smp .smp-brand{display:none}\n  .smp .smp-nav a{white-space:nowrap;font-size:13px}\n  .smp .smp-stats,.smp .smp-grid3,.smp .smp-kv{grid-template-columns:1fr 1fr}\n  .smp .smp-grid2{grid-template-columns:1fr}\n  .smp .smp-hero{padding:24px}.smp .smp-hero h1{font-size:26px}\n  .smp .smp-row{grid-template-columns:1.5fr 1fr 90px}.smp .smp-row>:nth-child(3){display:none}\n}\n/* ===== Wealthsimple-style theme ===== */\n.smp{--bg:#f4f4f4;--card:#ffffff;--ink:#111111;--muted:#6b6b6b;--accent:#111111;--line:#e4e4e4;--green:#2e9e5b;\n  font-family:'Inter',-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;background:var(--bg);border-radius:28px;padding:40px;-webkit-font-smoothing:antialiased}\n.smp h1,.smp h2,.smp .smp-mhead h3,.smp .smp-brand{font-family:'Newsreader',Georgia,'Times New Roman',serif !important;font-weight:400 !important;letter-spacing:-.02em !important}\n.smp .smp-hero{background:#111111;color:#fff;padding:40px;border-radius:24px}\n.smp .smp-hero h1{color:#fff;font-size:48px;line-height:1.05}\n.smp .smp-hero p{color:#a8a8a8;font-size:16px;max-width:620px;margin-top:12px}\n.smp .smp-eyebrow{color:#8c8c8c;font-size:12px;letter-spacing:2px;text-transform:uppercase;font-weight:500;margin-bottom:10px}\n.smp .smp-logo{filter:brightness(0) invert(1);height:38px;margin-bottom:26px}\n.smp .smp-stats{gap:12px;margin-top:28px}\n.smp .smp-stat{background:rgba(255,255,255,.07);border-radius:18px;padding:18px}\n.smp .smp-stat b{color:#fff;font-family:'Newsreader',Georgia,serif;font-weight:400;font-size:32px;letter-spacing:-.02em}\n.smp .smp-stat span{color:#a8a8a8;font-size:13px}\n.smp .s-tiktok{box-shadow:inset 0 0 0 1px rgba(255,255,255,.3)}\n.smp .s-website{background:#4a4a4a}\n.smp .smp-soc{border-radius:50%}\n\n.smp .smp-sec{border:0;border-radius:24px;padding:32px;box-shadow:none}\n.smp .smp-sec h2{font-size:30px;margin-bottom:20px}\n.smp .smp-compact{padding:18px 24px}\n.smp .smp-compact h2{font-family:'Inter',sans-serif !important;font-size:12px !important;font-weight:600 !important;letter-spacing:1.5px !important}\n.smp .smp-main-plan{border:0;box-shadow:0 0 0 1.5px var(--ink)}\n.smp .smp-brand{font-size:24px}\n.smp .smp-brand span{color:var(--ink)}\n.smp .smp-nav a{border-radius:999px;font-size:14px;font-weight:500;padding:10px 16px}\n.smp .smp-nav a:hover{background:#e9e9e9}\n.smp .smp-nav a.on{background:var(--ink);color:#fff}\n.smp .smp-editbtn{border-radius:999px;border:1.5px solid var(--ink);padding:7px 16px}\n.smp .smp-editbtn.on{background:var(--green);border-color:var(--green)}\n.smp .smp-btn,.smp .smp-open{border-radius:999px;padding:10px 20px}\n.smp .smp-open,.smp .smp-btn.green{background:var(--green)}\n.smp .smp-btn.ghost{border:1.5px solid var(--ink)}\n.smp .smp-fstep{background:var(--bg)}\n.smp .smp-fstep i{background:var(--ink)}\n.smp .smp-farr{color:var(--muted)}\n.smp .smp-tabs button{border-radius:999px;width:52px;border:1.5px solid var(--line)}\n.smp .smp-group h3{font-family:'Inter',sans-serif;font-size:12px}\n.smp .smp-item{border-radius:16px}\n.smp .smp-item.todo{border:1.5px solid var(--line)}\n.smp .smp-item.done .smp-tick,.smp .smp-bar i{background:var(--green)}\n.smp .smp-kv div,.smp .smp-drivecard,.smp .smp-icard,.smp .smp-card{border-radius:18px}\n.smp .smp-in{border-radius:12px;border:1.5px solid var(--line)}\n.smp .smp-in:focus{outline:none;border-color:var(--ink)}\n.smp .smp-add{border-radius:14px}\n.smp .smp-chip{border-radius:999px}\n@media(max-width:860px){.smp{padding:18px;border-radius:20px}.smp .smp-hero h1{font-size:34px}.smp .smp-sec{padding:22px}.smp .smp-sec h2{font-size:24px}}\n/* ===== Remove Squarespace extra space under the portal ===== */\nsection.page-section:has(#smp){min-height:0 !important;padding-bottom:0 !important}\nsection.page-section:has(#smp) .content-wrapper{min-height:0 !important;padding-bottom:20px !important}\nsection.page-section:has(#smp) .section-border,section.page-section:has(#smp) .section-background{min-height:0 !important}\n.fluid-engine:has(#smp){grid-template-rows:auto !important;grid-auto-rows:auto !important;row-gap:0 !important;min-height:0 !important}\n.fe-block:has(#smp){grid-row:1 / 2 !important;height:auto !important}\nbody:has(#smp) footer.sections,body:has(#smp) #footer-sections{display:none !important}\n/* ===== Full-page grey background (no white edges) ===== */\nhtml:has(#smp),body:has(#smp){background:#f4f4f4 !important}\n.smp{border-radius:0 !important;background:transparent !important;padding-top:48px !important}\n@media(max-width:860px){.smp{padding-top:18px !important}}\n/* ===== Mobile polish ===== */\n.smp .smp-note{border-left:0 !important}\n@media(max-width:860px){\n  .smp{padding:10px 12px 24px !important;gap:12px !important}\n  .smp .smp-main{gap:14px}\n  .smp .smp-nav{position:sticky;top:0;z-index:20;margin:0 -12px;padding:10px 12px !important;gap:6px;background:rgba(244,244,244,.92) !important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);scrollbar-width:none;-webkit-overflow-scrolling:touch}\n  .smp .smp-nav::-webkit-scrollbar,.smp .smp-tabs::-webkit-scrollbar,.smp .smp-socials::-webkit-scrollbar,.smp .smp-compact .smp-flow::-webkit-scrollbar{display:none}\n  .smp .smp-nav a{padding:8px 14px;font-size:13px;flex-shrink:0;background:#fff}\n  .smp .smp-nav a.on{background:var(--ink)}\n  .smp .smp-hero{padding:22px 20px !important;border-radius:22px !important}\n  .smp .smp-logorow{gap:10px;margin-bottom:18px}\n  .smp .smp-logo{height:26px !important;max-width:40px !important}\n  .smp .smp-owner{font-size:16px;padding-left:10px;white-space:nowrap}\n  .smp .smp-eyebrow{font-size:10px;margin-bottom:6px}\n  .smp .smp-hero h1{font-size:32px !important;line-height:1.05}\n  .smp .smp-hero p{font-size:14px;line-height:1.45;margin-top:8px}\n  .smp .smp-stats{grid-template-columns:repeat(3,1fr) !important;gap:8px !important;margin-top:18px !important}\n  .smp .smp-stat{padding:12px 10px !important;border-radius:14px !important}\n  .smp .smp-stat b{font-size:24px !important}\n  .smp .smp-stat span{font-size:11px !important;line-height:1.25;display:block;margin-top:2px}\n  .smp .smp-socials{flex-wrap:nowrap !important;overflow-x:auto;margin:16px -20px 0;padding:0 20px 2px;scrollbar-width:none;-webkit-overflow-scrolling:touch}\n  .smp .smp-socwrap{flex-shrink:0;opacity:.85;padding:5px 12px 5px 5px}\n  .smp .smp-sec{padding:20px 18px !important;border-radius:22px !important;scroll-margin-top:70px}\n  .smp .smp-sec h2{font-size:24px !important;margin-bottom:14px}\n  .smp .smp-compact{padding:14px 16px !important}\n  .smp .smp-compact .smp-flow{margin:0 -16px;padding:0 16px;scrollbar-width:none}\n  .smp .smp-planhead{gap:10px}\n  .smp .smp-planhead .smp-prog{width:100%;order:3}\n  .smp .smp-prog .smp-bar{flex:1;width:auto}\n  .smp .smp-prog span{white-space:nowrap}\n  .smp .smp-editbtn{padding:6px 14px;font-size:12px;white-space:nowrap}\n  .smp .smp-main-plan .smp-planhead{flex-wrap:wrap}\n  .smp .smp-main-plan .smp-prog{display:flex;align-items:center}\n  .smp .smp-item{padding:11px 12px;gap:12px}\n  .smp .smp-itxt{font-size:14px;line-height:1.35}\n  .smp .smp-idet{padding:10px 14px 12px 50px}\n  .smp .smp-tabs{flex-wrap:nowrap !important;overflow-x:auto;margin:0 -18px 16px;padding:4px 18px;scrollbar-width:none;-webkit-overflow-scrolling:touch}\n  .smp .smp-tabs button{flex-shrink:0;width:50px}\n  .smp .smp-kv{grid-template-columns:repeat(3,1fr) !important;gap:8px}\n  .smp .smp-kv div{padding:10px}\n  .smp .smp-kv b{font-size:13px}\n  .smp .smp-kv span{font-size:9.5px}\n  .smp .smp-mhead h3{font-size:20px}\n  .smp .smp-drivecard{padding:14px 14px 14px 16px}\n  .smp .smp-open{padding:8px 16px;font-size:13px}\n  .smp #smp-agree .smp-drivecard{flex-direction:column;align-items:flex-start}\n  .smp #smp-agree .smp-open{align-self:stretch;text-align:center}\n  .smp .smp-icard{padding:14px 14px 14px 16px}\n  .smp .smp-note{padding:14px 16px;border-radius:16px}\n  .smp .smp-row{grid-template-columns:1.6fr 1fr 84px;gap:8px;font-size:13px}\n  .smp .smp-ekv{grid-template-columns:1fr 1fr !important}\n  .smp .smp-iedit{grid-template-columns:1fr 30px !important}\n  .smp .smp-nedit{grid-template-columns:1fr 90px 30px}\n  .smp .smp-detedit{margin-left:0}\n}\n@media(max-width:860px){.smp .smp-compact h2{font-size:11px !important;margin-bottom:10px !important}}\n.smp .smp-icard p{word-break:normal !important;overflow-wrap:anywhere}\n\n.smp .smp-qnote{display:flex;gap:10px;align-items:flex-end;margin-bottom:14px}\n.smp .smp-qnote textarea{flex:1;min-height:70px;resize:vertical;line-height:1.5}\n.smp .smp-qnote .smp-open{border:0;cursor:pointer;font-family:inherit}\n@media(max-width:860px){.smp .smp-qnote{flex-direction:column;align-items:stretch}}\n\n.smp .smp-qtask{margin-top:22px;padding-top:18px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:10px}\n.smp .smp-qtask h3{font-size:12px;text-transform:uppercase;letter-spacing:1.5px;color:var(--muted);font-weight:600}\n.smp .smp-qrow{display:flex;gap:10px}\n.smp .smp-qrow select{flex:0 0 220px;width:220px}\n.smp .smp-qtask textarea{min-height:60px;resize:vertical;line-height:1.5}\n.smp .smp-qtask .smp-open{align-self:flex-end;border:0;cursor:pointer;font-family:inherit}\n@media(max-width:860px){.smp .smp-qrow{flex-direction:column}.smp .smp-qrow select{flex:none;width:100%}.smp .smp-qtask .smp-open{align-self:stretch}}\n\n.smp #smp-todolist .smp-group{margin-top:4px}\n.smp #smp-todolist .smp-chev,.smp #smp-todolist .smp-idet,.smp #smp-todolist .smp-detedit,.smp .smp-qtask textarea{display:none !important}\n.smp .smp-iwrap .smp-item{cursor:default}\n.smp .smp-iwrap.open .smp-item{border-radius:16px}\n";

/* ---------- defaults (used when a client's settings leave them out) ---------- */
var DEFAULTS = {
  client: "Client Name",
  subtitle: "Everything for your project in one place.",
  year: 2027,
  stats: [],
  syncUrl: "",
  sections: {process:true, plan:true, roadmap:true, posting:true, drive:true, library:false, agreement:true, inspo:true, notes:true},
  process: [
    {t:"Planning", d:"We agree the month's content strategy and what to film.", w:"Start of month"},
    {t:"Shot List", d:"We send you the shot list and what to prepare.", w:"About 1 week before the shoot"},
    {t:"Shoot Day", d:"We film and photograph your content.", w:"Confirmed date"},
    {t:"Editing", d:"Our team edits the photos and videos.", w:"After the shoot"},
    {t:"Delivery", d:"Everything is uploaded to the month's folder in Google Drive.", w:"Within the month"},
    {t:"Feedback", d:"You review and send any changes; we update and re-upload.", w:"After delivery"},
    {t:"You Post", d:"You post the content on your channels on your own schedule.", w:"Ongoing"}
  ],
  plan: [
    {group:"Getting Started", items:[
      {t:"Agreement signed", done:false, date:""},
      {t:"First payment received", done:false, date:""},
      {t:"Kickoff meeting", done:false, date:""},
      {t:"Client portal set up", done:false, date:""},
      {t:"Google Drive folders created", done:false, date:""}
    ]},
    {group:"Pre-Production", items:[
      {t:"Brand look & mood board", done:false, date:""},
      {t:"Content strategy & monthly plan", done:false, date:""},
      {t:"Shot list sent", done:false, date:""},
      {t:"Shoot date booked", done:false, date:""}
    ]},
    {group:"Production", items:[
      {t:"Shoot day", done:false, date:""},
      {t:"Editing — photos & videos", done:false, date:""},
      {t:"Delivered to Google Drive", done:false, date:""}
    ]}
  ],
  months: null,          /* null = 12 empty months of `year` */
  drives: [],
  library: [],
  libraryTitle: "Workout Library",
  libraryText: "Workouts filmed for your platform and where they stand.",
  libraryCols: ["Workout","Type","Month","Status"],
  contract: {url:"", title:"Service Agreement", signed:""},
  socials: {},
  inspo: [],
  inspoText: "",
  notes: [],
  notesTitle: "",
  posting: null,         /* {url, text} = Posting Calendar section */
  order: null,          /* e.g. ['process','plan',...,'agreement'] to reorder sections */
  doneOnTop: true,       /* true = finished Our Plan items always sit at the top */
  planAddMonth: false,   /* true = month picker in the add-item box */
  planAddAlways: true    /* true = "add item" box always visible under Our Plan */
};

var S = window.PF_PORTAL || {};
var DATA = {}; for(var k in DEFAULTS) DATA[k] = (S[k]!==undefined && S[k]!==null) ? S[k] : DEFAULTS[k];
var SEC = {}; for(var k2 in DEFAULTS.sections) SEC[k2] = (S.sections && S.sections[k2]!==undefined) ? !!S.sections[k2] : DEFAULTS.sections[k2];
var FIRST = String(DATA.client).split(' ')[0];
var NOTES_T = DATA.notesTitle || (FIRST+"'s Notes");
var INSPO_T = DATA.inspoText || ("Content "+FIRST+" likes — the look and feel we're aiming for.");
var MNAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
if(!DATA.months){ DATA.months = MNAMES.map(function(m){return {name:m+" "+DATA.year,status:"tbc",shoot:"TBC",location:"TBC",delivery:"TBC",focus:["To be planned"],drive:""};}); }

var ORDER=(DATA.order||[]).concat(['process','plan','roadmap','posting','drive','library','agreement','inspo','notes']).filter(function(k,i,a){return a.indexOf(k)===i;});
function skeleton(){
  var nav = [
    ['process','smp-process','↻ Process'],['plan','smp-todo','✓ Our Plan'],['roadmap','smp-plan','▦ '+DATA.year+' Roadmap'],
    ['posting','smp-posting','▦ Posting Calendar'],['drive','smp-drive','▤ Google Drive'],['library','smp-library','▶ '+DATA.libraryTitle],['agreement','smp-terms','✎ Agreement'],
    ['inspo','smp-inspo','★ Inspiration'],['notes','smp-notes','✎ '+NOTES_T]
  ].filter(function(n){return SEC[n[0]] && (n[0]!=='posting' || (DATA.posting&&DATA.posting.url));}).sort(function(x,y){return ORDER.indexOf(x[0])-ORDER.indexOf(y[0]);}).map(function(n,i){return '<a href="#'+n[1]+'"'+(i?'':' class="on"')+'>'+esc(n[2])+'</a>';}).join('');
  var h = '<aside class="smp-nav"><div class="smp-brand">Perspective<span>Film</span></div>'+nav+'</aside><main class="smp-main">'+
    '<header class="smp-hero"><div class="smp-logorow"><img class="smp-logo" src="https://images.squarespace-cdn.com/content/v1/672817584c60e90673beb22f/4b3d3ea2-b028-48e8-b386-abdd0a3f012f/erer.png?format=500w" alt="Perspective Film"><span class="smp-owner">Perspective Film</span></div>'+
    '<div class="smp-eyebrow">Client Portal</div><h1 id="smp-title"></h1><p id="smp-sub"></p><div class="smp-stats" id="smp-stats"></div><div class="smp-socials" id="smp-socials"></div></header>';
  var P={};
  if(SEC.process) P.process='<section id="smp-process" class="smp-sec smp-compact"><h2>How Each Month Works</h2><div class="smp-flow" id="smp-steps"></div></section>';
  if(SEC.plan) P.plan='<section id="smp-todo" class="smp-sec smp-main-plan"><div class="smp-planhead"><h2>Our Plan</h2><div class="smp-prog"><div class="smp-bar"><i id="smp-barfill"></i></div><span id="smp-progtxt"></span><button class="smp-editbtn" id="smp-editbtn">✎ Edit</button></div></div><div id="smp-todolist"></div><div class="smp-savemsg" id="smp-savemsg"></div></section>';
  if(SEC.roadmap) P.roadmap='<section id="smp-plan" class="smp-sec"><div class="smp-planhead"><h2>'+DATA.year+' Roadmap</h2><button class="smp-editbtn" id="smp-editm">✎ Edit</button></div><div class="smp-tabs" id="smp-tabs"></div><div class="smp-month" id="smp-month"></div><div class="smp-savemsg" id="smp-savemsg2"></div></section>';
  if(SEC.posting && DATA.posting && DATA.posting.url) P.posting='<section id="smp-posting" class="smp-sec"><h2>Posting Calendar</h2><a class="smp-drivecard" href="'+esc(DATA.posting.url)+'" target="_blank" rel="noopener"><div><h3>Posting Calendar</h3><p>'+esc(DATA.posting.text||'Posts scheduled to be posted each month')+'</p></div><span class="smp-open">Open</span></a></section>';
  if(SEC.drive) P.drive='<section id="smp-drive" class="smp-sec"><h2>Google Drive</h2><div class="smp-grid2" id="smp-drives"></div></section>';
  if(SEC.library) P.library='<section id="smp-library" class="smp-sec"><h2>'+esc(DATA.libraryTitle)+'</h2><p class="smp-muted">'+esc(DATA.libraryText)+'</p><div class="smp-table" id="smp-lib"></div></section>';
  if(SEC.agreement) P.agreement='<section id="smp-terms" class="smp-sec"><h2>Agreement</h2><div id="smp-agree"></div></section>';
  if(SEC.inspo) P.inspo='<section id="smp-inspo" class="smp-sec"><div class="smp-planhead"><h2>Inspirational Content</h2><button class="smp-editbtn" id="smp-editi">✎ Edit</button></div><p class="smp-muted">'+esc(INSPO_T)+'</p><div id="smp-inspolist"></div><div class="smp-savemsg" id="smp-savemsg3"></div></section>';
  if(SEC.notes) P.notes='<section id="smp-notes" class="smp-sec"><div class="smp-planhead"><h2>'+esc(NOTES_T)+'</h2><button class="smp-editbtn" id="smp-editn">✎ Edit</button></div><div id="smp-notelist"></div><div class="smp-savemsg" id="smp-savemsg4"></div></section>';
  ORDER.forEach(function(k){ if(P[k]) h+=P[k]; });
  return h+'<footer class="smp-foot">© Perspective Film · perspectivefilm.ca</footer></main>';
}

function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function ok(u){return !!u && String(u).indexOf('PASTE_')!==0;}
function $(id){return document.getElementById(id);}
function on(id,fn){var e=$(id); if(e) fn(e);}

function start(){
  if(!document.querySelector('link[data-pfp-fonts]')){
    var pc=document.createElement('link');pc.rel='preconnect';pc.href='https://fonts.googleapis.com';document.head.appendChild(pc);
    var lf=document.createElement('link');lf.rel='stylesheet';lf.setAttribute('data-pfp-fonts','1');
    lf.href='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap';document.head.appendChild(lf);
  }
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var R=$('smp');
  if(!R){R=document.createElement('div');R.id='smp';var host=$('pf-portal');if(host)host.appendChild(R);else document.body.insertBefore(R,document.body.firstChild);}
  R.className='smp';R.innerHTML=skeleton();
  run(R);
}

function run(R){
var LABEL={planned:"Planned",progress:"In Progress",done:"Delivered",tbc:"To Be Confirmed"};
function chip(s){return '<span class="smp-chip c-'+s+'">'+(LABEL[s]||s)+'</span>';}

$('smp-title').textContent = DATA.client;
$('smp-sub').textContent = DATA.subtitle;
on('smp-stats',function(e){ if(!DATA.stats.length){e.style.display='none';return;} e.style.gridTemplateColumns='repeat('+Math.min(DATA.stats.length,4)+',1fr)';
  e.innerHTML = DATA.stats.map(function(s){return '<div class="smp-stat"><b>'+esc(s.v)+'</b><span>'+esc(s.l)+'</span></div>';}).join('');});
on('smp-steps',function(e){ e.innerHTML = DATA.process.map(function(s,i){return (i?'<span class="smp-farr">→</span>':'')+'<div class="smp-fstep" title="'+esc(s.d)+'"><i>'+(i+1)+'</i><div>'+esc(s.t)+'<small>'+esc(s.w)+'</small></div></div>';}).join('');});

var PLAN = JSON.parse(JSON.stringify(DATA.plan));
var MONTHS = JSON.parse(JSON.stringify(DATA.months));
var INSPO = JSON.parse(JSON.stringify(DATA.inspo||[]));
var NOTES = JSON.parse(JSON.stringify(DATA.notes||[]));
var EDIT=false, EDITM=false, EDITI=false, EDITN=false, DIRTY=false;
var cur = 0;
for(var mi=0;mi<MONTHS.length;mi++){ if(MONTHS[mi].status!=='done'){cur=mi;break;} }
var LS = 'pfp-'+DATA.client;
function setMsg(ids,t){ids.forEach(function(id){var e=$(id);if(e)e.textContent=t||'';});}
function msg(t){ setMsg(['smp-savemsg'],t); }
function msg2(t){ setMsg(['smp-savemsg2','smp-savemsg3','smp-savemsg4'],t); }
function ix(v){var a=v.split('-');return [+a[0],+a[1]];}
function swap(arr,a,b){ if(b<0||b>=arr.length) return; var t=arr[a];arr[a]=arr[b];arr[b]=t; }

/* ---------- OUR PLAN ---------- */
var OPEN={};
function drawPlan(){
  if(DATA.doneOnTop) PLAN.forEach(function(g){ g.items=g.items.filter(function(i){return i.done;}).concat(g.items.filter(function(i){return !i.done;})); });
  var box=$('smp-todolist'); if(!box) return;
  if(PLAN.length!==1){var all=[];PLAN.forEach(function(g){all=all.concat(g.items||[]);});PLAN=[{group:'',items:all}];OPEN={};}
  var tot=0,dn=0;
  box.className = EDIT?'editing':'';
  var h = PLAN.map(function(g,gi){
    var items = g.items.map(function(it,ii){return {it:it,ii:ii};});
    if(!EDIT) items.sort(function(a,b){return (b.it.done?1:0)-(a.it.done?1:0);});
    var head = '';
    return '<div class="smp-group">'+head+items.map(function(o){
      var it=o.it, ii=o.ii; tot++; if(it.done) dn++;
      var tick='<span class="smp-tick" data-tick="'+gi+'-'+ii+'">'+(it.done?'✓':'')+'</span>';
      if(EDIT) return '<div class="smp-item '+(it.done?'done':'todo')+'">'+tick+
        '<input class="smp-in" data-t="'+gi+'-'+ii+'" value="'+esc(it.t)+'">'+
        '<input class="smp-in d" data-d="'+gi+'-'+ii+'" value="'+esc(it.date||'')+'" placeholder="Date">'+
        '<button class="smp-mv" data-up="'+gi+'-'+ii+'">▲</button><button class="smp-mv" data-dn="'+gi+'-'+ii+'">▼</button>'+
        '<button class="smp-x" data-del="'+gi+'-'+ii+'" title="Delete">✕</button></div>'+
        '<div class="smp-detedit"><textarea class="smp-in" data-det="'+gi+'-'+ii+'" placeholder="Details (optional) — shown when the item is clicked">'+esc(it.details||'')+'</textarea></div>';
      var key=gi+'-'+ii, open=!!OPEN[key];
      return '<div class="smp-iwrap'+(open?' open':'')+(it.done?' isdone':'')+'"><div class="smp-item '+(it.done?'done':'todo')+'" data-open="'+key+'">'+tick+'<span class="smp-itxt">'+esc(it.t)+'</span>'+(it.date?'<span class="smp-idate">'+esc(it.date)+'</span>':'')+'<span class="smp-chev">⌄</span></div>'+
        (open?'<div class="smp-idet">'+(it.details?esc(it.details):'<span class="smp-nodet">No details yet.</span>')+'</div>':'')+'</div>';
    }).join('')+'</div>';
  }).join('');
  if(EDIT || DATA.planAddAlways) h += '<div class="smp-qtask"><div class="smp-qrow"><input class="smp-in" id="smp-qtitle" placeholder="New task">'+(DATA.planAddMonth?'<select class="smp-in" id="smp-qmonth"><option value="">Month</option>'+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(function(m){return '<option>'+m+'</option>';}).join('')+'</select>':'')+'</div><textarea class="smp-in" id="smp-qdet" placeholder="Details (optional)"></textarea><button class="smp-open" id="smp-qtadd" type="button">+ Add task</button></div>';
  box.innerHTML = h;
  var pct = tot?Math.round(dn/tot*100):0;
  $('smp-barfill').style.width = pct+'%';
  $('smp-progtxt').textContent = dn+' of '+tot+' done';
  var b=$('smp-editbtn'); b.textContent = EDIT?'✓ Done':'✎ Edit'; b.classList.toggle('on',EDIT);
}
on('smp-todolist',function(L){
L.addEventListener('input',function(e){
  var t=e.target, a;
  if(t.hasAttribute('data-g')) PLAN[+t.getAttribute('data-g')].group=t.value;
  else if(t.hasAttribute('data-t')){a=ix(t.getAttribute('data-t'));PLAN[a[0]].items[a[1]].t=t.value;}
  else if(t.hasAttribute('data-det')){a=ix(t.getAttribute('data-det'));PLAN[a[0]].items[a[1]].details=t.value;}
  else if(t.hasAttribute('data-d')){a=ix(t.getAttribute('data-d'));PLAN[a[0]].items[a[1]].date=t.value;}
  DIRTY=true;
});
L.addEventListener('click',function(e){
  var t=e.target.closest('[data-tick],[data-del],[data-up],[data-dn],[data-add],[data-gdel],[data-gup],[data-gdn],#smp-addsec');
  if((EDIT || DATA.planAddAlways) && e.target.id==='smp-qtadd'){
    var ti=$('smp-qtitle'), tv=ti.value.trim(); if(!tv){ti.focus();return;}
    if(!PLAN.length) PLAN.push({group:'',items:[]});
    var gi=PLAN.length-1;
    PLAN[gi].items.push({t:tv,done:false,date:($('smp-qmonth')?$('smp-qmonth').value:''),details:$('smp-qdet').value.trim()});
    DIRTY=true; drawPlan(); save(); return;
  }
  if(!t){ var o=e.target.closest('[data-open]'); if(o&&!EDIT){var k=o.getAttribute('data-open');OPEN[k]=!OPEN[k];drawPlan();} return; }
  if(!EDIT && !t.hasAttribute('data-tick')) return;
  var a;
  if(t.hasAttribute('data-tick')){a=ix(t.getAttribute('data-tick'));var it=PLAN[a[0]].items[a[1]];it.done=!it.done;OPEN={};
    if(it.done && !it.date){it.date=new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'});}}
  else if(t.hasAttribute('data-del')){a=ix(t.getAttribute('data-del'));if(!confirm('Delete "'+PLAN[a[0]].items[a[1]].t+'"?'))return;PLAN[a[0]].items.splice(a[1],1);}
  else if(t.hasAttribute('data-up')){a=ix(t.getAttribute('data-up'));swap(PLAN[a[0]].items,a[1],a[1]-1);}
  else if(t.hasAttribute('data-dn')){a=ix(t.getAttribute('data-dn'));swap(PLAN[a[0]].items,a[1],a[1]+1);}
  else if(t.hasAttribute('data-add')){PLAN[+t.getAttribute('data-add')].items.push({t:'New item',done:false,date:''});}
  else if(t.hasAttribute('data-gdel')){var g=+t.getAttribute('data-gdel');if(confirm('Delete the section "'+PLAN[g].group+'" and all its items?'))PLAN.splice(g,1);else return;}
  else if(t.hasAttribute('data-gup')){a=+t.getAttribute('data-gup');swap(PLAN,a,a-1);}
  else if(t.hasAttribute('data-gdn')){a=+t.getAttribute('data-gdn');swap(PLAN,a,a+1);}
  else if(t.id==='smp-addsec'){PLAN.push({group:'New section',items:[{t:'New item',done:false,date:''}]});}
  DIRTY=true; drawPlan(); save();
});
$('smp-editbtn').onclick=function(){ EDIT=!EDIT; drawPlan(); if(!EDIT) save(); };
});

/* ---------- live save (Google Apps Script) ---------- */
var saveT=null;
function save(){
  clearTimeout(saveT);
  saveT=setTimeout(function(){
    if(!DIRTY) return;
    var data={plan:PLAN,months:MONTHS,inspo:INSPO,notes:NOTES};
    if(!ok(DATA.syncUrl)){ try{localStorage.setItem(LS,JSON.stringify(data));}catch(e){} DIRTY=false; msg('Saved on this computer only (no sync link added yet)'); msg2('Saved on this computer only (no sync link added yet)'); return; }
    msg('Saving…');
    fetch(DATA.syncUrl,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)})
      .then(function(r){return r.json();})
      .then(function(r){ if(r&&r.ok){DIRTY=false;msg2('Saved ✓');msg('Saved ✓');setTimeout(function(){if(!DIRTY){msg('');msg2('');}},2000);} else {msg('Not saved — try again');msg2('Not saved — try again');} })
      .catch(function(){msg('Not saved — check connection');msg2('Not saved — check connection');});
  },500);
}
function apply(r){
  if(r && r.plan){ PLAN=r.plan; drawPlan(); }
  if(r && r.months){ MONTHS=r.months; if(cur>=MONTHS.length)cur=0; drawMonth(); }
  if(r && r.inspo){ INSPO=r.inspo; drawInspo(); }
  if(r && r.notes){ NOTES=r.notes; drawNotes(); }
}
function load(){
  if(EDIT||EDITM||EDITI||EDITN||DIRTY) return;
  if(!ok(DATA.syncUrl)){ try{var l=localStorage.getItem(LS);if(l)apply(JSON.parse(l));}catch(e){} return; }
  fetch(DATA.syncUrl+'?t='+Date.now()).then(function(r){return r.json();}).then(function(r){
    if(EDIT||EDITM||EDITI||EDITN||DIRTY) return; apply(r);
  }).catch(function(){});
}

/* ---------- socials ---------- */
var ICONS={
 instagram:'<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>',
 facebook:'<svg viewBox="0 0 24 24"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>',
 tiktok:'<svg viewBox="0 0 24 24"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.3V2h-3.4v13.7a2.9 2.9 0 1 1-2-2.8V9.4a6.3 6.3 0 1 0 5.4 6.3V8.8a8.2 8.2 0 0 0 4.8 1.5V6.9a4.8 4.8 0 0 1-1-.2z"/></svg>',
 youtube:'<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
 website:'<svg viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm7.9 7h-3.3a18 18 0 0 0-1.5-4.6A10 10 0 0 1 19.9 7zM12 2c.9 1.3 1.7 3 2.2 5H9.8c.5-2 1.3-3.7 2.2-5zM2.3 14a10 10 0 0 1 0-4h3.8a19 19 0 0 0 0 4H2.3zm.8 3h3.3c.4 1.7.9 3.3 1.5 4.6A10 10 0 0 1 3.1 17zM6.4 7H3.1a10 10 0 0 1 4.8-4.6C7.3 3.7 6.8 5.3 6.4 7zM12 22c-.9-1.3-1.7-3-2.2-5h4.4c-.5 2-1.3 3.7-2.2 5zm2.6-8H9.4a17 17 0 0 1 0-4h5.2a17 17 0 0 1 0 4zm.5 7.6c.6-1.3 1.1-2.9 1.5-4.6h3.3a10 10 0 0 1-4.8 4.6zm2.8-7.6a19 19 0 0 0 0-4h3.8a10 10 0 0 1 0 4h-3.8z"/></svg>',
 google:'<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A11.5 11.5 0 0 0 12 0 12 12 0 0 0 1.3 6.6l4 3.1c.9-2.8 3.6-4.9 6.7-4.9z"/></svg>'
};
var SOCNAMES={instagram:'Instagram',facebook:'Facebook',tiktok:'TikTok',youtube:'YouTube',website:'Website',google:'Google'};
function handle(k,u){
  if(!ok(u)) return SOCNAMES[k];
  if(k==='website') return u.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'');
  if(k==='google') return 'Reviews';
  var m=u.replace(/\/$/,'').split('?')[0].split('/').pop(); if(/\.php$/i.test(m)||!m) return 'View page'; return m.charAt(0)==='@'?m:'@'+m;
}
$('smp-socials').innerHTML = Object.keys(ICONS).map(function(k){
  var u=(DATA.socials||{})[k], live=ok(u);
  var inner='<span class="smp-soc s-'+k+'">'+ICONS[k]+'</span><span class="smp-soclbl"><b>'+SOCNAMES[k]+'</b>'+esc(live?handle(k,u):'Not added')+'</span>';
  return live?'<a class="smp-socwrap" href="'+esc(u)+'" target="_blank" rel="noopener">'+inner+'</a>':'<span class="smp-socwrap off">'+inner+'</span>';
}).join('');

/* ---------- INSPIRATION ---------- */
function drawInspo(){
  var box=$('smp-inspolist'); if(!box) return;
  var b=$('smp-editi'); b.textContent = EDITI?'✓ Done':'✎ Edit'; b.classList.toggle('on',EDITI);
  if(EDITI){
    box.innerHTML = INSPO.map(function(x,i){return '<div class="smp-iedit"><input class="smp-in" data-it="'+i+'" value="'+esc(x.t||'')+'" placeholder="Title"><input class="smp-in" data-iu="'+i+'" value="'+esc(x.url||'')+'" placeholder="Paste link"><input class="smp-in" data-in="'+i+'" value="'+esc(x.note||'')+'" placeholder="Note (optional)"><button class="smp-x" data-idel="'+i+'">✕</button></div>';}).join('')+
      '<button class="smp-add" data-iadd="1">+ Add link</button>';
  } else {
    var list=INSPO.filter(function(x){return x.url;});
    box.innerHTML = list.length ? list.map(function(x){return '<div class="smp-icard"><div><h3>'+esc(x.t||'Inspiration')+'</h3><p>'+esc(x.note||x.url)+'</p></div><a class="smp-open" href="'+esc(x.url)+'" target="_blank" rel="noopener">Open</a></div>';}).join('')
      : '<span class="smp-muted">Links will be added soon.</span>';
  }
}
on('smp-inspolist',function(L){
L.addEventListener('input',function(e){
  var t=e.target;
  if(t.hasAttribute('data-it')) INSPO[+t.getAttribute('data-it')].t=t.value;
  else if(t.hasAttribute('data-iu')) INSPO[+t.getAttribute('data-iu')].url=t.value.trim();
  else if(t.hasAttribute('data-in')) INSPO[+t.getAttribute('data-in')].note=t.value;
  DIRTY=true;
});
L.addEventListener('click',function(e){
  if(!EDITI) return;
  var t=e.target.closest('[data-idel],[data-iadd]'); if(!t) return;
  if(t.hasAttribute('data-idel')){var ii=+t.getAttribute('data-idel');if(!confirm('Delete this inspiration link'+(INSPO[ii].t?' "'+INSPO[ii].t+'"':'')+'?'))return;INSPO.splice(ii,1);} else INSPO.push({t:'',url:'',note:''});
  DIRTY=true; drawInspo();
});
$('smp-editi').onclick=function(){ EDITI=!EDITI; drawInspo(); if(!EDITI){DIRTY=true;save();} };
});

/* ---------- CLIENT NOTES ---------- */
function drawNotes(){
  var box=$('smp-notelist'); if(!box) return;
  var b=$('smp-editn'); b.textContent = EDITN?'✓ Done':'✎ Edit'; b.classList.toggle('on',EDITN);
  if(EDITN){
    box.innerHTML = NOTES.map(function(n,i){return '<div class="smp-nblock"><div class="smp-nedit"><input class="smp-in" data-nt="'+i+'" value="'+esc(n.t||'')+'" placeholder="Title"><input class="smp-in" data-nd="'+i+'" value="'+esc(n.d||'')+'" placeholder="Date"><button class="smp-x" data-ndel="'+i+'">✕</button></div><div class="smp-nedit"><textarea class="smp-in" data-nb="'+i+'" placeholder="Write the note…">'+esc(n.body||'')+'</textarea></div></div>';}).join('')+
      '<button class="smp-add" data-nadd="1">+ Add note</button>';
  } else {
    box.innerHTML = '<div class="smp-qnote"><textarea class="smp-in" id="smp-qtext" placeholder="Write a note…"></textarea><button class="smp-open" id="smp-qadd" type="button">Add note</button></div>'+
      (NOTES.length ? NOTES.map(function(n){return '<div class="smp-note">'+(n.t?'<h3>'+esc(n.t)+'</h3>':'')+'<p>'+esc(n.body||'')+'</p>'+(n.d?'<small>'+esc(n.d)+'</small>':'')+'</div>';}).join('')
      : '<span class="smp-muted">No notes yet.</span>');
  }
}
on('smp-notelist',function(L){
L.addEventListener('input',function(e){
  var t=e.target;
  if(t.hasAttribute('data-nt')) NOTES[+t.getAttribute('data-nt')].t=t.value;
  else if(t.hasAttribute('data-nd')) NOTES[+t.getAttribute('data-nd')].d=t.value;
  else if(t.hasAttribute('data-nb')) NOTES[+t.getAttribute('data-nb')].body=t.value;
  DIRTY=true;
});
L.addEventListener('click',function(e){
  if(!EDITN && e.target.id==='smp-qadd'){
    var q=$('smp-qtext'), v=q.value.trim(); if(!v){q.focus();return;}
    NOTES.unshift({t:'',d:new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'}),body:v});
    DIRTY=true; drawNotes(); save(); return;
  }
  if(!EDITN) return;
  var t=e.target.closest('[data-ndel],[data-nadd]'); if(!t) return;
  if(t.hasAttribute('data-ndel')){var ni=+t.getAttribute('data-ndel');if(!confirm('Delete this note'+(NOTES[ni].t?' "'+NOTES[ni].t+'"':'')+'?'))return;NOTES.splice(ni,1);}
  else NOTES.unshift({t:'',d:new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'}),body:''});
  DIRTY=true; drawNotes();
});
$('smp-editn').onclick=function(){ EDITN=!EDITN; drawNotes(); if(!EDITN){DIRTY=true;save();} };
});

/* ---------- ROADMAP ---------- */
var STATUS_OPTS=['planned','progress','done','tbc'];
function drawMonth(){
  if(!$('smp-month')||!MONTHS.length) return;
  $('smp-tabs').innerHTML = MONTHS.map(function(m,i){return '<button data-i="'+i+'" class="st-'+m.status+(i===cur?' on':'')+'" title="'+esc(m.name)+'">'+esc(m.name.slice(0,3))+'</button>';}).join('');
  var m = MONTHS[cur]; if(!m.focus) m.focus=[];
  var b=$('smp-editm'); b.textContent = EDITM?'✓ Done':'✎ Edit'; b.classList.toggle('on',EDITM);
  if(EDITM){
    $('smp-month').innerHTML =
      '<div class="smp-mhead"><h3>'+esc(m.name)+'</h3>'+chip(m.status)+'</div>'+
      '<div class="smp-ekv">'+
        '<div class="smp-efield"><label>Status</label><select class="smp-in" data-mf="status">'+STATUS_OPTS.map(function(o){return '<option value="'+o+'"'+(m.status===o?' selected':'')+'>'+LABEL[o]+'</option>';}).join('')+'</select></div>'+
        '<div class="smp-efield"><label>Shoot Date</label><input class="smp-in" data-mf="shoot" value="'+esc(m.shoot||'')+'"></div>'+
        '<div class="smp-efield"><label>Location</label><input class="smp-in" data-mf="location" value="'+esc(m.location||'')+'"></div>'+
        '<div class="smp-efield"><label>Delivery</label><input class="smp-in" data-mf="delivery" value="'+esc(m.delivery||'')+'"></div>'+
      '</div>'+
      '<div class="smp-efield" style="margin-bottom:6px"><label>Plan for the month</label></div>'+
      m.focus.map(function(f,fi){return '<div class="smp-erow"><input class="smp-in" data-ff="'+fi+'" value="'+esc(f)+'"><button class="smp-mv" data-fup="'+fi+'">▲</button><button class="smp-mv" data-fdn="'+fi+'">▼</button><button class="smp-x" data-fdel="'+fi+'">✕</button></div>';}).join('')+
      '<button class="smp-add" data-fadd="1">+ Add item</button>'+
      '<div class="smp-efield" style="margin-top:14px"><label>Google Drive folder link for this month</label><input class="smp-in" data-mf="drive" value="'+esc(ok(m.drive)?m.drive:'')+'" placeholder="Paste link"></div>';
  } else {
    $('smp-month').innerHTML =
      '<div class="smp-mhead"><h3>'+esc(m.name)+'</h3>'+chip(m.status)+'</div>'+
      '<div class="smp-kv"><div><span>Shoot Date</span><b>'+esc(m.shoot||'TBC')+'</b></div><div><span>Location</span><b>'+esc(m.location||'TBC')+'</b></div><div><span>Delivery</span><b>'+esc(m.delivery||'TBC')+'</b></div></div>'+
      (m.focus.length?'<ul class="smp-list">'+m.focus.map(function(f){return '<li>'+esc(f)+'</li>';}).join('')+'</ul>':'')+
      (ok(m.drive)?'<a class="smp-btn green" href="'+esc(m.drive)+'" target="_blank" rel="noopener">Open '+esc(m.name)+' folder</a>':'<span class="smp-muted">Folder will be added once the month is planned.</span>');
  }
  Array.prototype.forEach.call($('smp-tabs').querySelectorAll('button'),function(bt){
    bt.onclick=function(){cur=+bt.getAttribute('data-i');drawMonth();};
  });
}
on('smp-month',function(L){
L.addEventListener('input',function(e){
  var t=e.target, m=MONTHS[cur];
  if(t.hasAttribute('data-mf')){ m[t.getAttribute('data-mf')]=t.value; if(t.getAttribute('data-mf')==='status'){drawMonth();} }
  else if(t.hasAttribute('data-ff')) m.focus[+t.getAttribute('data-ff')]=t.value;
  DIRTY=true;
});
L.addEventListener('click',function(e){
  if(!EDITM) return;
  var t=e.target.closest('[data-fup],[data-fdn],[data-fdel],[data-fadd]'); if(!t) return;
  var f=MONTHS[cur].focus, k;
  if(t.hasAttribute('data-fup')){k=+t.getAttribute('data-fup');swap(f,k,k-1);}
  else if(t.hasAttribute('data-fdn')){k=+t.getAttribute('data-fdn');swap(f,k,k+1);}
  else if(t.hasAttribute('data-fdel')){k=+t.getAttribute('data-fdel');if(!confirm('Delete "'+f[k]+'"?'))return;f.splice(k,1);}
  else f.push('New item');
  DIRTY=true; drawMonth();
});
$('smp-editm').onclick=function(){ EDITM=!EDITM; drawMonth(); if(!EDITM){DIRTY=true;save();} };
});

/* ---------- DRIVE / LIBRARY / AGREEMENT ---------- */
on('smp-drives',function(e){ e.innerHTML = DATA.drives.map(function(d){
  var live = ok(d.url);
  return '<a class="smp-drivecard" '+(live?'href="'+esc(d.url)+'" target="_blank" rel="noopener"':'style="opacity:.55;pointer-events:none"')+'><div><h3>'+esc(d.t)+'</h3><p>'+esc(live?d.d:'Coming soon')+'</p></div><span class="smp-open">Open</span></a>';
}).join('');});
on('smp-lib',function(e){ var c=DATA.libraryCols;
  e.innerHTML = '<div class="smp-row h"><div>'+esc(c[0])+'</div><div>'+esc(c[1])+'</div><div>'+esc(c[2])+'</div><div>'+esc(c[3])+'</div></div>' +
  (DATA.library.length?DATA.library.map(function(w){return '<div class="smp-row"><div>'+esc(w.n)+'</div><div>'+esc(w.type)+'</div><div>'+esc(w.month)+'</div><div>'+chip(w.status)+'</div></div>';}).join(''):'<div class="smp-row"><div class="smp-muted" style="margin:0">Nothing added yet.</div></div>');});
on('smp-agree',function(e){ var k=DATA.contract||{};
  e.innerHTML = '<div class="smp-drivecard" style="cursor:default"><div><h3>'+esc(k.title||'Service Agreement')+'</h3><p>'+esc(k.signed||'')+'</p></div>'+
  (ok(k.url)?'<a class="smp-open" href="'+esc(k.url)+'" target="_blank" rel="noopener">Open PDF</a>':'<span class="smp-muted" style="margin:0">Coming soon</span>')+'</div>';});

drawPlan(); drawMonth(); drawInspo(); drawNotes(); load();
setInterval(load,15000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)load();});

/* ---------- nav ---------- */
var links = R.querySelectorAll('.smp-nav a');
Array.prototype.forEach.call(links,function(a){
  a.onclick=function(e){e.preventDefault();var t=document.querySelector(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth'});};
});
window.addEventListener('scroll',function(){
  var pos=null;
  Array.prototype.forEach.call(links,function(a){var t=document.querySelector(a.getAttribute('href'));if(t && t.getBoundingClientRect().top<160) pos=a;});
  Array.prototype.forEach.call(links,function(a){a.classList.toggle('on',a===(pos||links[0]));});
},{passive:true});

/* ---------- Squarespace: hide the empty page under the portal ---------- */
function hideSW(){if(!R.closest('#siteWrapper')){var sw=document.getElementById('siteWrapper');if(sw)sw.style.display='none';}}
hideSW();window.addEventListener('load',hideSW);
var el=R;while(el&&el!==document.body){
  if(el.classList&&(el.classList.contains('page-section')||el.classList.contains('content-wrapper')||el.classList.contains('fluid-engine'))){el.style.minHeight='0';el.style.paddingBottom=el.classList.contains('content-wrapper')?'20px':'0';}
  if(el.classList&&el.classList.contains('fluid-engine')){el.style.gridTemplateRows='auto';el.style.rowGap='0';}
  if(el.classList&&el.classList.contains('fe-block')){el.style.gridRow='1 / 2';el.style.height='auto';}
  el=el.parentElement;}
}

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
