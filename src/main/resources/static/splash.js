/* fangdjupet-web — (c) 2026 Robert Andersson Kopler. Alla rättigheter förbehållna. */
// Uppstartsskärm för Fångdjupet: facklorna tänds, gallret dras upp och gången öppnar sig.
(function () {
  'use strict';

  function fackla(x, d) {
    return '<g transform="translate(' + x + ' 46)"><circle class="sken" r="46" fill="url(#fdSken)" data-s="--d:' + d + 's"/><path d="M-3 12h6l-1.5 26h-3z" fill="#6b4a2a"/><path d="M-7 8h14l-2.5 7h-9z" fill="#8d97a3"/>' +
      '<path class="eld" d="M0-18c7 9 9 14 7 20-2 5-12 5-14 0-2-5 1-9 3-11 0 3 2 4 2 4 1-4 0-8 2-13z" fill="#ff9d3c" data-s="--d:' + d + 's"/><path class="eld" d="M0-7c4 5 4 8 3 10-1 3-6 3-7 0 0-3 3-5 4-10z" fill="#ffe9a8" data-s="--d:' + (d + 0.15) + 's"/></g>';
  }
  function scen() {
    var galler = '', djup = '', glod = '', i;
    for (i = 0; i < 6; i++) galler += '<path d="M' + (181 + i * 15.6) + ' 12v114l-3 7-3-7V12z" fill="#4a5563"/>';
    for (i = 0; i < 4; i++) galler += '<rect x="172" y="' + (34 + i * 26) + '" width="96" height="5" rx="1.5" fill="#5d6a79"/>';
    // Gången bakom gallret: valv som ligger längre och längre bort.
    for (i = 0; i < 4; i++) {
      var s = 1 - i * 0.22, golv = 136 - i * 9;
      djup += '<path d="M' + (220 - 46 * s) + ' ' + golv + 'V' + (74 - 12 * s) + 'a' + (46 * s) + ' ' + (44 * s) + ' 0 0 1 ' + (92 * s) + ' 0V' + golv + '" fill="' + ['#12161c', '#1c1a1a', '#2c231b', '#4a351c'][i] + '" stroke="#2c3540"/>';
    }
    for (i = 0; i < 12; i++) glod += '<i class="glod" data-s="left:' + (4 + i * 8.3) + '%;--d:' + (i * 0.37 % 2.6).toFixed(2) + 's;--x:' + ((i * 17) % 30 - 15) + 'px"></i>';
    return '<svg viewBox="0 0 440 150" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="fdSken"><stop offset="0" stop-color="#ffb454" stop-opacity=".6"/><stop offset="1" stop-color="#ffb454" stop-opacity="0"/></radialGradient>' +
      '<pattern id="fdSten" width="44" height="26" patternUnits="userSpaceOnUse"><rect width="44" height="26" fill="#1a2029"/><path d="M0 0h44M0 13h44M22 0v13M4 13v13" stroke="#0e1217" stroke-width="2"/></pattern>' +
      '<clipPath id="fdValv"><path d="M174 136V62a46 44 0 0 1 92 0v74z"/></clipPath></defs>' +
      '<rect width="440" height="150" fill="url(#fdSten)"/><g clip-path="url(#fdValv)">' + djup + '<g class="oga"><circle cx="212" cy="88" r="2.4" fill="#ff6b5b"/><circle cx="228" cy="88" r="2.4" fill="#ff6b5b"/></g><g class="galler">' + galler + '</g></g>' +
      '<path d="M170 138V62a50 48 0 0 1 100 0v76" fill="none" stroke="#3b4655" stroke-width="9"/><path d="M170 138V62a50 48 0 0 1 100 0v76" fill="none" stroke="#55637a" stroke-width="2"/><rect y="136" width="440" height="14" fill="#0c0f13"/>' +
      fackla(112, 0.2) + fackla(328, 0.7) + '</svg>' + glod;
  }

  var APP = {
    id: 'fangdjupet', namn: 'FÅNGDJUPET', under: 'Ett textbaserat rollspel i Java', logga: '<img src="/icon.svg" alt="">', adress: '/api/system',
    boot: ['tänder facklorna…', 'drar upp gallret…', 'Lektor Martin vaknar…'], klart: 'vågar du gå in?',
    scen: scen,
    rader: [
      ['☕', 'Java', 'STARTAD', function (i) { return ihop(java(i), 'utan ramverk'); }],
      ['📦', 'Spelet', 'GITHUB', function (i) { return ihop('byggt ur grupp 8:s repo', i.spelCommit && '<b>' + esc(i.spelCommit) + '</b>'); }],
      ['🖥️', 'Servern', 'ONLINE', function (i, e) { return ihop('egen JVM per spelare', i.maxSpel && 'plats för <b>' + tal(i.maxSpel * e) + '</b>'); }],
      ['🗺️', 'Kartan', '', function () { return '4 rum · klicka eller skriv siffror'; }],
      ['👹', 'Fienderna', 'VÄNTAR', function () { return '7 fiender · sist står Lektor Martin'; }],
      ['🎒', 'Ryggsäcken', '', function () { return 'gömda föremål · magi · attacker'; }],
      ['🔊', 'Ljudet', '8-BITARS', function () { return 'egen musik i varje rum'; }],
      ['💾', 'Sparfilen', 'REDO', function () { return 'ditt äventyr finns kvar i ett dygn'; }]
    ],
    stil: ':host{--font:"Cascadia Mono","JetBrains Mono","SF Mono",Consolas,ui-monospace,monospace;--bak:radial-gradient(700px 420px at 50% 12%,rgba(233,178,94,.2),transparent 68%),#0a0c10;--text:#eef3f8;--dim:#a3afbc;--stark:#f0d7a4;' +
      '--kort:linear-gradient(180deg,#171c24,#101419);--kant:#2c3540;--skugga:0 26px 70px rgba(0,0,0,.7),0 0 60px rgba(233,178,94,.1);--logga:#0d1014;--scen:#0d1014;' +
      '--rad:#12171e;--ikon:#222a35;--ton:#e9b25e;--bock:#2f8f63;--pill:rgba(233,178,94,.16);--pilltext:#e9b25e;--fyll:linear-gradient(90deg,#b4522c,#e9b25e)}' +
      'h1{letter-spacing:.12em;color:#e9b25e}.tx strong{font-size:12.5px}.tx em{font-size:11.5px}svg{position:absolute;inset:0;width:100%;height:100%;animation:kamera 4.6s cubic-bezier(.4,0,.2,1) both}@keyframes kamera{from{transform:translateZ(-70px)}to{transform:translateZ(85px)}}' +
      '.galler{animation:galler 2.5s cubic-bezier(.5,0,.3,1) .9s both}@keyframes galler{0%{transform:translateY(0)}18%{transform:translateY(-16px)}26%{transform:translateY(-13px)}60%{transform:translateY(-70px)}66%{transform:translateY(-66px)}100%{transform:translateY(-112px)}}' +
      '.oga{animation:oga 3.4s ease 1.6s infinite both}@keyframes oga{0%,12%{opacity:0}20%,62%{opacity:1}65%{opacity:0}68%,92%{opacity:1}100%{opacity:0}}' +
      '.eld{transform-box:fill-box;transform-origin:50% 100%;animation:eld .42s ease-in-out var(--d) infinite alternate}@keyframes eld{from{transform:scale(.86,1.08) skewX(-5deg)}to{transform:scale(1.1,.9) skewX(5deg)}}.sken{animation:sken .7s ease-in-out var(--d) infinite alternate}@keyframes sken{from{opacity:.6}to{opacity:1}}' +
      '.glod{position:absolute;bottom:6px;width:3px;height:3px;border-radius:50%;background:#ffb454;box-shadow:0 0 6px #ff9d3c;animation:glod 2.8s linear var(--d) infinite both}@keyframes glod{0%{opacity:0;transform:none}15%{opacity:1}100%{opacity:0;transform:translate(var(--x),-125px)}}'
  };

  // ── Motorn: lika i databasWebb, dokumentlasaren och fangdjupet-web ──────────────────────
  //
  //   · en gång per flik (sessionStorage), eller vid varje sidladdning om APP.varje är satt. ?splash=1 tvingar fram den, window.visaSplash() också.
  //   · siffrorna och versionerna kommer ur /api/system, alltså ur det som kör. Saknas de visas
  //     raden utan tal, aldrig med påhittade.
  //   · den väntar på svaret, men aldrig längre än MAX_VANTA. Esc eller Hoppa över stänger.
  //   · allt ligger i en shadow root, så sidans stilar och splashens inte rör varandra. Stilarna
  //     läggs in som CSSStyleSheet och style-attribut sätts via CSSOM: båda går genom en CSP utan
  //     'unsafe-inline'.
  var RADTID = 270, MAX_VANTA = 9000;
  var lugnt = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var iRam = window.self !== window.top;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function tal(n) { return Math.round(n).toLocaleString('sv-SE'); }
  function java(i) { return i.java ? '<b>Java ' + esc(String(i.java).split(/[+-]/)[0]) + '</b>' : ''; }
  function ihop() { return Array.prototype.filter.call(arguments, Boolean).join(' · '); }

  var GRUNDSTIL =
    ':host{all:initial}*{box-sizing:border-box}' +
    '.lager{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:' + (iRam ? 'flex-start' : 'center') + ';justify-content:center;padding:52px 14px 18px;overflow:auto;' +
      'background:var(--bak);color:var(--text);font:14px/1.35 var(--font,Inter,system-ui,-apple-system,"Segoe UI",sans-serif);transition:opacity .45s ease,transform .45s ease}' +
    '.lager.ut{opacity:0;transform:scale(1.025);pointer-events:none}' +
    '.kort{position:relative;width:min(480px,100%);padding:20px 20px 15px;border-radius:20px;background:var(--kort);border:1px solid var(--kant);box-shadow:var(--skugga);animation:in .5s cubic-bezier(.22,1,.36,1) both;overflow:hidden}' +
    '@keyframes in{from{opacity:0;transform:perspective(900px) translateY(16px) rotateX(-7deg)}}' +
    '.huvud{display:flex;align-items:center;gap:12px}.logga{flex:none;width:46px;height:46px;border-radius:13px;display:grid;place-items:center;font-size:25px;background:var(--logga);box-shadow:0 6px 16px rgba(0,0,0,.22)}' +
    '.logga img{width:34px;height:34px}h1{margin:0;font-size:19px;line-height:1.2;font-weight:750;letter-spacing:-.01em}.under{font-size:12.5px;color:var(--dim);margin-top:1px}' +
    '.scen{position:relative;height:150px;margin:14px 0 10px;border-radius:14px;overflow:hidden;background:var(--scen);border:1px solid var(--kant);perspective:620px}' +
    '.boot{margin:0 0 8px;padding:6px 11px;border-radius:9px;background:var(--rad);border:1px solid var(--kant);font:12px/1.4 ui-monospace,"Cascadia Code",Consolas,monospace;color:var(--dim)}.boot b{color:var(--ton)}' +
    '.rader{display:grid;grid-template-columns:minmax(0,1fr);gap:4px}.rad{display:flex;align-items:center;gap:11px;padding:5px 10px;border-radius:10px;background:var(--rad);border:1px solid transparent;opacity:0;transform:translateY(7px);transition:opacity .28s,transform .28s,border-color .3s}' +
    '.rad.syns{opacity:1;transform:none}.rad.klar{border-color:var(--kant)}' +
    '.ik{flex:none;width:29px;height:29px;border-radius:8px;display:grid;place-items:center;font-size:15px;background:var(--ikon);filter:grayscale(.7);opacity:.7;transition:filter .4s,opacity .4s}.klar .ik{filter:none;opacity:1}' +
    '.klar .ik span{animation:guppa 2.6s ease-in-out var(--d,0s) infinite}@keyframes guppa{0%,100%{transform:rotate(-6deg)}45%{transform:rotate(7deg) translateY(-2px)}}' +
    '.tx{flex:1;min-width:0}.tx strong{display:flex;align-items:center;gap:7px;font-size:13.5px;font-weight:650}.tx em{display:block;min-height:1.35em;font-style:normal;font-size:12px;color:var(--dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tx em b{color:var(--stark);font-variant-numeric:tabular-nums}' +
    '.pill{font-size:9px;font-weight:750;letter-spacing:.07em;padding:1px 6px;border-radius:20px;background:var(--pill);color:var(--pilltext)}' +
    '.st{flex:none;width:19px;height:19px;display:grid;place-items:center}.st::before{content:"";box-sizing:border-box;width:13px;height:13px;border-radius:50%;border:2px solid var(--kant);border-top-color:var(--ton);animation:snurr .6s linear infinite}' +
    '.klar .st::before{content:"✓";width:19px;height:19px;border:0;display:grid;place-items:center;background:var(--bock);color:#fff;font:800 11px/1 system-ui;animation:pop .3s cubic-bezier(.22,1.4,.36,1)}' +
    '@keyframes snurr{to{transform:rotate(360deg)}}@keyframes pop{from{transform:scale(.3)}}' +
    '.stapel{height:5px;margin-top:12px;border-radius:5px;background:var(--rad);overflow:hidden}.stapel i{display:block;height:100%;transform:scaleX(0);transform-origin:0 50%;border-radius:5px;background:var(--fyll);transition:transform .3s ease}' +
    '.fot{display:flex;justify-content:space-between;gap:10px;margin-top:8px;font-size:11.5px;color:var(--dim)}.fot b{color:var(--stark)}.fot code{font:11px ui-monospace,Consolas,monospace}' +
    '.hoppa{position:fixed;top:12px;right:14px;z-index:2;padding:6px 14px;border-radius:20px;border:1px solid var(--kant);background:var(--kort);color:var(--text);font-family:inherit;font-size:12.5px;font-weight:600;cursor:pointer}.hoppa:hover,.hoppa:focus-visible{border-color:var(--ton);outline:2px solid var(--ton);outline-offset:1px}' +
    '@media (max-width:480px){.kort{padding:16px 13px 12px;border-radius:17px}.scen{height:122px}.logga{width:40px;height:40px}h1{font-size:17px}}' +
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;animation-delay:0s!important;transition:none!important}}';

  function kor() {
    var vard = document.createElement('div');
    vard.id = 'splash-' + APP.id;
    var rot = vard.attachShadow({ mode: 'open' });
    var stil = new CSSStyleSheet();
    stil.replaceSync(GRUNDSTIL + APP.stil);
    rot.adoptedStyleSheets = [stil];

    var info = {}, slutat = false, stangd = false, start = Date.now();
    rot.innerHTML = '<div class="lager" role="dialog" aria-label="' + esc(APP.namn) + ' startar">' +
      '<button class="hoppa" type="button">Hoppa över</button><div class="kort">' +
      '<div class="huvud"><span class="logga">' + APP.logga + '</span><div><h1>' + esc(APP.namn) + '</h1><div class="under">' + esc(APP.under) + '</div></div></div>' +
      '<div class="scen" aria-hidden="true">' + APP.scen() + '</div>' +
      '<p class="boot"><b>›</b> <span></span></p>' +
      '<div class="rader">' + APP.rader.map(function (r, i) {
        return '<div class="rad" data-s="--d:' + (i * 0.12).toFixed(2) + 's"><span class="ik"><span>' + r[0] + '</span></span><span class="tx"><strong>' + esc(r[1]) +
          (r[2] ? '<span class="pill">' + r[2] + '</span>' : '') + '</strong><em></em></span><span class="st"></span></div>';
      }).join('') + '</div><div class="stapel"><i></i></div>' +
      '<div class="fot"><span>Driftsatt via <b>Render</b> <code></code></span><b class="pct">0 %</b></div></div></div>';
    rot.querySelectorAll('[data-s]').forEach(function (e) { e.style.cssText = e.getAttribute('data-s'); });

    var lager = rot.querySelector('.lager'), kort = rot.querySelector('.kort'), rader = rot.querySelectorAll('.rad');
    var boot = rot.querySelector('.boot span'), fyll = rot.querySelector('.stapel i'), pct = rot.querySelector('.pct');

    function text(i, e) { rader[i].querySelector('em').innerHTML = APP.rader[i][3](info, e); }
    // Talen rullar upp.
    function rulla(i) {
      if (lugnt) { text(i, 1); return; }
      var t0 = performance.now();
      (function steg(nu) {
        if (stangd) return;
        var p = Math.min(1, Math.max(0, (nu - t0) / 650));
        text(i, 1 - Math.pow(1 - p, 3));
        if (p < 1) requestAnimationFrame(steg);
      })(t0);
    }
    function satt(p) { fyll.style.transform = 'scaleX(' + p + ')'; pct.textContent = Math.round(p * 100) + ' %'; }
    // Kortet krymps så att hela ryms i fönstret eller i sin iframe.
    function passa() {
      kort.style.zoom = '';
      var ledig = lager.clientHeight - 70;
      if (ledig > 200 && kort.offsetHeight > ledig) kort.style.zoom = Math.max(0.6, ledig / kort.offsetHeight).toFixed(3);
    }

    function stang() {
      if (stangd) return;
      stangd = true;
      window.removeEventListener('keydown', tangent);
      window.removeEventListener('resize', passa);
      lager.classList.add('ut');
      setTimeout(function () { vard.remove(); }, lugnt ? 0 : 460);
    }
    function tangent(e) { if (e.key === 'Escape') stang(); }
    rot.querySelector('.hoppa').addEventListener('click', stang);
    window.addEventListener('keydown', tangent);
    window.addEventListener('resize', passa);

    document.body.appendChild(vard);
    passa();

    var klara = 0, svarat = false;
    // En rad får sin bock först när servern har svarat: en sovande databas är inte ONLINE.
    function bocka(i) { rader[i].classList.add('klar'); rulla(i); }
    function slut() {
      if (slutat || klara < rader.length || !(svarat || Date.now() - start > MAX_VANTA)) return;
      slutat = true;
      if (svarat) satt(1);
      boot.textContent = svarat ? APP.klart : 'servern vaknar, det tar en stund till…';
      // Utan animationer (Windows: Animeringseffekter av) kommer allt på en gång. Låt det hinna läsas.
      setTimeout(stang, lugnt ? 2500 : 750);
    }
    fetch(APP.adress, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
      .then(function (d) {
        info = d || {};
        svarat = true;
        if (info.deployCommit) rot.querySelector('.fot code').textContent = 'main · ' + info.deployCommit;
        for (var i = 0; i < klara; i++) bocka(i);
        satt(0.92 * klara / rader.length);
        slut();
      });
    setTimeout(slut, MAX_VANTA + 50);

    rader.forEach(function (rad, i) {
      setTimeout(function () {
        if (stangd) return;
        rad.classList.add('syns');
        text(i, 0);
        boot.textContent = APP.boot[Math.floor(i / rader.length * APP.boot.length)];
      }, lugnt ? 0 : 250 + i * RADTID);
      setTimeout(function () {
        if (stangd) return;
        klara++;
        if (svarat) bocka(i);
        satt((svarat ? 0.92 : 0.5) * klara / rader.length);
        if (klara === rader.length && !svarat) boot.textContent = 'servern vaknar…';
        slut();
      }, lugnt ? 10 : 250 + i * RADTID + 330);
    });
  }

  window.visaSplash = kor;
  var NYCKEL = 'splash_' + APP.id + '_v1', sedd = false;
  try { sedd = !!sessionStorage.getItem(NYCKEL); sessionStorage.setItem(NYCKEL, '1'); } catch (e) { /* lagringen avstängd: visa den */ }
  var tvinga = /[?&]splash=1/.test(location.search);
  // Äldre webbläsare utan adoptedStyleSheets får appen direkt, utan uppstartsskärm.
  var kan = 'adoptedStyleSheets' in Document.prototype && 'replaceSync' in CSSStyleSheet.prototype;
  if (kan && (tvinga || APP.varje || !sedd)) {
    if (document.body) kor(); else document.addEventListener('DOMContentLoaded', kor);
  }
})();
