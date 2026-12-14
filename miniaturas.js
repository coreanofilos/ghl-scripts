/* Coreanófilos — miniaturas de las lecciones (v4.2.1, diseño "A3"; curso Preparación TOPIK con diseño "C")
   Reemplaza la imagen de cada material de la lista del curso por una tarjeta pastel:
   color e ícono según el tipo de material, etiqueta con el tema de la lección,
   ondas suaves y partículas flotando.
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
    "route": "<path d=\"M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0\" /> <path d=\"M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4\" /> <path d=\"M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5\" />",
    "language": "<path d=\"M9 6.371c0 4.418 -2.239 6.629 -5 6.629\" /> <path d=\"M4 6.371h7\" /> <path d=\"M5 9c0 2.144 2.252 3.908 6 4\" /> <path d=\"M12 20l4 -9l4 9\" /> <path d=\"M19.1 18h-6.2\" /> <path d=\"M6.694 3l.793 .582\" />"
    };

  // Tema de cada lección (0 = Fundamentos): ícono + nombre corto para la etiqueta
  var TEMAS = {
    0: ['writing', 'Hangul'], 1: ['id', 'Presentación'], 2: ['run', 'Actividades'], 3: ['map-pin', 'Lugares'],
    4: ['cloud-rain', 'Clima'], 5: ['calendar', 'Números'], 6: ['shopping-bag', 'Compras'], 7: ['calendar-plus', 'Planes'],
    8: ['bus', 'Transporte'], 9: ['moon-stars', 'Sueños'], 10: ['heartbeat', 'Salud'], 11: ['puzzle', 'Habilidades'],
    12: ['mood-smile', 'Apariencia'], 13: ['message-circle', 'Opiniones'], 14: ['briefcase', 'Trabajo'], 15: ['news', 'Noticias'],
    16: ['music', 'Cultura pop'], 17: ['books', 'Gramática'], 18: ['award', 'Coreano formal']
  };

  // Tipo de material (por el título). El primero que coincide gana.
  // a, b = degradado pastel · acc = color del tipo · dk = texto oscuro · pill = texto de la etiqueta
  var TIPOS = [
    { re: /^¡?\s*Un vistazo a tu recorrido/i, es: 'Tu recorrido', icon: 'route', a: '#EDE4FF', b: '#FFF1C7', acc: '#6200F3', dk: '#4500AB', pill: '#FFFFFF' },
    { re: /^¡?\s*Un vistazo/i, es: 'Resumen', icon: 'sparkles', a: '#EDE4FF', b: '#FFF1C7', acc: '#6200F3', dk: '#4500AB', pill: '#FFFFFF' },
    { re: /^Pr[aá]ctica de Escucha/i, es: 'Escucha', icon: 'headphones', a: '#DDF7F1', b: '#E7E3FF', acc: '#14B8A6', dk: '#134E4A', pill: '#FFFFFF' },
    { re: /^Lista de Vocabulario/i, es: 'Vocabulario', icon: 'vocabulary', a: '#E0F2FE', b: '#EDE7FF', acc: '#0EA5E9', dk: '#075985', pill: '#FFFFFF' },
    { re: /^Material de Clase/i, es: 'Material de clase', icon: 'book', a: '#EDE4FF', b: '#F8F3FF', acc: '#7C3AED', dk: '#4C1D95', pill: '#FFFFFF' },
    { re: /^Lectura y Pronunciaci/i, es: 'Lectura', icon: 'language', a: '#DCFCE7', b: '#EDE7FF', acc: '#22C55E', dk: '#14532D', pill: '#FFFFFF' },
    { re: /^(Tarea|C[aá]psula)/i, es: 'Cápsula', icon: 'notebook', a: '#FCE7F3', b: '#EDE7FF', acc: '#EC4899', dk: '#831843', pill: '#FFFFFF' },
    { re: /^Repaso/i, es: 'Repaso', icon: 'repeat', a: '#FFEDD5', b: '#F3E8FF', acc: '#F97316', dk: '#7C2D12', pill: '#FFFFFF' },
    { re: /(Quiz|Conocimiento)/i, es: 'Quiz', icon: 'trophy', a: '#FFF1C7', b: '#FDE7F3', acc: '#F5B400', dk: '#7A5200', pill: '#5B3A00' }
  ];
  var OTRO = { es: 'Material', icon: 'book', a: '#EDE4FF', b: '#F8F3FF', acc: '#7C3AED', dk: '#4C1D95', pill: '#FFFFFF' };

  // Curso Preparación TOPIK: sus propios tipos de lección (solo se usan dentro de ese curso).
  // Títulos: "1. -이에요 / -예요" (gramática), "Práctica de la semana", "Simulacro TOPIK I",
  // "1. Repaso: …", "1. Simulacro: …", y las lecciones de "Antes de empezar" y del índice.
  var CURSO_TOPIK = 'd4ca0d12-71eb-47d5-9300-d5286bd7bede';
  var TIPOS_TOPIK = [
    { re: /^Pr[aá]ctica de la semana/i, es: 'Práctica', icon: 'puzzle', acc: '#0E7490', a: '#E0F2FE', b: '#EDE7FF', dk: '#075985', pill: '#FFFFFF', c: 'prac' },
    { re: /^(\d{1,3}\.\s*)?Simulacro/i, es: 'Simulacro', icon: 'trophy', acc: '#B45309', a: '#FFF1C7', b: '#FDE7F3', dk: '#7A5200', pill: '#FFFFFF', c: 'sim' },
    { re: /^(\d{1,3}\.\s*)?Repaso/i, es: 'Repaso', icon: 'repeat', acc: '#C2410C', a: '#FFEDD5', b: '#F3E8FF', dk: '#7C2D12', pill: '#FFFFFF', c: 'rep' },
    { re: /^Las \d+ gram[aá]ticas/i, es: 'Índice', icon: 'books', acc: '#4500AB', a: '#EDE4FF', b: '#FFF1C7', dk: '#4500AB', pill: '#FFFFFF', c: 'ind' },
    { re: /^Prueba de nivel/i, es: 'Prueba', icon: 'award', acc: '#BE185D', a: '#FCE7F3', b: '#EDE7FF', dk: '#831843', pill: '#FFFFFF', c: 'ant' },
    { re: /^(¿?\s*Qu[eé] es el TOPIK|C[oó]mo leer las preguntas|Trucos para el examen)/i, es: 'Antes', icon: 'route', acc: '#15803D', a: '#DCFCE7', b: '#EDE7FF', dk: '#14532D', pill: '#FFFFFF', c: 'ant' },
    { re: /^(\d{1,3})\.\s*\S/, es: 'Gramática', icon: 'language', acc: '#7B28CD', a: '#EDE4FF', b: '#F8F3FF', dk: '#4C1D95', pill: '#FFFFFF', gram: true, c: 'gram' }
  ];
  var RE_MATERIAL_TOPIK = /^(?:\d+\s+)?(?:\d{1,3}\.\s*\S|Pr[aá]ctica de la semana|Repaso|Simulacro|¿?\s*Qu[eé] es el TOPIK|C[oó]mo leer las preguntas|Trucos para el examen|Prueba de nivel|Las \d+ gram[aá]ticas)/i;

  // Significado en español de cada gramática (número global 1–223). Fuente: Sheet "Currículo TOPIK", columna G.
  var SIGNIFICADOS = ["ser", "no ser", "tener · haber · estar", "esto · eso · aquello / aquí · ahí · allá", "marca de quién o qué se habla", "marca el sujeto (enfoque)", "marca la cosa (objeto)", "también", "en, a (lugar y tiempo)", "en (lugar donde se hace algo)", "de (posesión)", "y, con (entre sustantivos)", "presente (forma educada)", "pasado (forma educada)", "forma formal: afirmar y preguntar", "qué · quién · dónde · cuándo · por qué · cómo · cuántos", "no (antes del verbo)", "no poder (antes del verbo)", "no · no poder (forma larga)", "y · por eso · pero · sin embargo", "números para fechas, dinero y minutos", "números para contar, horas y edad", "palabras para contar cosas y personas", "¿qué hora es? · ¿qué día es?", "y (une acciones o hechos)", "pero", "porque, por eso", "porque (+ pedido o sugerencia)", "querer (yo · otra persona)", "tener la intención de", "futuro: voy a…", "decidir, quedar en", "poder · no poder", "saber · no saber hacer algo", "tener que", "poder, tener permiso", "por favor, haga…", "no haga…", "hágame el favor de…", "no se debe…", "¿hacemos…? · ¿qué tal si…?", "hagamos…", "lo haré (promesa)", "¿quieres…?", "a (una persona)", "de (una persona)", "en, por (medio · dirección)", "desde ~ hasta", "más que", "solo", "solo, nada más que (+ negativo)", "o · ¡tanto como!", "antes de", "después de", "después de terminar", "cuando · mientras", "estar haciendo", "probar, intentar", "haber hecho · nunca haber hecho", "hace ~ que", "ir · venir a (hacer algo)", "para (con una intención)", "si · cuando", "y luego (secuencia)", "que… (verbo, presente)", "que… (verbo, pasado)", "describe un sustantivo", "que… (futuro)", "irregular ㅂ", "irregular ㄷ", "irregular 르", "irregulares ㄹ · ㅅ · ㅎ", "o (entre dos acciones)", "pero · da el contexto", "mientras (a la vez)", "estaba haciendo… y (algo cambia)", "parece que", "suposición · intención", "volverse (con adjetivos)", "llegar a, terminar por", "¡qué…! (sorpresa)", "¿verdad?", "es que… (respuesta suave)", "convierte un verbo en sustantivo", "respeto hacia quien hace la acción", "comer · dormir · estar (con respeto)", "a · sujeto (con respeto)", "hacer algo por alguien mayor", "porque · por (causa)", "estado (algo quedó así)", "aunque", "como · cada · alrededor de", "habla informal (반말)", "¡ah, así que…! (descubrir)", "ya sabes que…", "es que… (explicar el motivo)", "vi que… (contar lo que observé)", "pero si… (contradecir con suavidad)", "creo que… (suposición)", "¡cómo que…! (sorpresa)", "¡qué va! (rechazar un elogio)", "debí haber…", "tenía que haber…", "ojalá…", "dice que… (afirmación)", "pregunta si… (pregunta)", "propone que… (sugerencia)", "dice que haga… (orden)", "dice que es…", "dice que… (forma corta)", "¿es cierto que…? (he oído que)", "¿cómo que…? (repetir para confirmar)", "por estar haciendo… (no pude)", "por culpa de… (algo inesperado)", "gracias a…", "por culpa de…", "quizás porque…", "como…, al ver que…", "porque (escrito formal)", "por el alboroto de…", "en cuanto…", "tan pronto como…", "mientras (en ese rato)", "después de… (y entonces)", "tal como estaba, sin…", "para (objetivo)", "para que · hasta que", "de modo que", "con el fin de (formal)", "aprovechando para… (dos fines)", "si quieres…, necesitas…", "solo si…", "si… (entonces haz…)", "si sigues… (pasará algo malo)", "si… (hipótesis)", "si hubiera… (pasado irreal)", "mientras… (condición)", "aunque (a pesar de)", "aunque (incluso si)", "aunque (aun en el caso de)", "por más que… (no sirve)", "en cambio, por otro lado", "en lugar de · a cambio de", "además de", "no solo… sino también", "cuanto más… más", "al hacer… me di cuenta", "si sigues haciendo…", "después de hacer… descubrí", "hice… y entonces (resultado)", "antes… y ahora (cambio)", "noté que… (y lo comento)", "ya que yo… (intención)", "seguramente… (preocupación)", "por miedo a que…", "ya que estoy…, aprovecho", "hasta el punto de", "tanto como · ya que", "como si · tal como", "estoy pensando en…", "parece que… (por lo que veo)", "parece que… (por las señales)", "parece que… (escrito)", "se ve…", "es obvio que…", "no es posible que…", "creía que… · no sabía que…", "casi…", "vale la pena", "fingir", "no hay más remedio que", "tiende a ser, más bien", "es natural que", "siempre pasa que", "solo…, nada más", "viene a ser", "al punto de no poder…", "puede pasar que…", "terminar por completo", "dejar hecho", "solía…", "es fácil que… (algo malo)", "suele pasar que… (algo malo)", "solo hace falta…", "estar en medio de", "ir · venir haciendo (proceso)", "voz pasiva", "voz pasiva (llegar a ser)", "voz causativa", "hacer que · dejar que", "hacer que (formal)", "ni siquiera", "hasta (lo último que quedaba)", "incluso, hasta", "precisamente, justamente", "aunque sea · al menos", "aunque sea poco", "tanto como", "según · tal como", "para ser…, considerando que es", "como (en calidad de)", "con (por medio de)", "en, sobre (añadir)", "cualquier · sea… o…", "ni hablar de…, lejos de", "solo", "a (dirigirse a una persona)", "y (enumerar)", "forma escrita (periódico, ensayo)", "sustantivo escrito", "y, mientras (escrito)", "pero (escrito)", "sobre, acerca de", "por (quien hace la acción)", "según, de acuerdo con", "debido a", "a través de", "para (en beneficio de)", "en comparación con", "es necesario para · ayuda a", "se debe a que", "es necesario", "es que…, lo que pasa es que"];
  // Semana y nivel a partir del número global: TOPIK I = semanas 1–23 (gramáticas 1–92),
  // TOPIK II = semanas 26–58 (gramáticas 93–223; la semana 58 tiene 3).
  function semanaDe(n) {
    if (n <= 92) return { s: Math.ceil(n / 4), nivel: 'TOPIK I' };
    if (n <= 220) return { s: 26 + Math.floor((n - 93) / 4), nivel: 'TOPIK II' };
    return { s: 58, nivel: 'TOPIK II' };
  }
  function esTopik() { return location.href.indexOf(CURSO_TOPIK) !== -1; }

  // Partículas: [izquierda %, arriba %, tamaño em, blanca?, retraso s, duración s]
  var PARTICULAS = [[58, 26, .8, 0, 0, 7], [74, 52, .6, 1, 1.5, 9], [86, 30, .5, 0, 3, 8], [42, 60, .5, 1, 2, 10],
                    [66, 72, .45, 0, 4, 7.5], [92, 62, .7, 1, .8, 11], [34, 18, .4, 0, 5, 9]];

  function svg(nombre, grosor, color) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="' + color + '" stroke-width="' + grosor +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONOS[nombre] || ICONOS.book) + '</svg>';
  }

  function css() {
    if (document.getElementById('cf-mini-css')) return;
    var s = document.createElement('style');
    s.id = 'cf-mini-css';
    s.textContent =
      '.cf-mini{position:absolute;z-index:1;box-sizing:border-box;font-size:8px;border-radius:1.4em;overflow:hidden;user-select:none;' +
      'font-family:"Montserrat",system-ui,sans-serif;box-shadow:0 .6em 1.6em rgba(98,0,243,.10),inset 0 0 0 1px rgba(255,255,255,.7)}' +
      '.cf-mini *{box-sizing:border-box}' +
      '.cf-mini-glow{position:absolute;width:12em;height:12em;border-radius:50%;right:-3em;top:-4em}' +
      '.cf-mini-blob{position:absolute;width:9em;height:9em;border-radius:50%;left:-3em;bottom:-4.5em;background:rgba(255,255,255,.55)}' +
      '.cf-mini-ondas{position:absolute;left:0;bottom:0;width:100%;height:41%}' +
      '.cf-mini-p{position:absolute;border-radius:50%;animation:cfMiniFlota ease-in-out infinite}' +
      '@keyframes cfMiniFlota{0%,100%{transform:translate(0,0);opacity:.35}50%{transform:translate(.4em,-1.1em);opacity:.8}}' +
      '.cf-mini-ic{position:absolute;left:1.3em;top:1.2em;width:6em;height:6em;border-radius:1.7em;background:#fff;' +
      'display:flex;align-items:center;justify-content:center}' +
      '.cf-mini-ic svg{width:3.5em;height:3.5em}' +
      '.cf-mini-tema{position:absolute;right:1em;top:.9em;display:flex;align-items:center;gap:.35em;max-width:55%;padding:.3em .8em;' +
      'border-radius:999px;background:rgba(255,255,255,.75);font-size:.95em;font-weight:700;white-space:nowrap;overflow:hidden}' +
      '.cf-mini-tema svg{width:1.15em;height:1.15em;flex:0 0 auto}' +
      '.cf-mini-tema span{overflow:hidden;text-overflow:ellipsis}' +
      '.cf-mini-tipo{position:absolute;left:1.2em;bottom:.8em;max-width:72%;padding:.3em .9em;border-radius:999px;' +
      'font-size:1em;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.cf-mini-ses{position:absolute;right:1.2em;bottom:1em;font-size:1em;font-weight:700;opacity:.7}' +
            '.cf-mini-sm .cf-mini-ic{left:50%;top:50%;transform:translate(-50%,-50%);width:6.6em;height:6.6em}' +
      '.cf-mini-sm .cf-mini-ic svg{width:3.8em;height:3.8em}' +
      '.cf-mini-sm .cf-mini-tema,.cf-mini-sm .cf-mini-tipo,.cf-mini-sm .cf-mini-ses,.cf-mini-sm .cf-mini-ondas{display:none}' +
      '.cf-mini-xs .cf-mini-tema{display:none}' +
      '@media (prefers-reduced-motion:reduce){.cf-mini-p{animation:none}}' +
      '.cf-tc{display:flex;background:#fff;box-shadow:0 .5em 1.4em rgba(42,23,71,.08),inset 0 0 0 1px #E6E0EE}' +
      '.cf-tc-lado{flex:0 0 22%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.15em;color:#fff}' +
      '.cf-tc-lado b{font-family:"Montserrat",sans-serif;font-weight:700;line-height:1;letter-spacing:-.02em}' +
      '.cf-tc-lado span{font-size:.62em;font-weight:600;letter-spacing:.08em;text-transform:uppercase;opacity:.85}' +
      '.cf-tc-lado svg{width:2.4em;height:2.4em}' +
      '.cf-tc-cuerpo{flex:1;min-width:0;padding:0 .9em 0 1em;display:flex;flex-direction:column;justify-content:center;overflow:hidden}' +
      '.cf-tc-top{font-size:.7em;font-weight:600;color:#8B7FA3;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:.35em}' +
      '.cf-tc-g{font-family:"Noto Sans KR","Montserrat",sans-serif;font-weight:700;color:#2A1747;line-height:1.12;letter-spacing:-.01em}' +
      '.cf-tc-g div{white-space:nowrap;width:max-content;max-width:none}' +
      '.cf-tc-es{font-size:.95em;color:#5A4D70;margin-top:.35em;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
      '.cf-mini-sm.cf-tc .cf-tc-lado{flex:1 1 100%}.cf-mini-sm.cf-tc .cf-tc-cuerpo{display:none}.cf-mini-sm.cf-tc .cf-tc-lado span{font-size:1em}.cf-mini-sm.cf-tc .cf-tc-lado svg{width:3.4em;height:3.4em}' +
      '.cf-item:not([data-cf-type="resumen"]) p.cat-lesson-desc{display:-webkit-box!important;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden!important}' +
      // El desenfoque de fondo hace lento el desplazamiento: las páginas de lección se ven igual sin él
      '[style*="backdrop-filter"]{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}' +
      '.cf-topik .category-item-container h5.cat-lesson-title{font-size:22px!important;font-weight:700!important;color:#2A1747!important;line-height:1.3!important;letter-spacing:-.01em}' +
      '.cf-topik .category-item-container .category-item-content{align-self:center}' +
      '.cf-topik [id^="posts-title-"]{font-weight:600!important;color:#2A1747!important}' +
      // Aspecto del curso TOPIK: fondo lavanda, encabezados morados y tarjetas blancas (aprobado por Max 2026-12-14)
      '.cf-topik .cp-content-area{background:radial-gradient(900px 520px at 0% 0%, rgba(123,40,205,.18), transparent 62%),radial-gradient(700px 520px at 100% 10%, rgba(236,72,153,.12), transparent 60%),radial-gradient(900px 600px at 70% 100%, rgba(98,0,243,.12), transparent 60%),#F3EFFA !important;}' +
      '.cf-topik .lessonRoot,.cf-topik .lesson-container,.cf-topik #lesson-container{background:transparent!important}' +
      '.cf-topik #about-lesson-title{display:none!important}' +
      '.cf-topik #post-description{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important}' +
      '.cf-topik #post-description > *{padding:0!important}' +
      '.cf-topik #post-description .editor-content > div[style*="background-color"]{background:transparent!important;padding:0!important}' +
      '.cf-topik [style*="backdrop-filter"]{background:rgba(255,255,255,.86)!important;box-shadow:0 10px 30px rgba(42,23,71,.08)!important}' +
      '.cf-topik #playlist-wrapper{border:0!important;border-radius:22px!important;overflow:hidden;box-shadow:0 14px 36px rgba(42,23,71,.12)!important}' +
      '.cf-topik #playlist-container > div{position:sticky;top:16px}' +
      '.cf-topik #playlist-wrapper > .border-b{background:linear-gradient(135deg,#7B28CD,#4500AB)!important;border:0!important}' +
      '.cf-topik #playlist-wrapper > .border-b *{color:#fff!important}' +
      '.cf-topik #playlist-wrapper .category-item-container{border-left:4px solid transparent!important}' +
      '.cf-topik #playlist-wrapper h5.cat-lesson-title{font-size:17px!important;font-weight:700!important;color:#2A1747!important}' +
      '.cf-topik #playlist-wrapper div.cat-lesson-title{font-size:14px!important;font-weight:600!important;color:#8B7FA3!important}' +
      '.cf-topik #playlist-wrapper button{border-radius:999px!important;font-weight:600!important}' +
      '.cf-topik #playlist-container > div:not(:first-child){display:none!important}' +
      '.cf-topik #post-description .editor-content > div > div:first-child{background:radial-gradient(420px 260px at 92% 10%, rgba(255,255,255,.18), transparent 60%),linear-gradient(135deg,#7B28CD 0%,#5A12C9 55%,#3B0A8F 100%)!important;border:0!important;box-shadow:0 16px 40px rgba(91,18,201,.28)!important;padding:28px 30px 26px!important}' +
      '.cf-topik #post-description .editor-content > div > div:first-child p{color:#fff!important}' +
      '.cf-topik #post-description .editor-content > div > div:first-child p:first-child{color:rgba(255,255,255,.75)!important;letter-spacing:.04em}' +
      '.cf-topik #post-description .editor-content > div > div:first-child strong span{color:#F5D0FE!important}' +
      '.cf-topik .neo-classic-template-container{background:transparent!important}' +
      '.cf-topik .category-list-block{background:rgba(255,255,255,.9)!important;border:0!important;border-radius:20px!important;box-shadow:0 8px 26px rgba(42,23,71,.07)!important;overflow:hidden}' +
      '.cf-topik .category-list-block .collapse-trigger h4{font-size:19px!important;font-weight:700!important;color:#2A1747!important}' +
      '.cf-topik #cft-hero{background:radial-gradient(520px 300px at 95% 0%, rgba(255,255,255,.2), transparent 60%),linear-gradient(135deg,#7B28CD 0%,#5A12C9 55%,#3B0A8F 100%)!important;border:0!important;box-shadow:0 18px 44px rgba(91,18,201,.28)!important}' +
      '.cf-topik #cft-hero, .cf-topik #cft-hero p, .cf-topik #cft-hero div:not([class*="chip"]){color:#fff!important}' +
      '.cf-topik #cft-hero a, .cf-topik #cft-hero button{background:#fff!important;color:#5A12C9!important}' +
      '.cf-topik #cft-hero .cft-chip{background:rgba(255,255,255,.16)!important;color:#fff!important;border:1px solid rgba(255,255,255,.28)!important}';
    document.head.appendChild(s);
  }

  // Título de un material: en la lista lateral GHL pone la clase cat-lesson-title también al número de fila ("2"),
  // así que se toma el primero cuyo texto no sea solo un número
  function tituloDe(it) {
    var cands = it.querySelectorAll('.cat-lesson-title, .cf-item-title');
    for (var i = 0; i < cands.length; i++) if (!/^\d*$/.test(texto(cands[i]))) return cands[i];
    return cands[0] || null;
  }
  function texto(el) { return ((el && el.textContent) || '').replace(/\s+/g, ' ').trim(); }
  function textoPropio(el) {
    var t = '';
    for (var i = 0; i < el.childNodes.length; i++) if (el.childNodes[i].nodeType === 3) t += el.childNodes[i].textContent;
    return t.replace(/\s+/g, ' ').trim();
  }
  function tipoDe(titulo) {
    var lista = esTopik() ? TIPOS_TOPIK : TIPOS;
    for (var i = 0; i < lista.length; i++) if (lista[i].re.test(titulo)) return lista[i];
    return OTRO;
  }
  function sesionDe(titulo) {
    var m = titulo.match(/Sesi[oó]n\s*(\d+)/i);
    return m ? 'S' + m[1] : '';
  }

  // Lección de cada material: 1) su descripción ("Lección N"), 2) el "Un vistazo a la lección N"
  // que va antes en la página, 3) un título "Lección N" del contenido principal.
  var RE_VISTAZO = /^¡?\s*Un vistazo a (?:la lecci[oó]n\s*(\d{1,2})|(Fundamentos))/i;

  function anclas(items) {
    var out = [];
    for (var i = 0; i < items.length; i++) {
      var m = texto(tituloDe(items[i])).match(RE_VISTAZO);
      if (m) out.push({ el: items[i], n: m[2] ? 0 : parseInt(m[1], 10) });
    }
    return out;
  }

  function leccionPagina() {
    var raiz = document.getElementById('cp-main-content') || document.body;
    var all = raiz.querySelectorAll('h1,h2,h3,h4,p,span,div,a'), vistos = {};
    for (var i = 0; i < all.length; i++) {
      if (all[i].closest('.category-list-block, .cf-item, .cf-mini')) continue;
      var m = textoPropio(all[i]).match(/^Lecci[oó]n\s*(\d{1,2})\b/i);
      if (m) vistos[m[1]] = 1;
    }
    var k = Object.keys(vistos);
    return k.length === 1 ? parseInt(k[0], 10) : null;   // solo si no hay duda
  }

  function leccionDe(it, marcas, pagina, titulo) {
    var desc = texto(it.querySelector('.cat-lesson-desc, p.cat-lesson-desc')) || texto(it).replace(titulo, '');
    var m = desc.match(/Lecci[oó]n\s*(\d{1,2})/i);
    if (m) return parseInt(m[1], 10);
    var n = null;
    for (var i = 0; i < marcas.length; i++) {
      if (marcas[i].el === it || (marcas[i].el.compareDocumentPosition(it) & Node.DOCUMENT_POSITION_FOLLOWING)) n = marcas[i].n;
    }
    return n !== null ? n : pagina;
  }

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; }

  // Curso TOPIK · diseño C: franja de color con el número (o un ícono) + gramática grande + significado
  function crearTopik(t, titulo) {
    var d = el('div', 'cf-mini cf-tc');
    d.setAttribute('aria-hidden', 'true');
    d.__cfTopik = true;
    var lado = el('div', 'cf-tc-lado'), cuerpo = el('div', 'cf-tc-cuerpo');
    lado.style.background = t.acc;
    var top = '', grande = titulo, es = '';
    if (t.gram) {
      var mg = titulo.match(/^(\d{1,3})\.\s*(.+)$/);
      var n = mg ? parseInt(mg[1], 10) : 0;
      grande = limpiar(mg ? mg[2] : titulo);
      var b = el('b', '', mg ? mg[1] : '');
      lado.appendChild(b); lado.appendChild(el('span', '', 'Gram.'));
      if (n >= 1 && n <= SIGNIFICADOS.length) { var sw = semanaDe(n); top = 'Semana ' + sw.s + ' · ' + sw.nivel; es = SIGNIFICADOS[n - 1]; }
      d.__cfDigitos = mg ? mg[1].length : 1;
    } else {
      lado.innerHTML = svg(t.icon, 2, '#FFFFFF');
      lado.appendChild(el('span', '', t.es));
      if (t.c === 'prac') { top = 'Repaso de la semana'; grande = '20 palabras · 15 preguntas'; es = 'lectura guiada · escucha'; }
      else if (t.c === 'rep') { top = 'Repaso'; grande = titulo.replace(/^\d{1,3}\.\s*/, '').replace(/^Repaso:\s*/i, ''); es = 'sin gramática nueva'; }
      else if (t.c === 'sim') { top = 'Simulacro'; grande = titulo.replace(/^\d{1,3}\.\s*/, '').replace(/^Simulacro:?\s*/i, '') || 'Examen completo'; es = 'con tiempo, como el día del examen'; }
      else if (t.c === 'ind') { top = 'Índice'; grande = 'Las 223 gramáticas'; es = 'busca y filtra por nivel'; }
      else { top = 'Antes de empezar'; }
    }
    if (top) cuerpo.appendChild(el('div', 'cf-tc-top', top));
    var g = el('div', 'cf-tc-g');
    g.appendChild(el('div', '', grande));
    cuerpo.appendChild(g);
    if (es) cuerpo.appendChild(el('div', 'cf-tc-es', es));
    d.appendChild(lado); d.appendChild(cuerpo);
    d.__cfGrande = grande;
    return d;
  }

  // En la miniatura va solo la gramática: sin la etiqueta en español antes de ":" ni las aclaraciones en español entre paréntesis
  // ("Contadores: 개 · 명…" → "개 · 명…", "은/는 (etiqueta protagonista)" → "은/는"); el significado ya va abajo.
  function limpiar(g) {
    var m = g.match(/^[^:]*[A-Za-zÁÉÍÓÚáéíóúñ][^:]*:\s*(.*[가-힣ㄱ-ㆎ].*)$/);
    if (m) g = m[1];
    var p = g.match(/^[^(가-힣]*\(([^)]*[가-힣][^)]*)\)$/);   // "Números nativos (하나, 둘, 셋…)" → "하나, 둘, 셋…"
    if (p) return p[1];
    var sin = g.replace(/\s*\([^)]*[A-Za-zÁÉÍÓÚáéíóúñ][^)]*\)/g, '').trim();
    return /[가-힣ㄱ-ㆎ]/.test(sin) ? sin : g;
  }

  // La gramática con la letra más grande que quepa; si no cabe en una línea, se parte en dos (en " / " o en el "·" del medio)
  function partir(txt) {
    var i = txt.indexOf(' / ');
    if (i > 0) return [txt.slice(0, i), txt.slice(i + 3)];
    var p = txt.split(' · ');
    if (p.length >= 2) { var m = Math.ceil(p.length / 2); return [p.slice(0, m).join(' · '), p.slice(m).join(' · ')]; }
    var sp = txt.split(' ');
    if (sp.length > 1) { var k = Math.ceil(sp.length / 2); return [sp.slice(0, k).join(' '), sp.slice(k).join(' ')]; }
    return [txt];
  }
  // Medida del texto con canvas: no fuerza reflujos de la página (antes se medía el DOM decenas de veces por miniatura)
  var lienzo = null;
  function anchoTexto(txt) {
    if (!lienzo) { lienzo = document.createElement('canvas').getContext('2d'); lienzo.font = '700 100px "Noto Sans KR","Montserrat",sans-serif'; }
    return lienzo.measureText(txt).width;   // ancho con letra de 100px
  }
  function ajustarTopik(mini, w, h) {
    var digitos = mini.__cfDigitos || 1;
    var lado = mini.querySelector('.cf-tc-lado b');
    var sm = mini.classList.contains('cf-mini-sm');
    if (lado) lado.style.fontSize = (sm ? (digitos >= 3 ? 2.8 : 3.6) : (digitos >= 3 ? 1.75 : digitos === 2 ? 2.2 : 2.6)) + 'em';
    if (sm) return;
    var g = mini.querySelector('.cf-tc-g');
    if (!g) return;
    var em = w / 20;                         // tamaño de letra de la miniatura en px
    var ancho = (w * 0.78 - em * 1.9) * 0.94; // cuerpo menos márgenes, con un poco de holgura
    var alto = h * 0.5;
    function prueba(lineas, max, min) {
      var mayor = 0;
      for (var i = 0; i < lineas.length; i++) mayor = Math.max(mayor, anchoTexto(lineas[i]));
      if (!mayor) return false;
      var px = Math.min(max * em, ancho * 100 / mayor, alto / (lineas.length * 1.12));
      if (px < min * em) return false;
      g.innerHTML = '';
      lineas.forEach(function (l) { g.appendChild(el('div', '', l)); });
      g.style.fontSize = (px / em).toFixed(2) + 'em';
      return true;
    }
    if (ancho <= 0) return;
    if (prueba([mini.__cfGrande], 3, 1.7)) return;
    var dos = partir(mini.__cfGrande);
    if (dos.length > 1 && prueba(dos, 2.2, 1)) return;
    g.innerHTML = ''; g.appendChild(el('div', '', mini.__cfGrande)); g.style.fontSize = '0.9em';
  }

  function crear(t, lec, titulo) {
    if (esTopik()) return crearTopik(t, titulo);
    var tema = (lec !== null && TEMAS[lec]) ? TEMAS[lec] : null;
    var pillTxt = t.es;
    if (esTopik()) {
      // TOPIK: la etiqueta de arriba muestra la gramática; la de abajo, "Gramática N"
      tema = null;
      if (t.gram) {
        var mg = titulo.match(/^(\d{1,2})\.\s*(.+)$/);
        if (mg) { tema = ['language', mg[2]]; pillTxt = 'Gramática ' + mg[1]; }
      }
    }
    var d = document.createElement('div');
    d.className = 'cf-mini';
    d.setAttribute('aria-hidden', 'true');
    d.style.background = 'linear-gradient(135deg,' + t.a + ' 0%,' + t.b + ' 100%)';
    var parts = PARTICULAS.map(function (p) {
      return '<i class="cf-mini-p" style="left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + 'em;height:' + p[2] + 'em;background:' +
        (p[3] ? '#FFFFFF' : t.acc) + ';animation-delay:-' + p[4] + 's;animation-duration:' + p[5] + 's"></i>';
    }).join('');
    var ses = sesionDe(titulo);
    d.innerHTML =
      '<div class="cf-mini-glow" style="background:radial-gradient(circle,' + t.acc + '33 0%,transparent 70%)"></div>' +
      '<div class="cf-mini-blob"></div>' +
      '<svg class="cf-mini-ondas" viewBox="0 0 200 46" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 22 C40 6 80 34 120 18 S180 8 200 16 L200 46 L0 46Z" fill="#fff" opacity=".45"/>' +
      '<path d="M0 32 C50 18 90 42 140 28 S190 22 200 26 L200 46 L0 46Z" fill="#fff" opacity=".7"/></svg>' +
      parts +
      '<div class="cf-mini-ic" style="box-shadow:0 0 0 .4em ' + t.acc + '26,0 .4em 1.2em ' + t.acc + '33">' + svg(t.icon, 1.7, t.acc) + '</div>' +
      (tema ? '<div class="cf-mini-tema" style="color:' + t.dk + '">' + svg(tema[0], 2, t.dk) + '<span></span></div>' : '') +
      '<div class="cf-mini-tipo" style="background:' + t.acc + ';color:' + t.pill + '"></div>' +
      (ses ? '<div class="cf-mini-ses" style="color:' + t.dk + '"></div>' : '');
    if (tema) d.querySelector('.cf-mini-tema span').textContent = tema[1];
    d.querySelector('.cf-mini-tipo').textContent = pillTxt;
    if (ses) d.querySelector('.cf-mini-ses').textContent = ses;
    return d;
  }

  // Coloca la miniatura exactamente encima del espacio de la imagen original
  function ajustar(mini, img) {
    var w = img.offsetWidth, h = img.offsetHeight;
    var caja = img.parentElement;
    if (caja && caja.clientWidth && caja.clientWidth < w) w = caja.clientWidth;
    if (caja && caja.clientHeight && caja.clientHeight < h) h = caja.clientHeight;
    if (!w || !h) { mini.style.display = 'none'; return; }
    mini.style.display = '';
    mini.style.left = img.offsetLeft + 'px';
    mini.style.top = img.offsetTop + 'px';
    mini.style.width = w + 'px';
    mini.style.height = h + 'px';
    if (mini.__cfW === w && mini.__cfH === h) return;   // mismo tamaño: nada que recalcular
    mini.__cfW = w; mini.__cfH = h;
    mini.style.fontSize = (w / 20) + 'px';
    mini.classList.toggle('cf-mini-sm', w < (mini.__cfTopik ? 170 : 120));   // TOPIK: en listas pequeñas, solo la franja con el número
    mini.classList.toggle('cf-mini-xs', w < 130);
    if (mini.__cfTopik) ajustarTopik(mini, w, h);
  }

  var observador = window.ResizeObserver ? new ResizeObserver(function (ents) {
    ents.forEach(function (e) { if (e.target.__cfMini) ajustar(e.target.__cfMini, e.target); });
  }) : null;

  // Solo los materiales "de verdad": los bloques que no contienen otros bloques.
  // GHL también le pone "category-list-block" a cada FILA de lección (Fundamentos, Lección 1…),
  // y esa fila contiene a sus materiales. Si la procesáramos, la fila y su primer material
  // se pelearían por la misma imagen con firmas distintas y la miniatura se borraría y
  // recrearía sin parar (bucle infinito que además bloqueaba al script del portal).
  // En TOPIK cada lección es su propio material: la página del curso agrupa las lecciones de un módulo en un solo bloque
  function SEL_MATERIAL() { return esTopik() ? '.category-list-block, .cf-item, .category-item-container' : '.category-list-block, .cf-item'; }
  function soloMateriales(todos) {
    var out = [];
    for (var i = 0; i < todos.length; i++) {
      if (!todos[i].querySelector(SEL_MATERIAL())) out.push(todos[i]);
    }
    return out;
  }

  function procesar() {
    var todos = document.querySelectorAll(SEL_MATERIAL());
    var items = soloMateriales(todos);
    var marcas = anclas(items), pagina = leccionPagina();
    var previa = null;   // si un material no dice su lección, usa la del material anterior
    for (var i = 0; i < items.length; i++) {
      try { var l = uno(items[i], marcas, pagina, previa); if (l !== null && l !== undefined) previa = l; }
      catch (e) { console.warn('[Coreanófilos] miniatura:', e); }
    }
    try { laterales(items); } catch (e) { console.warn('[Coreanófilos] lista lateral:', e); }
    try { colores(items); } catch (e) { console.warn('[Coreanófilos] colores:', e); }
    if (!esTopik()) try { igualar(todos); } catch (e) { console.warn('[Coreanófilos] alturas:', e); }   // igual que antes
  }

  function uno(it, marcas, pagina, previa, tituloDado) {
    {
      var tEl = tituloDado ? null : tituloDe(it);
      var titulo = tituloDado || texto(tEl);
      if (!titulo) return;
      var lec = leccionDe(it, marcas, pagina, titulo);
      if (lec === null) lec = previa;
      var firma = titulo + '|' + lec;
      var img = it.__cfImg;
      if (!img || !it.contains(img)) {
        img = null;
        var imgs = it.querySelectorAll('img');
        for (var k = 0; k < imgs.length; k++) {
          if (!imgs[k].closest('.cf-mini') && !(tEl && tEl.contains(imgs[k]))) { img = imgs[k]; break; }
        }
      }
      if (!img) return lec;
      if (img.__cfMini && img.__cfMini.isConnected && img.__cfMiniFor === firma) { ajustar(img.__cfMini, img); return lec; }
      if (img.__cfMini) img.__cfMini.remove();
      var caja = img.parentElement;
      if (window.getComputedStyle(caja).position === 'static') caja.style.position = 'relative';
      var mini = crear(tipoDe(titulo), lec, titulo);
      img.style.visibility = 'hidden';
      caja.appendChild(mini);
      img.__cfMini = mini;
      img.__cfMiniFor = firma;
      it.__cfImg = img;
      ajustar(mini, img);
      if (observador) observador.observe(img);
      if (!img.complete) img.addEventListener('load', function () { if (this.__cfMini) ajustar(this.__cfMini, this); });
      it.setAttribute('data-cf-mini-for', firma);
      return lec;
    }
  }


  // Lista lateral dentro de una lección ("7.1 Lista de Vocabulario — Sesión 6"…):
  // busca imágenes pequeñas cuya fila tenga el título de un material conocido.
  var RE_UN_VISTAZO = /^¡?\s*Un vistazo/i;
  var RE_MATERIAL = /^(?:\d+(?:\.\d+)?\s*)?(?:¡?\s*Un vistazo|Pr[aá]ctica de Escucha|Lista de Vocabulario|Material de Clase|Lectura y Pronunciaci|Tarea|C[aá]psula|Repaso|Quiz|Conocimiento)/i;

  function leccionDeLaPagina() {
    var raiz = document.getElementById('cp-main-content') || document.body;
    var m = (raiz.innerText || '').match(/Lecci[oó]n\s*(\d{1,2})\b/i);
    return m ? parseInt(m[1], 10) : null;
  }

  // TOPIK: la lista lateral pone el número de fila pegado al título ("11. -이에요"):
  // se quita ese número si está en su propio elemento al inicio de la fila.
  function sinIndice(fila, t) {
    var hojas = fila.querySelectorAll('*');
    for (var i = 0; i < hojas.length; i++) {
      if (hojas[i].children.length) continue;
      var x = texto(hojas[i]);
      if (!x) continue;
      if (/^\d+$/.test(x) && t.indexOf(x) === 0) return t.slice(x.length).trim();
      return t;
    }
    return t;
  }

  // TOPIK: el título real de la fila es el elemento cuyo texto empieza como una lección (sin el número de fila)
  var RE_TITULO_TOPIK = /^(?:\d{1,3}\.\s*\S|Pr[aá]ctica de la semana|Repaso|Simulacro|¿?\s*Qu[eé] es el TOPIK|C[oó]mo leer las preguntas|Trucos para el examen|Prueba de nivel|Las \d+ gram[aá]ticas)/i;
  function tituloFila(fila, tt) {
    var todos = fila.querySelectorAll('*');
    for (var i = 0; i < todos.length; i++) {
      if (todos[i].closest('.cf-mini')) continue;
      var x = texto(todos[i]);
      if (x && x.length < 100 && RE_TITULO_TOPIK.test(x) && !todos[i].querySelector('img')) {
        var hijo = false;
        for (var k = 0; k < todos[i].children.length; k++) if (RE_TITULO_TOPIK.test(texto(todos[i].children[k]))) { hijo = true; break; }
        if (!hijo) return x;
      }
    }
    return tt;
  }

  function laterales(items) {
    var imgs = document.querySelectorAll('img'), lec;
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.__cfMini || img.closest('.cf-mini, .category-list-block, .cf-item')) continue;
      var w = img.offsetWidth, h = img.offsetHeight;
      if (w < 40 || w > 260 || !h || w / h < 1.4) continue;   // solo miniaturas horizontales (no avatares)
      var fila = img.parentElement, titulo = '';
      for (var k = 0; k < 5 && fila && fila !== document.body; k++) {
        var t = texto(fila);
        if (t.length > 120) break;
        var tt = esTopik() ? sinIndice(fila, t) : t;
        if ((esTopik() ? RE_MATERIAL_TOPIK : RE_MATERIAL).test(tt) && fila.querySelectorAll('img').length === 1) {
          titulo = esTopik() ? tituloFila(fila, tt) : t.replace(/^\d+(\.\d+)?\s*/, '');
          break;
        }
        fila = fila.parentElement;
      }
      if (!titulo) continue;
      if (lec === undefined) lec = leccionDeLaPagina();
      fila.__cfImg = img;
      uno(fila, [], lec, null, titulo);
    }
  }

  // La "tarjeta" visible de cada material: el elemento con la línea de color a la izquierda
  function tarjeta(it) {
    var el = it;
    for (var i = 0; i < 2 && el && el !== document.body; i++) {
      if (parseFloat(window.getComputedStyle(el).borderLeftWidth) >= 3) return el;
      el = el.parentElement;
    }
    return it;
  }

  // Lista única de tarjetas (cada material una sola vez) con su tipo
  function tarjetas(items) {
    var out = [], vistos = [];
    for (var i = 0; i < items.length; i++) {
      var tt = texto(tituloDe(items[i]));
      if (!tt) continue;
      var c = tarjeta(items[i]);
      if (vistos.indexOf(c) !== -1) continue;
      vistos.push(c);
      out.push({ el: c, tipo: tipoDe(tt), resumen: RE_VISTAZO.test(tt) });
    }
    return out;
  }

  // Línea de la izquierda del mismo color que la miniatura
  function colores(items) {
    tarjetas(items).forEach(function (c) {
      c.el.style.setProperty('--cf-type', c.tipo.acc, 'important');
      c.el.style.setProperty('border-left-color', c.tipo.acc, 'important');
    });
  }

  // Misma altura para todos los materiales visibles (menos los "Un vistazo").
  // Se aplica al bloque del material (no a contenedores más grandes) y se ignoran valores raros.
  function igualar(items) {
    var lista = [], i;
    for (i = 0; i < items.length; i++) {
      var it = items[i], dentro = false;
      for (var k = 0; k < items.length; k++) if (k !== i && items[k].contains(it)) { dentro = true; break; }
      if (dentro) continue;                                  // solo el bloque exterior de cada material
      var tt = texto(tituloDe(it));
      if (!tt || RE_UN_VISTAZO.test(tt)) continue;
      lista.push(it);
    }
    lista.forEach(function (el) { el.style.removeProperty('min-height'); });
    var alturas = lista.map(function (el) { return el.getBoundingClientRect().height; }).filter(function (h) { return h > 0; });
    if (alturas.length < 2) return;
    var orden = alturas.slice().sort(function (a, b) { return a - b; });
    var mediana = orden[Math.floor(orden.length / 2)];
    var max = 0;
    alturas.forEach(function (h) { if (h <= mediana * 1.5 && h > max) max = h; });
    lista.forEach(function (el) {
      if (el.getBoundingClientRect().height > 0) {
        el.style.setProperty('box-sizing', 'border-box', 'important');
        el.style.setProperty('min-height', Math.ceil(max) + 'px', 'important');
      }
    });
  }

  var pend = null;
  function programar() {
    if (pend) return;
    pend = setTimeout(function () { pend = null; try { procesar(); } catch (e) { console.warn('[Coreanófilos] miniaturas:', e); } }, 250);
  }

  function iniciar() {
    css();
    var marcar = function () { document.documentElement.classList.toggle('cf-topik', esTopik()); };
    marcar(); setInterval(marcar, 1000);   // GHL cambia de página sin recargar
    programar();
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var t = ms[i].target;
        if (t.nodeType !== 1 || !t.closest('.cf-mini')) {
          var solo = true, n = ms[i].addedNodes;
          for (var k = 0; k < n.length; k++) if (!(n[k].classList && n[k].classList.contains('cf-mini'))) { solo = false; break; }
          if (!solo || !n.length) { programar(); return; }
        }
      }
    }).observe(document.body, { childList: true, subtree: true });
    window.addEventListener('resize', programar);
    document.addEventListener('click', function () { setTimeout(programar, 350); }, true);
    console.log('[Coreanófilos] Miniaturas cargadas ✅ v4.2.1');
  }

  // Los estilos (y el aspecto del curso) se ponen en cuanto carga el script, sin esperar a que GHL termine de armar la página
  try { css(); document.documentElement.classList.toggle('cf-topik', esTopik()); } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
