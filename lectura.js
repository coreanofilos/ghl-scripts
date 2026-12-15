/* Coreanófilos · lectura.js v1.2.1
   Lectura interactiva para los cursos de GHL.
   La lección lleva un párrafo oculto "CF-LECTURA {json}" dentro de un div.
   Este script lo convierte en: diálogo con nombres de color, ▶ por línea,
   "Escuchar todo", velocidad, toque una palabra para ver su significado,
   traducción por frase (ES y "Ver traducciones"), "Resaltar contadores",
   y en clase: tecla C = confeti, tecla B = 박수 (aplausos).
   Audio: si json.audio tiene un MP3, cada línea con [inicio, fin] en segundos suena
   desde el MP3; una línea sin tiempos usa la voz del navegador.
   Sonidos de clase: archivos en GHL Media (SONIDOS); si no cargan, aplauso sintético.
   Todo se dibuja dentro de un Shadow DOM: GHL no le cambia los estilos.
   v1.2.0: usa todo el ancho; el texto crece con el ancho del bloque (container queries).
   v1.2.1: logo oficial (isotipo blanco de 0.2.1 Logos). */
(function () {
  "use strict";
  if (window.__cfLectura) return;
  window.__cfLectura = "1.2.1";

  var MARK = "CF-LECTURA";
  var done = new WeakSet();

  function fonts() {
    if (document.getElementById("cf-lectura-fonts")) return;
    var l = document.createElement("link");
    l.id = "cf-lectura-fonts";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Gowun+Dodum&family=Noto+Sans+KR:wght@500;700;900&display=swap";
    document.head.appendChild(l);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function plain(t) { return String(t).replace(/\|\d+/g, ""); }

  var CSS = [
    ":host{all:initial;display:block;container-type:inline-size}",
    "*{box-sizing:border-box;min-width:0}",
    ".sheet{position:relative;max-width:1100px;margin:0 auto;background:#fff;color:#1c1626;font:16px/1.55 'Noto Sans KR',system-ui,sans-serif;border-radius:18px;overflow:hidden;box-shadow:0 6px 28px rgba(60,30,110,.10)}",
    "button{font:inherit;cursor:pointer}",
    "button:focus-visible,.w:focus-visible{outline:2px solid #7b28cd;outline-offset:2px}",
    ".wave{display:block;width:100%;height:clamp(56px,9cqi,96px)}",
    ".logo{position:absolute;top:clamp(10px,1.8cqi,18px);left:clamp(14px,2.4cqi,26px);width:clamp(30px,4.2cqi,46px);height:auto}",
    "h2{font-weight:900;font-size:clamp(26px,5.2cqi,52px);line-height:1.15;text-align:center;margin:-4px 16px 0;color:#1c1626}",
    ".rule{height:1px;background:#d9ccf3;margin:clamp(10px,1.6cqi,16px) 28px 0}",
    ".tools{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;padding:12px 16px 0}",
    ".all{background:#7b28cd;color:#fff;border:0;border-radius:999px;padding:10px 20px;font-weight:700;font-size:clamp(15px,1.7cqi,18px);min-height:44px;display:flex;align-items:center;gap:8px}",
    ".spd{display:flex;background:#f1ebfb;border-radius:999px;padding:3px}",
    ".spd button{border:0;background:none;border-radius:999px;padding:8px 12px;font-size:14px;color:#5a4d70;min-height:38px}",
    ".spd button[aria-pressed=true]{background:#fff;color:#7b28cd;font-weight:700}",
    ".tg{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:8px 16px 0}",
    ".tg button{border:1.5px solid #cdb9f1;background:#fff;color:#5a4d70;border-radius:999px;padding:8px 14px;font-size:clamp(14px,1.5cqi,16px);min-height:40px;display:flex;align-items:center;gap:7px}",
    ".tg button::before{content:'';width:28px;height:16px;border-radius:999px;background:radial-gradient(circle at 30% 50%,#fff 5px,#d5c9ea 6px)}",
    ".tg button[aria-pressed=true]{color:#7b28cd;font-weight:700;border-color:#7b28cd}",
    ".tg button[aria-pressed=true]::before{background:radial-gradient(circle at 70% 50%,#fff 5px,#7b28cd 6px)}",
    ".legend{display:none;justify-content:center;gap:8px;margin:10px 16px 0;font-size:13px}",
    ".cnt .legend{display:flex}",
    ".legend span{border-radius:8px;padding:2px 10px;font-weight:700}",
    ".hint{text-align:center;font-size:clamp(13px,1.5cqi,15px);color:#5a4d70;margin:8px 16px 0}",
    ".dlg{list-style:none;margin:12px 0 0;padding:0 clamp(10px,2.4cqi,28px) 0 clamp(6px,1.6cqi,20px);font-size:clamp(20px,3.3cqi,34px)}",
    ".ln{display:grid;grid-template-columns:1.6em 3.45em minmax(0,1fr);align-items:start;column-gap:.4em;padding:.12em .25em;border-radius:14px;transition:background .2s}",
    ".ln.on{background:#f4eefd}",
    ".pl{width:2.7em;height:2.7em;min-width:36px;min-height:36px;border-radius:50%;border:1.5px solid #cdb9f1;background:#fff;color:#7b28cd;font-size:.5em;display:grid;place-items:center;margin-top:.12em;padding:0}",
    ".ln.on .pl{background:#7b28cd;color:#fff;border-color:#7b28cd}",
    ".who{justify-self:end;font-weight:900;font-size:.78em;line-height:1;padding:.42em .55em;border-radius:999px;margin-top:.18em;white-space:nowrap}",
    ".lila{background:#ddd0f5}.azul{background:#dde9fb}.rosa{background:#f3e0ef}.verde{background:#d8f1e4}.durazno{background:#fde3cf}",
    ".tx{font-family:'Gowun Dodum','Noto Sans KR',sans-serif;font-size:1em;line-height:1.5;padding-top:.08em;word-break:keep-all}",
    ".w{border-radius:6px;padding:0 1px;cursor:pointer;background-image:linear-gradient(#d9ccf3,#d9ccf3);background-size:100% 1.5px;background-position:0 92%;background-repeat:no-repeat}",
    ".w:hover{background-color:#f1ebfb}.w.sel{background-color:#e4d6fa}",
    ".es{display:inline-block;vertical-align:.15em;margin-left:.3em;border:1px solid #cdb9f1;background:#fff;color:#7b28cd;border-radius:999px;font:700 max(11px,.42em)/1 'Noto Sans KR',sans-serif;padding:.4em .65em}",
    ".es[aria-expanded=true]{background:#7b28cd;color:#fff;border-color:#7b28cd}",
    ".tr{font-family:'Noto Sans KR',system-ui,sans-serif;font-size:max(15px,.6em);line-height:1.45;color:#5a4d70;margin:2px 0 4px;padding-left:10px;border-left:2px solid #e3d6f8}",
    ".tr[hidden]{display:none}",
    ".nb,.ct{border-radius:5px;padding:0 1px}",
    ".cnt .w .nb,.legend .nb{background:#ffe2c4;color:#8a3d00;font-weight:700}",
    ".cnt .w .ct,.legend .ct{background:#e2d3fb;color:#4b1d86;font-weight:700}",
    ".pop{position:absolute;z-index:5;width:min(340px,calc(100% - 24px));background:#fff;border:1.5px solid #cdb9f1;border-radius:16px;padding:14px 16px 12px;box-shadow:0 10px 30px rgba(60,30,110,.16)}",
    ".pop[hidden]{display:none}",
    ".pop .k{font-family:'Gowun Dodum',sans-serif;font-size:clamp(26px,3.4cqi,34px);line-height:1.2;color:#7b28cd;margin:0 30px 2px 0}",
    ".pop .m{font-size:17px;font-weight:700;margin:0}",
    ".pop .parts{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}",
    ".pop .pt{background:#f4eefd;border-radius:10px;padding:4px 10px;font-size:13px;color:#5a4d70}",
    ".pop .pt b{color:#7b28cd;font-family:'Gowun Dodum',sans-serif;font-size:15px;font-weight:400;margin-right:4px}",
    ".pop .x{position:absolute;top:8px;right:8px;width:32px;height:32px;border:0;border-radius:50%;background:#f4eefd;color:#5a4d70;font-size:16px;padding:0}",
    ".pop .say{margin-top:10px;border:0;background:none;color:#7b28cd;font-size:14px;font-weight:700;padding:6px 0;min-height:36px}",
    ".end{text-align:center;margin:18px 16px 0}",
    ".end button{margin:4px;border:0;background:#f4eefd;color:#7b28cd;border-radius:999px;padding:12px 22px;font-weight:700;font-size:16px;min-height:48px}",
    ".end p{font-size:13px;color:#8a7da3;margin:8px 0 0}",
    ".foot{position:relative;margin-top:16px}",
    ".foot span{position:absolute;right:22px;bottom:14px;color:#fff;font-weight:700;font-size:14px}",
    "@media (prefers-reduced-motion:reduce){*{transition:none!important}}"
  ].join("\n");

  var LOGO = '<svg class="logo" viewBox="265 255 940 1022" aria-label="Coreanófilos" role="img"><path fill="#FFFFFF" d="M712.5 1267.3C596.5 1259.6 493.9 1198.6 435.5 1102.5C409.3 1059.5 393.6 1013.6 387.4 962.0C385.2 944.3 384.9 901.1 386.8 884.5C392.1 838.6 403.3 800.9 423.5 761.0C450.8 707.2 491.8 661.2 541.5 628.7C590.9 596.5 643.3 578.1 703.0 571.8C721.2 569.9 764.9 570.2 783.0 572.4C830.3 577.9 867.8 589.1 908.0 609.6C966.9 639.7 1013.7 683.9 1047.5 741.4C1063.7 769.1 1080.0 809.9 1081.7 827.1C1082.7 837.8 1077.1 847.8 1067.6 852.1C1063.8 853.8 1059.8 854.0 1004.9 854.0C940.1 854.0 941.0 854.1 933.3 847.6C929.3 844.1 928.2 842.1 920.6 823.5C912.2 803.2 899.9 785.4 880.6 765.3C868.4 752.6 858.8 744.5 845.5 735.7C834.1 728.2 813.3 718.0 801.1 714.0C770.3 703.9 729.7 701.8 696.4 708.5C643.9 719.1 596.9 752.9 569.3 799.9C562.1 812.1 555.2 827.6 550.5 842.0C543.1 865.0 540.1 883.3 539.3 911.0C538.5 941.9 541.7 965.9 550.5 992.5C563.3 1031.5 583.0 1062.1 611.3 1086.5C648.5 1118.7 692.1 1135.0 741.0 1135.0C782.8 1135.0 818.5 1124.4 851.6 1102.2C886.8 1078.5 910.3 1047.6 924.9 1005.7C929.6 992.0 931.5 989.1 938.0 985.6L942.8 983.0L998.2 983.0C1062.4 983.0 1059.8 982.7 1069.1 991.9C1079.6 1002.4 1080.6 1011.3 1074.1 1034.0C1061.7 1076.8 1031.0 1126.5 993.9 1163.9C965.7 1192.3 938.5 1211.7 900.5 1230.5C864.2 1248.5 832.4 1258.5 794.5 1263.9C769.2 1267.5 736.3 1268.9 712.5 1267.3ZM317.1 504.4C284.9 497.5 265.6 460.7 276.8 427.6C282.2 411.5 294.7 399.4 310.9 394.6C315.9 393.1 352.8 393.0 734.0 393.0C1113.4 393.0 1152.1 393.1 1157.1 394.6C1174.3 399.7 1187.3 412.5 1193.1 430.2C1195.1 436.3 1195.5 439.4 1195.4 449.5C1195.4 459.8 1195.0 462.5 1192.8 468.2C1185.2 488.5 1172.3 499.7 1151.7 504.1C1142.8 506.0 1135.1 506.0 733.1 505.9C386.4 505.9 322.5 505.6 317.1 504.4ZM633.7 328.0C623.0 326.2 613.8 319.1 609.3 309.4C601.9 293.2 608.7 274.2 624.8 266.3L630.5 263.5L736.0 263.5L841.5 263.5L846.2 265.7C852.8 268.7 859.5 275.3 862.7 281.9C866.6 289.9 866.6 301.1 862.9 309.1C858.0 319.6 849.1 326.1 837.4 328.0C830.3 329.2 640.7 329.1 633.7 328.0Z"/></svg>';
  var TOP = '<svg class="wave" viewBox="0 0 560 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H560V8C520 70 430 70 330 64C210 58 90 70 0 112Z" fill="#ae8ce8"/></svg>';
  var BOT = '<svg class="wave" viewBox="0 0 560 110" preserveAspectRatio="none" aria-hidden="true"><path d="M0 110V92C120 60 260 66 380 60C460 56 520 40 560 12V110Z" fill="#ae8ce8"/></svg>';

  /* ---------- efectos de clase (uno para toda la página) ---------- */
  var SONIDOS = {
    confeti: ["https://files.leadconnectorhq.com/file/6b21be1208b5b4cd19ae32c3/confetti-burst.wav",
              "https://files.leadconnectorhq.com/file/6b21be1739cad0b849b7c9aa/fanfare-for-winner.mp3"],
    aplausos: ["https://files.leadconnectorhq.com/file/6b21be0a924ea573a0026453/applause-cheering.mp3"]
  };
  var FX = (function () {
    var cv, cx, bits = [], claps = [], raf = 0, ac = null, cache = {};
    function sound(list) {
      var ok = true;
      list.forEach(function (url) {
        try {
          var a = cache[url];
          if (!a) { a = new Audio(url); a.preload = "auto"; cache[url] = a; }
          a.currentTime = 0;
          var p = a.play();
          if (p && p.catch) p.catch(function () { if (ok) { ok = false; applause(); } });
        } catch (e) { if (ok) { ok = false; applause(); } }
      });
    }
    var COL = ["#7b28cd", "#ae8ce8", "#ffb3d1", "#ffd166", "#7fd3ff", "#9be7b0"];
    function canvas() {
      if (cv) { cv.width = innerWidth; cv.height = innerHeight; return; }
      cv = document.createElement("canvas");
      cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000";
      document.body.appendChild(cv);
      cx = cv.getContext("2d");
      cv.width = innerWidth; cv.height = innerHeight;
    }
    function frame() {
      cx.clearRect(0, 0, cv.width, cv.height);
      bits = bits.filter(function (b) { return b.y < cv.height + 40 && b.life < 400; });
      bits.forEach(function (b) {
        b.life++; b.vy += 0.32; b.vx *= 0.985; b.x += b.vx; b.y += b.vy; b.r += b.vr;
        cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.fillStyle = b.c;
        cx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h * Math.abs(Math.cos(b.r * 2))); cx.restore();
      });
      claps = claps.filter(function (c) { return c.life < 170; });
      cx.textAlign = "center"; cx.textBaseline = "middle";
      claps.forEach(function (c) {
        c.life++; c.y += c.vy; c.vy *= 0.99; c.sw += 0.08;
        var pulse = 1 + 0.12 * Math.sin(c.life * 0.5);
        cx.globalAlpha = c.life < 15 ? c.life / 15 : c.life > 130 ? Math.max(0, (170 - c.life) / 40) : 1;
        cx.font = (c.s * pulse) + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
        cx.fillText("👏", c.x + Math.sin(c.sw) * 12, c.y);
      });
      cx.globalAlpha = 1;
      raf = (bits.length || claps.length) ? requestAnimationFrame(frame) : 0;
      if (!raf) cx.clearRect(0, 0, cv.width, cv.height);
    }
    function go() { if (!raf) raf = requestAnimationFrame(frame); }
    function applause() {
      try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        var len = 0.06, buf = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = buf.getChannelData(0);
        for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ac.sampleRate * 0.012));
        var now = ac.currentTime;
        for (var j = 0; j < 220; j++) {
          var t = now + Math.random() * 2.6, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
          s.buffer = buf; f.type = "bandpass"; f.frequency.value = 900 + Math.random() * 1800; f.Q.value = 0.8;
          g.gain.value = (0.25 + Math.random() * 0.35) * Math.max(0.15, 1 - (t - now) / 3);
          s.connect(f); f.connect(g); g.connect(ac.destination); s.start(t);
        }
      } catch (e) {}
    }
    function confetti() {
      canvas();
      var W = cv.width, H = cv.height;
      for (var i = 0; i < 180; i++) {
        var left = i % 2 === 0;
        bits.push({ x: left ? -10 : W + 10, y: H * 0.75, vx: (left ? 1 : -1) * (5 + Math.random() * 9), vy: -(10 + Math.random() * 12),
          r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.35, w: 6 + Math.random() * 7, h: 4 + Math.random() * 5, c: COL[i % COL.length], life: 0 });
      }
      go(); sound(SONIDOS.confeti);
    }
    function bravo() {
      canvas();
      var W = cv.width, H = cv.height;
      for (var i = 0; i < 34; i++) claps.push({ x: W * (0.08 + Math.random() * 0.84), y: H + 30 + Math.random() * H * 0.5, vy: -(4 + Math.random() * 5), s: 28 + Math.random() * 34, sw: Math.random() * 6.28, life: 0 });
      go(); sound(SONIDOS.aplausos);
    }
    document.addEventListener("keydown", function (e) {
      if (!document.querySelector("[data-cf-lectura-host]")) return;
      var t = e.target;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (t && (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable)) return;
      var k = (e.key || "").toLowerCase();
      if (k === "c" || k === "ㅊ") confetti();
      if (k === "b" || k === "ㅠ") bravo();
    });
    return { confetti: confetti, bravo: bravo };
  })();

  /* ---------- voz del navegador (si no hay MP3) ---------- */
  var syn = window.speechSynthesis, voice = null;
  function pickVoice() { try { var v = syn.getVoices(); voice = v.filter(function (x) { return /^ko/i.test(x.lang); })[0] || null; } catch (e) {} }
  if (syn) { pickVoice(); try { syn.addEventListener("voiceschanged", pickVoice); } catch (e) {} }

  function build(p, data) {
    fonts();
    var box = p.parentElement;
    var host = document.createElement("div");
    host.setAttribute("data-cf-lectura-host", data.id || "");
    host.style.cssText = "margin:0 0 16px 0;";
    box.parentNode.insertBefore(host, box);
    box.style.display = "none";
    var root = host.attachShadow({ mode: "open" });

    var H = data.hablantes || {}, L = data.lineas || [], G = data.glosario || {};
    var NUM = {}; (data.numeros || []).forEach(function (n) { NUM[n] = 1; });
    var CT = data.contadores || {};
    var PITCH = {}, pi = [1.2, 0.85, 1, 1.1, 0.95]; Object.keys(H).forEach(function (k, i) { PITCH[k] = pi[i % pi.length]; });

    function face(k) {
      var v = plain(k);
      if (NUM[k]) return '<span class="nb">' + esc(v) + "</span>";
      var c = CT[k];
      if (c && v.indexOf(c) === 0) return '<span class="ct">' + esc(c) + "</span>" + esc(v.slice(c.length));
      return esc(v);
    }
    var lines = L.map(function (l, i) {
      var who = H[l[0]] || [l[0], "lila"];
      var words = String(l[1]).split(" ").map(function (tok) {
        var m = tok.match(/[.,!?…~]+$/), pun = m ? m[0] : "", k = tok.slice(0, tok.length - pun.length);
        return '<span class="w" tabindex="0" role="button" data-k="' + esc(k) + '">' + face(k) + "</span>" + esc(pun);
      }).join(" ");
      var es = l[2] ? '<button class="es" type="button" data-t="' + i + '" aria-expanded="false" aria-label="Ver la traducción de la línea ' + (i + 1) + '">ES</button><p class="tr" id="t' + i + '" hidden>' + esc(l[2]) + "</p>" : "";
      return '<li class="ln" id="l' + i + '"><button class="pl" type="button" data-i="' + i + '" aria-label="Escuchar línea ' + (i + 1) + '">▶</button><span class="who ' + esc(who[1] || "lila") + '">' + esc(who[0]) + '</span><div class="tx">' + words + es + "</div></li>";
    }).join("");
    var hasCt = Object.keys(CT).length || Object.keys(NUM).length;

    root.innerHTML = "<style>" + CSS + "</style>" +
      '<div class="sheet">' + TOP + LOGO +
      "<h2>" + esc(data.titulo || "") + '</h2><div class="rule"></div>' +
      '<div class="tools"><button class="all" type="button"><span class="ai" aria-hidden="true">▶</span><span class="at">Escuchar todo</span></button>' +
      '<div class="spd" role="group" aria-label="Velocidad"><button type="button" data-s="0.75" aria-pressed="false">0.75×</button><button type="button" data-s="1" aria-pressed="true">1×</button></div></div>' +
      '<div class="tg"><button type="button" class="tgTr" aria-pressed="false">Ver traducciones</button>' +
      (hasCt ? '<button type="button" class="tgCn" aria-pressed="false">Resaltar contadores</button>' : "") + "</div>" +
      (hasCt ? '<div class="legend" aria-hidden="true"><span class="nb">número</span><span class="ct">contador</span></div>' : "") +
      '<p class="hint">Toca cualquier palabra para ver su significado.</p>' +
      '<ol class="dlg">' + lines + "</ol>" +
      '<div class="pop" role="dialog" hidden><button class="x" type="button" aria-label="Cerrar">✕</button><p class="k"></p><p class="m"></p><div class="parts"></div><button class="say" type="button">▶ Escuchar la palabra</button></div>' +
      '<div class="end"><button type="button" class="clap">👏 박수!</button> <button type="button" class="party">¡Terminé la lectura! 🎉</button><p>En la computadora: tecla B para 박수 · tecla C para el confeti.</p></div>' +
      '<div class="foot">' + BOT + "<span>coreanofilos.com</span></div></div>";

    var $ = function (s) { return root.querySelector(s); };
    var sheet = $(".sheet"), dlg = $(".dlg"), pop = $(".pop");

    /* palabra → significado */
    var selEl = null;
    function openPop(el) {
      var k = el.getAttribute("data-k"), g = G[k] || ["(sin significado todavía)"];
      if (selEl) selEl.classList.remove("sel");
      selEl = el; el.classList.add("sel");
      $(".pop .k").textContent = plain(k);
      $(".pop .m").textContent = g[0];
      $(".pop .parts").innerHTML = (g[1] || []).map(function (a) { return '<span class="pt"><b>' + esc(a[0]) + "</b>" + esc(a[1]) + "</span>"; }).join("");
      pop.hidden = false;
      var r = el.getBoundingClientRect(), s = sheet.getBoundingClientRect(), pw = pop.offsetWidth;
      var x = r.left - s.left + r.width / 2 - pw / 2;
      x = Math.max(12, Math.min(x, s.width - pw - 12));
      pop.style.left = x + "px"; pop.style.top = (r.bottom - s.top + 8) + "px";
    }
    function closePop() { pop.hidden = true; if (selEl) { selEl.classList.remove("sel"); selEl = null; } }

    /* traducciones y contadores */
    function showTr(i, on) {
      var b = root.querySelector('[data-t="' + i + '"]');
      if (!b) return;
      b.setAttribute("aria-expanded", on ? "true" : "false");
      root.querySelector("#t" + i).hidden = !on;
    }
    var tgTr = $(".tgTr"), tgCn = $(".tgCn");
    tgTr.addEventListener("click", function () {
      var on = tgTr.getAttribute("aria-pressed") !== "true";
      tgTr.setAttribute("aria-pressed", on ? "true" : "false");
      L.forEach(function (_, i) { showTr(i, on); }); closePop();
    });
    if (tgCn) tgCn.addEventListener("click", function () {
      var on = tgCn.getAttribute("aria-pressed") !== "true";
      tgCn.setAttribute("aria-pressed", on ? "true" : "false");
      sheet.classList.toggle("cnt", on);
    });

    /* audio */
    var rate = 1, playingAll = false, audio = null, stopAt = null, onEnd = null, watch = 0;
    var useMp3 = !!data.audio;
    function timed(i) { var t = L[i][3]; return useMp3 && t && t.length === 2; }
    function tick() {
      if (stopAt == null) { watch = 0; return; }
      if (audio.currentTime >= stopAt || audio.ended) {
        audio.pause(); var cb = onEnd; onEnd = null; stopAt = null; watch = 0; if (cb) cb(); return;
      }
      watch = requestAnimationFrame(tick);
    }
    if (useMp3) { audio = new Audio(); audio.preload = "auto"; audio.src = data.audio; }
    function mark(i) {
      root.querySelectorAll(".ln.on").forEach(function (x) { x.classList.remove("on"); });
      if (i >= 0) { var el = root.querySelector("#l" + i); el.classList.add("on"); try { el.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {} }
    }
    function speak(text, who, cb) {
      if (!syn) { if (cb) cb(); return; }
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "ko-KR"; if (voice) u.voice = voice; u.rate = 0.9 * rate; u.pitch = PITCH[who] || 1;
      u.onend = function () { if (cb) cb(); }; u.onerror = function () { if (cb) cb(); };
      syn.speak(u);
    }
    function playLine(i, next) {
      mark(i);
      var fin = function () { if (next) next(); else mark(-1); };
      if (timed(i)) {
        var t = L[i][3];
        var start = function () {
          audio.playbackRate = rate;
          try { audio.currentTime = Math.max(0, t[0] - 0.03); } catch (e) {}
          stopAt = t[1] + 0.08; onEnd = fin;
          var pr = audio.play();
          if (pr && pr.catch) pr.catch(function () { stopAt = null; onEnd = null; speak(plain(L[i][1]), L[i][0], fin); });
          if (!watch) watch = requestAnimationFrame(tick);
        };
        if (audio.readyState >= 1) start();
        else { audio.addEventListener("loadedmetadata", start, { once: true }); try { audio.load(); } catch (e) {} }
      } else speak(plain(L[i][1]), L[i][0], fin);
    }
    function stopAudio() { if (syn) syn.cancel(); if (audio) { audio.pause(); onEnd = null; stopAt = null; } }
    function setAll(on) { playingAll = on; $(".ai").textContent = on ? "■" : "▶"; $(".at").textContent = on ? "Detener" : "Escuchar todo"; }
    function stopAll() { setAll(false); stopAudio(); mark(-1); }
    function runFrom(i) {
      if (!playingAll) return;
      if (i >= L.length) { stopAll(); FX.confetti(); return; }
      playLine(i, function () { runFrom(i + 1); });
    }
    $(".all").addEventListener("click", function () { if (playingAll) stopAll(); else { stopAudio(); setAll(true); runFrom(0); } });
    root.querySelectorAll(".spd button").forEach(function (b) {
      b.addEventListener("click", function () {
        rate = +b.getAttribute("data-s");
        root.querySelectorAll(".spd button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        if (audio) audio.playbackRate = rate;
      });
    });
    $(".say").addEventListener("click", function (e) { e.stopPropagation(); if (selEl) { stopAudio(); speak(plain(selEl.getAttribute("data-k")), "s"); } });

    dlg.addEventListener("click", function (e) {
      var t = e.target.closest(".es");
      if (t) { e.stopPropagation(); showTr(+t.getAttribute("data-t"), t.getAttribute("aria-expanded") !== "true"); closePop(); return; }
      var w = e.target.closest(".w");
      if (w) { e.stopPropagation(); openPop(w); return; }
      var b = e.target.closest(".pl");
      if (b) { e.stopPropagation(); stopAll(); playLine(+b.getAttribute("data-i")); }
    });
    dlg.addEventListener("keydown", function (e) { var w = e.target.closest(".w"); if (w && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openPop(w); } });
    $(".pop .x").addEventListener("click", closePop);
    root.addEventListener("click", function (e) { if (!pop.hidden && !pop.contains(e.target) && !e.target.closest(".w")) closePop(); });
    document.addEventListener("click", function (e) { if (!pop.hidden && e.target !== host) closePop(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePop(); });
    $(".clap").addEventListener("click", FX.bravo);
    $(".party").addEventListener("click", FX.confetti);
  }

  function scan() {
    var ps = document.querySelectorAll("p");
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      if (done.has(p)) continue;
      var txt = (p.textContent || "").trim();
      if (txt.indexOf(MARK) !== 0) continue;
      done.add(p);
      try { build(p, JSON.parse(txt.slice(MARK.length).trim())); }
      catch (e) { if (window.console) console.warn("[CF-LECTURA] no se pudo leer la lectura:", e); }
    }
  }
  var t = 0;
  function soon() { clearTimeout(t); t = setTimeout(scan, 150); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan); else scan();
  try { new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
})();
