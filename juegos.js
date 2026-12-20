/* =========================================================
   Coreanófilos — Mini juegos para las páginas del curso (GHL)
   Archivo alojado en GitHub (coreanofilos/ghl-scripts) y cargado por jsDelivr.
   Versión 1.4.0 (2026-12-21): lectura guiada (tocar palabra → significado). 1.3.1: aparición al bajar más visible. 1.3.0: confeti con sonido al terminar un juego sin errores. 1.2.0: juego de memoria. 1.1.0: verde/rojo visibles en el curso TOPIK, diálogos 가/나 separados, órdenes alternativos en «ordenar».
   Tipos de juego: opciones · huecos · parejas · ordenar · escribe (Inténtalo tú) · memoria (v1.2) · lectura (v1.4)
   Extras: velocidad de audio · bloques ocultables · etiquetas de pista ·
           onda de sonido · etiquetas de personaje en diálogos
   Cómo se marca el contenido en la lección (GHL conserva clases y data-*):
     <div class="cf-juego" data-cf='{"tipo":"opciones",...}'> versión sin JS </div>
     <div class="cf-ocultar" data-cf-titulo="Ver la conversación"> ... </div>
     <div class="cf-pistas"><span>PISTA 1</span> <span>Lenta</span> ...</div>
     <div class="cf-onda"></div>
     <div class="cf-dialogo"><p><strong>민호</strong><br>...</p></div>
   ========================================================= */
