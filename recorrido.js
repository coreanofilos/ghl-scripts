/* Coreanófilos · recorrido.js v1.1.0 (2026-12-29) · recorrido guiado y aviso para celular
   Se abre solo una vez por navegador, en computador. Los textos están en PASOS.
   En celular muestra, como máximo una vez por semana, el aviso de abrirla en un computador. */
(function () {
  "use strict";
  if (window.__cfRecorrido) return;
  window.__cfRecorrido = true;

  var CURSO = "66af9d4f-a204-4d99-a0ef-5fb192e44873";
  var GRUPO = "/communities/groups/miembros-corean%C3%B3filos/";
  var WHATSAPP = "https://wa.me/13617344218";
  var ANCHO_MIN = 1000;
  var VISTO = "cf_recorrido_visto", PASO = "cf_recorrido_paso";
  var demo = window.__cfRecorridoDemo || null;
  var AVISO = "cf_aviso_computador", DIAS_AVISO = 7;
  var MENSAJE = "Plataforma de Coreanófilos, para abrir en mi computador: https://coreanofilos.app.clientclub.net";

  /* ---------- Buscar cosas en la plataforma ---------- */
  function $(s) { return document.querySelector(s); }
  function visible(e) { if (!e) return false; var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  function id(x) { return function () { return document.getElementById(x); }; }
  function porTexto(sel, re) {
    return [].filter.call(document.querySelectorAll(sel), function (e) { return re.test(e.textContent || ""); })[0] || null;
  }
  function seccion(clave, re) {
    return function () {
      var t = document.getElementById("channel-sections-toggle-" + clave) || porTexto('[id^="channel-sections-toggle-"]', re);
      if (!t) return null;
      var c = document.getElementById(t.id.replace("toggle", "content"));
      return visible(c) ? [t, c] : t;
    };
  }
  function presentate() {
    return document.getElementById("channel-sidebar-item-button-68a6e7fac5bf4e59ad4b20a4") ||
      porTexto('[id^="channel-sidebar-item-button-"]', /Pres[eé]ntate/i);
  }

  /* ---------- Páginas ---------- */
  var PAGINAS = {
    inicio: { es: function (p) { return /\/communities\/groups\/[^/]+\/home\/?$/.test(p); }, url: GRUPO + "home", clic: ["#group-tabs-nav-home"] },
    aprendizaje: { es: function (p) { return /\/learning\/?$/.test(p); }, url: GRUPO + "learning", clic: ["#group-tabs-nav-learning"] },
    curso: { es: function (p) { return p.indexOf("/courses/products/" + CURSO) === 0 && !/\/(posts|categories)\//.test(p); }, url: "/courses/products/" + CURSO + "?groupSlug=miembros-corean%C3%B3filos", clic: ['[id^="course-card-' + CURSO + '"] .cf-prog-btn'] },
    horarios: { es: function (p) { return /\/events\/?$/.test(p); }, url: GRUPO + "events", clic: ["#group-tabs-nav-events"] }
  };
  function ruta() { return demo ? demo.ruta() : location.pathname; }
  function enPagina(n) { return PAGINAS[n].es(ruta()); }
  function ir(n) {
    if (enPagina(n)) return;
    var p = PAGINAS[n], e = $(p.clic[0]);
    if (visible(e)) { e.click(); return; }
    if (demo) demo.ir(p.url); else location.href = p.url;
  }

  /* ---------- Textos ---------- */
  var PASOS = [
    { pag: "inicio", el: id("group-tabs-nav-learning"), t: "Tu curso está aquí",
      x: "En esta pestaña están tus lecciones: los videos, el vocabulario, las lecturas y los juegos." },
    { pag: "aprendizaje", el: function () { return $('[id^="course-card-' + CURSO + '"]'); }, t: "Este es tu programa",
      x: "Entra siempre por esta tarjeta. Preparación TOPIK es un programa aparte, para quien quiere presentar ese examen." },
    { pag: "curso", el: id("dd909922-9f5f-49e4-af70-f7c30cb6f7be"), t: "Tus lecciones, en orden",
      x: "Si empiezas desde cero, tu primera lección es Fundamentos. Si tu grupo va en otra lección, baja hasta encontrarla. Cada lección se abre con un clic y está dividida en sesiones." },
    { pag: "curso", el: id("cf-volver-comunidad"), t: "El camino de regreso",
      x: "Con este botón vuelves a la comunidad desde cualquier lección." },
    { pag: "horarios", el: function () { return $("#communities-main-scroll .fc") || $("#communities-main-scroll"); }, t: "Tus clases en vivo",
      x: "Aquí ves las clases de todos los grupos. Busca el nombre del tuyo y haz clic en la clase: ahí está el enlace para entrar." },
    { pag: "inicio", el: seccion("6a73a834b33fdee51a308814", /^\W*Grabaciones\s*$/i), t: "Si faltas a una clase",
      x: "La grabación queda aquí, en la carpeta de tu grupo, con un resumen escrito." },
    { pag: "inicio", el: seccion("6aa8e0246e3c5d8ede1429d3", /C[aá]psulas/i), t: "Tus cápsulas",
      x: "Una cápsula es una tarea corta que escribes en coreano. Empiezan en la Lección 1, y cada una recibe su corrección." },
    { pag: "inicio", el: presentate, t: "Ahora te toca a ti",
      x: "Escribe tu nombre, desde qué país nos ves y por qué quieres aprender coreano. Con dos líneas es suficiente. Si te da nervios, es normal: todos empezamos por aquí.",
      boton: "Terminar", fin: true }
  ];

  /* ---------- Memoria ---------- */
  var memoria = {}; /* respaldo por si el navegador no deja guardar */
  function lee(k) { if (k in memoria) return memoria[k]; try { return localStorage.getItem(k); } catch (e) { return null; } }
  function guarda(k, v) { memoria[k] = v; try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- Dibujo ---------- */
  var CSS = [
    ":host{all:initial}*{box-sizing:border-box;margin:0}",
    ".capa{position:fixed;inset:0;z-index:2147483000;font:16px/1.55 Montserrat,system-ui,sans-serif;color:#2b2140}",
    ".foco{position:fixed;border-radius:14px;box-shadow:0 0 0 200vmax rgba(35,10,72,.66);outline:3px solid #fff;outline-offset:0;cursor:pointer;transition:left .35s,top .35s,width .35s,height .35s}",
    ".sin{position:fixed;inset:0;background:rgba(35,10,72,.66)}",
    ".t{position:fixed;width:360px;max-width:calc(100vw - 32px);background:#fff;border-radius:18px;padding:22px 24px 18px;box-shadow:0 18px 50px rgba(35,10,72,.35);outline:none;transition:left .35s,top .35s}",
    ".g{width:440px;padding:32px 34px 26px}",
    ".av{height:5px;border-radius:5px;background:#ece5fb;overflow:hidden;margin-bottom:16px}.av i{display:block;height:100%;background:#ffc94d;border-radius:5px;transition:width .4s}",
    "h2{font-weight:800;font-size:21px;line-height:1.2;color:#4a1a85;margin-bottom:8px}.g h2{font-size:27px;margin-bottom:12px}",
    "p{font-size:15.5px}p+p{margin-top:10px}",
    ".b{display:flex;align-items:center;gap:8px;margin-top:20px}.n{margin-right:auto;font-size:13.5px;color:#6d6482}",
    "button,a.k{font:600 15px/1 Montserrat,system-ui,sans-serif;border:0;border-radius:999px;padding:13px 20px;cursor:pointer;text-decoration:none;display:inline-block}",
    ".k{background:#7b28cd;color:#fff}.k:hover{background:#4a1a85}.s{background:none;color:#4a1a85;padding:13px 12px}.s:hover{background:#f3ebfc}",
    ".x{position:absolute;right:10px;top:12px;width:36px;height:36px;padding:0;background:none;color:#6d6482;font-size:20px}.x:hover{background:#f3ebfc}.p .av{margin-right:34px;margin-top:3px}",
    "button:focus-visible,a:focus-visible{outline:3px solid #ffc94d;outline-offset:2px}",
    ".m{left:0;right:0;bottom:0;width:100%;max-width:none;border-radius:24px 24px 0 0;padding:28px 24px calc(20px + env(safe-area-inset-bottom))}.m h2{font-size:25px;margin-bottom:10px}.m p{font-size:16px}.m .b{flex-direction:column;align-items:stretch;gap:4px;margin-top:22px}.m .b button,.m .b a{text-align:center;padding:16px 20px;font-size:16px}.m .y{font-size:14px;color:#6d6482;margin:6px 0 8px;text-align:center}",
    ".c{position:fixed;left:50%;top:60%;pointer-events:none}",
    "@media (prefers-reduced-motion:reduce){*{transition:none!important}}"
  ].join("");
  var host, capa, actual = -1, objetivo = null, raf = 0, antes = null, alCerrar = null;

  function nodo(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  function abre() {
    if (host) return;
    antes = document.activeElement;
    host = nodo("div"); host.id = "cf-recorrido";
    var r = host.attachShadow({ mode: "open" }), s = nodo("style"); s.textContent = CSS;
    capa = nodo("div", "capa"); r.appendChild(s); r.appendChild(capa); document.body.appendChild(host);
    document.addEventListener("keydown", tecla, true);
  }
  function cierra() {
    cancelAnimationFrame(raf); objetivo = null; actual = -1; alCerrar = null;
    if (host) host.remove(); host = null;
    document.removeEventListener("keydown", tecla, true);
    if (antes && antes.focus) antes.focus();
  }
  function termina() { guarda(VISTO, "1"); guarda(PASO, null); cierra(); }
  function tecla(e) {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); (alCerrar || termina)(); }
    else if (e.key === "ArrowRight" && actual >= 0 && !PASOS[actual].fin) { e.preventDefault(); muestra(actual + 1); }
    else if (e.key === "ArrowLeft" && actual > 0) { e.preventDefault(); muestra(actual - 1); }
    else if (e.key === "Tab") {
      var f = capa.querySelectorAll("button,a"), a = host.shadowRoot.activeElement;
      if (e.shiftKey && (a === f[0] || !a || a.tagName === "SECTION")) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  }
  function boton(txt, cls, fn) { var b = nodo("button", cls, txt); b.type = "button"; b.onclick = fn; return b; }
  function tarjeta(titulo, parrafos, cls) {
    var t = nodo("section", "t " + (cls || "")); t.tabIndex = -1;
    t.setAttribute("role", "dialog"); t.setAttribute("aria-modal", "true"); t.setAttribute("aria-label", titulo); t.lang = "es";
    if (cls === "p") { var av = nodo("div", "av"); av.appendChild(nodo("i")); t.appendChild(av); var x = boton("×", "x", termina); x.setAttribute("aria-label", "Cerrar el recorrido"); t.appendChild(x); }
    t.appendChild(nodo("h2", "", titulo));
    parrafos.forEach(function (p) { t.appendChild(nodo("p", "", p)); });
    return t;
  }
  function centra(t) { t.style.left = (innerWidth - t.offsetWidth) / 2 + "px"; t.style.top = Math.max(16, (innerHeight - t.offsetHeight) / 2) + "px"; }
  function grande(titulo, parrafos, botones) {
    abre(); cancelAnimationFrame(raf); actual = -1; capa.textContent = "";
    capa.appendChild(nodo("div", "sin"));
    var t = tarjeta(titulo, parrafos, "g"), b = nodo("div", "b");
    botones.forEach(function (x) { b.appendChild(x); });
    t.appendChild(b); capa.appendChild(t); centra(t); t.focus();
  }

  function caja(o) {
    var l = [].concat(o), a = null;
    l.forEach(function (e) { var r = e.getBoundingClientRect(); a = a ? { l: Math.min(a.l, r.left), t: Math.min(a.t, r.top), r: Math.max(a.r, r.right), b: Math.max(a.b, r.bottom) } : { l: r.left, t: r.top, r: r.right, b: r.bottom }; });
    return { l: Math.max(6, a.l - 6), t: Math.max(6, a.t - 6), r: Math.min(innerWidth - 6, a.r + 6), b: Math.min(innerHeight - 6, a.b + 6) };
  }
  function coloca(foco, t) {
    var c = caja(objetivo), w = t.offsetWidth, h = t.offsetHeight, m = 18, x, y;
    foco.style.left = c.l + "px"; foco.style.top = c.t + "px"; foco.style.width = Math.max(0, c.r - c.l) + "px"; foco.style.height = Math.max(0, c.b - c.t) + "px";
    if (innerWidth - c.r > w + m * 2) { x = c.r + m; y = c.t; }
    else if (innerHeight - c.b > h + m * 2) { x = c.l; y = c.b + m; }
    else if (c.t > h + m * 2) { x = c.l; y = c.t - h - m; }
    else if (c.l > w + m * 2) { x = c.l - w - m; y = c.t; }
    else { x = c.r - w - m; y = c.b - h - m; }
    t.style.left = Math.min(Math.max(16, x), innerWidth - w - 16) + "px";
    t.style.top = Math.min(Math.max(16, y), innerHeight - h - 16) + "px";
  }

  function muestra(i) {
    abre(); cancelAnimationFrame(raf);
    var p = PASOS[i], turno = actual = i;
    guarda(PASO, String(i)); objetivo = null;
    if (!capa.querySelector(".sin") && !capa.querySelector(".foco")) capa.appendChild(nodo("div", "sin"));
    ir(p.pag);
    var inicio = Date.now();
    (function espera() {
      if (!host || actual !== turno) return;
      var e = enPagina(p.pag) ? p.el() : null, ok = e && visible([].concat(e)[0]);
      if (!ok && Date.now() - inicio < 9000) return void setTimeout(espera, 150);
      if (ok) {
        var uno = [].concat(e)[0], arriba = uno.getBoundingClientRect().top, alto = uno.offsetHeight > innerHeight / 2;
        if (!alto) uno.scrollIntoView({ block: "center" });
        else if (arriba > innerHeight * .4 || 0 > arriba) uno.scrollIntoView({ block: "start" });
      }
      setTimeout(function () { if (host && actual === turno) dibuja(i, ok ? e : null); }, 120);
    })();
  }
  function dibuja(i, e) {
    var p = PASOS[i], vieja = capa.querySelector(".foco"), foco = null;
    function sigue() { if (p.fin) final(); else muestra(i + 1); }
    var t = tarjeta(p.t, [p.x], "p"), b = nodo("div", "b");
    b.appendChild(nodo("span", "n", (i + 1) + " de " + PASOS.length));
    if (i) b.appendChild(boton("Atrás", "s", function () { muestra(i - 1); }));
    b.appendChild(boton(p.boton || "Siguiente", "k", sigue)); t.appendChild(b);
    [].slice.call(capa.children).forEach(function (n) { if (n !== vieja) n.remove(); });
    if (e) { foco = vieja || nodo("div", "foco"); foco.onclick = sigue; if (!vieja) capa.appendChild(foco); }
    else { if (vieja) vieja.remove(); capa.appendChild(nodo("div", "sin")); }
    capa.appendChild(t);
    var barra = t.querySelector(".av i"); barra.style.width = i / PASOS.length * 100 + "%";
    setTimeout(function () { barra.style.width = (i + 1) / PASOS.length * 100 + "%"; }, 30);
    if (!e) centra(t); else {
      objetivo = e;
      (function sigueAlElemento() {
        if (actual !== i || !host) return;
        if (!document.contains([].concat(objetivo)[0])) { var n = p.el(); if (n) objetivo = n; }
        if (visible([].concat(objetivo)[0])) coloca(foco, t);
        raf = requestAnimationFrame(sigueAlElemento);
      })();
    }
    t.focus({ preventScroll: true });
  }

  /* ---------- Principio y final ---------- */
  function bienvenida() {
    grande("Este es tu espacio", ["En dos minutos vas a saber dónde están tu curso, tus clases en vivo, tus grabaciones y tus cápsulas.", "Al final te presentas con la comunidad."],
      [boton("Empezar", "k", function () { muestra(0); }), boton("Ahora no", "s", termina)]);
  }
  function confeti() {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches || !capa.animate) return;
    var col = ["#7b28cd", "#ffc94d", "#ff9d6c", "#5cc9a0", "#b99bff"];
    for (var i = 0; i < 60; i++) {
      var e = nodo("i", "c"), t = 7 + Math.random() * 7, x = (Math.random() - .5) * innerWidth * .8, y = -innerHeight * (.2 + Math.random() * .4);
      e.style.cssText = "width:" + t + "px;height:" + t * (Math.random() < .5 ? 1 : .5) + "px;background:" + col[i % 5]; capa.appendChild(e);
      e.animate([{ transform: "none", opacity: 1 }, { transform: "translate(" + x * .8 + "px," + y + "px) rotate(" + x + "deg)", opacity: 1, offset: .4 }, { transform: "translate(" + x + "px," + innerHeight * .5 + "px) rotate(" + x * 4 + "deg)", opacity: 0 }], { duration: 1900 + Math.random() * 900, easing: "cubic-bezier(.1,.8,.3,1)", fill: "forwards" });
    }
  }
  function final() {
    guarda(VISTO, "1"); guarda(PASO, null);
    var a = nodo("a", "s", "Escribir por WhatsApp"); a.href = WHATSAPP; a.target = "_blank"; a.rel = "noopener"; a.className = "k s";
    a.style.cssText = "background:none;color:#4a1a85;padding:13px 12px";
    grande("Ya sabes dónde está todo", ["Ahora preséntate con la comunidad. Un saludo corto es un gran primer paso.", "¿Algo no te funciona? Escríbenos por WhatsApp y lo resolvemos contigo. Para repetir este recorrido, usa el botón «Recorrido», arriba a la derecha."],
      [boton("Presentarme", "k", function () { termina(); var e = presentate(), l = e && e.parentElement.querySelector("a[href]"); if (l || e) (l || e).click(); }), a]);
    confeti();
  }

  /* ---------- Aviso para celular ---------- */
  function esCelular() {
    if (demo) return !!demo.celular;
    return innerWidth < ANCHO_MIN && matchMedia("(pointer:coarse)").matches;
  }
  function aviso() {
    function espera() { guarda(AVISO, String(Date.now() + DIAS_AVISO * 864e5)); cierra(); }
    function nunca() { guarda(AVISO, "nunca"); cierra(); }
    abre(); alCerrar = espera; capa.textContent = "";
    var fondo = nodo("div", "sin"); fondo.onclick = espera; capa.appendChild(fondo);
    var t = tarjeta("Ábrela en tu computador", ["En el celular puedes ver anuncios y grabaciones. Para tus lecciones y juegos, usa un computador: ahí también te espera un recorrido de dos minutos."], "m"), b = nodo("div", "b");
    var a = nodo("a", "k", "Enviarme el enlace"); a.href = "https://wa.me/?text=" + encodeURIComponent(MENSAJE); a.target = "_blank"; a.rel = "noopener";
    a.onclick = function () { setTimeout(espera, 400); };
    b.appendChild(a); b.appendChild(nodo("p", "y", "Se abre WhatsApp. Elige tu propio chat."));
    b.appendChild(boton("Seguir en el celular", "s", espera));
    b.appendChild(boton("Ya la abrí en mi computador", "s", nunca));
    t.appendChild(b); capa.appendChild(t); t.focus({ preventScroll: true });
  }
  function tocaAviso() {
    var v = lee(AVISO);
    return v !== "nunca" && !(+v > Date.now()) && (demo || /^\/(communities\/groups|courses)\//.test(ruta()));
  }

  /* ---------- Botón para repetirlo y arranque ---------- */
  function ponBoton() {
    var ref = document.getElementById("dark-mode-button");
    if (!ref || innerWidth < ANCHO_MIN || document.getElementById("cf-recorrido-boton")) return;
    var b = nodo("button", "", "Recorrido"); b.id = "cf-recorrido-boton"; b.type = "button";
    b.style.cssText = "font:600 14px/1 Montserrat,system-ui,sans-serif;color:#4a1a85;background:#f3ebfc;border:0;border-radius:999px;padding:10px 14px;margin-right:8px;cursor:pointer;vertical-align:middle;position:relative;top:-6px";
    b.onclick = function () { muestra(0); };
    ref.parentNode.insertBefore(b, ref);
  }
  function revisa() {
    ponBoton();
    if (host) return;
    if (esCelular()) { if (tocaAviso()) aviso(); return; }
    if (innerWidth < ANCHO_MIN) return;
    var p = lee(PASO);
    if (p !== null && PASOS[+p]) { muestra(+p); return; }
    if (!lee(VISTO) && enPagina("inicio") && visible(document.getElementById("group-tabs-nav-learning"))) bienvenida();
  }
  window.cfRecorrido = { empezar: bienvenida, reiniciar: function () { cierra(); guarda(VISTO, null); guarda(PASO, null); revisa(); } };
  setInterval(revisa, 1200); setTimeout(revisa, 400);
})();
