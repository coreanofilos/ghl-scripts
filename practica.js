/* Coreanófilos: práctica de las sesiones (GHL). v1.6.0
   Archivo en GitHub (coreanofilos/ghl-scripts), cargado por jsDelivr.
   Marca en la lección: <p style="display:none;">CF-PRACTICA {json}</p>
   Tipos: audio · video · mapa · elige · silabas · arma · suma · puntaje
   audio: un solo MP3 con todos los sonidos: {url, t:{palabra:[inicio, fin]}}. Sin audio, suena la voz del equipo.
   Celebración: un ping en cada respuesta correcta; confeti y fanfarria (los de la lectura) al tener bien todo un juego, a la primera o después de corregir los errores.
   Reproductor propio: viste también los <video controls> puestos con el editor de GHL dentro de la lección.
   En el JSON no van los signos menor que, & ni comillas curvas. */
(function () {
  if (window.__cfPractica) return;

  var META = 0.8;
  var KEY = 'cf-practica-';
  var registro = {};   // sesion -> { juegos:{id:{total,ok:[]}}, pintar:[fn] }

  /* ---------- avance guardado en este navegador ---------- */
  function ses(id) {
    if (!registro[id]) registro[id] = { juegos: {}, pintar: [], guardado: leer(id) };
    return registro[id];
  }
  function leer(id) { try { return JSON.parse(localStorage.getItem(KEY + id)) || {}; } catch (e) { return {}; } }
  function guardar(id) {
    var s = ses(id), o = {};
    for (var k in s.juegos) o[k] = s.juegos[k].ok;
    o._limpio = Object.keys(s.juegos).filter(function (j) { return s.juegos[j].limpio; });
    s.guardado = o;
    try { localStorage.setItem(KEY + id, JSON.stringify(o)); } catch (e) {}
    s.pintar.forEach(function (f) { f(); });
  }

  /* ---------- sonido: grabación si existe ("a"), si no la voz coreana del equipo ---------- */
  var voz = null;
  function buscarVoz() {
    if (!window.speechSynthesis) return;
    voz = speechSynthesis.getVoices().filter(function (v) { return /^ko/i.test(v.lang); })[0] || null;
  }
  buscarVoz();
  if (window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', buscarVoz);
  var audio = null, pista = null, corte = null;
  var espera = null;
  function sonarLuego(texto, url) { clearTimeout(espera); espera = setTimeout(function () { sonar(texto, url); }, 450); }   // primero el ping, después la palabra
  function sonar(texto, url) {
    clearTimeout(espera);
    if (!url && pista && pista.t[texto]) {
      var t = pista.t[texto];
      if (!pista.el) pista.el = new Audio(pista.url);
      var el = pista.el;
      clearInterval(corte); el.pause();
      var ir = function () {
        el.currentTime = Math.max(0, t[0] - 0.03);
        el.play().catch(function () {});
        corte = setInterval(function () { if (el.currentTime >= t[1] + 0.08) { el.pause(); clearInterval(corte); } }, 20);
      };
      if (el.readyState >= 1) ir(); else { el.addEventListener('loadedmetadata', ir, { once: true }); el.load(); }
      return true;
    }
    if (url) { if (audio) audio.pause(); audio = new Audio(url); audio.play().catch(function () {}); return true; }
    if (!window.speechSynthesis) return false;
    buscarVoz();
    if (!voz) return false;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(texto);
    u.lang = 'ko-KR'; u.voice = voz; u.rate = 0.75;
    speechSynthesis.speak(u);
    return true;
  }

  function haySonido(it) { return !!(voz || it.a || (pista && pista.t[it.s])); }

  /* ---------- celebración ---------- */
  var ac = null;
  function notas(lista) {   // [frecuencia, inicio, duración]
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      var t0 = ac.currentTime + 0.03;
      lista.forEach(function (n) {
        [[1, 0.3], [2, 0.08]].forEach(function (h) {
          var o = ac.createOscillator(), g = ac.createGain(), t = t0 + n[1];
          o.type = 'sine'; o.frequency.value = n[0] * h[0];
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(h[1], t + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, t + n[2]);
          o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + n[2] + 0.05);
        });
      });
    } catch (e) {}
  }
  function ping() { notas([[880, 0, 0.16], [1318.5, 0.09, 0.45]]); }
  var FIESTA = ['https://files.leadconnectorhq.com/file/6b21be1208b5b4cd19ae32c3/confetti-burst.wav',
                'https://files.leadconnectorhq.com/file/6b21be1739cad0b849b7c9aa/fanfare-for-winner.mp3'];
  var sonidos = null;
  function fanfarria() {
    var respaldo = false;
    function sinArchivo() {
      if (respaldo) return;
      respaldo = true;
      notas([[523.25, 0, 0.25], [523.25, 0.16, 0.2], [523.25, 0.3, 0.2], [659.25, 0.44, 0.45], [783.99, 0.44, 0.45], [587.33, 0.8, 0.3], [783.99, 1.02, 1.4], [1046.5, 1.02, 1.4], [1318.5, 1.02, 1.4]]);
    }
    sonidos = sonidos || FIESTA.map(function (u) { return new Audio(u); });
    sonidos.forEach(function (a) {
      try { a.currentTime = 0; var p = a.play(); if (p && p.catch) p.catch(sinArchivo); } catch (e) { sinArchivo(); }
    });
  }
  var COLORES = ['#7b28cd', '#ae8ce8', '#ffb3d1', '#ffd166', '#7fd3ff', '#9be7b0'], lienzo = null, papeles = [], cuadroAnim = 0;
  function confeti() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    if (!lienzo) {
      lienzo = document.createElement('canvas');
      lienzo.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000';
    }
    document.body.appendChild(lienzo);
    lienzo.width = innerWidth; lienzo.height = innerHeight;
    var W = lienzo.width, H = lienzo.height, cx = lienzo.getContext('2d');
    for (var i = 0; i < 180; i++) {
      var izq = i % 2 === 0;
      papeles.push({ x: izq ? -10 : W + 10, y: H * 0.75, vx: (izq ? 1 : -1) * (5 + Math.random() * 9), vy: -(10 + Math.random() * 12),
        r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.35, w: 6 + Math.random() * 7, h: 4 + Math.random() * 5, c: COLORES[i % COLORES.length], n: 0 });
    }
    function cuadro() {
      cx.clearRect(0, 0, lienzo.width, lienzo.height);
      papeles = papeles.filter(function (b) { return b.y < lienzo.height + 40 && b.n < 400; });
      papeles.forEach(function (b) {
        b.n++; b.vy += 0.32; b.vx *= 0.985; b.x += b.vx; b.y += b.vy; b.r += b.vr;
        cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.fillStyle = b.c;
        cx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h * Math.abs(Math.cos(b.r * 2))); cx.restore();
      });
      if (papeles.length) cuadroAnim = requestAnimationFrame(cuadro);
      else { cuadroAnim = 0; lienzo.remove(); }
    }
    if (!cuadroAnim) cuadroAnim = requestAnimationFrame(cuadro);
  }
  function fiesta() { confeti(); fanfarria(); }
  function perfecta(s) { var k = Object.keys(s.juegos); return k.length > 0 && k.every(function (j) { return s.juegos[j].limpio; }); }
  window.__cfPractica = { ping: ping, fiesta: fiesta };

  /* ---------- dibujos para aprender palabras sin pasar por el español ---------- */
  var DIBUJOS = {
    nino: ['Niño y niña', '<path d="M8 104c0-20 12-28 27-28s27 8 27 28z" fill="#6200F3"/><path d="M58 104c0-20 12-28 27-28s27 8 27 28z" fill="#f2b84b"/><path d="M61 62c0-32 48-32 48 0v14H61z" fill="#4a2f22"/><circle cx="35" cy="54" r="21" fill="#e9b48c"/><circle cx="85" cy="54" r="21" fill="#f3c9a5"/><path d="M14 52c0-28 42-28 42 0-9-1-15-5-19-11-5 7-13 10-23 11z" fill="#2f2320"/><path d="M64 52c0-27 42-27 42 0-10-2-26-5-28-12-2 6-7 10-14 12z" fill="#4a2f22"/><g fill="#333"><circle cx="28" cy="56" r="2.6"/><circle cx="42" cy="56" r="2.6"/><circle cx="78" cy="56" r="2.6"/><circle cx="92" cy="56" r="2.6"/></g><path d="M29 64q6 6 12 0M79 64q6 6 12 0" fill="none" stroke="#8a4b2e" stroke-width="2.6"/>'],
    pepino: ['Pepino', '<g transform="rotate(-32 60 60)"><rect x="6" y="40" width="92" height="34" rx="17" fill="#3f8f45"/><path d="M20 50h58M24 63h50" stroke="#6fbd6a" stroke-width="4" fill="none"/><path d="M8 54L0 48" stroke="#2f6d35" stroke-width="6"/></g><circle cx="86" cy="84" r="24" fill="#3f8f45"/><circle cx="86" cy="84" r="19" fill="#d9efb8"/><g fill="#9cc979"><ellipse cx="86" cy="73" rx="2.4" ry="4.4"/><ellipse cx="86" cy="95" rx="2.4" ry="4.4"/><ellipse cx="75" cy="84" rx="4.4" ry="2.4"/><ellipse cx="97" cy="84" rx="4.4" ry="2.4"/></g>'],
    leche: ['Leche', '<path d="M18 44l12-22h32l12 22v62H18z" fill="#fff" stroke="#5b8fd6" stroke-width="4"/><path d="M18 44h56M30 22v-9h32v9" fill="none" stroke="#5b8fd6" stroke-width="4"/><rect x="20" y="66" width="52" height="24" fill="#5b8fd6"/><path d="M46 51c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13z" fill="#5b8fd6"/><path d="M82 62h28l-4 44H86z" fill="#e9f1fb" stroke="#9bb8de" stroke-width="3"/><path d="M84 74h24l-3 30H87z" fill="#fff"/>'],
    zorro: ['Zorro', '<path d="M16 14l28 20H20zM104 14L76 34h24z" fill="#e4762d"/><path d="M22 20l14 12H24zM98 20L84 32h12z" fill="#4a2f22"/><path d="M14 40c14-14 78-14 92 0 4 28-22 50-46 66C36 90 10 68 14 40z" fill="#e4762d"/><path d="M14 52c14 2 30 12 46 36 16-24 32-34 46-36-1 24-24 40-46 54C38 92 15 76 14 52z" fill="#fbe3cf"/><circle cx="40" cy="54" r="4.6" fill="#333"/><circle cx="80" cy="54" r="4.6" fill="#333"/><path d="M50 90c0-8 20-8 20 0 0 7-6 12-10 14-4-2-10-7-10-14z" fill="#333"/>']
  };
  function dibujo(id) {
    var d = mk('span', 'dib');
    d.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true">' + DIBUJOS[id][1] + '</svg>';
    return d;
  }

  /* ---------- utilidades ---------- */
  function mk(tag, cls, kids) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    [].concat(kids == null ? [] : kids).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function boton(cls, kids, fn) {
    var b = mk('button', cls, kids);
    b.type = 'button';
    b.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); fn(b); });
    return b;
  }
  function mezclar(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function altavoz() {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 8.8a4.5 4.5 0 0 1 0 6.4M18 6.3a8 8 0 0 1 0 11.4');
    s.appendChild(p);
    return s;
  }

  /* ---------- reproductor de video ----------
     Los controles van debajo de la imagen, en la misma tarjeta de los juegos, y nunca la tapan. */
  var ICONOS = {
    play: '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>',
    pausa: '<path d="M8 5v14M16 5v14" stroke-width="3.4"/>',
    otra: '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M7.2 2.8v4h4"/>',
    voz: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 8.8a4.5 4.5 0 0 1 0 6.4M18 6.3a8 8 0 0 1 0 11.4"/>',
    mudo: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>',
    grande: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    chico: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'
  };
  function icono(b, n) { b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONOS[n] + '</svg>'; }
  function reloj2(s) { s = Math.floor(s || 0); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  var videos = [];
  function reproductor(v, hueco) {
    v.controls = false; v.removeAttribute('controls'); v.setAttribute('playsinline', '');
    if (v.preload === 'none') v.preload = 'metadata';
    videos.push(v);
    function alternar() { if (v.paused || v.ended) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }
    var tapa = boton('tapa', null, alternar), circulo = mk('span', 'circulo');
    icono(circulo, 'play'); tapa.appendChild(circulo); tapa.setAttribute('aria-label', 'Ver el video');
    var pantalla = mk('div', 'pantalla', [hueco, tapa]);
    pantalla.addEventListener('click', alternar);
    var bPlay = boton('ctl play', null, alternar);
    var bAtras = boton('ctl atras', '−10 s', function () { v.currentTime = Math.max(0, v.currentTime - 10); });
    bAtras.setAttribute('aria-label', 'Volver 10 segundos');
    var linea = mk('input', 'linea'); linea.type = 'range'; linea.min = 0; linea.max = 1000; linea.step = 1; linea.value = 0;
    linea.setAttribute('aria-label', 'Avance del video');
    var tiempo = mk('span', 'tiempo', '0:00');
    var VEL = [1, 1.25, 1.5, 0.75], bVel = boton('ctl vel', '1×', function () {
      var k = VEL[(VEL.indexOf(v.playbackRate) + 1) % VEL.length];
      v.playbackRate = k; bVel.textContent = String(k).replace('.', ',') + '×'; bVel.setAttribute('aria-label', 'Velocidad ' + bVel.textContent);
    });
    bVel.setAttribute('aria-label', 'Velocidad 1×');
    var bVoz = boton('ctl voz', null, function () { v.muted = !v.muted; });
    var tarjeta = mk('div', 'repro');
    var bFull = boton('ctl', null, function () {
      var d = document, abierto = d.fullscreenElement || d.webkitFullscreenElement;
      if (abierto) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
      var f = tarjeta.requestFullscreen || tarjeta.webkitRequestFullscreen;
      if (f) { var p = f.call(tarjeta); if (p && p.catch) p.catch(function () {}); } else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    });
    tarjeta.appendChild(pantalla);
    tarjeta.appendChild(mk('div', 'mandos', [bPlay, bAtras, linea, tiempo, bVel, bVoz, bFull]));
    var moviendo = false;
    function pintar() {
      var d = isFinite(v.duration) ? v.duration : 0;
      if (!moviendo) linea.value = d ? Math.round(1000 * v.currentTime / d) : 0;
      linea.style.setProperty('--p', linea.value / 10 + '%');
      var t = reloj2(moviendo ? d * linea.value / 1000 : v.currentTime) + (d ? ' / ' + reloj2(d) : '');
      tiempo.textContent = t; linea.setAttribute('aria-valuetext', t);
    }
    function estado() {
      var va = !v.paused && !v.ended;
      icono(bPlay, va ? 'pausa' : 'play'); bPlay.setAttribute('aria-label', va ? 'Pausar' : 'Ver el video');
      if (va) tapa.hidden = true;
    }
    function sonido() { icono(bVoz, v.muted ? 'mudo' : 'voz'); bVoz.setAttribute('aria-label', v.muted ? 'Activar el sonido' : 'Quitar el sonido'); }
    function pantallaGrande() {
      var g = !!(document.fullscreenElement || document.webkitFullscreenElement);
      icono(bFull, g ? 'chico' : 'grande'); bFull.setAttribute('aria-label', g ? 'Salir de pantalla completa' : 'Pantalla completa');
    }
    linea.addEventListener('input', function () { moviendo = true; if (isFinite(v.duration)) v.currentTime = v.duration * linea.value / 1000; pintar(); });
    linea.addEventListener('change', function () { moviendo = false; pintar(); });
    v.addEventListener('timeupdate', pintar); v.addEventListener('loadedmetadata', pintar); v.addEventListener('durationchange', pintar);
    v.addEventListener('play', function () { videos.forEach(function (o) { if (o !== v) o.pause(); }); estado(); });
    v.addEventListener('pause', estado);
    v.addEventListener('ended', function () { estado(); icono(circulo, 'otra'); tapa.setAttribute('aria-label', 'Ver otra vez'); tapa.hidden = false; });
    v.addEventListener('volumechange', sonido);
    document.addEventListener('fullscreenchange', pantallaGrande); document.addEventListener('webkitfullscreenchange', pantallaGrande);
    pintar(); estado(); sonido(); pantallaGrande();
    return tarjeta;
  }
  // Videos puestos con el editor de GHL: se cambian solo si están dentro de una lección con CF-PRACTICA
  function vestirVideos() {
    var ps = [].filter.call(document.querySelectorAll('p'), function (p) { return p.__cf; });
    if (!ps.length) return;
    var raiz = ps[0].parentElement, ultimo = ps[ps.length - 1];
    while (raiz.parentElement && (!raiz.contains(ultimo) || raiz === ps[0].parentElement)) raiz = raiz.parentElement;
    [].forEach.call(raiz.querySelectorAll('video'), function (v) {
      if (v.__cf || !v.controls) return;
      v.__cf = true;
      var c = v, h = document.createElement('div');
      while (c.parentElement !== raiz && !c.parentElement.textContent.trim() && c.parentElement.querySelectorAll('video,img,iframe').length === 1) c = c.parentElement;
      c.parentElement.insertBefore(h, c);
      if (c !== v) c.style.display = 'none';
      h.style.cssText = 'display:block;width:100%;margin:22px 0 36px';
      var sr = h.attachShadow({ mode: 'open' }), st = document.createElement('style');
      st.textContent = CSS; sr.appendChild(st);
      v.removeAttribute('width'); v.removeAttribute('height');
      v.style.cssText = 'display:block!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;margin:0!important;border:0!important;border-radius:0!important;object-fit:contain;background:transparent';
      h.appendChild(v);
      sr.appendChild(mk('div', 'caja', reproductor(v, document.createElement('slot'))));
    });
  }

  var CSS = [
    ':host{all:initial;display:block}',
    '*{box-sizing:border-box;min-width:0}',
    '.caja{font:500 17px/1.55 Montserrat,"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:#333;margin:0}',
    'button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    'button:focus-visible{outline:3px solid #6200F3;outline-offset:3px}',
    'p{margin:0}',
    '.ko{font-family:"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",Montserrat,sans-serif}',
    'svg{width:1.35em;height:1.35em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}',
    '.juego{background:#F3EDFF;border-radius:28px;padding:26px 28px 28px}',
    '.arriba{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}',
    '.puntos{display:flex;gap:7px}.puntos i{width:11px;height:11px;border-radius:50%;background:#fff;border:2px solid #b9a6df}',
    '.puntos i.ya{background:#6200F3;border-color:#6200F3}.puntos i.casi{background:#f2b84b;border-color:#f2b84b}.puntos i.va{border-color:#6200F3;box-shadow:0 0 0 3px #dccbff}',
    '.preg{font-size:19px;font-weight:700;line-height:1.4;margin:0}',
    '.escena{min-height:190px;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 0}',
    '.grande{font-size:84px;line-height:1.15;font-weight:800}',
    '.cuadros{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}',
    '.cuadro{width:88px;height:88px;display:grid;place-items:center;font-size:56px;line-height:1;font-weight:800;color:#6200F3;background:#fff;border:3px solid #6200F3;border-radius:18px;animation:entra .3s both}',
    '@keyframes entra{from{transform:scale(.8);opacity:0}}',
    '.oir{width:112px;height:112px;border:0;border-radius:50%;background:#6200F3;color:#fff;display:grid;place-items:center;font-size:36px;transition:transform .15s}.oir:hover{transform:scale(1.05)}',
    '.opc{display:flex;gap:12px;flex-wrap:wrap}',
    '.op{flex:1 1 90px;min-height:58px;padding:12px 18px;border:2px solid #cfc6e2;border-radius:36px;background:#fff;font-size:18px;font-weight:700;line-height:1.35;text-align:center;transition:border-color .15s}',
    '.ayuda{text-align:center;margin:-8px 0 18px}.trad{border:0;background:none;padding:10px 14px;min-height:44px;font-size:15px;font-weight:600;color:#6200F3;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1.5px}.trad[aria-expanded=true]{text-decoration:none;color:#333;font-weight:700}',
    '.op.ko{font-size:34px;line-height:1.1}',
    '.opc.largas{flex-direction:column}.opc.largas .op{flex:none;text-align:left;padding:14px 24px;font-size:17px;font-weight:600;border-radius:28px}',
    '.op.foto{flex:1 1 130px;border-radius:26px;padding:14px;display:grid;place-items:center}.dib{display:block}.dib svg{display:block;width:112px;height:112px;stroke-width:0}.op.foto.no{opacity:.45}',
    '.vid{display:block;width:100%;height:100%;object-fit:contain}.pronto{background:#F3EDFF;border-radius:28px;padding:34px 30px;text-align:center}.pronto b{display:block;font-size:23px;font-weight:800;color:#6200F3}',
    '.repro{background:#F3EDFF;border-radius:28px;overflow:hidden}[hidden]{display:none!important}',
    '.pantalla{position:relative;aspect-ratio:16/9;cursor:pointer;background:#e6d8ff}',
    '.tapa{position:absolute;inset:0;width:100%;height:100%;padding:0;border:0;background:none;display:grid;place-items:center}.tapa:focus-visible{outline-offset:-6px}',
    '.circulo{width:96px;height:96px;border-radius:50%;background:#6200F3;color:#fff;display:grid;place-items:center;font-size:34px;transition:transform .15s}.tapa:hover .circulo{transform:scale(1.06)}',
    '.mandos{display:flex;align-items:center;gap:10px;padding:14px 20px 14px 16px}',
    '.ctl{flex:none;min-width:44px;height:44px;padding:0 10px;border:0;border-radius:22px;background:none;color:#333;font-size:16px;font-weight:700;display:grid;place-items:center;white-space:nowrap}.ctl:hover{background:#e2d3ff}.ctl svg{width:23px;height:23px}',
    '.ctl.play{width:48px;height:48px;padding:0;border-radius:50%;background:#6200F3;color:#fff}.ctl.play:hover{background:#4e00c4}.ctl.vel{min-width:58px}',
    '.tiempo{flex:none;font-size:15px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.linea{--p:0%;flex:1 1 120px;height:28px;margin:0 6px;background:none;-webkit-appearance:none;appearance:none;cursor:pointer}.linea:focus-visible{outline:3px solid #6200F3;outline-offset:2px;border-radius:8px}',
    '.linea::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:linear-gradient(to right,#6200F3 var(--p),#d3bffa var(--p))}.linea::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;margin-top:-6px;border-radius:50%;background:#6200F3;border:3px solid #fff}',
    '.linea::-moz-range-track{height:8px;border-radius:4px;background:#d3bffa}.linea::-moz-range-progress{height:8px;border-radius:4px;background:#6200F3}.linea::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#6200F3;border:3px solid #fff}',
    '.repro:fullscreen{border-radius:0;display:flex;flex-direction:column;width:100%;height:100%}.repro:fullscreen .pantalla{flex:1;min-height:0;aspect-ratio:auto;background:#17102a}',
    '.repro:-webkit-full-screen{border-radius:0;display:flex;flex-direction:column;width:100%;height:100%}.repro:-webkit-full-screen .pantalla{flex:1;min-height:0;aspect-ratio:auto;background:#17102a}',
    '@media(max-width:560px){.repro{border-radius:24px}.circulo{width:72px;height:72px;font-size:27px}.mandos{flex-wrap:wrap;gap:4px 0;padding:8px 10px 12px}.linea{order:-1;flex:1 1 100%;margin:0 2px}.tiempo{margin:0 auto 0 4px;font-size:14px}.ctl{min-width:42px;padding:0 5px;font-size:15px}.ctl.atras{margin-left:4px}.ctl.vel{min-width:42px}.ctl.voz{display:none}}',
    '.op:hover:not(:disabled){border-color:#6200F3}.op:disabled{cursor:default}',
    '.op.si{border-color:#1f8a5b;background:#e6f5ee;color:#145c3d}.op.no{border-color:#d9a3a0;background:#fdeeed;color:#8f2f2a;text-decoration:line-through;text-decoration-thickness:2px}',
    '.pie{min-height:62px;display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:16px;flex-wrap:wrap}',
    '.dice{flex:1 1 240px;font-size:16px;font-weight:600;line-height:1.5}.dice.si{color:#145c3d}.dice.no{color:#8f2f2a}',
    '.seguir{border:0;border-radius:36px;background:#6200F3;color:#fff;font-weight:700;padding:14px 30px;min-height:50px}.seguir:hover{background:#4e00c4}',
    '.otra{border:2px solid #6200F3;border-radius:36px;background:#fff;color:#6200F3;font-weight:700;padding:12px 26px;min-height:50px}',
    '.fin{text-align:center;padding:26px 0 6px}.fin .n{font-size:46px;line-height:1.1;font-weight:900;color:#6200F3}.fin p{margin:8px 0 18px}.fin p.otravez{font-size:21px;line-height:1.45;font-weight:700;max-width:24em;margin:12px auto 22px;text-wrap:balance}',
    '.fin .bts{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}',
    /* arma la sílaba */
    '.mesa{display:flex;align-items:center;justify-content:center;gap:38px;flex-wrap:wrap}',
    '.pieza{text-align:center}.pieza b{display:grid;place-items:center;width:96px;height:96px;border-radius:24px;background:#6200F3;color:#fff;font-size:60px;line-height:1}.pieza small,.lienzo small{display:block;margin-top:8px;font-size:14px;font-weight:600}',
    '.marco{position:relative;width:176px;height:176px;border:3px solid #6200F3;border-radius:28px;background:#fff}',
    '.marco .cir{position:absolute;left:14px;top:14px;width:88px;height:88px;border:9px solid #b9b3c6;border-radius:50%}',
    '.marco .hueco{position:absolute;border:2.5px dashed #8f6ad6;border-radius:14px;background:#faf7ff;padding:0;transition:background .15s}.marco .hueco:hover{background:#e6d8ff}',
    '.marco .der{left:112px;top:12px;width:48px;height:92px}.marco .aba{left:12px;top:112px;width:92px;height:48px}',
    '.marco .hueco.no{border-color:#c4534d;background:#fdeeed}',
    '.marco .lista{position:absolute;inset:0;display:grid;place-items:center;font-size:128px;line-height:1;font-weight:700;color:#6200F3;animation:entra .3s both}',
    /* suma */
    '.cuenta{display:flex;align-items:center;justify-content:center;gap:12px;font-size:32px;font-weight:700}',
    '.cuenta .lug{width:82px;height:82px;border:2.5px dashed #8f6ad6;border-radius:20px;background:#faf7ff;display:grid;place-items:center;font-size:50px;line-height:1;padding:0}',
    '.cuenta .lug.lleno{border-style:solid;border-color:#6200F3;background:#fff;color:#6200F3}',
    '.cuenta .res{width:98px;height:98px;border-radius:24px;background:#6200F3;color:#fff;display:grid;place-items:center;font-size:62px;line-height:1}',
    /* mapa */
    '.mapa{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}',
    '.voc{display:flex;align-items:center;gap:14px;text-align:left;border:0;border-radius:22px;background:#F3EDFF;padding:10px 16px 10px 10px;font-size:15px;font-weight:600;line-height:1.35}',
    '.voc:hover{background:#e6d8ff}.voc b{flex:none;width:62px;height:62px;border-radius:16px;background:#fff;color:#6200F3;display:grid;place-items:center;font-size:38px;line-height:1;font-weight:800}',
    '.voc.suena b{background:#6200F3;color:#fff}.voc span{flex:1}',
    '.aviso{margin-top:12px;font-size:15px}',
    /* puntaje */
    '.total{background:#6200F3;color:#fff;border-radius:28px;padding:28px 32px}.total .t{font-size:23px;font-weight:800;line-height:1.3}.total .s{margin-top:6px;font-weight:500}',
    '.barra{position:relative;height:18px;border-radius:9px;background:#8a49f7;margin:22px 0 34px}.barra i{display:block;height:100%;border-radius:9px;background:#fff;transition:width .4s}',
    '.barra em{position:absolute;left:80%;top:-5px;width:3px;height:28px;background:#fff;border-radius:2px}.barra span{position:absolute;left:80%;top:27px;transform:translateX(-50%);font-size:14px;font-weight:600;white-space:nowrap}',
    '.total .otra{border-color:#fff;background:transparent;color:#fff;margin-top:4px}',
    '@media(max-width:560px){.cinco{gap:8px}.cinco .op{flex:1 1 0;padding:10px 0}.op.foto{flex:1 1 40%}.dib svg{width:92px;height:92px}.seis{display:grid;grid-template-columns:repeat(3,1fr)}.juego{padding:20px 16px 22px;border-radius:24px}.grande{font-size:64px}.cuadro{width:58px;height:58px;font-size:36px;border-radius:14px}.cuadros{gap:6px}.mapa{grid-template-columns:1fr 1fr;gap:8px}.voc{flex-direction:column;align-items:flex-start;gap:8px;padding:10px}.voc svg{display:none}.mesa{gap:22px}.op{flex-basis:72px;padding:10px 12px}.cuenta{gap:8px}.cuenta .lug{width:64px;height:64px;font-size:38px}.cuenta .res{width:76px;height:76px;font-size:48px}.total{padding:24px 20px}}',
    '@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}'
  ].join('\n');

  /* ---------- corredor: una pregunta a la vez ----------
     Cuenta lo que se acierta a la primera; al final se repiten solo las falladas. */
  function correr(caja, d, dibujar) {
    var s = ses(d.sesion), n = d.items.length;
    var g = s.juegos[d.id] = { total: n, ok: (s.guardado[d.id] || []).slice(0, n) };
    while (g.ok.length < n) g.ok.push(0);
    g.limpio = (s.guardado._limpio || []).indexOf(d.id) > -1;   // hizo una vuelta completa sin ningún error
    var cola, pos, fallos, corrigio = !g.limpio;   // corrigio: las tiene todas porque repitió las que falló

    function todos() { return d.items.map(function (_, i) { return i; }); }
    function empezar(lista) { cola = lista; pos = 0; fallos = 0; mostrar(); }
    function bien() { return g.ok.filter(Boolean).length; }

    function mostrar(foco) {
      caja.textContent = '';
      if (pos >= cola.length) { celebrar(); return final(foco); }
      var idx = cola[pos], it = d.items[idx], fallo = false, listo = false;
      var puntos = mk('div', 'puntos', cola.map(function (q, k) {
        return mk('i', k < pos ? (g.ok[q] ? 'ya' : 'casi') : (k === pos ? 'va' : ''));
      }));
      puntos.setAttribute('role', 'img');
      puntos.setAttribute('aria-label', 'Pregunta ' + (pos + 1) + ' de ' + cola.length);
      var preg = mk('p', 'preg', it.p || d.p);
      caja.appendChild(mk('div', 'arriba', [preg, puntos]));
      var dice = mk('p', 'dice');
      dice.setAttribute('aria-live', 'polite');
      var pie = mk('div', 'pie', [dice]);
      // Salida para quien se traba: la traducción solo aparece si la persona la pide
      var ayuda = null, tr = it.t || it.es;
      if (tr) {
        var bt = boton('trad', 'Ver en español', function () {
          var ver = bt.getAttribute('aria-expanded') !== 'true';
          bt.setAttribute('aria-expanded', ver ? 'true' : 'false');
          bt.textContent = ver ? tr : 'Ver en español';
        });
        bt.setAttribute('aria-expanded', 'false');
        ayuda = mk('div', 'ayuda', bt);
      }
      dibujar(it, {
        poner: function (el) { caja.appendChild(el); },
        mal: function (t) { fallo = true; dice.className = 'dice no'; dice.textContent = t || 'Casi. Inténtalo otra vez.'; },
        ok: function (t) {
          if (listo) return;
          listo = true;
          ping();
          g.ok[idx] = fallo ? 0 : 1;
          if (fallo) fallos++;
          guardar(d.sesion);
          puntos.children[pos].className = fallo ? 'casi' : 'ya';
          dice.className = 'dice si';
          dice.textContent = t || '¡Correcto!';
          var b = boton('seguir', pos + 1 < cola.length ? 'Seguir' : 'Ver resultado', function () { pos++; mostrar(true); });
          pie.appendChild(b);
          b.focus({ preventScroll: true });
        }
      });
      if (ayuda) { var esc0 = caja.querySelector('.escena'); esc0 ? esc0.insertAdjacentElement('afterend', ayuda) : caja.appendChild(ayuda); }
      caja.appendChild(pie);
      if (foco) { var f = caja.querySelector('.oir,.op,.hueco'); if (f) f.focus({ preventScroll: true }); }
    }

    function celebrar() {
      corrigio = !(cola.length === n && !fallos);
      if (cola.length === n && !fallos) { g.limpio = true; guardar(d.sesion); }
      if (bien() === n) fiesta();
    }
    function final(foco) {
      var b = bien(), faltan = todos().filter(function (i) { return !g.ok[i]; });
      var bts = mk('div', 'bts');
      if (faltan.length) bts.appendChild(boton('seguir', faltan.length === 1 ? 'Repetir la que fallaste' : 'Repetir las ' + faltan.length + ' que fallaste', function () { empezar(faltan); }));
      bts.appendChild(boton('otra', 'Jugar otra vez', function () { empezar(orden()); }));
      caja.appendChild(mk('div', 'fin', [
        mk('div', 'n', b + ' de ' + n),
        mk('p', !faltan.length && corrigio ? 'otravez' : '', faltan.length ? 'Las que fallaste son las que más te conviene repetir.' : corrigio ? 'Te equivocaste, lo intentaste otra vez y lo lograste. Así se aprende.' : 'Las tienes todas. ¡Lo lograste!'),
        bts
      ]));
      if (foco) bts.firstChild.focus({ preventScroll: true });
    }
    function orden() { return d.fijo ? todos() : mezclar(todos()); }
    s.reiniciar = s.reiniciar || [];
    s.reiniciar.push(function () { g.ok = g.ok.map(function () { return 0; }); g.limpio = false; empezar(orden()); });
    if (bien() === n) { cola = []; pos = 0; caja.textContent = ''; final(); } else empezar(orden());
  }

  /* ---------- tipos ---------- */
  var TIPOS = {
    audio: function (caja, d) { if (d.url && d.t) pista = { url: d.url, t: d.t }; },
    video: function (caja, d) {
      if (!d.url) { caja.appendChild(mk('div', 'pronto', [mk('b', '', 'Video ' + d.n), mk('p', '', 'Este video llega pronto.')])); return; }
      var v = mk('video', 'vid');
      v.preload = 'metadata'; v.setAttribute('aria-label', d.titulo || 'Video ' + d.n);
      if (d.portada) v.poster = d.portada;
      v.src = d.url + (d.portada ? '' : '#t=0.1');
      caja.appendChild(reproductor(v, v));
    },
    // {p, g:texto grande, s:sonido que se oye antes, d:sonido después, o:[opciones], c:indice, e:explicación, x:pista}
    elige: function (caja, d) {
      caja.className += ' juego';
      correr(caja, d, function (it, r) {
        if (it.s) {
          var oir = boton('oir', altavoz(), function () { if (!sonar(it.s, it.a)) pistaTexto(); });
          oir.setAttribute('aria-label', 'Escuchar');
          var esc = mk('div', 'escena', oir);
          var pistaTexto = function () { if (!esc.querySelector('p')) esc.appendChild(mk('p', 'preg', 'Pista: ' + it.x)); };
          if (!haySonido(it)) setTimeout(function () { if (!haySonido(it)) pistaTexto(); }, 900);
          r.poner(esc);
        } else if (it.g) r.poner(mk('div', 'escena', mk('div', 'grande ko', it.g)));
        else r.poner(mk('div', '', mk('p', 'aviso', '')));
        var bs = [];
        var ops = mk('div', 'opc' + (d.largas ? ' largas' : ''));
        mezclar(it.o.map(function (t, i) { return [t, i]; })).forEach(function (o) {
          var foto = o[0].indexOf('img:') === 0 && o[0].slice(4);
          var b = boton('op' + (foto ? ' foto' : '') + (/^[\u3131-\u318E\uAC00-\uD7A3]+$/.test(o[0]) ? ' ko' : ''), foto ? dibujo(foto) : o[0], function () {
            if (o[1] === it.c) {
              b.classList.add('si'); bs.forEach(function (x) { x.disabled = true; });
              if (it.d) sonarLuego(it.d, it.a);
              r.ok(it.e);
            } else { b.classList.add('no'); b.disabled = true; r.mal(it.x ? 'Casi. Pista: ' + it.x : ''); if (it.s) sonar(it.s, it.a); }
          });
          if (foto) b.setAttribute('aria-label', DIBUJOS[foto][0]);
          bs.push(b); ops.appendChild(b);
        });
        r.poner(ops);
      });
    },
    // {w:palabra, es:significado}
    silabas: function (caja, d) {
      caja.className += ' juego';
      correr(caja, d, function (it, r) {
        var esc = mk('div', 'escena', mk('div', 'grande ko', it.w));
        r.poner(esc);
        var ops = mk('div', 'opc cinco'), bs = [], n = it.w.length;
        [1, 2, 3, 4, 5].forEach(function (k) {
          var b = boton('op', String(k), function () {
            if (k === n) {
              b.classList.add('si'); bs.forEach(function (x) { x.disabled = true; });
              esc.textContent = '';
              esc.appendChild(mk('div', 'cuadros', it.w.split('').map(function (c, i) { var q = mk('div', 'cuadro ko', c); q.style.animationDelay = i * 0.12 + 's'; return q; })));
              sonarLuego(it.w, it.a);
              r.ok(n + ' cuadros, ' + n + ' sílabas.');
            } else { b.classList.add('no'); b.disabled = true; r.mal('Casi. Cuenta los cuadros, no las líneas de cada letra.'); }
          });
          bs.push(b); ops.appendChild(b);
        });
        r.poner(ops);
      });
    },
    // {v:vocal, l:'d' derecha | 'a' abajo, r:silaba}
    arma: function (caja, d) {
      caja.className += ' juego';
      correr(caja, d, function (it, r) {
        var marco = mk('div', 'marco', mk('div', 'cir'));
        function hueco(cls, lado, nombre) {
          var h = boton('hueco ' + cls, null, function () {
            if (lado === it.l) {
              marco.textContent = '';
              marco.appendChild(mk('div', 'lista ko', it.r));
              sonarLuego(it.r, it.a);
              r.ok(it.l === 'd' ? 'Correcto: tiene la línea parada, así que va a la derecha.' : 'Correcto: tiene la línea acostada, así que va debajo.');
            } else { h.classList.add('no'); r.mal(it.l === 'd' ? 'Casi. Esta vocal tiene la línea parada.' : 'Casi. Esta vocal tiene la línea acostada.'); }
          });
          h.setAttribute('aria-label', nombre);
          return h;
        }
        marco.appendChild(hueco('der', 'd', 'Poner la vocal a la derecha'));
        marco.appendChild(hueco('aba', 'a', 'Poner la vocal debajo'));
        r.poner(mk('div', 'escena', mk('div', 'mesa', [
          mk('div', 'pieza', [mk('b', 'ko', it.v), mk('small', '', 'La vocal')]),
          mk('div', 'lienzo', marco)
        ])));
      });
    },
    // {r:resultado, a:[primera,segunda], x:pista} + banco
    suma: function (caja, d) {
      caja.className += ' juego';
      correr(caja, d, function (it, r) {
        var sel = [], cerrado = false;
        var l1 = boton('lug ko', null, function () { quitar(0); }), l2 = boton('lug ko', null, function () { quitar(1); });
        l1.setAttribute('aria-label', 'Primera vocal'); l2.setAttribute('aria-label', 'Segunda vocal');
        function pintar() { [l1, l2].forEach(function (l, i) { l.textContent = sel[i] || ''; l.classList.toggle('lleno', !!sel[i]); }); }
        function quitar(i) { if (!cerrado && sel[i]) { sel.splice(i, 1); pintar(); } }
        r.poner(mk('div', 'escena', mk('div', 'cuenta', [l1, mk('span', '', '+'), l2, mk('span', '', '='), mk('div', 'res ko', it.r)])));
        var bs = [];
        r.poner(mk('div', 'opc seis', d.banco.map(function (v) {
          var b = boton('op ko', v, function () {
            if (cerrado || sel.length > 1) return;
            sel.push(v); pintar();
            if (sel.length < 2) return;
            if (sel.join('') === it.v.join('')) {
              cerrado = true; bs.forEach(function (x) { x.disabled = true; });
              sonarLuego(it.s, it.a); r.ok(it.e);
            } else {
              r.mal('Casi. Mira las líneas de ' + it.r + ' y prueba con otras dos.');
              cerrado = true; setTimeout(function () { cerrado = false; sel = []; pintar(); }, 900);
            }
          });
          bs.push(b); return b;
        })));
      });
    },
    // items: [vocal, sonido, pista]
    mapa: function (caja, d) {
      caja.appendChild(mk('div', 'mapa', d.items.map(function (v) {
        var b = boton('voc', [mk('b', 'ko', v[0]), mk('span', '', v[2]), altavoz()], function () {
          caja.querySelectorAll('.voc').forEach(function (x) { x.classList.remove('suena'); });
          b.classList.add('suena');
          if (!sonar(v[1], v[3]) && !caja.querySelector('.aviso')) caja.appendChild(mk('p', 'aviso', 'Este equipo no tiene voz en coreano. Escucha los sonidos en el video.'));
        });
        return b;
      })));
    },
    puntaje: function (caja, d) {
      var s = ses(d.sesion);
      var t = mk('p', 't'), sub = mk('p', 's'), i = mk('i');
      var otra = boton('otra', 'Empezar toda la práctica de nuevo', function () { (s.reiniciar || []).forEach(function (f) { f(); }); guardar(d.sesion); });
      caja.appendChild(mk('div', 'total', [t, sub, mk('div', 'barra', [i, mk('em'), mk('span', '', 'Meta: 80 %')]), otra]));
      function pintar() {
        var tot = 0, ok = 0;
        for (var k in s.juegos) { tot += s.juegos[k].total; ok += s.juegos[k].ok.filter(Boolean).length; }
        if (!tot) return;
        var meta = Math.ceil(tot * META);
        i.style.width = 100 * ok / tot + '%';
        var sinErrores = ok === tot && perfecta(s);
        t.textContent = sinErrores ? '¡Práctica perfecta!' : ok >= meta ? '¡Completaste la práctica de hoy!' : 'Llevas ' + ok + ' de ' + tot + ' respuestas correctas';
        sub.textContent = sinErrores ? 'Terminaste todos los juegos sin un solo error.' : ok >= meta ? 'Acertaste ' + ok + ' de ' + tot + '. Puedes repetir los juegos cuando quieras.' : 'Te faltan ' + (meta - ok) + ' para completar la práctica. Repite las que fallaste, sin límite.';
        otra.style.display = ok ? '' : 'none';
      }
      s.pintar.push(pintar);
      setTimeout(pintar, 0); setTimeout(pintar, 600);
    }
  };

  /* ---------- montaje ---------- */
  function montar() {
    var ps = document.querySelectorAll('p');
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i], txt = (p.textContent || '').trim();
      if (p.__cf || txt.indexOf('CF-PRACTICA') !== 0) continue;
      p.__cf = true; p.style.display = 'none';
      var d;
      try { d = JSON.parse(txt.replace(/^CF-PRACTICA\s*/, '').replace(/\s+/g, ' ')); } catch (e) { console.warn('[Coreanófilos práctica] datos inválidos', e); continue; }
      if (!TIPOS[d.tipo]) continue;
      var host = document.createElement('div'), raiz = host.attachShadow({ mode: 'open' });
      var st = document.createElement('style'); st.textContent = CSS; raiz.appendChild(st);
      var caja = mk('div', 'caja'); raiz.appendChild(caja);
      try { TIPOS[d.tipo](caja, d); } catch (e) { console.warn('[Coreanófilos práctica]', e); continue; }
      // La versión en texto (sin JavaScript) se oculta cuando el juego ya está dibujado
      var hermanos = p.parentElement.children;
      for (var k = 0; k < hermanos.length; k++) hermanos[k].style.display = 'none';
      p.parentElement.appendChild(host);
    }
    vestirVideos();
  }
  var reloj;
  function iniciar() {
    montar();
    new MutationObserver(function () { clearTimeout(reloj); reloj = setTimeout(montar, 300); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