(function () {
  if (window.__cfJuegos) return;
  window.__cfJuegos = true;

  /* ---------- TEXTOS (solo cambia esto) ---------- */
  var T = {
    revisar: 'Revisar',
    reintentar: 'Intentar otra vez',
    correcto: '¡Correcto!',
    incorrecto: 'Casi. Inténtalo otra vez.',
    terminado: '¡Lo lograste! 💜',
    puntaje: 'Puntaje',
    tocaPalabra: 'Toca un espacio y luego una palabra. Toca una palabra puesta para quitarla.',
    tocaPar: 'Toca una palabra a la izquierda y luego cómo suena a la derecha.',
    tocaOrden: 'Toca las piezas en el orden correcto. Toca una pieza puesta para quitarla.',
    velocidad: 'Velocidad',
    escribe: 'Escribe la respuesta con tu teclado y presiona Enter o «Revisar».',
    escribeVacio: 'Escribe tu respuesta primero.',
    verRespuesta: 'Ver respuesta',
    respuesta: 'Respuesta:',
    tambien: 'También es correcto:',
    ordenLibre: 'En coreano este orden puede cambiar.',
    memoria: 'Voltea dos cartas: busca cada palabra coreana con su significado.',
    ronda: 'Ronda',
    deRonda: 'de',
    intentos: 'Intentos',
    sigRonda: 'Siguiente ronda',
    otraVez: 'Jugar otra vez',
    lecturaAyuda: 'Toca una palabra para ver qué significa.',
    verTraduccion: 'Ver la traducción completa',
    ocultarTraduccion: 'Ocultar la traducción'
  };
  var VELOCIDADES = [0.75, 1];
  /* Sonidos (v1.1): correcto1 = preguntas (opciones, Jefe final, preguntas TOPIK, Inténtalo tú);
     correcto2 = mini juegos (parejas, huecos, ordenar, memoria); incorrecto = cualquier error.
     window.CF_SONIDOS puede reemplazar estas direcciones. */
  var SONIDOS = window.CF_SONIDOS || {
    correcto1: 'https://cdn.jsdelivr.net/gh/coreanofilos/ghl-scripts@main/sonidos/correcto1.mp3',
    correcto2: 'https://cdn.jsdelivr.net/gh/coreanofilos/ghl-scripts@main/sonidos/correcto2.mp3',
    incorrecto: 'https://cdn.jsdelivr.net/gh/coreanofilos/ghl-scripts@main/sonidos/incorrecto.mp3'
  };
  var VOLUMEN = 0.6;
  /* ----------------------------------------------- */

  var C = { ink: '#1E1B4B', teal: '#14B8A6', tealDark: '#0F766E', tealSoft: '#CCFBF1', ok: '#15803D', okSoft: '#DCFCE7', bad: '#B91C1C', badSoft: '#FEE2E2', ko: '#312E81' };

  function addStyles() {
    if (document.getElementById('cfg-css')) return;
    var css = [
      '.cfg{font-family:"Montserrat","Noto Sans KR",sans-serif;color:#1f2937;margin:4px 0 0}',
      '.cfg-help{font-size:.88em;color:#6b7280;margin:0 0 14px}',
      '.cfg-q{background:#fff;border:1px solid #E0E7FF;border-radius:12px;padding:14px 16px;margin:0 0 12px}',
      '.cfg-q-t{font-weight:700;margin:0 0 10px;line-height:1.5}',
      '.cfg-opt{display:block;width:100%;text-align:left;box-sizing:border-box;margin:0 0 8px;padding:10px 14px;border:1.5px solid #E0E7FF;border-radius:10px;background:#fff;font:inherit;font-size:.97em;color:#1f2937;cursor:pointer;transition:border-color .15s,background .15s,transform .15s}',
      '.cfg-opt:hover:not([disabled]){border-color:' + C.teal + ';background:#F0FDFA;transform:translateX(2px)}',
      '.cfg-opt[disabled]{cursor:default}',
      '.cfg-opt.cfg-ok{border-color:' + C.ok + ';background:' + C.okSoft + ';color:' + C.ok + ';font-weight:700}',
      '.cfg-opt.cfg-bad{border-color:' + C.bad + ';background:' + C.badSoft + ';color:' + C.bad + '}',
      '.cfg-exp{margin:6px 0 0;padding:10px 12px;border-radius:8px;background:#F0FDFA;font-size:.92em;line-height:1.55}',
      '.cfg-exp b{color:' + C.tealDark + '}',
      '.cfg-score{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;background:' + C.ink + ';color:#fff;border-radius:12px;padding:12px 16px;margin:6px 0 0;font-weight:700}',
      '.cfg-score span{color:#5EEAD4}',
      '.cfg-line{font-family:"Noto Sans KR","Montserrat",sans-serif;font-size:1.1em;line-height:2.4;margin:0 0 6px}',
      '.cfg-line-dlg{line-height:2.2;margin:0 0 8px}',
      '.cfg-line-dlg strong.cfg-who{margin-right:4px;vertical-align:middle}',
      '.cfg-slot{display:inline-flex;align-items:center;justify-content:center;min-width:74px;height:36px;line-height:1;vertical-align:middle;margin:0 3px;padding:0 10px;box-sizing:border-box;border:2px dashed #99F6E4;border-radius:8px;background:#fff;font:inherit;font-weight:700;color:' + C.ko + ';cursor:pointer;text-align:center}',
      '.cfg-slot.cfg-act{border-style:solid;border-color:' + C.teal + ';box-shadow:0 0 0 3px rgba(20,184,166,.18)}',
      '.cfg-slot.cfg-ok{border:2px solid ' + C.ok + ';background:' + C.okSoft + ';color:' + C.ok + ';cursor:default}',
      '.cfg-slot.cfg-bad{border:2px solid ' + C.bad + ';background:' + C.badSoft + ';color:' + C.bad + '}',
      '.cfg-bank{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 4px;padding:14px;border-radius:12px;background:' + C.ink + '}',
      '.cfg-chip{display:inline-block;padding:8px 14px;border:none;border-radius:999px;background:#fff;font-family:"Noto Sans KR","Montserrat",sans-serif;font-size:1.02em;font-weight:700;color:' + C.ko + ';cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.15);transition:transform .12s,background .12s}',
      '.cfg-chip:hover:not([disabled]){transform:translateY(-2px);background:' + C.tealSoft + '}',
      '.cfg-chip[disabled]{opacity:.25;cursor:default;transform:none}',
      '.cfg-btn{display:inline-block;margin:12px 8px 0 0;padding:10px 22px;border:none;border-radius:999px;background:' + C.teal + ';color:#fff;font-family:"Montserrat",sans-serif;font-weight:800;font-size:.95em;cursor:pointer;box-shadow:0 4px 12px rgba(20,184,166,.3);transition:transform .15s,background .15s}',
      '.cfg-btn:hover{background:' + C.tealDark + ';transform:translateY(-1px)}',
      '.cfg-btn.cfg-sec{background:#fff;color:' + C.tealDark + ';border:1.5px solid #99F6E4;box-shadow:none}',
      '.cfg-msg{margin:12px 0 0;font-weight:700}',
      '.cfg-msg.cfg-ok{color:' + C.ok + '}.cfg-msg.cfg-bad{color:' + C.bad + '}',
      '.cfg-pairs{display:flex;gap:14px}',
      '.cfg-col{flex:1 1 0;display:flex;flex-direction:column;gap:8px}',
      '.cfg-card{padding:12px 10px;border:1.5px solid #E0E7FF;border-radius:10px;background:#fff;font-family:"Noto Sans KR","Montserrat",sans-serif;font-size:1.08em;font-weight:700;color:' + C.ko + ';cursor:pointer;text-align:center;transition:border-color .15s,background .15s,transform .15s}',
      '.cfg-card:hover:not([disabled]){border-color:' + C.teal + ';background:#F0FDFA}',
      '.cfg-card.cfg-sel{border-color:' + C.teal + ';background:' + C.tealSoft + ';box-shadow:0 0 0 3px rgba(20,184,166,.2)}',
      '.cfg-card.cfg-ok{border-color:' + C.ok + ';background:' + C.okSoft + ';color:' + C.ok + ';cursor:default;opacity:.75}',
      '.cfg-card.cfg-bad{border-color:' + C.bad + ';background:' + C.badSoft + ';animation:cfgShake .35s}',
      '@keyframes cfgShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}',
      '.cfg-ord{background:#fff;border:1px solid #E0E7FF;border-radius:12px;padding:14px 16px;margin:0 0 12px}',
      '.cfg-hint{font-size:.9em;color:#6b7280;margin:0 0 10px}',
      '.cfg-ans{min-height:46px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 8px;border:2px dashed #99F6E4;border-radius:10px;background:#F0FDFA;margin:0 0 10px}',
      '.cfg-ans.cfg-ok{border:2px solid ' + C.ok + ';background:' + C.okSoft + '}',
      '.cfg-ans.cfg-bad{border:2px solid ' + C.bad + ';background:' + C.badSoft + '}',
      '.cfg-pcs{display:flex;flex-wrap:wrap;gap:6px}',
      '.cfg-pcs .cfg-chip{background:' + C.ink + ';color:#fff}',
      '.cfg-pcs .cfg-chip:hover:not([disabled]){background:' + C.ko + '}',
      '.cfg-ans .cfg-chip{box-shadow:none;border:1.5px solid #99F6E4}',
      '.cfg-speed{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:10px 0 0}',
      '.cfg-speed small{color:#C7D2FE;font-weight:700;margin-right:4px}',
      '.cfg-sp{padding:4px 12px;border-radius:999px;border:1px solid #5EEAD4;background:transparent;color:#5EEAD4;font-family:"Montserrat",sans-serif;font-weight:700;font-size:.82em;cursor:pointer}',
      '.cfg-sp.cfg-on{background:#5EEAD4;color:' + C.ink + '}',
      '.cfg-pop{animation:cfgPop .4s cubic-bezier(.2,1.4,.4,1)}',
      '@keyframes cfgPop{from{transform:scale(.85);opacity:.4}to{transform:scale(1);opacity:1}}',
      '.cf-pistas span{display:inline-block;margin:0 6px 6px 0;padding:3px 12px;border:1px solid #5EEAD4;border-radius:999px;color:#5EEAD4!important;font-size:.8em;font-weight:600;line-height:1.5}',
      '.cf-pistas span.cfg-p-main{background:' + C.teal + ';border-color:' + C.teal + ';color:#fff!important;font-weight:800}',
      '.cf-pistas span.cfg-p-on{background:#5EEAD4;color:' + C.ink + '!important;font-weight:800}',
      '.cf-onda{display:flex;align-items:flex-end;gap:4px;height:40px;margin:14px 0 0}',
      '.cf-onda i{display:block;width:5px;border-radius:3px;background:' + C.teal + ';animation:cfgWave 1.6s ease-in-out infinite}',
      '.cf-onda i:nth-child(even){background:#5EEAD4}',
      '@keyframes cfgWave{0%,100%{transform:scaleY(.55)}50%{transform:scaleY(1)}}',
      '.cf-onda i{transform-origin:bottom}',
      '.cfg-toggle{display:flex;align-items:center;justify-content:space-between;width:100%;box-sizing:border-box;margin:0 0 12px;padding:12px 20px;border:none;border-radius:10px;background:' + C.teal + ';color:#fff;font-family:"Montserrat",sans-serif;font-weight:800;font-size:.98em;cursor:pointer;text-align:left}',
      '.cfg-toggle:hover{background:' + C.tealDark + '}',
      '.cfg-toggle.cfg-sec{background:#fff;color:' + C.tealDark + ';border:2px dashed #99F6E4}',
      '.cfg-toggle b{font-size:1.2em;transition:transform .2s}',
      '.cfg-toggle.cfg-open b{transform:rotate(90deg)}',
      'strong.cfg-who{display:inline-block;margin:0 0 2px;padding:2px 10px;border-radius:6px;background:' + C.ink + ';color:#fff!important;font-size:.85em}',
      'strong.cfg-who.cfg-who-maria{background:' + C.teal + '}',
      'strong.cfg-who.cfg-who-yujin{background:#7C3AED}',
      '@media (prefers-reduced-motion:reduce){.cf-onda i{animation:none}}',
      '@media (max-width:640px){.cfg-pairs{gap:8px}.cfg-card{font-size:.98em;padding:10px 6px}.cfg-slot{min-width:60px}}',
      /* ESCRIBE (Inténtalo tú) */
      '.cfg-esc-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;background:#fff;border:1px solid #E0E7FF;border-radius:12px;padding:10px 14px;margin:0 0 10px}',
      '.cfg-esc-row.cfg-ok{border-color:' + C.ok + ';background:' + C.okSoft + '}',
      '.cfg-esc-row.cfg-bad{animation:cfgShake .3s}',
      '.cfg-esc-p{flex:1 1 220px;font-family:"Noto Sans KR","Montserrat",sans-serif;font-size:1.05em;word-break:keep-all}',
      '.cfg-esc-act{display:flex;align-items:center;gap:8px;flex:0 1 auto}',
      '.cfg-esc-in{width:190px;max-width:52vw;padding:8px 12px;border:1.5px solid #C7D2FE;border-radius:10px;background:#fff;font-family:"Noto Sans KR","Montserrat",sans-serif;font-size:1.05em;color:#1f2937}',
      '.cfg-esc-in:focus{outline:none;border-color:' + C.teal + ';box-shadow:0 0 0 3px rgba(20,184,166,.18)}',
      '.cfg-esc-in:disabled{background:transparent;border-color:transparent;font-weight:700;color:' + C.ok + '}',
      '.cfg-esc .cfg-esc-b{margin:0;padding:8px 18px}',
      '.cfg-esc-msg{flex:1 1 100%;font-size:.9em;font-weight:700;min-height:0}',
      '.cfg-esc-msg:empty{display:none}',
      '.cfg-esc-msg.cfg-ok{color:' + C.ok + '}.cfg-esc-msg.cfg-bad{color:' + C.bad + '}',
      '.cfg-esc-ver{border:none;background:none;padding:0;font:inherit;font-size:.88em;font-weight:700;color:' + C.tealDark + ';text-decoration:underline;cursor:pointer}',
      /* Curso Preparación TOPIK: mismos juegos con el estilo de vidrio y morado */
      'html.cfg-topik .cfg{font-family:inherit}',
      'html.cfg-topik .cfg-q,html.cfg-topik .cfg-ord,html.cfg-topik .cfg-esc-row{background:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.95);border-radius:16px;box-shadow:0 4px 16px rgba(40,30,60,.05)}',
      'html.cfg-topik .cfg-esc-row.cfg-ok{background:rgba(220,252,231,.75);border-color:rgba(21,128,61,.35)}',
      'html.cfg-topik .cfg-opt,html.cfg-topik .cfg-card{border:1px solid rgba(123,40,205,.14);background:rgba(255,255,255,.85);color:#2a1747;border-radius:14px}',
      'html.cfg-topik .cfg-opt:hover:not([disabled]),html.cfg-topik .cfg-card:hover:not([disabled]){border-color:#7b28cd;background:#faf6ff}',
      'html.cfg-topik .cfg-card.cfg-sel{border-color:#7b28cd;box-shadow:0 0 0 3px rgba(123,40,205,.15)}',
      'html.cfg-topik .cfg-exp{background:rgba(243,235,252,.8)}html.cfg-topik .cfg-exp b{color:#4a1a85}',
      'html.cfg-topik .cfg-score{background:rgba(42,23,71,.88);border-radius:16px}html.cfg-topik .cfg-score span{color:#d9c2ff}',
      'html.cfg-topik .cfg-bank{background:rgba(42,23,71,.88);border-radius:16px}',
      'html.cfg-topik .cfg-chip,html.cfg-topik .cfg-slot{color:#2a1747}',
      'html.cfg-topik .cfg-chip:hover:not([disabled]){background:#efe4ff}',
      'html.cfg-topik .cfg-slot{border-color:rgba(123,40,205,.35)}html.cfg-topik .cfg-slot.cfg-act{border-color:#7b28cd;box-shadow:0 0 0 3px rgba(123,40,205,.15)}',
      'html.cfg-topik .cfg-ans{border-color:rgba(123,40,205,.3);background:rgba(250,246,255,.8)}',
      'html.cfg-topik .cfg-pcs .cfg-chip{background:#2a1747;color:#fff}html.cfg-topik .cfg-pcs .cfg-chip:hover:not([disabled]){background:#4a1a85}',
      'html.cfg-topik .cfg-ans .cfg-chip{border-color:rgba(123,40,205,.35)}',
      'html.cfg-topik .cfg-btn{background:#7b28cd;box-shadow:0 4px 12px rgba(123,40,205,.25)}html.cfg-topik .cfg-btn:hover{background:#4a1a85}',
      'html.cfg-topik .cfg-btn.cfg-sec{background:#fff;color:#4a1a85;border-color:rgba(123,40,205,.3)}',
      'html.cfg-topik .cfg-esc-in{border-color:rgba(123,40,205,.25);background:rgba(255,255,255,.9)}',
      'html.cfg-topik .cfg-esc-in:focus{border-color:#7b28cd;box-shadow:0 0 0 3px rgba(123,40,205,.15)}',
      'html.cfg-topik .cfg-esc-ver{color:#4a1a85}',
      /* v1.1: el verde (correcto) y el rojo (incorrecto) siempre ganan */
      'html.cfg-topik .cfg-opt.cfg-ok,html.cfg-topik .cfg-card.cfg-ok,.cfg .cfg-opt.cfg-ok,.cfg .cfg-card.cfg-ok{border:1px solid rgba(21,128,61,.28)!important;background:rgba(220,252,231,.65)!important;color:#166534!important;font-weight:800;opacity:1!important}',
      'html.cfg-topik .cfg-opt.cfg-bad,html.cfg-topik .cfg-card.cfg-bad,.cfg .cfg-opt.cfg-bad,.cfg .cfg-card.cfg-bad{border:1px solid rgba(185,28,28,.25)!important;background:rgba(254,226,226,.6)!important;color:#991B1B!important}',
      '.cfg .cfg-opt.cfg-ok::after,.cfg .cfg-card.cfg-ok::after{content:"  ✓";color:#15803D;font-weight:900}',
      '.cfg .cfg-opt.cfg-bad::after{content:"  ✗";color:#B91C1C;font-weight:900}',
      '.cfg .cfg-card.cfg-bad{animation:cfgShake .4s}',
      'html.cfg-topik .cfg-slot.cfg-ok,.cfg .cfg-slot.cfg-ok{border:1px solid rgba(21,128,61,.28)!important;background:rgba(220,252,231,.65)!important;color:#166534!important}',
      'html.cfg-topik .cfg-slot.cfg-bad,.cfg .cfg-slot.cfg-bad{border:1px solid rgba(185,28,28,.25)!important;background:rgba(254,226,226,.6)!important;color:#991B1B!important}',
      'html.cfg-topik .cfg-ans.cfg-ok,.cfg .cfg-ans.cfg-ok{border:1px solid rgba(21,128,61,.28)!important;background:rgba(220,252,231,.6)!important}',
      'html.cfg-topik .cfg-ans.cfg-bad,.cfg .cfg-ans.cfg-bad{border:1px solid rgba(185,28,28,.25)!important;background:rgba(254,226,226,.55)!important}',
      'html.cfg-topik .cfg-exp,.cfg .cfg-exp{background:rgba(220,252,231,.55)!important}',
      'html.cfg-topik .cfg-exp b,.cfg .cfg-exp b{color:#15803D!important}',
      '.cfg-q.cfg-q-ok{box-shadow:inset 3px 0 0 rgba(21,128,61,.35),0 4px 16px rgba(40,30,60,.05)!important}',
      '.cfg-score-r{display:flex;align-items:center;gap:10px}',
      '.cfg-snd{border:none;background:rgba(255,255,255,.14);border-radius:999px;width:30px;height:30px;padding:0;font-size:15px;line-height:30px;cursor:pointer}',
      '.cfg-snd:hover{background:rgba(255,255,255,.26)}',
      '.cfg-rv{opacity:0;transform:translateY(38px) scale(.97);transition:opacity .85s ease,transform .85s cubic-bezier(.16,.84,.3,1)}',
      '.cfg-rv.cfg-rv-in{opacity:1;transform:none}',
      '@media (prefers-reduced-motion:reduce){.cfg-rv{opacity:1!important;transform:none!important;transition:none!important}}',
      '.cfg-mem-head{margin:0 0 10px;font-weight:700;color:#4a1a85}',
      '.cfg-mem-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}',
      '.cfg-mem-card{height:76px;border:1px solid rgba(123,40,205,.18);border-radius:14px;cursor:pointer;font:inherit;font-weight:700;font-size:1.05em;color:#2a1747;padding:6px;word-break:keep-all;line-height:1.25;background:linear-gradient(135deg,#7b28cd,#4a1a85);box-shadow:0 3px 10px rgba(40,30,60,.12);transition:background .2s,transform .15s}',
      '.cfg-mem-card:hover:not([disabled]):not(.cfg-open){transform:translateY(-2px)}',
      '.cfg-mem-card.cfg-open{background:rgba(255,255,255,.95)}',
      '.cfg-mem-card:not(.cfg-open):not(.cfg-ok)::before{content:"?";color:rgba(255,255,255,.45);font-size:1.6em;font-weight:800}',
      '.cfg-mem-card.cfg-mem-es{font-weight:500;font-size:.92em}',
      '.cfg .cfg-mem-card.cfg-ok{border:1px solid rgba(21,128,61,.28);background:rgba(220,252,231,.75);color:#166534;cursor:default}',
      '.cfg .cfg-mem-card.cfg-bad{border:1px solid rgba(185,28,28,.25);background:rgba(254,226,226,.7);color:#991B1B}',
      '@media (max-width:640px){.cfg-mem-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.cfg-mem-card{height:64px;font-size:.9em}}',
      '.cfg-lec-box{position:relative;background:rgba(255,255,255,.75);border:1px solid rgba(123,40,205,.12);border-radius:16px;padding:16px 18px}',
      '.cfg-lec-tit{margin:0 0 6px;font-size:.78em;letter-spacing:.08em;text-transform:uppercase;color:#7b6f8f}',
      '.cfg-lec-txt{margin:0;font-family:"Noto Sans KR",sans-serif;font-size:1.2em;line-height:2.1;word-break:keep-all;color:#22162f}',
      '.cfg-lec-w{cursor:pointer;border-bottom:1.5px dotted rgba(123,40,205,.45);border-radius:4px;padding:1px 1px;transition:background .15s}',
      '.cfg-lec-w:hover{background:rgba(123,40,205,.08)}',
      '.cfg-lec-w.cfg-on{background:rgba(123,40,205,.16);border-bottom-color:#7b28cd}',
      '.cfg-lec-card{display:none;position:absolute;z-index:5;width:250px;box-sizing:border-box;padding:10px 14px;border-radius:14px;background:#2a1747;color:#fff;box-shadow:0 10px 28px rgba(40,30,60,.25);animation:cfgPop .25s ease}',
      '.cfg-lec-card b{display:block;font-family:"Noto Sans KR",sans-serif;font-size:1.05em;color:#d9c2ff;margin-bottom:2px}',
      '.cfg-lec-card span{font-size:.95em;line-height:1.4}',
      '.cfg-lec-tr{margin:10px 0 0;padding:12px 16px;border-radius:14px;background:rgba(243,235,252,.8);color:#4f4366;line-height:1.7}',
      '.cfg-ord-msg{margin:8px 0 0;font-size:.9em;font-weight:700;color:#15803D}',
      '.cfg-ord-msg:empty{display:none}',
      /* v1.1: diálogos 가 / 나 en líneas separadas y con color */
      '.cfg-dlg{display:flex;flex-direction:column;gap:6px;margin:8px 0 10px}',
      '.cfg-line>.cfg-dlg{display:inline-flex;vertical-align:top;margin:0 0 4px}',
      '.cfg-dlg-row{display:flex;align-items:baseline;gap:8px;line-height:1.9}',
      '.cfg-spk{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:22px;padding:0 6px;border-radius:7px;font-size:.8em;font-weight:800;color:#fff;line-height:1}',
      '.cfg-spk-a{background:#7b28cd}.cfg-spk-b{background:#2a1747}',
      '.cfg-blank{display:inline-block;min-width:68px;height:1.5em;margin:0 4px;vertical-align:middle;border:1.5px dashed rgba(123,40,205,.55);border-radius:7px;background:rgba(123,40,205,.07)}'
    ].join('\n');
    var s = document.createElement('style');
    s.id = 'cfg-css';
    s.textContent = css;
    document.head.appendChild(s);
  }

  /* ---------- utilidades ---------- */
  function mk(tag, cls, kids, attrs) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    (kids || []).forEach(function (c) {
      if (c == null) return;
      e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return e;
  }
  function btn(cls, text, fn) {
    var b = mk('button', cls, [text], { type: 'button' });
    b.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); fn(b, ev); });
    return b;
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function shuffleNot(a) { // baraja evitando que quede igual al original
    if (a.length < 2) return a.slice();
    var s, n = 0;
    do { s = shuffle(a); n++; } while (s.join('\u0001') === a.join('\u0001') && n < 20);
    return s;
  }
  /* v1.1: detecta "… 가: … 나: …" y lo separa en dos hablantes */
  function splitDlg(t) {
    var m = /^([\s\S]*?)\s*가:\s*([\s\S]*?)\s*나:\s*([\s\S]*)$/.exec(String(t || ''));
    if (m) return { pre: m[1], a: m[2], b: m[3] };
    var m1 = /^([\s\S]*?)\s*가:\s*([\s\S]*)$/.exec(String(t || ''));
    return m1 ? { pre: m1[1], a: m1[2], b: null } : null;
  }
  function blanks(t) { // "( )" → caja punteada visible
    var out = [], parts = String(t).split(/\(\s*\)/);
    parts.forEach(function (x, i) { if (i) out.push(mk('span', 'cfg-blank')); if (x) out.push(x); });
    return out;
  }
  function dlgRow(who, kids) {
    var row = mk('div', 'cfg-dlg-row' + (who === '나' ? ' cfg-row-b' : ''), [mk('span', 'cfg-spk ' + (who === '가' ? 'cfg-spk-a' : 'cfg-spk-b'), [who])]);
    var body = mk('div', 'cfg-dlg-txt');
    kids.forEach(function (k) { (typeof k === 'string' ? blanks(k) : [k]).forEach(function (n) { body.appendChild(typeof n === 'string' ? document.createTextNode(n) : n); }); });
    row.appendChild(body);
    return row;
  }
  var sonidoOn = true;
  try { sonidoOn = localStorage.getItem('cfgSonido') !== 'off'; } catch (e) {}
  var cacheAudio = {};
  function suena(k) {
    if (!sonidoOn || !SONIDOS[k]) return;
    try {
      var a = cacheAudio[k];
      if (!a) { a = cacheAudio[k] = new Audio(SONIDOS[k]); a.preload = 'auto'; }
      a.volume = VOLUMEN;
      a.currentTime = 0;
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function () {});
    } catch (e) {}
  }
  var botonesSonido = [];
  function pintaSonido() {
    botonesSonido.forEach(function (b) { b.textContent = sonidoOn ? '🔊' : '🔇'; b.setAttribute('aria-label', sonidoOn ? 'Silenciar sonidos' : 'Activar sonidos'); });
  }
  /* Confeti con sonido al terminar un juego completo sin errores (mismo efecto de lectura.js) */
  var SONIDOS_CONFETI = window.CF_SONIDOS_CONFETI || [
    'https://files.leadconnectorhq.com/file/6b21be1208b5b4cd19ae32c3/confetti-burst.wav',
    'https://files.leadconnectorhq.com/file/6b21be1739cad0b849b7c9aa/fanfare-for-winner.mp3'];
  var FX = (function () {
    var cv, cx, bits = [], raf = 0;
    var COL = ['#7b28cd', '#ae8ce8', '#ffb3d1', '#ffd166', '#7fd3ff', '#9be7b0'];
    function canvas() {
      if (cv && cv.parentNode) { cv.width = innerWidth; cv.height = innerHeight; return; }
      cv = document.createElement('canvas');
      cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000';
      document.body.appendChild(cv);
      cx = cv.getContext('2d');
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
      raf = bits.length ? requestAnimationFrame(frame) : 0;
      if (!raf) cx.clearRect(0, 0, cv.width, cv.height);
    }
    function confetti() {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      canvas();
      var W = cv.width, H = cv.height;
      for (var i = 0; i < 180; i++) {
        var left = i % 2 === 0;
        bits.push({ x: left ? -10 : W + 10, y: H * 0.75, vx: (left ? 1 : -1) * (5 + Math.random() * 9), vy: -(10 + Math.random() * 12),
          r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.35, w: 6 + Math.random() * 7, h: 4 + Math.random() * 5, c: COL[i % COL.length], life: 0 });
      }
      if (!raf) raf = requestAnimationFrame(frame);
    }
    return { confetti: confetti };
  })();
  var cacheConfeti = {};
  function celebra() {
    setTimeout(function () {
      try { FX.confetti(); } catch (e) {}
      if (!sonidoOn) return;
      SONIDOS_CONFETI.forEach(function (url) {
        try {
          var a = cacheConfeti[url];
          if (!a) { a = cacheConfeti[url] = new Audio(url); a.preload = 'auto'; }
          a.volume = VOLUMEN; a.currentTime = 0;
          var p = a.play(); if (p && p.catch) p.catch(function () {});
        } catch (e) {}
      });
    }, 350);
  }
  function pop(el) { el.classList.remove('cfg-pop'); void el.offsetWidth; el.classList.add('cfg-pop'); }
  function scoreBar(label) {
    var val = mk('span', '', ['0']);
    var snd = btn('cfg-snd', '🔊', function () {
      sonidoOn = !sonidoOn;
      try { localStorage.setItem('cfgSonido', sonidoOn ? 'on' : 'off'); } catch (e) {}
      pintaSonido();
    });
    botonesSonido.push(snd); pintaSonido();
    var bar = mk('div', 'cfg-score', [mk('div', '', [label || T.puntaje]), mk('div', 'cfg-score-r', [val, snd])]);
    return { el: bar, set: function (t) { val.textContent = t; pop(val); } };
  }

  /* =========================================================
     1) OPCIONES — preguntas de selección con explicación
     datos: {"tipo":"opciones","preguntas":[{"p":"…","o":["…","…"],"c":1,"e":"…"}]}
     ========================================================= */
  function juegoOpciones(d) {
    var root = mk('div', 'cfg');
    var total = d.preguntas.length, right = 0, answered = 0;
    var sb = scoreBar();
    sb.set('0 / ' + total);
    d.preguntas.forEach(function (q, qi) {
      var dq = splitDlg(q.p), box;
      if (dq) {
        box = mk('div', 'cfg-q', [mk('p', 'cfg-q-t', [(qi + 1) + '. ' + (dq.pre || '')])]);
        box.appendChild(mk('div', 'cfg-dlg', dq.b === null ? [dlgRow('가', [dq.a])] : [dlgRow('가', [dq.a]), dlgRow('나', [dq.b])]));
      } else box = mk('div', 'cfg-q', [mk('p', 'cfg-q-t', [(qi + 1) + '. '].concat(blanks(q.p)))]);
      var opts = [];
      q.o.forEach(function (text, oi) {
        var b = btn('cfg-opt', text, function () {
          if (oi === q.c) {
            b.classList.add('cfg-ok');
            box.classList.add('cfg-q-ok');
            suena('correcto1');
            opts.forEach(function (x) { x.disabled = true; });
            if (!box.getAttribute('data-miss')) right++;
            answered++;
            if (q.e) box.appendChild(mk('div', 'cfg-exp', [mk('b', '', [T.correcto + ' ']), q.e]));
            sb.set(right + ' / ' + total + (answered === total ? '  ·  ' + T.terminado : ''));
            if (answered === total && right === total) celebra();
          } else {
            b.classList.add('cfg-bad');
            b.disabled = true;
            box.setAttribute('data-miss', '1');
            suena('incorrecto');
          }
        });
        opts.push(b);
        box.appendChild(b);
      });
      root.appendChild(box);
    });
    root.appendChild(sb.el);
    return root;
  }

  /* =========================================================
     2) HUECOS — completar espacios con un banco de palabras
     datos: {"tipo":"huecos","frases":["네, 우리 [엄마]예요.", …],"extra":["아빠", …]}
     ========================================================= */
  function juegoHuecos(d) {
    var root = mk('div', 'cfg', [mk('p', 'cfg-help', [d.ayuda || T.tocaPalabra])]);
    var slots = [], active = null, limpioH = true;
    var words = [];
    // Cada frase puede ser texto ("네, 우리 [엄마]예요.") o un objeto con personaje:
    // {"q":"민호","t":"반갑습니다. 이 사람은 [엄마]예요?"}. Las líneas sin [ ] se muestran completas.
    var withWho = d.frases.some(function (f) { return f && typeof f === 'object'; });
    d.frases.forEach(function (f, fi) {
      var txt = typeof f === 'string' ? f : (f.t || '');
      var line = mk('div', 'cfg-line' + (withWho ? ' cfg-line-dlg' : ''));
      if (withWho && f.q) {
        var who = mk('strong', 'cfg-who', [f.q]);
        if (NOMBRES[f.q]) who.classList.add(NOMBRES[f.q]);
        line.appendChild(who);
        line.appendChild(document.createTextNode(' '));
      } else if (!withWho) {
        line.appendChild(document.createTextNode((fi + 1) + '. '));
      }
      var dh = (typeof f === 'string') ? splitDlg(txt) : null;
      if (dh && dh.b !== null) {
        if (dh.pre) line.appendChild(document.createTextNode(dh.pre + ' '));
        var dl = mk('div', 'cfg-dlg');
        var ra = mk('div', ''), rb = mk('div', '');
        fill(ra, dh.a); fill(rb, dh.b);
        dl.appendChild(dlgRow('가', [ra])); dl.appendChild(dlgRow('나', [rb]));
        line.appendChild(dl);
        root.appendChild(line);
        return;
      }
      fill(line, txt);
      root.appendChild(line);
    });
    function fill(line, txt) {
      var parts = txt.split(/\[([^\]]+)\]/);
      parts.forEach(function (p, pi) {
        if (pi % 2 === 0) { if (p) line.appendChild(document.createTextNode(p)); return; }
        var s = btn('cfg-slot', ' ', function () {
          if (s.classList.contains('cfg-ok')) return;
          if (s._chip) { clearSlot(s); setActive(s); return; }
          setActive(s);
        });
        s._answer = p;
        slots.push(s);
        words.push(p);
        line.appendChild(s);
      });
    }
    var bank = mk('div', 'cfg-bank');
    shuffle(words.concat(d.extra || [])).forEach(function (w) {
      var c = btn('cfg-chip', w, function () {
        var target = active && !active._chip ? active : firstEmpty();
        if (!target) return;
        target.textContent = w;
        target._chip = c;
        target.classList.remove('cfg-bad');
        c.disabled = true;
        setActive(firstEmpty());
      });
      bank.appendChild(c);
    });
    root.appendChild(bank);
    var msg = mk('p', 'cfg-msg');
    var sb = scoreBar();
    sb.set('0 / ' + slots.length);
    root.appendChild(btn('cfg-btn', T.revisar, check));
    root.appendChild(btn('cfg-btn cfg-sec', T.reintentar, function () {
      slots.forEach(function (s) { if (!s.classList.contains('cfg-ok')) clearSlot(s); });
      msg.textContent = '';
      setActive(firstEmpty());
    }));
    root.appendChild(msg);
    root.appendChild(sb.el);
    setActive(slots[0]);

    function firstEmpty() { for (var i = 0; i < slots.length; i++) if (!slots[i]._chip) return slots[i]; return null; }
    function setActive(s) {
      slots.forEach(function (x) { x.classList.remove('cfg-act'); });
      active = s;
      if (s) s.classList.add('cfg-act');
    }
    function clearSlot(s) {
      if (s._chip) s._chip.disabled = false;
      s._chip = null;
      s.textContent = ' ';
      s.classList.remove('cfg-bad');
    }
    function check() {
      var ok = 0;
      if (slots.some(function (s) { return s._chip && s.textContent !== s._answer; })) limpioH = false;
      slots.forEach(function (s) {
        if (!s._chip) return;
        if (s.textContent === s._answer) { s.classList.add('cfg-ok'); s.classList.remove('cfg-act'); s.disabled = true; ok++; }
        else s.classList.add('cfg-bad');
      });
      var done = slots.filter(function (s) { return s.classList.contains('cfg-ok'); }).length;
      sb.set(done + ' / ' + slots.length);
      if (done === slots.length) { msg.className = 'cfg-msg cfg-ok'; msg.textContent = T.terminado; suena('correcto2'); if (limpioH) celebra(); }
      else { msg.className = 'cfg-msg cfg-bad'; msg.textContent = T.incorrecto; suena('incorrecto'); }
    }
    return root;
  }

  /* =========================================================
     3) PAREJAS — unir cada elemento con su pareja
     datos: {"tipo":"parejas","pares":[["이름은","[이르믄]"], …]}
     ========================================================= */
  function juegoParejas(d) {
    var root = mk('div', 'cfg', [mk('p', 'cfg-help', [d.ayuda || T.tocaPar])]);
    var left = mk('div', 'cfg-col'), right = mk('div', 'cfg-col');
    var selL = null, selR = null, done = 0, total = d.pares.length, limpioP = true;
    var sb = scoreBar();
    sb.set('0 / ' + total);
    var L = d.pares.map(function (p, i) { return { t: p[0], i: i }; });
    var R = d.pares.map(function (p, i) { return { t: p[1], i: i }; });
    shuffle(L).forEach(function (x) { left.appendChild(card(x, 'L')); });
    shuffleNot(R).forEach(function (x) { right.appendChild(card(x, 'R')); });
    root.appendChild(mk('div', 'cfg-pairs', [left, right]));
    root.appendChild(sb.el);

    function card(x, side) {
      var c = btn('cfg-card', x.t, function () {
        if (c.disabled) return;
        if (side === 'L') { if (selL) selL.classList.remove('cfg-sel'); selL = c; }
        else { if (selR) selR.classList.remove('cfg-sel'); selR = c; }
        c.classList.add('cfg-sel');
        if (selL && selR) {
          var a = selL, b = selR;
          selL = selR = null;
          a.classList.remove('cfg-sel'); b.classList.remove('cfg-sel');
          if (a._i === b._i) {
            a.classList.add('cfg-ok'); b.classList.add('cfg-ok');
            a.disabled = b.disabled = true;
            suena('correcto2');
            done++;
            sb.set(done + ' / ' + total + (done === total ? '  ·  ' + T.terminado : ''));
            if (done === total && limpioP) celebra();
          } else {
            limpioP = false;
            a.classList.add('cfg-bad'); b.classList.add('cfg-bad');
            suena('incorrecto');
            setTimeout(function () { a.classList.remove('cfg-bad'); b.classList.remove('cfg-bad'); }, 600);
          }
        }
      });
      c._i = x.i;
      return c;
    }
    return root;
  }

  /* =========================================================
     4) ORDENAR — armar la oración en orden
     datos: {"tipo":"ordenar","items":[{"piezas":["네,","엄마도","남미","사람이에요."],"pista":"…"}]}
     ========================================================= */
  function juegoOrdenar(d) {
    var root = mk('div', 'cfg', [mk('p', 'cfg-help', [d.ayuda || T.tocaOrden])]);
    var total = d.items.length, done = 0, limpioO = true;
    var sb = scoreBar();
    sb.set('0 / ' + total);
    d.items.forEach(function (it, ii) {
      var box = mk('div', 'cfg-ord');
      if (it.pista) box.appendChild(mk('p', 'cfg-hint', [(ii + 1) + '. ' + it.pista]));
      var ans = mk('div', 'cfg-ans');
      var pcs = mk('div', 'cfg-pcs');
      var placed = [];
      shuffleNot(it.piezas).forEach(function (w) {
        var c = btn('cfg-chip', w, function () {
          if (ans.classList.contains('cfg-ok')) return;
          ans.classList.remove('cfg-bad');
          c.disabled = true;
          var a = btn('cfg-chip', w, function () {
            if (ans.classList.contains('cfg-ok')) return;
            ans.classList.remove('cfg-bad');
            ans.removeChild(a);
            placed.splice(placed.indexOf(a), 1);
            c.disabled = false;
          });
          placed.push(a);
          ans.appendChild(a);
          if (placed.length === it.piezas.length) {
            var got = placed.map(function (x) { return x.textContent; }).join(' ');
            var main = it.piezas.join(' ');
            var alts = (it.alts || []).map(function (a) { return Array.isArray(a) ? a.join(' ') : a; });
            if (got === main || alts.indexOf(got) !== -1) {
              ans.classList.add('cfg-ok');
              suena('correcto2');
              var others = [main].concat(alts).filter(function (x) { return x !== got; });
              if (others.length) omsg.textContent = '✓ ' + T.tambien + ' ' + others.join(' / ') + (it.nota ? ' · ' + it.nota : ' · ' + T.ordenLibre);
              done++;
              sb.set(done + ' / ' + total + (done === total ? '  ·  ' + T.terminado : ''));
              if (done === total && limpioO) celebra();
            } else { limpioO = false; ans.classList.add('cfg-bad'); suena('incorrecto'); }
          }
        });
        pcs.appendChild(c);
      });
      var omsg = mk('p', 'cfg-ord-msg');
      box.appendChild(ans);
      box.appendChild(pcs);
      box.appendChild(omsg);
      root.appendChild(box);
    });
    root.appendChild(sb.el);
    return root;
  }

  /* =========================================================
     5) ESCRIBE — "Inténtalo tú": el estudiante escribe la forma con su teclado
     datos: {"tipo":"escribe","items":[{"p":"학생 (estudiante)","r":"학생이에요"}, …],"pista":"…"}
     "r" puede ser un texto o una lista de respuestas aceptadas.
     La revisión ignora espacios y la puntuación final (. ? ! ,).
     ========================================================= */
  function normEscribe(s) {
    s = String(s || '');
    if (s.normalize) s = s.normalize('NFC');
    return s.replace(/[\s.?!,~·'"]/g, '');
  }
  function juegoEscribe(d) {
    var root = mk('div', 'cfg cfg-esc', [d.ayuda === '' ? null : mk('p', 'cfg-help', [d.ayuda || T.escribe])]);
    var total = d.items.length, right = 0;
    var sb = scoreBar();
    sb.set('0 / ' + total);
    d.items.forEach(function (it, ii) {
      var ok = (Array.isArray(it.r) ? it.r : [it.r]);
      var okN = ok.map(normEscribe);
      var fails = 0, done = false;
      var inp = mk('input', 'cfg-esc-in', null, { type: 'text', lang: 'ko', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': (ii + 1) + '. ' + it.p });
      var msg = mk('div', 'cfg-esc-msg');
      var check = btn('cfg-btn cfg-esc-b', T.revisar, revisar);
      var row = mk('div', 'cfg-esc-row', [
        mk('div', 'cfg-esc-p', [(ii + 1) + '. ' + it.p]),
        mk('div', 'cfg-esc-act', [inp, check]),
        msg
      ]);
      function revisar() {
        if (done) return;
        var v = normEscribe(inp.value);
        msg.className = 'cfg-esc-msg';
        if (!v) { msg.classList.add('cfg-bad'); msg.textContent = T.escribeVacio; return; }
        if (okN.indexOf(v) !== -1) {
          done = true;
          if (!fails) right++;
          inp.disabled = true; check.disabled = true;
          row.classList.add('cfg-ok');
          msg.classList.add('cfg-ok');
          suena('correcto1');
          msg.textContent = T.correcto + ' ' + ok[0];
          sb.set(right + ' / ' + total);
          if (right === total) celebra();
          return;
        }
        fails++;
        suena('incorrecto');
        row.classList.remove('cfg-bad'); void row.offsetWidth; row.classList.add('cfg-bad');
        msg.classList.add('cfg-bad');
        msg.textContent = d.pista || T.incorrecto;
        if (fails >= 2 && !row.querySelector('.cfg-esc-ver')) {
          var ver = btn('cfg-esc-ver', T.verRespuesta, function () {
            done = true;
            inp.value = ok[0];
            inp.disabled = true; check.disabled = true;
            ver.remove();
            msg.className = 'cfg-esc-msg';
            msg.textContent = T.respuesta + ' ' + ok[0];
          });
          row.appendChild(ver);
        }
      }
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); revisar(); }
      });
      inp.addEventListener('input', function () { if (!done) { msg.textContent = ''; msg.className = 'cfg-esc-msg'; row.classList.remove('cfg-bad'); } });
      root.appendChild(row);
    });
    root.appendChild(sb.el);
    return root;
  }

  /* =========================================================
     6) MEMORIA — voltear cartas (palabra coreana ↔ significado)
     datos: {"tipo":"memoria","pares":[["취미","pasatiempo"], …],"porRonda":10}
     Con más de «porRonda» pares (10 por defecto) se juega en rondas.
     ========================================================= */
  function juegoMemoria(d) {
    var root = mk('div', 'cfg cfg-mem', [mk('p', 'cfg-help', [d.ayuda || T.memoria])]);
    var por = d.porRonda || 10, rondas = [];
    for (var i = 0; i < d.pares.length; i += por) rondas.push(d.pares.slice(i, i + por));
    var head = mk('p', 'cfg-mem-head');
    var grid = mk('div', 'cfg-mem-grid');
    var next = btn('cfg-btn', T.sigRonda, function () { ronda(r + 1); });
    var sb = scoreBar(), r = 0, found = 0, tries = 0;
    root.appendChild(head); root.appendChild(grid); root.appendChild(next); root.appendChild(sb.el);
    function puntaje() { sb.set(found + ' / ' + d.pares.length + '  ·  ' + T.intentos + ': ' + tries + (found === d.pares.length ? '  ·  ' + T.terminado : '')); }
    function ronda(k) {
      r = k; grid.innerHTML = ''; next.style.display = 'none';
      head.textContent = rondas.length > 1 ? T.ronda + ' ' + (k + 1) + ' ' + T.deRonda + ' ' + rondas.length : '';
      head.style.display = rondas.length > 1 ? '' : 'none';
      var cartas = [];
      rondas[k].forEach(function (p, pi) { cartas.push({ t: p[0], i: pi, ko: true }); cartas.push({ t: p[1], i: pi, ko: false }); });
      var abiertas = [], bloqueo = false, hechos = 0;
      shuffle(cartas).forEach(function (c) {
        var el = btn('cfg-mem-card', '', function () {
          if (bloqueo || el.classList.contains('cfg-open') || el.classList.contains('cfg-ok')) return;
          el.classList.add('cfg-open'); el.textContent = c.t; pop(el);
          abiertas.push({ el: el, c: c });
          if (abiertas.length < 2) return;
          tries++;
          var a = abiertas[0], b = abiertas[1]; abiertas = [];
          if (a.c.i === b.c.i && a.c.ko !== b.c.ko) {
            a.el.classList.add('cfg-ok'); b.el.classList.add('cfg-ok');
            a.el.disabled = b.el.disabled = true;
            found++; hechos++; suena('correcto2'); puntaje();
            if (hechos === rondas[k].length && k + 1 < rondas.length) next.style.display = '';
            if (found === d.pares.length) { root.appendChild(otra); celebra(); }
          } else {
            bloqueo = true; suena('incorrecto'); puntaje();
            a.el.classList.add('cfg-bad'); b.el.classList.add('cfg-bad');
            setTimeout(function () {
              [a.el, b.el].forEach(function (x) { x.classList.remove('cfg-open', 'cfg-bad'); x.textContent = ''; });
              bloqueo = false;
            }, 1000);
          }
        });
        if (c.ko) el.setAttribute('lang', 'ko'); else el.classList.add('cfg-mem-es');
        grid.appendChild(el);
      });
    }
    var otra = btn('cfg-btn cfg-sec', T.otraVez, function () { found = 0; tries = 0; if (otra.parentNode) otra.parentNode.removeChild(otra); puntaje(); ronda(0); });
    puntaje(); ronda(0);
    return root;
  }

  /* =========================================================
     7) LECTURA — texto con palabras que se tocan para ver su significado
     datos: {"tipo":"lectura","titulo":"…","frases":[{"t":"오늘은 …","c":[["오늘은","hoy"], …],"tr":"Hoy …"}]}
     Cada grupo de "c" marca las palabras del texto que muestran ese significado.
     ========================================================= */
  function limpiaTok(t) { return String(t).replace(/[.,?!·‘’'"«»()]/g, ''); }
  function juegoLectura(d) {
    var root = mk('div', 'cfg cfg-lec', [d.ayuda === '' ? null : mk('p', 'cfg-help', [d.ayuda || T.lecturaAyuda])]);
    var box = mk('div', 'cfg-lec-box');
    if (d.titulo) box.appendChild(mk('p', 'cfg-lec-tit', [d.titulo]));
    var texto = mk('p', 'cfg-lec-txt', null, { lang: 'ko' });
    var card = mk('div', 'cfg-lec-card');
    var abierta = null;
    function cierra() { if (abierta) abierta.forEach(function (w) { w.classList.remove('cfg-on'); }); abierta = null; card.style.display = 'none'; }
    d.frases.forEach(function (f, fi) {
      var toks = f.t.split(/\s+/), grupo = new Array(toks.length), ptr = 0;
      (f.c || []).forEach(function (c, ci) {
        var ct = c[0].split(/\s+/).map(limpiaTok);
        for (var i = ptr; i + ct.length <= toks.length; i++) {
          var ok = true;
          for (var k = 0; k < ct.length; k++) if (limpiaTok(toks[i + k]) !== ct[k] || grupo[i + k] !== undefined) { ok = false; break; }
          if (ok) { for (var k2 = 0; k2 < ct.length; k2++) grupo[i + k2] = ci; ptr = i + ct.length; break; }
        }
      });
      var spans = {};
      toks.forEach(function (tk, ti) {
        if (ti || fi) texto.appendChild(document.createTextNode(' '));
        var g = grupo[ti];
        if (g === undefined) { texto.appendChild(document.createTextNode(tk)); return; }
        var w = mk('span', 'cfg-lec-w', [tk]);
        (spans[g] = spans[g] || []).push(w);
        w.addEventListener('click', function (ev) {
          ev.stopPropagation();
          var lista = spans[g];
          if (abierta === lista) { cierra(); return; }
          cierra();
          lista.forEach(function (x) { x.classList.add('cfg-on'); });
          abierta = lista;
          card.innerHTML = '';
          card.appendChild(mk('b', '', [f.c[g][0]]));
          card.appendChild(mk('span', '', [f.c[g][1]]));
          card.style.display = 'block';
          var r = w.getBoundingClientRect(), rb = box.getBoundingClientRect();
          var left = Math.max(0, Math.min(r.left - rb.left, rb.width - 260));
          card.style.left = left + 'px';
          card.style.top = (r.bottom - rb.top + 8) + 'px';
        });
        texto.appendChild(w);
      });
    });
    box.appendChild(texto);
    box.appendChild(card);
    root.appendChild(box);
    var tr = mk('div', 'cfg-lec-tr', [d.frases.map(function (f) { return f.tr; }).join(' ')]);
    tr.style.display = 'none';
    var b = btn('cfg-btn cfg-sec', T.verTraduccion, function () {
      var ver = tr.style.display === 'none';
      tr.style.display = ver ? 'block' : 'none';
      b.textContent = ver ? T.ocultarTraduccion : T.verTraduccion;
    });
    root.appendChild(b);
    root.appendChild(tr);
    document.addEventListener('click', function (ev) { if (abierta && !box.contains(ev.target)) cierra(); });
    box.addEventListener('click', function () { cierra(); });
    return root;
  }

  var JUEGOS = { lectura: juegoLectura, memoria: juegoMemoria, opciones: juegoOpciones, huecos: juegoHuecos, parejas: juegoParejas, ordenar: juegoOrdenar, escribe: juegoEscribe };

  /* ---------- lectura de datos ---------- */
  // El editor de GHL parte las líneas largas: se normalizan los espacios antes de leer
  function parseData(txt) {
    var raw = String(txt).replace(/^\s*CF-JUEGO\s*/, '')
      .replace(/[\u201C\u201D\u201E\u2033]/g, '"')
      .replace(/\s+/g, ' ');
    return JSON.parse(raw);
  }

  function mountGame(box, data, keepEl) {
    var make = JUEGOS[data.tipo];
    if (!make) { console.warn('[Coreanófilos juegos] tipo desconocido:', data.tipo); return; }
    var game;
    try { game = make(data); } catch (e) { console.warn('[Coreanófilos juegos] error al dibujar:', e); return; }
    var kids = box.children;
    for (var k = 0; k < kids.length; k++) {
      var kid = kids[k];
      if (kid === keepEl) continue;
      var keep = data.mantener && (kid.textContent || '').indexOf(data.mantener) !== -1;
      if (!keep) kid.style.display = 'none';
    }
    game.setAttribute('data-cfg-game', data.tipo);
    box.appendChild(game);
  }

  function buildGames() {
    // Formato principal: <div class="cf-juego" data-cf='{...}'>
    var boxes = document.querySelectorAll('.cf-juego[data-cf]');
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      if (box.getAttribute('data-cfg-done')) continue;
      box.setAttribute('data-cfg-done', '1');
      var data;
      try { data = parseData(box.getAttribute('data-cf')); }
      catch (e) { console.warn('[Coreanófilos juegos] datos inválidos:', e); continue; }
      mountGame(box, data, null);
    }
    // Formato anterior (respaldo): párrafo oculto que empieza con CF-JUEGO
    var ps = document.querySelectorAll('p');
    for (var j = 0; j < ps.length; j++) {
      var p = ps[j];
      if (p.getAttribute('data-cfg-done')) continue;
      var txt = p.textContent || '';
      if (txt.replace(/^\s+/, '').indexOf('CF-JUEGO') !== 0) continue;
      p.setAttribute('data-cfg-done', '1');
      p.style.display = 'none';
      var d2;
      try { d2 = parseData(txt); } catch (e2) { console.warn('[Coreanófilos juegos] datos inválidos:', e2); continue; }
      if (p.parentElement) mountGame(p.parentElement, d2, p);
    }
  }

  /* ---------- marcadores: párrafos ocultos que empiezan con CF- ----------
     (GHL conserva los estilos al mostrar la lección, pero borra clases y data-*) */
  function markers(prefix) {
    var out = [], ps = document.querySelectorAll('p');
    for (var i = 0; i < ps.length; i++) {
      var t = (ps[i].textContent || '').replace(/^\s+/, '');
      if (t.indexOf(prefix) === 0 && !ps[i].getAttribute('data-cfg-done')) out.push(ps[i]);
    }
    return out;
  }

  /* ---------- bloques ocultables (reemplazan a <details>, que GHL borra) ---------- */
  function makeToggle(el, title, soft) {
    var b = btn('cfg-toggle' + (soft ? ' cfg-sec' : ''), title + ' ', function () {
      var open = el.style.display !== 'none';
      el.style.display = open ? 'none' : '';
      b.classList.toggle('cfg-open', !open);
    });
    b.appendChild(mk('b', '', ['\u203A']));
    if (el.style.width) b.style.width = el.style.width; // mismo ancho que la caja
    el.style.display = 'none';
    el.insertAdjacentElement('beforebegin', b);
  }

  function buildToggles() {
    // Marcador: <p style="display:none">CF-OCULTAR Ver la conversación completa</p> dentro de la caja
    markers('CF-OCULTAR').forEach(function (p) {
      p.setAttribute('data-cfg-done', '1');
      p.style.display = 'none';
      var box = p.parentElement;
      if (!box || box.getAttribute('data-cfg-done')) return;
      box.setAttribute('data-cfg-done', '1');
      var raw = (p.textContent || '').replace(/\s+/g, ' ').trim();
      var soft = /^CF-OCULTAR-SUAVE/.test(raw);
      var title = raw.replace(/^CF-OCULTAR(-SUAVE)?\s*/, '') || 'Ver';
      makeToggle(box, title, soft);
    });
    // Respaldo: clase cf-ocultar
    Array.prototype.forEach.call(document.querySelectorAll('.cf-ocultar'), function (el) {
      if (el.getAttribute('data-cfg-done')) return;
      el.setAttribute('data-cfg-done', '1');
      makeToggle(el, el.getAttribute('data-cf-titulo') || 'Ver', el.getAttribute('data-cf-estilo') === 'suave');
    });
  }

  /* ---------- etiquetas de pista, onda de sonido y diálogos ---------- */
  function styleSpans(el) {
    el.classList.add('cf-pistas');
    var sp = el.querySelectorAll('span');
    for (var i = 0; i < sp.length; i++) {
      var t = (sp[i].textContent || '').trim();
      if (i === 0) sp[i].classList.add('cfg-p-main');
      else if (/^Con texto$/i.test(t)) sp[i].classList.add('cfg-p-on');
    }
  }

  function addWave(after) {
    var w = mk('div', 'cf-onda');
    [14, 26, 38, 22, 32, 16, 28, 40, 20, 30, 12, 24].forEach(function (h, i) {
      var bar = mk('i');
      bar.style.height = h + 'px';
      bar.style.animationDelay = (i * 0.12) + 's';
      w.appendChild(bar);
    });
    after.insertAdjacentElement('afterend', w);
  }

  var NOMBRES = { '민호': '', '마리아': 'cfg-who-maria', '유진': 'cfg-who-yujin' };

  function buildDecor() {
    // Etiquetas de pista: un bloque que dice "PISTA N Lenta Sin texto" (GHL borra los <span>,
    // así que se reconstruyen desde el texto)
    Array.prototype.forEach.call(document.querySelectorAll('div, p'), function (el) {
      if (el.getAttribute('data-cfg-pistas') || el.querySelector('div, p, audio, table')) return;
      var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
      // Solo la etiqueta en mayúsculas seguida de etiquetas conocidas (no los títulos "Pista 1" de las respuestas)
      var m = txt.match(/^PISTA\s*(\d+)((?:\s*[·•|]?\s*(?:Sin texto|Con texto|Lenta|Natural|R[aá]pida))*)$/);
      if (!m) return;
      var tags = m[2].match(/Sin texto|Con texto|Lenta|Natural|R[aá]pida/g) || [];
      el.setAttribute('data-cfg-pistas', '1');
      while (el.firstChild) el.removeChild(el.firstChild);
      el.appendChild(mk('span', '', ['PISTA ' + m[1]]));
      tags.forEach(function (t) { el.appendChild(document.createTextNode(' ')); el.appendChild(mk('span', '', [t])); });
      styleSpans(el);
    });
    // Onda de sonido: <p style="display:none">CF-ONDA</p>
    markers('CF-ONDA').forEach(function (p) {
      p.setAttribute('data-cfg-done', '1');
      p.style.display = 'none';
      addWave(p);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.cf-onda'), function (el) {
      if (el.getAttribute('data-cfg-done') || el.children.length) return;
      el.setAttribute('data-cfg-done', '1');
      var tmp = mk('span'); el.appendChild(tmp); addWave(tmp); el.removeChild(tmp);
      var made = el.querySelector('.cf-onda'); if (made) { while (made.firstChild) el.appendChild(made.firstChild); el.removeChild(made); }
    });
    // Personajes en diálogos: <strong>민호</strong> seguido de un salto de línea
    Array.prototype.forEach.call(document.querySelectorAll('strong'), function (st) {
      if (st.classList.contains('cfg-who')) return;
      var t = (st.textContent || '').trim();
      if (!Object.prototype.hasOwnProperty.call(NOMBRES, t)) return;
      var next = st.nextSibling;
      while (next && next.nodeType === 3 && !next.nodeValue.trim()) next = next.nextSibling;
      if (!next || next.nodeName !== 'BR') return;
      st.classList.add('cfg-who');
      if (NOMBRES[t]) st.classList.add(NOMBRES[t]);
    });
  }

  /* ---------- botones de velocidad bajo cada audio ---------- */
  function buildSpeed() {
    var auds = document.querySelectorAll('audio');
    Array.prototype.forEach.call(auds, function (a) {
      if (a.getAttribute('data-cfg-speed')) return;
      a.setAttribute('data-cfg-speed', '1');
      var host = a.parentElement && a.parentElement.tagName === 'P' ? a.parentElement : a;
      var row = mk('div', 'cfg-speed', [mk('small', '', [T.velocidad])]);
      var bs = [];
      VELOCIDADES.forEach(function (v) {
        var b = btn('cfg-sp' + (v === 1 ? ' cfg-on' : ''), v + '×', function () {
          a.defaultPlaybackRate = v;
          a.playbackRate = v;
          a._cfgRate = v;
          bs.forEach(function (x) { x.classList.remove('cfg-on'); });
          b.classList.add('cfg-on');
        });
        bs.push(b);
        row.appendChild(b);
      });
      host.insertAdjacentElement('afterend', row);
      a.addEventListener('play', function () { if (this._cfgRate && this.playbackRate !== this._cfgRate) this.playbackRate = this._cfgRate; });
    });
  }

  // Curso Preparación TOPIK: los juegos usan el estilo de vidrio y morado
  var CURSO_TOPIK = 'd4ca0d12-71eb-47d5-9300-d5286bd7bede';
  function marcarCurso() {
    var topik = !!window.CF_FORZAR_TOPIK || location.href.indexOf(CURSO_TOPIK) !== -1;
    if (document.documentElement.classList.contains('cfg-topik') !== topik)
      document.documentElement.classList.toggle('cfg-topik', topik);
  }

  /* Aparición suave al hacer scroll (v1.1). Solo esconde lo que está debajo de la pantalla;
     si algo falla, el contenido se queda visible. */
  var revObs = null;
  function buildReveal() {
    if (!window.IntersectionObserver) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!revObs) revObs = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.style.transitionDelay = Math.min(n++ * 120, 600) + 'ms';
        el.classList.add('cfg-rv-in');
        revObs.unobserve(el);
        setTimeout(function () { el.style.transitionDelay = ''; }, 1600);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    var sel = document.querySelectorAll('div[style*="backdrop-filter"], div[style*="border-radius:14px"], div[style*="border-radius: 14px"], .cfg-q, .cfg-ord, .cfg-esc-row');
    var h = window.innerHeight || 800;
    Array.prototype.forEach.call(sel, function (el) {
      if (el.getAttribute('data-cfg-rv')) return;
      el.setAttribute('data-cfg-rv', '1');
      if (el.closest && el.closest('.cfg-rv')) return; // no animar dentro de algo que ya se anima
      var r = el.getBoundingClientRect();
      if (r.top < h) return; // lo que ya se ve no se toca
      if (r.height > h * 0.7) return; // las secciones largas no se mueven enteras: se animan sus tarjetas
      el.classList.add('cfg-rv');
      revObs.observe(el);
    });
  }

  function run() {
    try { marcarCurso(); } catch (e) { console.warn(e); }
    try { addStyles(); } catch (e) { console.warn(e); }
    try { buildGames(); } catch (e) { console.warn('[Coreanófilos juegos]', e); }
    try { buildToggles(); } catch (e) { console.warn('[Coreanófilos juegos] ocultables', e); }
    try { buildDecor(); } catch (e) { console.warn('[Coreanófilos juegos] decoración', e); }
    try { buildSpeed(); } catch (e) { console.warn('[Coreanófilos juegos] audio', e); }
    try { buildReveal(); } catch (e) { console.warn('[Coreanófilos juegos] scroll', e); }
  }

  var timer;
  var obs = new MutationObserver(function () { clearTimeout(timer); timer = setTimeout(run, 300); });
  function start() {
    console.log('[Coreanófilos] Mini juegos cargados ✅ v1.4.0');
    run();
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
