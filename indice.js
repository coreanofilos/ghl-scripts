/* Coreanófilos — índice de gramáticas del curso Preparación TOPIK (v1.0.0)
   Lee la lista estática de la lección "Las 223 gramáticas" (marcada con un párrafo oculto CF-INDICE)
   y la convierte en el índice: buscador, filtros por nivel, semana a la izquierda, ejemplo en cada línea
   y casilla «ya la domino» (se guarda en el navegador de cada estudiante).
   Sin el script, la lista estática se sigue leyendo. */
(function () {
  'use strict';
  if (window.__cfIndice) return;
  window.__cfIndice = true;

  var CLAVE = 'cf-topik-dominadas';
  var RE_NIVEL = /^NIVEL\s+(TOPIK I{1,2})\b/;
  var RE_SEMANA = /^SEMANA\s+(\d{1,2})\s*·\s*(.+)$/i;
  var RE_GRAM = /^(\d{1,3})\s*·\s*(.+?)\s+—\s+(.+?)(?:\s+‖\s+(.+?)\s+=\s+(.+))?$/;

  function texto(el) { return ((el && el.textContent) || '').replace(/\s+/g, ' ').trim(); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; }
  // Para buscar: minúsculas, sin tildes en las letras latinas y sin signos (el coreano se compara tal cual)
  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u')
      .replace(/[\s\-()?¿¡!·\/~.,…:]/g, '');
  }
  function leer() { try { return JSON.parse(localStorage.getItem(CLAVE) || '[]'); } catch (e) { return []; } }
  function guardar(lista) { try { localStorage.setItem(CLAVE, JSON.stringify(lista)); } catch (e) {} }

  function css() {
    if (document.getElementById('cf-indice-css')) return;
    var s = document.createElement('style');
    s.id = 'cf-indice-css';
    s.textContent =
      '.cfi{font-family:inherit;color:#22162f}' +
      '.cfi *{box-sizing:border-box}' +
      '.cfi-bar{position:sticky;top:0;z-index:3;background:rgba(255,255,255,.97);border:1px solid #ECE6F5;border-radius:18px;padding:12px;margin:0 0 6px;box-shadow:0 8px 24px rgba(42,23,71,.07)}' +
      '.cfi-buscar{position:relative}' +
      '.cfi-buscar svg{position:absolute;left:14px;top:50%;width:18px;height:18px;transform:translateY(-50%);stroke:#8B7FA3}' +
      '.cfi-input{width:100%;font:inherit;font-size:16px;padding:12px 40px 12px 42px;border:1.5px solid #E2D9F0;border-radius:999px;background:#FBF9FE;color:#22162f;outline:none;transition:border-color .15s,box-shadow .15s}' +
      '.cfi-input:focus{border-color:#7B28CD;box-shadow:0 0 0 4px rgba(123,40,205,.12);background:#fff}' +
      '.cfi-borrar{position:absolute;right:8px;top:50%;transform:translateY(-50%);border:0;background:#EFE8FA;color:#5A4D70;width:28px;height:28px;border-radius:50%;cursor:pointer;font-size:15px;line-height:1;display:none}' +
      '.cfi-fila{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:10px}' +
      '.cfi-chips{display:flex;gap:6px;flex-wrap:wrap}' +
      '.cfi-chip{font:inherit;font-size:13px;font-weight:600;border:1.5px solid #E2D9F0;background:#fff;color:#4C1D95;padding:6px 14px;border-radius:999px;cursor:pointer}' +
      '.cfi-chip b{font-weight:600;opacity:.6;margin-left:4px}' +
      '.cfi-chip.on{background:#7B28CD;border-color:#7B28CD;color:#fff}' +
      '.cfi-chip.on b{opacity:.85}' +
      '.cfi-cuenta{font-size:13px;color:#7B6F8F}' +
      '.cfi-cuenta b{color:#15803D}' +
      '.cfi-nivel{display:flex;align-items:baseline;gap:10px;margin:22px 2px 2px}' +
      '.cfi-nivel b{font-size:20px;color:#2A1747}' +
      '.cfi-nivel span{font-size:13px;color:#7B6F8F}' +
      '.cfi-sem{display:grid;grid-template-columns:150px minmax(0,1fr);gap:18px;padding:16px 0;border-top:1px solid #EEE8F6}' +
      '.cfi-rail{position:sticky;top:132px;align-self:start}' +
      '.cfi-rail .s{font-size:11px;font-weight:700;letter-spacing:.1em;color:#8B7FA3}' +
      '.cfi-rail .n{font-size:44px;font-weight:800;color:#7B28CD;line-height:1;font-family:"Montserrat",inherit;margin-top:2px}' +
      '.cfi-sem.t2 .cfi-rail .n{color:#3B0A8F}' +
      '.cfi-rail .t{font-size:15px;font-weight:600;color:#2A1747;margin-top:8px;line-height:1.3}' +
      '.cfi-rail .pr{margin-top:10px;height:6px;border-radius:9px;background:#EEE6FA;overflow:hidden}' +
      '.cfi-rail .pr i{display:block;height:100%;width:0;background:#22C55E;transition:width .25s}' +
      '.cfi-rail .pt{font-size:11px;color:#8B7FA3;margin-top:4px}' +
      '.cfi-g{display:grid;grid-template-columns:44px minmax(130px,1.1fr) minmax(110px,1fr) minmax(160px,1.3fr) 34px;align-items:center;gap:14px;background:#fff;border:1px solid #EEE8F6;border-radius:14px;padding:8px 10px;margin-bottom:6px}' +
      '.cfi-g.ok{background:#F6FDF8;border-color:#CDEFD8}' +
      '.cfi-n{height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:16px;font-family:"Montserrat",inherit}' +
      '.cfi-g.t1 .cfi-n{background:#7B28CD}.cfi-g.t2 .cfi-n{background:#3B0A8F}' +
      '.cfi-ko{font-size:17px;font-weight:700;color:#2A1747;line-height:1.3;word-break:keep-all}' +
      '.cfi-es{font-size:14px;color:#5A4D70;line-height:1.35}' +
      '.cfi-ej{font-size:14px;color:#2A1747;background:#F8F4FD;border-radius:10px;padding:6px 10px;line-height:1.35;word-break:keep-all}' +
      '.cfi-ej b{color:#7B28CD;font-weight:700}' +
      '.cfi-ej small{display:block;color:#7B6F8F;font-size:12px;word-break:normal}' +
      '.cfi-ck{width:30px;height:30px;border-radius:50%;border:2px solid #D9CDEB;background:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;color:transparent;transition:background .15s,border-color .15s}' +
      '.cfi-ck svg{width:16px;height:16px}' +
      '.cfi-ck:hover{border-color:#22C55E}' +
      '.cfi-g.ok .cfi-ck{background:#22C55E;border-color:#22C55E;color:#fff}' +
      '.cfi mark{background:#F5D0FE;color:inherit;border-radius:3px;padding:0 1px}' +
      '.cfi-vacio{text-align:center;color:#7B6F8F;padding:28px 10px;display:none}' +
      // Columna angosta (celular o pantalla mediana): la semana va arriba y el ejemplo debajo
      '.cfi.angosta .cfi-sem{grid-template-columns:1fr;gap:8px}' +
      '.cfi.angosta .cfi-rail{position:static;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}' +
      '.cfi.angosta .cfi-rail .n{font-size:24px}' +
      '.cfi.angosta .cfi-rail .t{margin:0}' +
      '.cfi.angosta .cfi-rail .pr{flex:1 1 100%;margin-top:4px}' +
      '.cfi.angosta .cfi-rail .pt{flex:1 1 100%}' +
      '.cfi.angosta .cfi-g{grid-template-columns:40px minmax(0,1fr) 30px;gap:6px 12px}' +
      '.cfi.angosta .cfi-n{grid-row:span 3;align-self:start}' +
      '.cfi.angosta .cfi-ko{grid-column:2}.cfi.angosta .cfi-ck{grid-column:3;grid-row:1}' +
      '.cfi.angosta .cfi-es{grid-column:2/4}.cfi.angosta .cfi-ej{grid-column:2/4}';
    document.head.appendChild(s);
  }

  var LUPA = '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7"/><path d="M21 21l-6-6"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"/></svg>';

  // Texto con la parte buscada resaltada (sin usar innerHTML con datos)
  function poner(nodo, base, q) {
    nodo.textContent = '';
    var i = q ? base.toLowerCase().indexOf(q.toLowerCase()) : -1;
    if (i < 0) { nodo.appendChild(document.createTextNode(base)); return; }
    nodo.appendChild(document.createTextNode(base.slice(0, i)));
    nodo.appendChild(el('mark', '', base.slice(i, i + q.length)));
    nodo.appendChild(document.createTextNode(base.slice(i + q.length)));
  }

  function montar(marca) {
    var caja = marca.parentElement;
    if (!caja || caja.__cfIndice) return;
    var datos = [], nivel = 'TOPIK I', semana = null, tema = '';
    var ps = caja.querySelectorAll('p');
    for (var i = 0; i < ps.length; i++) {
      var t = texto(ps[i]), m;
      if (!t || /^CF-INDICE/.test(t)) continue;
      if ((m = t.match(RE_NIVEL))) { nivel = m[1]; continue; }
      if ((m = t.match(RE_SEMANA))) { semana = parseInt(m[1], 10); tema = m[2]; continue; }
      if ((m = t.match(RE_GRAM))) {
        var fuertes = ps[i].querySelectorAll('strong');   // el 1.º es el número; el 2.º, la gramática dentro del ejemplo
        datos.push({ n: parseInt(m[1], 10), g: m[2], es: m[3], ejKo: m[4] || '', ejEs: m[5] || '',
          ejG: fuertes.length > 1 ? texto(fuertes[1]) : '', nivel: nivel, semana: semana, tema: tema });
      }
    }
    if (!datos.length) return;
    caja.__cfIndice = true;
    css();

    var dominadas = leer();
    function esDominada(n) { return dominadas.indexOf(n) !== -1; }

    var raiz = el('div', 'cfi');
    var bar = el('div', 'cfi-bar');
    var buscar = el('div', 'cfi-buscar');
    buscar.innerHTML = LUPA;
    var input = el('input', 'cfi-input');
    input.type = 'text'; input.setAttribute('enterkeyhint', 'search');
    input.placeholder = 'Busca: 까요, aunque, 41…';
    input.setAttribute('aria-label', 'Buscar gramática');
    var borrar = el('button', 'cfi-borrar', '×'); borrar.type = 'button'; borrar.setAttribute('aria-label', 'Borrar búsqueda');
    buscar.appendChild(input); buscar.appendChild(borrar);
    var fila = el('div', 'cfi-fila'), chips = el('div', 'cfi-chips'), cuenta = el('div', 'cfi-cuenta');
    var filtro = 'todas';
    function chip(id, nombre, num) {
      var c = el('button', 'cfi-chip' + (id === filtro ? ' on' : ''));
      c.type = 'button'; c.textContent = nombre; c.appendChild(el('b', '', String(num)));
      c.addEventListener('click', function () { filtro = id; [].forEach.call(chips.children, function (x) { x.classList.remove('on'); }); c.classList.add('on'); aplicar(); });
      chips.appendChild(c);
    }
    var n1 = datos.filter(function (d) { return d.nivel === 'TOPIK I'; }).length;
    chip('todas', 'Todas', datos.length); chip('TOPIK I', 'TOPIK I', n1); chip('TOPIK II', 'TOPIK II', datos.length - n1);
    fila.appendChild(chips); fila.appendChild(cuenta);
    bar.appendChild(buscar); bar.appendChild(fila);
    raiz.appendChild(bar);

    var bloquesNivel = [], semanas = [], nivelAct = null, semAct = null, bNivel = null, sem = null;
    datos.forEach(function (d) {
      if (d.nivel !== nivelAct) {
        nivelAct = d.nivel;
        bNivel = el('div');
        var h = el('div', 'cfi-nivel'); h.appendChild(el('b', '', d.nivel));
        h.appendChild(el('span', '', d.nivel === 'TOPIK I' ? 'Semanas 1–23 · gramáticas 1–92' : 'Semanas 26–58 · gramáticas 93–223'));
        bNivel.appendChild(h); raiz.appendChild(bNivel); bloquesNivel.push(bNivel); semAct = null;
      }
      if (d.semana !== semAct) {
        semAct = d.semana;
        var cajaSem = el('div', 'cfi-sem ' + (d.nivel === 'TOPIK I' ? 't1' : 't2'));
        var rail = el('div', 'cfi-rail');
        rail.appendChild(el('div', 's', 'SEMANA'));
        rail.appendChild(el('div', 'n', String(d.semana)));
        rail.appendChild(el('div', 't', d.tema));
        var pr = el('div', 'pr'), barra = el('i'); pr.appendChild(barra); rail.appendChild(pr);
        var pt = el('div', 'pt'); rail.appendChild(pt);
        var lista = el('div');
        cajaSem.appendChild(rail); cajaSem.appendChild(lista); bNivel.appendChild(cajaSem);
        sem = { caja: cajaSem, lista: lista, barra: barra, pt: pt, filas: [] };
        semanas.push(sem);
      }
      var g = el('div', 'cfi-g ' + (d.nivel === 'TOPIK I' ? 't1' : 't2'));
      g.appendChild(el('div', 'cfi-n', String(d.n)));
      d.ko = el('div', 'cfi-ko'); d.esEl = el('div', 'cfi-es');
      g.appendChild(d.ko); g.appendChild(d.esEl);
      var ej = el('div', 'cfi-ej');
      if (d.ejKo) {
        var k = d.ejG ? d.ejKo.indexOf(d.ejG) : -1;
        if (k >= 0) {
          ej.appendChild(document.createTextNode(d.ejKo.slice(0, k)));
          ej.appendChild(el('b', '', d.ejG));
          ej.appendChild(document.createTextNode(d.ejKo.slice(k + d.ejG.length)));
        } else ej.appendChild(document.createTextNode(d.ejKo));
        ej.appendChild(el('small', '', d.ejEs));
      }
      g.appendChild(ej);
      var ck = el('button', 'cfi-ck'); ck.type = 'button'; ck.innerHTML = CHECK;
      ck.setAttribute('aria-label', 'Marcar la gramática ' + d.n + ' como dominada');
      ck.addEventListener('click', function () {
        var i = dominadas.indexOf(d.n);
        if (i === -1) dominadas.push(d.n); else dominadas.splice(i, 1);
        guardar(dominadas); pintar(d); progreso(); contar();
      });
      g.appendChild(ck);
      sem.lista.appendChild(g);
      d.el = g; d.ck = ck; d.sem = sem;
      d.clave = norm(d.n + ' ' + d.g + ' ' + d.es + ' ' + d.ejKo + ' ' + d.ejEs + ' semana' + d.semana + ' ' + d.tema);
      sem.filas.push(d);
    });
    var vacio = el('div', 'cfi-vacio', 'No encontramos esa gramática. Prueba con otra palabra, en coreano o en español.');
    raiz.appendChild(vacio);

    function pintar(d) {
      var on = esDominada(d.n);
      d.el.classList.toggle('ok', on);
      d.ck.setAttribute('aria-pressed', on ? 'true' : 'false');
      d.ck.title = on ? 'Ya la dominas (toca para desmarcar)' : 'Marcar como dominada';
    }
    function progreso() {
      semanas.forEach(function (s) {
        var hechas = s.filas.filter(function (d) { return esDominada(d.n); }).length;
        s.barra.style.width = Math.round(100 * hechas / s.filas.length) + '%';
        s.pt.textContent = hechas + ' de ' + s.filas.length + ' dominadas';
      });
    }
    var visibles = datos.length;
    function contar() {
      cuenta.textContent = '';
      cuenta.appendChild(document.createTextNode((visibles === datos.length ? datos.length + ' gramáticas' : visibles + ' de ' + datos.length) + ' · '));
      cuenta.appendChild(el('b', '', dominadas.length + ' dominadas'));
    }

    function aplicar() {
      var crudo = input.value.trim(), q = norm(crudo), soloNum = /^\d{1,3}$/.test(q);
      borrar.style.display = crudo ? 'block' : 'none';
      visibles = 0;
      datos.forEach(function (d) {
        var ok = (filtro === 'todas' || d.nivel === filtro) &&
          (!q || (soloNum ? String(d.n).indexOf(q) === 0 : d.clave.indexOf(q) !== -1));
        d.el.style.display = ok ? '' : 'none';
        if (ok) visibles++;
        poner(d.ko, d.g, soloNum ? '' : crudo);
        poner(d.esEl, d.es, soloNum ? '' : crudo);
      });
      semanas.forEach(function (s) { s.caja.style.display = s.filas.some(function (d) { return d.el.style.display !== 'none'; }) ? '' : 'none'; });
      bloquesNivel.forEach(function (b) { b.style.display = [].some.call(b.querySelectorAll('.cfi-sem'), function (x) { return x.style.display !== 'none'; }) ? '' : 'none'; });
      vacio.style.display = visibles ? 'none' : 'block';
      contar();
    }
    var t;
    input.addEventListener('input', function () { clearTimeout(t); t = setTimeout(aplicar, 120); });
    borrar.addEventListener('click', function () { input.value = ''; aplicar(); input.focus(); });

    // Columna angosta: cambia el diseño según el ancho real de la caja (no de la pantalla)
    function medir() { raiz.classList.toggle('angosta', raiz.offsetWidth > 0 && raiz.offsetWidth < 720); }
    if (window.ResizeObserver) new ResizeObserver(medir).observe(raiz); else window.addEventListener('resize', medir);

    [].forEach.call(caja.children, function (c) { c.style.display = 'none'; });
    caja.appendChild(raiz);
    datos.forEach(pintar); progreso(); aplicar(); medir();
  }

  function buscarMarca() {
    var ps = document.querySelectorAll('p');
    for (var i = 0; i < ps.length; i++) if (/^\s*CF-INDICE/.test(ps[i].textContent || '')) montar(ps[i]);
  }
  var timer = null;
  function programar() { clearTimeout(timer); timer = setTimeout(buscarMarca, 250); }
  function iniciar() {
    buscarMarca();
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) if (ms[i].target.nodeType === 1 && !ms[i].target.closest('.cfi')) { programar(); return; }
    }).observe(document.body, { childList: true, subtree: true });
    console.log('[Coreanófilos] Índice de gramáticas cargado ✅ v1.0.0');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
