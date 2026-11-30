/* Coreanófilos — miniaturas de las lecciones (v2.0.0)
   Reemplaza la imagen de cada material de la lista del curso por una miniatura
   suave (lavanda) con un ícono del tema de la lección y el tipo de material.
   Íconos: Tabler Icons (MIT) — https://tabler.io/icons */
(function () {
  'use strict';
  if (window.__cfMiniaturas) return;
  window.__cfMiniaturas = true;

  var ICONOS = {
    "writing": "<path d=\"M20 17v-12c0 -1.121 -.879 -2 -2 -2s-2 .879 -2 2v12l2 2l2 -2\" /> <path d=\"M16 7h4\" /> <path d=\"M18 19h-13a2 2 0 1 1 0 -4h4a2 2 0 1 0 0 -4h-3\" />",
    "id": "<path d=\"M3 7a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v10a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3l0 -10\" /> <path d=\"M7 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M15 8l2 0\" /> <path d=\"M15 12l2 0\" /> <path d=\"M7 16l10 0\" />",
    "run": "<path d=\"M11.007 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M4 17l5 1l.75 -1.5\" /> <path d=\"M15 21v-4l-4 -3l1 -6\" /> <path d=\"M7 12v-3l5 -1l3 3l3 1\" />",
    "map-pin": "<path d=\"M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" /> <path d=\"M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0\" />",
    "cloud-rain": "<path d=\"M7 18a4.6 4.4 0 0 1 0 -9a5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7\" /> <path d=\"M11 13v2m0 3v2m4 -5v2m0 3v2\" />",
    "calendar": "<path d=\"M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12\" /> <path d=\"M16 3v4\" /> <path d=\"M8 3v4\" /> <path d=\"M4 11h16\" />",
    "shopping-bag": "<path d=\"M6.331 8h11.339a2 2 0 0 1 1.977 2.304l-1.255 8.152a3 3 0 0 1 -2.966 2.544h-6.852a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304\" /> <path d=\"M9 11v-5a3 3 0 0 1 6 0v5\" />",
    "calendar-plus": "<path d=\"M12.5 21h-6.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v5\" /> <path d=\"M16 3v4\" /> <path d=\"M8 3v4\" /> <path d=\"M4 11h16\" /> <path d=\"M16 19h6\" /> <path d=\"M19 16v6\" />",
    "bus": "<path d=\"M4 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M16 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M4 17h-2v-11a1 1 0 0 1 1 -1h14a5 7 0 0 1 5 7v5h-2m-4 0h-8\" /> <path d=\"M16 5l1.5 7l4.5 0\" /> <path d=\"M2 10l15 0\" /> <path d=\"M7 5l0 5\" /> <path d=\"M12 5l0 5\" />",
    "moon-stars": "<path d=\"M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008\" /> <path d=\"M17 4a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2\" /> <path d=\"M19 11h2m-1 -1v2\" />",
    "heartbeat": "<path d=\"M19.5 13.572l-7.5 7.428l-2.896 -2.868m-6.117 -8.104a5 5 0 0 1 9.013 -3.022a5 5 0 1 1 7.5 6.572\" /> <path d=\"M3 13h2l2 3l2 -6l1 3h3\" />",
    "puzzle": "<path d=\"M4 7h3a1 1 0 0 0 1 -1v-1a2 2 0 0 1 4 0v1a1 1 0 0 0 1 1h3a1 1 0 0 1 1 1v3a1 1 0 0 0 1 1h1a2 2 0 0 1 0 4h-1a1 1 0 0 0 -1 1v3a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-1a2 2 0 0 0 -4 0v1a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1h1a2 2 0 0 0 0 -4h-1a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1\" />",
    "mood-smile": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" /> <path d=\"M9 10l.01 0\" /> <path d=\"M15 10l.01 0\" /> <path d=\"M9.5 15a3.5 3.5 0 0 0 5 0\" />",
    "message-circle": "<path d=\"M3 20l1.3 -3.9c-2.324 -3.437 -1.426 -7.872 2.1 -10.374c3.526 -2.501 8.59 -2.296 11.845 .48c3.255 2.777 3.695 7.266 1.029 10.501c-2.666 3.235 -7.615 4.215 -11.574 2.293l-4.7 1\" />",
    "briefcase": "<path d=\"M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9\" /> <path d=\"M8 7v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2\" /> <path d=\"M12 12l0 .01\" /> <path d=\"M3 13a20 20 0 0 0 18 0\" />",
    "news": "<path d=\"M16 6h3a1 1 0 0 1 1 1v11a2 2 0 0 1 -4 0v-13a1 1 0 0 0 -1 -1h-10a1 1 0 0 0 -1 1v12a3 3 0 0 0 3 3h11\" /> <path d=\"M8 8l4 0\" /> <path d=\"M8 12l4 0\" /> <path d=\"M8 16l4 0\" />",
    "music": "<path d=\"M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" /> <path d=\"M13 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" /> <path d=\"M9 17v-13h10v13\" /> <path d=\"M9 8h10\" />",
    "books": "<path d=\"M5 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14\" /> <path d=\"M9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14\" /> <path d=\"M5 8h4\" /> <path d=\"M9 16h4\" /> <path d=\"M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041\" /> <path d=\"M14 9l4 -1\" /> <path d=\"M16 16l3.923 -.98\" />",
    "award": "<path d=\"M6 9a6 6 0 1 0 12 0a6 6 0 1 0 -12 0\" /> <path d=\"M12 15l3.4 5.89l1.598 -3.233l3.598 .232l-3.4 -5.889\" /> <path d=\"M6.802 12l-3.4 5.89l3.598 -.233l1.598 3.232l3.4 -5.889\" />",
    "vocabulary": "<path d=\"M10 19h-6a1 1 0 0 1 -1 -1v-14a1 1 0 0 1 1 -1h6a2 2 0 0 1 2 2a2 2 0 0 1 2 -2h6a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-6a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2\" /> <path d=\"M12 5v16\" /> <path d=\"M7 7h1\" /> <path d=\"M7 11h1\" /> <path d=\"M16 7h1\" /> <path d=\"M16 11h1\" /> <path d=\"M16 15h1\" />",
    "book": "<path d=\"M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0\" /> <path d=\"M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0\" /> <path d=\"M3 6l0 13\" /> <path d=\"M12 6l0 13\" /> <path d=\"M21 6l0 13\" />",
    "headphones": "<path d=\"M4 15a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2l0 -3\" /> <path d=\"M15 15a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2l0 -3\" /> <path d=\"M4 15v-3a8 8 0 0 1 16 0v3\" />",
    "trophy": "<path d=\"M8 21l8 0\" /> <path d=\"M12 17l0 4\" /> <path d=\"M7 4l10 0\" /> <path d=\"M17 4v8a5 5 0 0 1 -10 0v-8\" /> <path d=\"M3 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M17 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" />",
    "notebook": "<path d=\"M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-11a1 1 0 0 1 -1 -1v-14a1 1 0 0 1 1 -1m3 0v18\" /> <path d=\"M13 8l2 0\" /> <path d=\"M13 12l2 0\" />",
    "repeat": "<path d=\"M4 12v-3a3 3 0 0 1 3 -3h13m-3 -3l3 3l-3 3\" /> <path d=\"M20 12v3a3 3 0 0 1 -3 3h-13m3 3l-3 -3l3 -3\" />",
    "sparkles": "<path d=\"M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6\" />",
    "language": "<path d=\"M9 6.371c0 4.418 -2.239 6.629 -5 6.629\" /> <path d=\"M4 6.371h7\" /> <path d=\"M5 9c0 2.144 2.252 3.908 6 4\" /> <path d=\"M12 20l4 -9l4 9\" /> <path d=\"M19.1 18h-6.2\" /> <path d=\"M6.694 3l.793 .582\" />"
    };

  // Tema de cada lección → ícono (0 = Fundamentos)
  var TEMAS = {
    0: 'writing',        // Lectura y escritura del coreano
    1: 'id',             // Presentación personal
    2: 'run',            // Actividades
    3: 'map-pin',        // Lugares
    4: 'cloud-rain',     // Clima y conectores
    5: 'calendar',       // Números y fechas
    6: 'shopping-bag',   // Compras
    7: 'calendar-plus',  // Planes futuros
    8: 'bus',            // Transporte
    9: 'moon-stars',     // Sueños y deseos
    10: 'heartbeat',     // Cuerpo y salud
    11: 'puzzle',        // Habilidades
    12: 'mood-smile',    // Apariencias y descripciones
    13: 'message-circle',// Opiniones
    14: 'briefcase',     // Trabajo
    15: 'news',          // Noticias
    16: 'music',         // Cultura popular
    17: 'books',         // Gramática avanzada
    18: 'award'          // Coreano formal y honoríficos
  };

  // Tipo de material (por el título). El primero que coincide gana.
  var TIPOS = [
    { re: /^Un vistazo a la lecci/i, es: 'Resumen', icon: 'sparkles' },
    { re: /^Pr[aá]ctica de Escucha/i, es: 'Escucha', icon: 'headphones' },
    { re: /^Lista de Vocabulario/i, es: 'Vocabulario', icon: 'vocabulary' },
    { re: /^Material de Clase/i, es: 'Material de clase', icon: 'book' },
    { re: /^Lectura y Pronunciaci/i, es: 'Lectura', icon: 'language' },
    { re: /^(Tarea|C[aá]psula)/i, es: 'Cápsula', icon: 'notebook' },
    { re: /^Repaso/i, es: 'Repaso', icon: 'repeat' },
    { re: /(Quiz|Conocimiento)/i, es: 'Quiz', icon: 'trophy' }
  ];
  var OTRO = { es: 'Material', icon: 'book' };

  var RE_LECCION = /^(?:Lecci[oó]n\s*(\d{1,2})\s*[—–-]|(Fundamentos)\b)/i;

  function svg(nombre, tam, grosor) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + tam + '" height="' + tam + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="' + grosor + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONOS[nombre] || ICONOS.book) + '</svg>';
  }

  function css() {
    if (document.getElementById('cf-mini-css')) return;
    var s = document.createElement('style');
    s.id = 'cf-mini-css';
    s.textContent =
      '.cf-mini{position:relative;flex:0 0 auto;box-sizing:border-box;width:var(--cf-mini-w,160px);aspect-ratio:16/9;' +
      'border-radius:12px;background:#F7F3FF;border:1px solid #EBE3FD;overflow:hidden;user-select:none;' +
      'font-family:"Montserrat",system-ui,sans-serif;color:#6200F3}' +
      '.cf-mini-ic{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:44px;height:44px;border-radius:50%;' +
      'background:#FFFFFF;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(98,0,243,.08)}' +
      '.cf-mini-pie{position:absolute;left:10px;right:10px;bottom:7px;display:flex;justify-content:space-between;align-items:center;' +
      'gap:6px;font-size:10px;font-weight:700;color:#8B74C9;letter-spacing:.02em;white-space:nowrap}' +
      '.cf-mini-tipo{display:flex;align-items:center;gap:4px;min-width:0;overflow:hidden;text-overflow:ellipsis}' +
      '.cf-mini-tipo svg{flex:0 0 auto}' +
      '.cf-item[data-cf-type="resumen"] .cf-mini{--cf-mini-w:96px}' +
      '.cf-item[data-cf-type="resumen"] .cf-mini-ic{width:34px;height:34px;top:50%}' +
      '.cf-item[data-cf-type="resumen"] .cf-mini-ic svg{width:20px;height:20px}' +
      '.cf-item[data-cf-type="resumen"] .cf-mini-pie{display:none}' +
      '@media (max-width:600px){.cf-mini{--cf-mini-w:112px}.cf-mini-ic{width:34px;height:34px}.cf-mini-ic svg{width:20px;height:20px}.cf-mini-ses{display:none}}';
    document.head.appendChild(s);
  }

  function texto(el) { return (el && (el.textContent || '')).replace(/\s+/g, ' ').trim(); }
  function textoPropio(el) {
    var t = '';
    for (var i = 0; i < el.childNodes.length; i++) if (el.childNodes[i].nodeType === 3) t += el.childNodes[i].textContent;
    return t.replace(/\s+/g, ' ').trim();
  }
  function tipoDe(titulo) {
    for (var i = 0; i < TIPOS.length; i++) if (TIPOS[i].re.test(titulo)) return TIPOS[i];
    return OTRO;
  }
  function sesionDe(titulo) {
    var m = titulo.match(/Sesi[oó]n\s*(\d+)/i);
    return m ? 'S' + m[1] : '';
  }

  // Encabezados de lección visibles en la página ("Lección 3 — Lugares", "Fundamentos")
  function encabezados() {
    var out = [], all = document.body.querySelectorAll('h1,h2,h3,h4,p,span,div,a');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.closest('.category-list-block, .cf-item, .cf-mini')) continue;
      var m = textoPropio(el).match(RE_LECCION);
      if (m) out.push({ el: el, n: m[2] ? 0 : parseInt(m[1], 10) });
    }
    return out;
  }

  function leccionDe(it, heads) {
    var desc = texto(it.querySelector('.cat-lesson-desc')) || texto(it);
    var m = desc.match(/Lecci[oó]n\s*(\d{1,2})/i);
    if (m) return parseInt(m[1], 10);
    if (/Fundamentos/i.test(desc)) return 0;
    var n = null;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].el.compareDocumentPosition(it) & Node.DOCUMENT_POSITION_FOLLOWING) n = heads[i].n;
    }
    if (n === null) {
      var t = (document.title || '').match(/Lecci[oó]n\s*(\d{1,2})/i);
      if (t) n = parseInt(t[1], 10);
    }
    return n;
  }

  function crear(tipo, tema, titulo, ancho) {
    var d = document.createElement('div');
    d.className = 'cf-mini';
    d.setAttribute('aria-hidden', 'true');
    if (ancho) d.style.setProperty('--cf-mini-w', ancho + 'px');
    var ses = sesionDe(titulo);
    d.innerHTML =
      '<div class="cf-mini-ic">' + svg(tema, 26, 1.6) + '</div>' +
      '<div class="cf-mini-pie"><span class="cf-mini-tipo">' + svg(tipo.icon, 12, 2) + '<span></span></span>' +
      (ses ? '<span class="cf-mini-ses"></span>' : '') + '</div>';
    d.querySelector('.cf-mini-tipo > span').textContent = tipo.es;
    if (ses) d.querySelector('.cf-mini-ses').textContent = ses;
    return d;
  }

  function procesar() {
    var items = document.querySelectorAll('.category-list-block, .cf-item');
    if (!items.length) return;
    var heads = encabezados();
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var tEl = it.querySelector('.cat-lesson-title, .cf-item-title');
      var titulo = texto(tEl);
      if (!titulo) continue;
      var lec = leccionDe(it, heads);
      var firma = titulo + '|' + lec;
      var hecho = it.querySelector('.cf-mini');
      if (hecho && it.getAttribute('data-cf-mini-for') === firma) continue;
      var img = null, imgs = it.querySelectorAll('img');
      for (var k = 0; k < imgs.length; k++) {
        if (!imgs[k].closest('.cf-mini') && !(tEl && tEl.contains(imgs[k]))) { img = imgs[k]; break; }
      }
      if (!img && !hecho) continue;
      var ancho = img ? Math.round(img.getBoundingClientRect().width) : 0;
      var tipo = tipoDe(titulo);
      var tema = (lec !== null && TEMAS[lec]) ? TEMAS[lec] : tipo.icon;
      var mini = crear(tipo, tema, titulo, ancho >= 60 ? ancho : 0);
      if (hecho) hecho.replaceWith(mini);
      else { img.style.display = 'none'; img.insertAdjacentElement('beforebegin', mini); }
      it.setAttribute('data-cf-mini-for', firma);
    }
  }

  var pend = null;
  function programar() {
    if (pend) return;
    pend = setTimeout(function () { pend = null; try { procesar(); } catch (e) { console.warn('[Coreanófilos] miniaturas:', e); } }, 150);
  }

  function iniciar() {
    css();
    programar();
    new MutationObserver(programar).observe(document.body, { childList: true, subtree: true });
    console.log('[Coreanófilos] Miniaturas cargadas ✅ v2.0.0');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
