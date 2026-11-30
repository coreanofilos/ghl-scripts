/* Coreanófilos — miniaturas de las lecciones (v1.0.0)
   Reemplaza la imagen de cada material de la lista del curso por una miniatura
   dibujada con el diseño del curso, según el tipo de material (por su título).
   No toca el contenido de las lecciones. */
(function () {
  'use strict';
  if (window.__cfMiniaturas) return;
  window.__cfMiniaturas = true;

  // Orden importante: el primero que coincide gana.
  var TIPOS = [
    { re: /^Un vistazo a la lecci/i, key: 'resumen', ko: '한눈에', es: 'Resumen', bg: 'linear-gradient(135deg,#6200F3 0%,#B08AF9 60%,#FFC83D 100%)', fg: '#FFFFFF', sub: '#FFF3C4' },
    { re: /^Pr[aá]ctica de Escucha/i, key: 'escucha', ko: '듣기', es: 'Escucha', bg: 'linear-gradient(135deg,#1E1B4B 0%,#312E81 100%)', fg: '#FFFFFF', sub: '#5EEAD4', onda: true },
    { re: /^Lista de Vocabulario/i, key: 'vocabulario', ko: '단어', es: 'Vocabulario', bg: 'linear-gradient(135deg,#16A34A 0%,#4ADE80 100%)', fg: '#FFFFFF', sub: '#DCFCE7' },
    { re: /^Material de Clase/i, key: 'material', ko: '수업', es: 'Material de clase', bg: 'linear-gradient(135deg,#4500AB 0%,#6200F3 55%,#B08AF9 100%)', fg: '#FFFFFF', sub: '#E9DDFF' },
    { re: /^Lectura y Pronunciaci/i, key: 'lectura', ko: '읽기', es: 'Lectura', bg: 'linear-gradient(135deg,#0369A1 0%,#0EA5E9 100%)', fg: '#FFFFFF', sub: '#E0F2FE' },
    { re: /^(Tarea|C[aá]psula)/i, key: 'tarea', ko: '과제', es: 'Cápsula', bg: 'linear-gradient(135deg,#E11D74 0%,#FF4D8D 100%)', fg: '#FFFFFF', sub: '#FFE4EF' },
    { re: /^Repaso/i, key: 'repaso', ko: '복습', es: 'Repaso', bg: 'linear-gradient(135deg,#EA580C 0%,#F97316 100%)', fg: '#FFFFFF', sub: '#FFEDD5' },
    { re: /(Quiz|Conocimiento)/i, key: 'quiz', ko: '퀴즈', es: 'Quiz', bg: 'linear-gradient(135deg,#FFC83D 0%,#FFE08A 100%)', fg: '#2A0066', sub: '#5B3A00' }
  ];
  var OTRO = { key: 'otro', ko: '코레아노필로스', es: 'Material', bg: 'linear-gradient(135deg,#6200F3 0%,#B08AF9 100%)', fg: '#FFFFFF', sub: '#E9DDFF' };

  function css() {
    if (document.getElementById('cf-mini-css')) return;
    var s = document.createElement('style');
    s.id = 'cf-mini-css';
    s.textContent =
      '.cf-mini{position:relative;flex:0 0 auto;display:flex;flex-direction:column;justify-content:space-between;' +
      'box-sizing:border-box;width:var(--cf-mini-w,160px);aspect-ratio:16/9;padding:9px 11px;border-radius:12px;overflow:hidden;' +
      'box-shadow:0 2px 8px rgba(42,0,102,.12);font-family:"Montserrat","Noto Sans KR",system-ui,sans-serif;line-height:1.15;user-select:none}' +
      '.cf-mini::after{content:"";position:absolute;right:-18%;bottom:-38%;width:70%;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.12)}' +
      '.cf-mini-top{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:10px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}' +
      '.cf-mini-ses{padding:2px 7px;border-radius:999px;background:rgba(255,255,255,.22);white-space:nowrap}' +
      '.cf-mini-ko{position:relative;z-index:1;font-family:"Noto Sans KR",sans-serif;font-weight:700;font-size:26px;letter-spacing:-.02em}' +
      '.cf-mini-es{position:relative;z-index:1;font-size:11px;font-weight:700}' +
      '.cf-mini-onda{position:absolute;right:12px;top:50%;transform:translateY(-50%);z-index:1;display:flex;align-items:center;gap:3px;height:30px}' +
      '.cf-mini-onda i{display:block;width:3px;border-radius:2px;background:#14B8A6;animation:cfMiniOnda 1.2s ease-in-out infinite}' +
      '@keyframes cfMiniOnda{0%,100%{transform:scaleY(.45)}50%{transform:scaleY(1)}}' +
      '@media (prefers-reduced-motion:reduce){.cf-mini-onda i{animation:none}}' +
      '.cf-item[data-cf-type="resumen"] .cf-mini{--cf-mini-w:96px;padding:6px 8px}' +
      '.cf-item[data-cf-type="resumen"] .cf-mini-ko{font-size:17px}' +
      '.cf-item[data-cf-type="resumen"] .cf-mini-es,.cf-item[data-cf-type="resumen"] .cf-mini-ses{display:none}' +
      '@media (max-width:600px){.cf-mini{--cf-mini-w:112px;padding:6px 8px}.cf-mini-ko{font-size:19px}.cf-mini-es{font-size:10px}}';
    document.head.appendChild(s);
  }

  function texto(el) { return (el && (el.textContent || '')).replace(/\s+/g, ' ').trim(); }

  function tipoDe(titulo) {
    for (var i = 0; i < TIPOS.length; i++) if (TIPOS[i].re.test(titulo)) return TIPOS[i];
    return OTRO;
  }

  function sesionDe(titulo) {
    var m = titulo.match(/Sesi[oó]n\s*(\d+)/i);
    return m ? 'Sesión ' + m[1] : '';
  }

  function crear(t, titulo, ancho) {
    var d = document.createElement('div');
    d.className = 'cf-mini';
    d.setAttribute('aria-hidden', 'true');
    d.setAttribute('data-cf-mini', t.key);
    d.style.background = t.bg;
    d.style.color = t.fg;
    if (ancho) d.style.setProperty('--cf-mini-w', ancho + 'px');

    var top = document.createElement('div');
    top.className = 'cf-mini-top';
    top.style.color = t.sub;
    var ses = sesionDe(titulo);
    var s = document.createElement('span');
    if (ses) {
      s.className = 'cf-mini-ses';
      s.style.color = t.fg;
      s.textContent = ses;
    } else {
      s.textContent = 'Coreanófilos';
    }
    top.appendChild(s);
    d.appendChild(top);

    var bottom = document.createElement('div');
    var ko = document.createElement('div');
    ko.className = 'cf-mini-ko';
    ko.textContent = t.ko;
    var es = document.createElement('div');
    es.className = 'cf-mini-es';
    es.style.color = t.sub;
    es.textContent = t.es;
    bottom.appendChild(ko);
    bottom.appendChild(es);
    d.appendChild(bottom);

    if (t.onda) {
      var o = document.createElement('div');
      o.className = 'cf-mini-onda';
      [12, 22, 30, 18, 26, 14, 20].forEach(function (h, i) {
        var b = document.createElement('i');
        b.style.height = h + 'px';
        b.style.animationDelay = (i * 0.12) + 's';
        o.appendChild(b);
      });
      d.appendChild(o);
    }
    return d;
  }

  function procesar() {
    var items = document.querySelectorAll('.category-list-block, .cf-item');
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var tEl = it.querySelector('.cat-lesson-title, .cf-item-title');
      var titulo = texto(tEl);
      if (!titulo) continue;
      var firma = titulo;
      var hecho = it.querySelector(':scope .cf-mini');
      if (hecho && it.getAttribute('data-cf-mini-for') === firma) continue;
      var img = null, imgs = it.querySelectorAll('img');
      for (var k = 0; k < imgs.length; k++) {
        if (!imgs[k].closest('.cf-mini') && !(tEl && tEl.contains(imgs[k]))) { img = imgs[k]; break; }
      }
      if (!img && !hecho) continue;
      if (hecho) hecho.remove();
      var ancho = img ? Math.round(img.getBoundingClientRect().width) : 0;
      var mini = crear(tipoDe(titulo), titulo, ancho >= 60 ? ancho : 0);
      if (img) {
        img.style.display = 'none';
        img.insertAdjacentElement('beforebegin', mini);
      }
      it.setAttribute('data-cf-mini-for', firma);
    }
  }

  var pend = null;
  function programar() {
    if (pend) return;
    pend = setTimeout(function () { pend = null; try { procesar(); } catch (e) { console.warn('[Coreanófilos] miniaturas:', e); } }, 120);
  }

  function iniciar() {
    css();
    programar();
    new MutationObserver(programar).observe(document.body, { childList: true, subtree: true });
    console.log('[Coreanófilos] Miniaturas cargadas ✅ v1.0.0');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
