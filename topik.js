/* =========================================================
   Coreanófilos — Portada del curso Preparación TOPIK (v1.0.0)
   Solo actúa en la página principal del curso TOPIK (no en las lecciones
   ni en el Programa de Entrenamiento). Estilo de vidrio, igual que las lecciones.
   - Encabezado propio con descripción corta y botón Empezar/Continuar
   - Módulos como tarjetas: "Semana N · Tema" con número y chips de gramáticas
   - Separadores TOPIK I (semanas 1–25) y TOPIK II (26–60)
   - Panel lateral: progreso en español y bienvenida de Max
   ========================================================= */
(function () {
  'use strict';
  if (window.__cfTopik) return;
  window.__cfTopik = true;

  /* ---------- TEXTOS (solo cambia esto) ---------- */
  var CURSO = 'd4ca0d12-71eb-47d5-9300-d5286bd7bede';
  var T = {
    kicker: 'Coreanófilos · Programa aparte · Gratis por ahora',
    titulo: 'Preparación TOPIK',
    desc: 'Repasa cada semana lo que vemos en vivo: gramáticas, palabras y preguntas con el formato real del examen.',
    chips: ['TOPIK I · semanas 1–25', 'TOPIK II · semanas 26–60', '223 gramáticas', '2 simulacros'],
    empezar: 'Empezar →',
    continuar: 'Continuar →',
    topik1: ['TOPIK I', 'Semanas 1–25 · niveles 1 y 2'],
    topik2: ['TOPIK II', 'Semanas 26–60 · niveles 3 a 6'],
    pronto: 'Las semanas aparecen aquí a medida que se publican.',
    progreso: 'Tu progreso',
    lecciones: 'lecciones completadas',
    hola: '안녕하세요! 👋',
    nombre: 'Max Arenas',
    cargo: 'Fundador · TOPIK 6',
    bienvenida: 'Aquí repasas lo que vemos en las clases en vivo, a tu ritmo. 화이팅! 💜'
  };
  /* ----------------------------------------------- */

  function esPortada() {
    var p = location.pathname;
    return p.indexOf('/courses/products/' + CURSO) === 0 && p.indexOf('/lessons/') === -1 && p.indexOf('/modules/') === -1;
  }

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function texto(n) { return ((n && n.textContent) || '').replace(/\s+/g, ' ').trim(); }

  function css() {
    if (document.getElementById('cft-css')) return;
    var s = document.createElement('style');
    s.id = 'cft-css';
    s.textContent = [
      'html.cft-portada .neo-classic-template-container{background-color:#f4f3f6!important;background-image:radial-gradient(circle at 12% 4%,rgba(196,180,230,.30) 0,rgba(196,180,230,0) 38%),radial-gradient(circle at 88% 14%,rgba(240,200,215,.22) 0,rgba(240,200,215,0) 34%),radial-gradient(circle at 70% 80%,rgba(190,210,240,.22) 0,rgba(190,210,240,0) 38%)!important;background-attachment:fixed!important;color:#22162f}',
      'html.cft-portada [id^="header-container"],html.cft-portada .welcome-hero-image{display:none!important}',
      'html.cft-portada #content-container{margin-top:26px!important}',
      '.cft-glass,html.cft-portada .category-list-block,html.cft-portada #product-progress-stats,html.cft-portada .cft-inst{background:rgba(255,255,255,.58)!important;backdrop-filter:blur(20px) saturate(140%);-webkit-backdrop-filter:blur(20px) saturate(140%);border:1px solid rgba(255,255,255,.9)!important;box-shadow:inset 0 1px 0 #fff,0 8px 24px rgba(40,30,60,.06)!important;border-radius:20px!important}',
      'html.cft-portada .category-list-block{overflow:hidden;margin-bottom:4px}',
      'html.cft-portada .category-list-block .collapse-trigger{border-bottom:0!important;padding:16px 18px!important}',
      'html.cft-portada .category-list-block .cat-title{color:#2a1747!important;font-weight:500!important}',
      'html.cft-portada .category-item-container{background:transparent!important;border-color:rgba(90,60,140,.08)!important}',
      'html.cft-portada .category-item-container:hover{background:rgba(255,255,255,.55)!important}',
      'html.cft-portada .cat-lesson-title{color:#2a1747!important}',
      'html.cft-portada .cat-lesson-desc{display:none!important}',
      /* encabezado */
      '.cft-hero{padding:24px 24px 22px;margin-bottom:6px}',
      '.cft-kicker{margin:0;font-size:13px;color:#7b6f8f}',
      '.cft-h1{margin:6px 0 6px;font-size:32px;line-height:1.2;font-weight:600;color:#2a1747}',
      '.cft-desc{margin:0 0 14px;font-size:16px;line-height:1.6;color:#4f4366;max-width:640px}',
      '.cft-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 16px}',
      '.cft-chip{background:rgba(255,255,255,.75);border:1px solid rgba(255,255,255,.95);border-radius:999px;padding:4px 12px;font-size:13px;color:#4a1a85}',
      '.cft-btn{display:inline-block;border:0;border-radius:999px;background:#7b28cd;color:#fff;padding:11px 22px;font:inherit;font-size:15px;font-weight:600;cursor:pointer;box-shadow:0 6px 16px rgba(123,40,205,.25);transition:background .15s,transform .15s}',
      '.cft-btn:hover{background:#4a1a85;transform:translateY(-1px)}',
      /* separadores */
      '.cft-sec{display:flex;align-items:center;gap:12px;margin:18px 2px 6px}',
      '.cft-sec b{font-size:18px;font-weight:600;color:#2a1747;white-space:nowrap}',
      '.cft-sec span{font-size:13px;color:#7b6f8f;white-space:nowrap}',
      '.cft-sec i{flex:1;height:1px;background:rgba(90,60,140,.14)}',
      '.cft-pronto{margin:0 2px 8px;font-size:14px;color:#7b6f8f}',
      /* tarjeta de semana */
      'html.cft-portada .cft-week .collapse-trigger h4{display:none!important}',
      '.cft-wk{display:flex;gap:14px;align-items:flex-start;min-width:0}',
      '.cft-num{flex:0 0 auto;width:48px;height:48px;border-radius:14px;background:#7b28cd;color:#fff;display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:600}',
      '.cft-wk-b{min-width:0}',
      '.cft-wk-t{margin:2px 0 8px;font-size:17px;font-weight:500;color:#2a1747}',
      '.cft-wk-t small{display:block;font-size:12px;font-weight:400;color:#7b6f8f;margin-bottom:1px}',
      '.cft-g{display:inline-block;font-size:13px;color:#4a1a85;background:rgba(123,40,205,.08);border-radius:8px;padding:2px 9px;margin:0 6px 6px 0;word-break:keep-all;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.cft-t2 .cft-num{background:#2a1747}',
      /* panel lateral */
      'html.cft-portada #product-progress-stats .mb-2{display:none!important}',
      'html.cft-portada #product-progress-stats #product-title{display:none!important}',
      'html.cft-portada #progress-bar-background{background:rgba(90,60,140,.12)!important}',
      'html.cft-portada #progress-bar-fill{background:#7b28cd!important}',
      '.cft-prog-k{margin:0 0 2px;font-size:13px;color:#7b6f8f}',
      '.cft-prog-n{margin:0 0 6px;font-size:26px;font-weight:600;color:#2a1747}',
      '.cft-prog-n span{font-size:14px;font-weight:400;color:#5a4d70}',
      'html.cft-portada .cft-inst>*:not(.cft-bv){display:none!important}',
      '.cft-bv-h{margin:0 0 10px;font-size:17px;font-weight:600;color:#2a1747}',
      '.cft-bv-p{display:flex;gap:10px;align-items:center;margin:0 0 10px}',
      '.cft-bv-a{width:44px;height:44px;border-radius:50%;background:#e9dff7;color:#4a1a85;display:flex;align-items:center;justify-content:center;font-weight:600}',
      '.cft-bv-n{margin:0;font-weight:600;color:#2a1747}.cft-bv-c{margin:0;font-size:12px;color:#7b6f8f}',
      '.cft-bv-t{margin:0;font-size:14px;line-height:1.6;color:#4f4366}'
    ].join('\n');
    document.head.appendChild(s);
  }

  // Encabezado propio (el botón usa el de GHL, que sabe dónde quedó cada persona)
  function encabezado(col) {
    if (document.getElementById('cft-hero')) return;
    var ghl = document.querySelector('#load-next-post button');
    var h = el('div', 'cft-glass cft-hero');
    h.id = 'cft-hero';
    h.appendChild(el('p', 'cft-kicker', T.kicker));
    h.appendChild(el('p', 'cft-h1', T.titulo));
    h.appendChild(el('p', 'cft-desc', T.desc));
    var ch = el('div', 'cft-chips');
    T.chips.forEach(function (c) { ch.appendChild(el('span', 'cft-chip', c)); });
    h.appendChild(ch);
    if (ghl) {
      var b = el('button', 'cft-btn', /start/i.test(texto(ghl)) ? T.empezar : T.continuar);
      b.type = 'button';
      b.addEventListener('click', function () { var g = document.querySelector('#load-next-post button'); if (g) g.click(); });
      h.appendChild(b);
    }
    col.insertBefore(h, col.firstChild);
  }

  function separador(par, ref, titulo, sub, despues) {
    var s = el('div', 'cft-sec');
    s.setAttribute('data-cft', titulo);
    s.appendChild(el('b', '', titulo));
    s.appendChild(el('span', '', sub));
    s.appendChild(el('i'));
    if (ref) par.insertBefore(s, ref); else par.appendChild(s);
    if (despues) { var p = el('p', 'cft-pronto', despues); p.setAttribute('data-cft', titulo + '-pronto'); s.insertAdjacentElement('afterend', p); }
  }

  function modulos() {
    var bloques = document.querySelectorAll('#content-container .category-list-block');
    if (!bloques.length) return;
    var lista = bloques[0].parentElement, hay1 = null, hay2 = null;
    bloques.forEach(function (b) {
      var h4 = b.querySelector('.collapse-trigger h4');
      var m = texto(h4).match(/^Semana\s+(\d{1,2})\s*·\s*(.+)$/i);
      if (!m) return;
      var n = parseInt(m[1], 10);
      if (n <= 25 && !hay1) hay1 = b;
      if (n >= 26 && !hay2) hay2 = b;
      if (b.getAttribute('data-cft-wk') === m[0]) return;
      b.setAttribute('data-cft-wk', m[0]);
      b.classList.add('cft-week');
      if (n >= 26) b.classList.add('cft-t2');
      var viejo = b.querySelector('.cft-wk'); if (viejo) viejo.remove();
      var wk = el('div', 'cft-wk');
      wk.appendChild(el('div', 'cft-num', String(n)));
      var body = el('div', 'cft-wk-b');
      var t = el('p', 'cft-wk-t');
      t.appendChild(el('small', '', 'Semana ' + n));
      t.appendChild(document.createTextNode(m[2]));
      body.appendChild(t);
      var gs = el('div');
      b.querySelectorAll('.cat-lesson-title').forEach(function (lt) {
        var g = texto(lt).match(/^\d{1,2}\.\s*(.+)$/);
        if (g) gs.appendChild(el('span', 'cft-g', g[1].replace(/\s*\([^)]*\)\s*$/, '')));
      });
      body.appendChild(gs);
      wk.appendChild(body);
      var slot = b.querySelector('.collapse-trigger > div');
      if (slot) slot.appendChild(wk);
    });
    if (hay1 && !lista.querySelector('[data-cft="' + T.topik1[0] + '"]')) separador(lista, hay1, T.topik1[0], T.topik1[1]);
    if (!lista.querySelector('[data-cft="' + T.topik2[0] + '"]')) {
      if (hay2) separador(lista, hay2, T.topik2[0], T.topik2[1]);
      else separador(lista, null, T.topik2[0], T.topik2[1], T.pronto);
    } else if (hay2) {
      var pr = lista.querySelector('[data-cft="' + T.topik2[0] + '-pronto"]');
      if (pr) pr.remove();
    }
  }

  function lateral() {
    var st = document.getElementById('product-progress-stats');
    if (st) {
      var m = texto(st.querySelector('#product-title')).match(/(\d+)\D+(\d+)/);
      var box = st.querySelector('.cft-prog');
      if (!box) {
        box = el('div', 'cft-prog');
        box.appendChild(el('p', 'cft-prog-k', T.progreso));
        box.appendChild(el('p', 'cft-prog-n'));
        var bar = st.querySelector('#progress-bar-container');
        st.insertBefore(box, bar ? bar.parentElement : st.firstChild);
      }
      if (m) {
        var n = box.querySelector('.cft-prog-n'), txt = m[1] + ' de ' + m[2] + ' ' + T.lecciones;
        if (n.getAttribute('data-t') !== txt) {
          n.setAttribute('data-t', txt);
          n.textContent = m[1] + ' ';
          n.appendChild(el('span', '', 'de ' + m[2] + ' ' + T.lecciones));
        }
      }
    }
    var ih = document.getElementById('about-lesson-title');
    var card = ih && ih.parentElement;
    if (card && !card.querySelector('.cft-bv')) {
      card.classList.add('cft-inst');
      var bv = el('div', 'cft-bv');
      bv.appendChild(el('p', 'cft-bv-h', T.hola));
      var p = el('div', 'cft-bv-p');
      p.appendChild(el('div', 'cft-bv-a', 'MA'));
      var who = el('div');
      who.appendChild(el('p', 'cft-bv-n', T.nombre));
      who.appendChild(el('p', 'cft-bv-c', T.cargo));
      p.appendChild(who);
      bv.appendChild(p);
      bv.appendChild(el('p', 'cft-bv-t', T.bienvenida));
      card.appendChild(bv);
    }
  }

  function run() {
    var en = esPortada();
    if (document.documentElement.classList.contains('cft-portada') !== en) document.documentElement.classList.toggle('cft-portada', en);
    if (!en) return;
    css();
    var col = document.querySelector('#content-container > div');
    if (!col) return;
    try { encabezado(col); } catch (e) { console.warn('[Coreanófilos TOPIK] encabezado', e); }
    try { modulos(); } catch (e) { console.warn('[Coreanófilos TOPIK] módulos', e); }
    try { lateral(); } catch (e) { console.warn('[Coreanófilos TOPIK] lateral', e); }
  }

  var timer;
  new MutationObserver(function () { clearTimeout(timer); timer = setTimeout(run, 200); })
    .observe(document.body, { childList: true, subtree: true });
  run();
  console.log('[Coreanófilos] Portada TOPIK cargada ✅ v1.0.0');
})();
