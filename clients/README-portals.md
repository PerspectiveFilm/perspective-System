# Client portals
- `portal.js` — master design + features (no client info).
- `<client>.js` — one client's settings; loads portal.js.
- `portal-save-script.gs` — Google Apps Script, one copy per client (syncUrl).

Squarespace page → Header Code Injection (paste once):
<script>(function(){var s=document.createElement('script');s.charset='utf-8';s.src='https://perspectivefilm.github.io/perspective-System/clients/CLIENT.js?v='+Math.floor(Date.now()/60000);document.head.appendChild(s)})()</script>
