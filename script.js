const claveProgreso = 'aventura-de-letras-progreso-v1';
const idsNiveles = [
  'nivel-vocales', 'nivel-abecedario', 'nivel-silabas', 'nivel-palabras',
  'nivel-oraciones', 'nivel-historias', 'nivel-dictado', 'nivel-racha',
  'nivel-cuentos', 'nivel-final'
];

function cargarProgresoLocal() {
  const progresoVacio = {
    estrellas: 0,
    nivelesVisitados: [],
    nivelesCompletados: [],
    tarjetasCompletadas: [],
    mejorRacha: 0,
    diplomaDesbloqueado: false,
    nombreDiploma: '',
    fechaDiploma: ''
  };
  let contenido;
  try {
    contenido = window.localStorage.getItem(claveProgreso);
  } catch (error) {
    console.error('No se pudo leer el progreso guardado.', error);
    return progresoVacio;
  }
  if (!contenido) return progresoVacio;

  let guardado;
  try {
    guardado = JSON.parse(contenido);
  } catch (error) {
    console.error('El progreso guardado no tiene un formato válido.', error);
    return progresoVacio;
  }
  if (!guardado || typeof guardado !== 'object' || Array.isArray(guardado)) {
    console.error('El progreso guardado no tiene una estructura válida.');
    return progresoVacio;
  }

  const nivelesValidos = new Set(idsNiveles);
  const visitados = Array.isArray(guardado.nivelesVisitados)
    ? guardado.nivelesVisitados.filter(id => nivelesValidos.has(id))
    : [];
  const completados = Array.isArray(guardado.nivelesCompletados)
    ? guardado.nivelesCompletados.filter(id => nivelesValidos.has(id))
    : [];
  const tarjetas = Array.isArray(guardado.tarjetasCompletadas)
    ? guardado.tarjetasCompletadas.filter(clave =>
      typeof clave === 'string'
      && /^(nivel-vocales|nivel-abecedario|nivel-silabas):/.test(clave)
    )
    : [];

  return {
    estrellas: Number.isSafeInteger(guardado.estrellas) && guardado.estrellas >= 0
      ? guardado.estrellas
      : 0,
    nivelesVisitados: [...new Set([...visitados, ...completados])],
    nivelesCompletados: [...new Set(completados)],
    tarjetasCompletadas: [...new Set(tarjetas)],
    mejorRacha: Number.isSafeInteger(guardado.mejorRacha) && guardado.mejorRacha >= 0
      ? guardado.mejorRacha
      : 0,
    diplomaDesbloqueado: guardado.diplomaDesbloqueado === true,
    nombreDiploma: typeof guardado.nombreDiploma === 'string'
      ? guardado.nombreDiploma.slice(0, 40)
      : '',
    fechaDiploma: typeof guardado.fechaDiploma === 'string'
      ? guardado.fechaDiploma
      : ''
  };
}

const progresoGuardado = cargarProgresoLocal();
const contadorElemento = document.getElementById('contador-estrellas');
const mensajeMascota = document.getElementById('mensaje-mascota');
const celebracion = document.getElementById('celebracion');
const botonReiniciar = document.getElementById('boton-reiniciar');
const botonesNivel = document.querySelectorAll('.boton-nivel');
const panelesNivel = document.querySelectorAll('.nivel-panel');
const cuadriculaAbecedario = document.getElementById('cuadricula-abecedario');
const filtroAbecedario = document.getElementById('filtro-abecedario');
const selectorConsonantes = document.getElementById('selector-consonantes');
const cuadriculaSilabas = document.getElementById('cuadricula-silabas');
const notaSilabas = document.getElementById('nota-silabas');
const emojiPalabra = document.getElementById('emoji-palabra');
const progresoPalabras = document.getElementById('progreso-palabras');
const espaciosPalabra = document.getElementById('espacios-palabra');
const opcionesPalabra = document.getElementById('opciones-palabra');
const mensajeReto = document.getElementById('mensaje-reto');
const botonPista = document.getElementById('boton-pista');
const botonBorrarPalabra = document.getElementById('boton-borrar-palabra');
const celebracionPalabra = document.getElementById('celebracion-palabra');
const mensajeCelebracionPalabra = document.getElementById('mensaje-celebracion-palabra');
const botonSiguientePalabra = document.getElementById('boton-siguiente-palabra');
const progresoOraciones = document.getElementById('progreso-oraciones');
const emojiOracion = document.getElementById('emoji-oracion');
const inicioOracion = document.getElementById('inicio-oracion');
const espacioOracion = document.getElementById('espacio-oracion');
const finalOracion = document.getElementById('final-oracion');
const opcionesOracion = document.getElementById('opciones-oracion');
const mensajeOracion = document.getElementById('mensaje-oracion');
const botonLeerOracion = document.getElementById('boton-leer-oracion');
const botonSiguienteOracion = document.getElementById('boton-siguiente-oracion');
const progresoHistorias = document.getElementById('progreso-historias');
const tituloHistoria = document.getElementById('titulo-historia');
const emojiHistoria = document.getElementById('emoji-historia');
const textoHistoria = document.getElementById('texto-historia');
const preguntaHistoria = document.getElementById('pregunta-historia');
const opcionesHistoria = document.getElementById('opciones-historia');
const mensajeHistoria = document.getElementById('mensaje-historia');
const botonLeerHistoria = document.getElementById('boton-leer-historia');
const botonSiguienteHistoria = document.getElementById('boton-siguiente-historia');
const progresoDictado = document.getElementById('progreso-dictado');
const opcionesDictado = document.getElementById('opciones-dictado');
const mensajeDictado = document.getElementById('mensaje-dictado');
const botonEscucharDictado = document.getElementById('boton-escuchar-dictado');
const botonPistaDictado = document.getElementById('boton-pista-dictado');
const emojiPistaDictado = document.getElementById('emoji-pista-dictado');
const celebracionDictado = document.getElementById('celebracion-dictado');
const textoCelebracionDictado = document.getElementById('texto-celebracion-dictado');
const botonSiguienteDictado = document.getElementById('boton-siguiente-dictado');
const modoRacha = document.getElementById('modo-racha');
const rachaActualElemento = document.getElementById('racha-actual');
const mejorRachaElemento = document.getElementById('mejor-racha');
const temporizadorRacha = document.getElementById('temporizador-racha');
const textoTemporizadorRacha = document.getElementById('texto-temporizador-racha');
const barraTiempoRacha = document.getElementById('barra-tiempo-racha');
const rellenoTiempoRacha = document.getElementById('relleno-tiempo-racha');
const botonIniciarRacha = document.getElementById('boton-iniciar-racha');
const retoRacha = document.getElementById('reto-racha');
const progresoRacha = document.getElementById('progreso-racha');
const botonRepetirRacha = document.getElementById('boton-repetir-racha');
const opcionesRacha = document.getElementById('opciones-racha');
const mensajeRacha = document.getElementById('mensaje-racha');
const botonReiniciarProgreso = document.getElementById('boton-reiniciar-progreso');
const nivelesVisitadosElemento = document.getElementById('niveles-visitados');
const nivelesCompletadosElemento = document.getElementById('niveles-completados');
const botonInstalarApp = document.getElementById('boton-instalar-app');
const botonIniciarFinal = document.getElementById('boton-iniciar-final');
const retoFinal = document.getElementById('reto-final');
const progresoFinal = document.getElementById('progreso-final');
const contenidoRetoFinal = document.getElementById('contenido-reto-final');
const mensajeFinal = document.getElementById('mensaje-final');
const botonSiguienteFinal = document.getElementById('boton-siguiente-final');
const graduacionFinal = document.getElementById('graduacion-final');
const nombreDiplomaInput = document.getElementById('nombre-diploma');
const nombreDiplomaElemento = document.getElementById('nombre-diploma-mostrado');
const totalEstrellasDiploma = document.getElementById('total-estrellas-diploma');
const fechaDiplomaElemento = document.getElementById('fecha-diploma');
const botonImprimirDiploma = document.getElementById('boton-imprimir-diploma');
const selectoresCuento = document.querySelector('.selectores-cuento');
const opcionesPersonajeCuento = document.getElementById('opciones-personaje');
const opcionesLugarCuento = document.getElementById('opciones-lugar');
const opcionesAccionCuento = document.getElementById('opciones-accion');
const opcionesObjetoCuento = document.getElementById('opciones-objeto');
const botonSorpresaCuento = document.getElementById('boton-sorpresa-cuento');
const botonCrearCuento = document.getElementById('boton-crear-cuento');
const libroCuento = document.getElementById('libro-cuento');
const emojiPersonajeCuento = document.getElementById('emoji-personaje-cuento');
const emojiLugarCuento = document.getElementById('emoji-lugar-cuento');
const emojiAccionCuento = document.getElementById('emoji-accion-cuento');
const emojiObjetoCuento = document.getElementById('emoji-objeto-cuento');
const encabezadoCuento = document.getElementById('encabezado-cuento');
const textoCuento = document.getElementById('texto-cuento');
const botonEscucharCuento = document.getElementById('boton-escuchar-cuento');
const respuestasCuento = document.getElementById('respuestas-cuento');
const mensajePreguntaCuento = document.getElementById('mensaje-pregunta-cuento');
const celebracionPreguntaCuento = document.getElementById('celebracion-pregunta-cuento');
const vocales = document.querySelectorAll('#nivel-vocales .tarjeta');
const tarjetasCompletadas = new Set(progresoGuardado.tarjetasCompletadas);
const palabrasJugadas = new Set();
const oracionesMostradas = new Set();
const historiasMostradas = new Set();
const palabrasDictadoMostradas = new Set();
const nivelesVisitados = new Set(progresoGuardado.nivelesVisitados);
const nivelesCompletados = new Set(progresoGuardado.nivelesCompletados);
let estrellas = progresoGuardado.estrellas;
let indicePalabraActual = 0;
let palabrasEnRonda = [];
let silabasElegidas = [];
let opcionesActuales = [];
let palabraResuelta = false;
let temporizadorNuevaRonda = null;
let oracionesEnRonda = [];
let indiceOracionActual = 0;
let opcionesOracionAnteriores = [];
let oracionResuelta = false;
let historiasEnRonda = [];
let indiceHistoriaActual = 0;
let opcionesHistoriaAnteriores = [];
let historiaResuelta = false;
let palabrasDictadoEnRonda = [];
let indiceDictadoActual = 0;
let opcionesDictadoAnteriores = [];
let dictadoResuelto = false;
let rachaActual = 0;
let mejorRacha = progresoGuardado.mejorRacha;
let bancoRachaEnCiclo = [];
let indiceBancoRacha = 0;
let objetivoRacha = '';
let opcionesRachaAnteriores = [];
let rachaActiva = false;
let respuestaRachaResuelta = false;
let tiempoRestanteRacha = 40000;
let marcaTiempoRacha = 0;
let intervaloRacha = null;
let avanceRachaPendiente = null;
const seleccionCuento = {
  personaje: null,
  lugar: null,
  accion: null,
  objeto: null
};
let combinacionAnteriorCuento = null;
let cuentoActual = '';
let respuestaCuentoActual = '';
let preguntaCuentoResuelta = false;
let diplomaDesbloqueado = progresoGuardado.diplomaDesbloqueado;
let nombreDiploma = progresoGuardado.nombreDiploma;
let fechaDiploma = progresoGuardado.fechaDiploma;
let preguntasFinales = [];
let indicePreguntaFinal = 0;
let silabasFinalesElegidas = [];
let finalEnMarcha = false;
let eventoInstalacionPendiente = null;

const abecedario = [
  { letra: 'A', palabra: 'Abeja', emoji: '🐝', grupo: 'a-i' },
  { letra: 'B', palabra: 'Ballena', emoji: '🐳', grupo: 'a-i' },
  { letra: 'C', palabra: 'Casa', emoji: '🏠', grupo: 'a-i' },
  { letra: 'D', palabra: 'Dinosaurio', emoji: '🦕', grupo: 'a-i' },
  { letra: 'E', palabra: 'Elefante', emoji: '🐘', grupo: 'a-i' },
  { letra: 'F', palabra: 'Flor', emoji: '🌼', grupo: 'a-i' },
  { letra: 'G', palabra: 'Gato', emoji: '🐱', grupo: 'a-i' },
  { letra: 'H', palabra: 'Helado', emoji: '🍦', grupo: 'a-i' },
  { letra: 'I', palabra: 'Isla', emoji: '🏝️', grupo: 'a-i' },
  { letra: 'J', palabra: 'Jirafa', emoji: '🦒', grupo: 'j-q' },
  { letra: 'K', palabra: 'Koala', emoji: '🐨', grupo: 'j-q' },
  { letra: 'L', palabra: 'Luna', emoji: '🌙', grupo: 'j-q' },
  { letra: 'M', palabra: 'Mariposa', emoji: '🦋', grupo: 'j-q' },
  { letra: 'N', palabra: 'Nube', emoji: '☁️', grupo: 'j-q' },
  { letra: 'Ñ', palabra: 'Ñandú', emoji: '🪶', grupo: 'j-q' },
  { letra: 'O', palabra: 'Oso', emoji: '🐻', grupo: 'j-q' },
  { letra: 'P', palabra: 'Payaso', emoji: '🤡', grupo: 'j-q' },
  { letra: 'Q', palabra: 'Queso', emoji: '🧀', grupo: 'j-q' },
  { letra: 'R', palabra: 'Rana', emoji: '🐸', grupo: 'r-z' },
  { letra: 'S', palabra: 'Sol', emoji: '☀️', grupo: 'r-z' },
  { letra: 'T', palabra: 'Tortuga', emoji: '🐢', grupo: 'r-z' },
  { letra: 'U', palabra: 'Uva', emoji: '🍇', grupo: 'r-z' },
  { letra: 'V', palabra: 'Vaca', emoji: '🐮', grupo: 'r-z' },
  { letra: 'W', palabra: 'Waffle', emoji: '🧇', grupo: 'r-z' },
  { letra: 'X', palabra: 'Xilófono', emoji: '🎵', grupo: 'r-z' },
  { letra: 'Y', palabra: 'Yoyó', emoji: '🪀', grupo: 'r-z' },
  { letra: 'Z', palabra: 'Zorro', emoji: '🦊', grupo: 'r-z' }
];

const familiasSilabicas = {
  B: [
    { vocal: 'A', palabra: 'Ballena', emoji: '🐳' },
    { vocal: 'E', palabra: 'Bebé', emoji: '👶' },
    { vocal: 'I', palabra: 'Bicicleta', emoji: '🚲' },
    { vocal: 'O', palabra: 'Botón', emoji: '🔘' },
    { vocal: 'U', palabra: 'Burro', emoji: '🫏' }
  ],
  C: [
    { vocal: 'A', palabra: 'Casa', emoji: '🏠' },
    { vocal: 'E', palabra: 'Cereza', emoji: '🍒' },
    { vocal: 'I', palabra: 'Cine', emoji: '🎬' },
    { vocal: 'O', palabra: 'Conejo', emoji: '🐰' },
    { vocal: 'U', palabra: 'Cuna', emoji: '🛏️' }
  ],
  D: [
    { vocal: 'A', palabra: 'Dado', emoji: '🎲' },
    { vocal: 'E', palabra: 'Dedo', emoji: '👆' },
    { vocal: 'I', palabra: 'Diente', emoji: '🦷' },
    { vocal: 'O', palabra: 'Dominó', emoji: '🧩' },
    { vocal: 'U', palabra: 'Ducha', emoji: '🚿' }
  ],
  F: [
    { vocal: 'A', palabra: 'Faro', emoji: '🗼' },
    { vocal: 'E', palabra: 'Feliz', emoji: '😊' },
    { vocal: 'I', palabra: 'Ficha', emoji: '🎴' },
    { vocal: 'O', palabra: 'Foca', emoji: '🦭' },
    { vocal: 'U', palabra: 'Fuego', emoji: '🔥' }
  ],
  G: [
    { vocal: 'A', palabra: 'Gato', emoji: '🐱' },
    { vocal: 'E', palabra: 'Gelatina', emoji: '🍮' },
    { vocal: 'I', palabra: 'Girasol', emoji: '🌻' },
    { vocal: 'O', palabra: 'Gorila', emoji: '🦍' },
    { vocal: 'U', palabra: 'Gusano', emoji: '🪱' }
  ],
  H: [
    { vocal: 'A', palabra: 'Hada', emoji: '🧚' },
    { vocal: 'E', palabra: 'Helado', emoji: '🍦' },
    { vocal: 'I', palabra: 'Hilo', emoji: '🧵' },
    { vocal: 'O', palabra: 'Hoja', emoji: '🍃' },
    { vocal: 'U', palabra: 'Humo', emoji: '💨' }
  ],
  J: [
    { vocal: 'A', palabra: 'Jabón', emoji: '🧼' },
    { vocal: 'E', palabra: 'Jefe', emoji: '🧑‍💼' },
    { vocal: 'I', palabra: 'Jinete', emoji: '🏇' },
    { vocal: 'O', palabra: 'Joya', emoji: '💎' },
    { vocal: 'U', palabra: 'Jugo', emoji: '🧃' }
  ],
  K: [
    { vocal: 'A', palabra: 'Kárate', emoji: '🥋' },
    { vocal: 'E', palabra: 'Kétchup', emoji: '🍅' },
    { vocal: 'I', palabra: 'Kilo', emoji: '⚖️' },
    { vocal: 'O', palabra: 'Koala', emoji: '🐨' },
    { vocal: 'U', palabra: 'Kung-fú', emoji: '🥋' }
  ],
  L: [
    { vocal: 'A', palabra: 'Lápiz', emoji: '✏️' },
    { vocal: 'E', palabra: 'León', emoji: '🦁' },
    { vocal: 'I', palabra: 'Libro', emoji: '📘' },
    { vocal: 'O', palabra: 'Lobo', emoji: '🐺' },
    { vocal: 'U', palabra: 'Luna', emoji: '🌙' }
  ],
  M: [
    { vocal: 'A', palabra: 'Mano', emoji: '✋' },
    { vocal: 'E', palabra: 'Mesa', emoji: '🪑' },
    { vocal: 'I', palabra: 'Miel', emoji: '🍯' },
    { vocal: 'O', palabra: 'Mono', emoji: '🐒' },
    { vocal: 'U', palabra: 'Muñeca', emoji: '🧸' }
  ],
  N: [
    { vocal: 'A', palabra: 'Naranja', emoji: '🍊' },
    { vocal: 'E', palabra: 'Nevera', emoji: '🧊' },
    { vocal: 'I', palabra: 'Nido', emoji: '🪺' },
    { vocal: 'O', palabra: 'Nota', emoji: '🎵' },
    { vocal: 'U', palabra: 'Nudo', emoji: '🪢' }
  ],
  Ñ: [
    { vocal: 'A', palabra: 'Ñandú', emoji: '🪶' },
    { vocal: 'E', palabra: 'Muñeca', emoji: '🧸', voz: 'ñe... en muñeca' },
    { vocal: 'I', palabra: 'Bañito', emoji: '🛁', voz: 'ñi... en bañito' },
    { vocal: 'O', palabra: 'Moño', emoji: '🎀', voz: 'ño... en moño' },
    { vocal: 'U', palabra: 'Ñu', emoji: '🐃' }
  ],
  P: [
    { vocal: 'A', palabra: 'Pato', emoji: '🦆' },
    { vocal: 'E', palabra: 'Pelota', emoji: '⚽' },
    { vocal: 'I', palabra: 'Piña', emoji: '🍍' },
    { vocal: 'O', palabra: 'Pollo', emoji: '🐥' },
    { vocal: 'U', palabra: 'Pulpo', emoji: '🐙' }
  ],
  Q: [
    { vocal: 'E', silaba: 'QUE', formula: 'Q + U + E', palabra: 'Queso', emoji: '🧀', voz: 'que... de queso' },
    { vocal: 'I', silaba: 'QUI', formula: 'Q + U + I', palabra: 'Quince', emoji: '1️⃣5️⃣', voz: 'qui... de quince' }
  ],
  R: [
    { vocal: 'A', palabra: 'Rana', emoji: '🐸' },
    { vocal: 'E', palabra: 'Regalo', emoji: '🎁' },
    { vocal: 'I', palabra: 'Risa', emoji: '😄' },
    { vocal: 'O', palabra: 'Ropa', emoji: '👕' },
    { vocal: 'U', palabra: 'Rueda', emoji: '🛞' }
  ],
  S: [
    { vocal: 'A', palabra: 'Sapo', emoji: '🐸' },
    { vocal: 'E', palabra: 'Semáforo', emoji: '🚦' },
    { vocal: 'I', palabra: 'Sirena', emoji: '🧜' },
    { vocal: 'O', palabra: 'Sol', emoji: '☀️' },
    { vocal: 'U', palabra: 'Submarino', emoji: '🚢' }
  ],
  T: [
    { vocal: 'A', palabra: 'Taza', emoji: '☕' },
    { vocal: 'E', palabra: 'Televisión', emoji: '📺' },
    { vocal: 'I', palabra: 'Tigre', emoji: '🐯' },
    { vocal: 'O', palabra: 'Tomate', emoji: '🍅' },
    { vocal: 'U', palabra: 'Tucán', emoji: '🦜' }
  ],
  V: [
    { vocal: 'A', palabra: 'Vaca', emoji: '🐮' },
    { vocal: 'E', palabra: 'Vela', emoji: '🕯️' },
    { vocal: 'I', palabra: 'Violín', emoji: '🎻' },
    { vocal: 'O', palabra: 'Volcán', emoji: '🌋' },
    { vocal: 'U', palabra: 'Vudú', emoji: '🧿' }
  ],
  W: [
    { vocal: 'A', palabra: 'Waffle', emoji: '🧇' },
    { vocal: 'E', palabra: 'Web', emoji: '🌐' },
    { vocal: 'I', palabra: 'Wifi', emoji: '📶' },
    { vocal: 'O', palabra: 'Wok', emoji: '🥘' },
    { vocal: 'U', palabra: 'Wushu', emoji: '🥋' }
  ],
  X: [
    { vocal: 'A', palabra: 'Xalapa', emoji: '🏙️' },
    { vocal: 'E', palabra: 'Xenón', emoji: '⚛️' },
    { vocal: 'I', palabra: 'Xilófono', emoji: '🎼' },
    { vocal: 'O', palabra: 'Xoloitzcuintle', emoji: '🐕' },
    { vocal: 'U', palabra: 'Xuxa', emoji: '🎤' }
  ],
  Y: [
    { vocal: 'A', palabra: 'Yate', emoji: '🛥️' },
    { vocal: 'E', palabra: 'Yema', emoji: '🥚' },
    { vocal: 'I', palabra: 'Yin', emoji: '☯️' },
    { vocal: 'O', palabra: 'Yoyó', emoji: '🪀' },
    { vocal: 'U', palabra: 'Yuca', emoji: '🥔' }
  ],
  Z: [
    { vocal: 'A', palabra: 'Zapato', emoji: '👟' },
    { vocal: 'E', palabra: 'Zeta', emoji: '🔤' },
    { vocal: 'I', palabra: 'Zíper', emoji: '🤐' },
    { vocal: 'O', palabra: 'Zorro', emoji: '🦊' },
    { vocal: 'U', palabra: 'Zueco', emoji: '👞' }
  ]
};

const notasSilabicas = {
  H: 'La H es muda: se escribe, pero no se pronuncia.',
  Ñ: 'Hay pocas palabras que empiezan con ÑE y ÑI; aquí aparecen dentro de muñeca y bañito.',
  Q: 'La Q forma QUE y QUI. La U se escribe, pero no se pronuncia.',
  W: 'La W aparece sobre todo en palabras tomadas de otros idiomas.',
  X: 'La X inicial es poco común; estos ejemplos incluyen nombres propios y palabras de origen mexicano.'
};

const retoPalabras = [
  { palabra: 'GATO', emoji: '🐱', silabas: ['GA', 'TO'] },
  { palabra: 'CASA', emoji: '🏠', silabas: ['CA', 'SA'] },
  { palabra: 'PATO', emoji: '🦆', silabas: ['PA', 'TO'] },
  { palabra: 'LUNA', emoji: '🌙', silabas: ['LU', 'NA'] },
  { palabra: 'PERRO', emoji: '🐶', silabas: ['PE', 'RRO'] },
  { palabra: 'MANZANA', emoji: '🍎', silabas: ['MAN', 'ZA', 'NA'] },
  { palabra: 'PELOTA', emoji: '⚽', silabas: ['PE', 'LO', 'TA'] },
  { palabra: 'TORTUGA', emoji: '🐢', silabas: ['TOR', 'TU', 'GA'] },
  { palabra: 'MESA', emoji: '🪑', silabas: ['ME', 'SA'] },
  { palabra: 'CAMISA', emoji: '👕', silabas: ['CA', 'MI', 'SA'] },
  { palabra: 'BANANA', emoji: '🍌', silabas: ['BA', 'NA', 'NA'] },
  { palabra: 'ZAPATO', emoji: '👟', silabas: ['ZA', 'PA', 'TO'] },
  { palabra: 'CONEJO', emoji: '🐰', silabas: ['CO', 'NE', 'JO'] }
];

const bancoSilabas = [...new Set(retoPalabras.flatMap(palabra => palabra.silabas))];

const bancoOraciones = [
  { id: 'sol-cielo', emoji: '☀️', inicio: 'El sol brilla en el', final: '.', respuesta: 'cielo', opciones: ['cielo', 'agua', 'zapato'] },
  { id: 'peces-agua', emoji: '🐟', inicio: 'Los peces viven en el', final: '.', respuesta: 'agua', opciones: ['agua', 'árbol', 'queso'] },
  { id: 'abeja-flor', emoji: '🐝', inicio: 'La abeja busca una', final: '.', respuesta: 'flor', opciones: ['flor', 'pelota', 'nube'] },
  { id: 'perro-cama', emoji: '🐶', inicio: 'El perro duerme en su', final: '.', respuesta: 'cama', opciones: ['cama', 'sopa', 'tren'] },
  { id: 'rana-charco', emoji: '🐸', inicio: 'La rana salta en el', final: '.', respuesta: 'charco', opciones: ['charco', 'libro', 'pastel'] },
  { id: 'luna-noche', emoji: '🌙', inicio: 'La luna aparece en la', final: '.', respuesta: 'noche', opciones: ['noche', 'mesa', 'balón'] },
  { id: 'pajaro-nido', emoji: '🐦', inicio: 'El pájaro vive en un', final: '.', respuesta: 'nido', opciones: ['nido', 'vaso', 'gato'] },
  { id: 'lluvia-paraguas', emoji: '☔', inicio: 'Cuando llueve, usamos un', final: '.', respuesta: 'paraguas', opciones: ['paraguas', 'tenedor', 'zapato'] },
  { id: 'vaca-leche', emoji: '🐮', inicio: 'La vaca nos da', final: '.', respuesta: 'leche', opciones: ['leche', 'arena', 'lápiz'] },
  { id: 'nino-libro', emoji: '📚', inicio: 'El niño lee un', final: '.', respuesta: 'libro', opciones: ['libro', 'plátano', 'zapato'] },
  { id: 'helado-frio', emoji: '🍦', inicio: 'El helado está', final: '.', respuesta: 'frío', opciones: ['frío', 'alto', 'rápido'] },
  { id: 'bombero-fuego', emoji: '🚒', inicio: 'El bombero apaga el', final: '.', respuesta: 'fuego', opciones: ['fuego', 'queso', 'pelota'] },
  { id: 'conejo-zanahoria', emoji: '🐰', inicio: 'El conejo come una', final: '.', respuesta: 'zanahoria', opciones: ['zanahoria', 'ventana', 'cuchara'] }
];

const bancoHistorias = [
  { id: 'lola-semilla', titulo: 'La semillita de Lola', emoji: '🌱', texto: 'Lola plantó una semilla en una maceta. La regó cada día y pronto salió una flor.', pregunta: '¿Qué salió de la maceta?', respuesta: 'Una flor', opciones: ['Una flor', 'Un barco', 'Un zapato'] },
  { id: 'tito-cometa', titulo: 'La cometa de Tito', emoji: '🪁', texto: 'Tito fue al parque con su cometa roja. El viento la levantó muy alto.', pregunta: '¿Qué hizo que la cometa volara?', respuesta: 'El viento', opciones: ['El viento', 'La lluvia', 'Una pelota'] },
  { id: 'mimi-gato', titulo: 'Mimi y el gatito', emoji: '🐱', texto: 'Mimi escuchó un maullido junto a la puerta. Encontró un gatito y le dio un poco de leche.', pregunta: '¿Qué encontró Mimi?', respuesta: 'Un gatito', opciones: ['Un gatito', 'Un pez', 'Una bicicleta'] },
  { id: 'nina-lluvia', titulo: 'Nina sale preparada', emoji: '☔', texto: 'Nina vio nubes grises por la ventana. Tomó su paraguas antes de salir.', pregunta: '¿Qué tomó Nina?', respuesta: 'Un paraguas', opciones: ['Un paraguas', 'Un sombrero de playa', 'Una cuchara'] },
  { id: 'oso-miel', titulo: 'El oso curioso', emoji: '🐻', texto: 'El oso encontró un frasco de miel en el bosque. Compartió un poco con su amiga abeja.', pregunta: '¿Qué encontraron en el bosque?', respuesta: 'Un frasco de miel', opciones: ['Un frasco de miel', 'Una caja de lápices', 'Un balón'] },
  { id: 'paco-biblioteca', titulo: 'Paco en la biblioteca', emoji: '📚', texto: 'Paco eligió un libro de dinosaurios. Se sentó tranquilo y leyó sobre un enorme T-Rex.', pregunta: '¿De qué era el libro?', respuesta: 'De dinosaurios', opciones: ['De dinosaurios', 'De recetas', 'De zapatos'] },
  { id: 'sara-playa', titulo: 'Un día en la playa', emoji: '🏖️', texto: 'Sara construyó un castillo de arena cerca del mar. Después encontró una concha junto a una roca.', pregunta: '¿Qué encontró Sara?', respuesta: 'Una concha', opciones: ['Una concha', 'Una manzana', 'Una llave'] },
  { id: 'bruno-desayuno', titulo: 'El desayuno de Bruno', emoji: '🍌', texto: 'Bruno preparó un desayuno para su hermano. Puso una banana y un vaso de leche en la mesa.', pregunta: '¿Qué fruta puso Bruno en la mesa?', respuesta: 'Una banana', opciones: ['Una banana', 'Una naranja', 'Una pera'] }
];

const bancoDictado = [
  { palabra: 'SOL', emoji: '☀️' },
  { palabra: 'MAR', emoji: '🌊' },
  { palabra: 'PAN', emoji: '🍞' },
  { palabra: 'LUNA', emoji: '🌙' },
  { palabra: 'GATO', emoji: '🐱' },
  { palabra: 'CASA', emoji: '🏠' },
  { palabra: 'SAPO', emoji: '🐸' },
  { palabra: 'PELOTA', emoji: '⚽' },
  { palabra: 'ABEJA', emoji: '🐝' },
  { palabra: 'HELADO', emoji: '🍦' },
  { palabra: 'NUBE', emoji: '☁️' },
  { palabra: 'FLOR', emoji: '🌼' }
];

const duracionRachaMs = 40000;
const recargaRachaMs = 3000;
const bancoRacha = [
  'BA', 'MA', 'PA', 'LA', 'SA', 'TO', 'MI', 'LU',
  'SOL', 'MAR', 'PAN', 'GATO', 'CASA', 'SAPO', 'MESA', 'LUNA',
  'NUBE', 'FLOR', 'MANO', 'PELOTA'
];

const opcionesCreativasCuento = {
  personaje: [
    { emoji: '🐉', etiqueta: 'Un dragón tímido', pronombre: 'él' },
    { emoji: '🐱', etiqueta: 'Una gatita astronauta', pronombre: 'ella' },
    { emoji: '🐢', etiqueta: 'Una tortuga veloz', pronombre: 'ella' },
    { emoji: '🤖', etiqueta: 'Un robot bailarín', pronombre: 'él' },
    { emoji: '🦊', etiqueta: 'Un zorro detective', pronombre: 'él' }
  ],
  lugar: [
    { emoji: '🏰', etiqueta: 'en un castillo de nubes' },
    { emoji: '🌴', etiqueta: 'en la selva brillante' },
    { emoji: '🚀', etiqueta: 'en la luna de queso' },
    { emoji: '🌊', etiqueta: 'bajo el mar azul' },
    { emoji: '🎪', etiqueta: 'en un circo mágico' }
  ],
  accion: [
    { emoji: '🗺️', etiqueta: 'encontró un mapa secreto' },
    { emoji: '🎂', etiqueta: 'preparó un pastel gigante' },
    { emoji: '🪽', etiqueta: 'aprendió a volar' },
    { emoji: '🎉', etiqueta: 'organizó una fiesta sorpresa' },
    { emoji: '⭐', etiqueta: 'rescató a una estrella' }
  ],
  objeto: [
    { emoji: '🪄', etiqueta: 'una varita musical' },
    { emoji: '👟', etiqueta: 'unos tenis saltarines' },
    { emoji: '🎒', etiqueta: 'una mochila infinita' },
    { emoji: '🔑', etiqueta: 'una llave dorada' },
    { emoji: '🕶️', etiqueta: 'unos lentes de rayos X' }
  ]
};

const gruposSelectoresCuento = [
  { categoria: 'personaje', contenedor: opcionesPersonajeCuento },
  { categoria: 'lugar', contenedor: opcionesLugarCuento },
  { categoria: 'accion', contenedor: opcionesAccionCuento },
  { categoria: 'objeto', contenedor: opcionesObjetoCuento }
];

function hablar(texto, agregarACola = false) {
  if (!agregarACola) window.speechSynthesis.cancel();
  const mensaje = new SpeechSynthesisUtterance(texto);
  mensaje.lang = 'es-MX';
  mensaje.rate = 0.9;
  mensaje.pitch = 1.1;
  window.speechSynthesis.speak(mensaje);
}

function actualizarMensaje(texto, decir = false) {
  mensajeMascota.textContent = texto;
  if (decir) hablar(texto);
}

function guardarProgresoLocal() {
  const progreso = {
    version: 1,
    estrellas,
    nivelesVisitados: [...nivelesVisitados],
    nivelesCompletados: [...nivelesCompletados],
    tarjetasCompletadas: [...tarjetasCompletadas],
    mejorRacha,
    diplomaDesbloqueado,
    nombreDiploma,
    fechaDiploma
  };
  try {
    window.localStorage.setItem(claveProgreso, JSON.stringify(progreso));
  } catch (error) {
    console.error('No se pudo guardar el progreso en este navegador.', error);
  }
}

function actualizarEstadoProgreso() {
  nivelesVisitadosElemento.textContent = `Visitados: ${nivelesVisitados.size}/10`;
  nivelesCompletadosElemento.textContent = `Completados: ${nivelesCompletados.size}/10`;
}

function registrarNivelVisitado(idNivel) {
  if (!idsNiveles.includes(idNivel) || nivelesVisitados.has(idNivel)) return;
  nivelesVisitados.add(idNivel);
  actualizarEstadoProgreso();
  guardarProgresoLocal();
}

function marcarNivelCompletado(idNivel) {
  if (!idsNiveles.includes(idNivel)) return;
  nivelesVisitados.add(idNivel);
  nivelesCompletados.add(idNivel);
  actualizarEstadoProgreso();
  guardarProgresoLocal();
}

function actualizarMarcadorEstrellas() {
  contadorElemento.textContent = estrellas;
  totalEstrellasDiploma.textContent = estrellas;
}

function sumarEstrellas(cantidad) {
  estrellas += cantidad;
  actualizarMarcadorEstrellas();
  guardarProgresoLocal();
}

function crearTarjeta({ letra, palabra, emoji }) {
  const tarjeta = document.createElement('button');
  tarjeta.className = 'tarjeta';
  tarjeta.type = 'button';
  tarjeta.dataset.nivel = 'nivel-abecedario';
  tarjeta.dataset.letra = letra;
  tarjeta.dataset.palabra = palabra;
  if (tarjetasCompletadas.has(`nivel-abecedario:${letra}`)) {
    tarjeta.classList.add('completada');
  }
  tarjeta.innerHTML = `
    <span class="letra">${letra} ${letra.toLowerCase()}</span>
    <span class="emoji" aria-hidden="true">${emoji}</span>
    <span class="palabra">${palabra}</span>
  `;
  return tarjeta;
}

function aplicarFiltro() {
  const grupoSeleccionado = filtroAbecedario.value;
  cuadriculaAbecedario.replaceChildren();

  abecedario
    .filter(letra => grupoSeleccionado === 'todas' || letra.grupo === grupoSeleccionado)
    .forEach(letra => cuadriculaAbecedario.appendChild(crearTarjeta(letra)));
}

function crearBotonesConsonantes() {
  Object.keys(familiasSilabicas).forEach(consonante => {
    const boton = document.createElement('button');
    boton.className = 'boton-consonante';
    boton.type = 'button';
    boton.dataset.consonante = consonante;
    boton.setAttribute('aria-pressed', 'false');
    boton.textContent = consonante;
    selectorConsonantes.appendChild(boton);
  });
}

function crearTarjetaSilaba(consonante, datosSilaba) {
  const { vocal, palabra, emoji, voz } = datosSilaba;
  const silaba = datosSilaba.silaba || `${consonante}${vocal}`;
  const formula = datosSilaba.formula || `${consonante} + ${vocal}`;
  const tarjeta = document.createElement('button');
  tarjeta.className = 'tarjeta tarjeta-silaba';
  tarjeta.type = 'button';
  tarjeta.dataset.nivel = 'nivel-silabas';
  tarjeta.dataset.letra = silaba;
  tarjeta.dataset.palabra = palabra;
  tarjeta.dataset.fraseVoz = voz || `${silaba.toLowerCase()}... de ${palabra.toLowerCase()}`;

  if (tarjetasCompletadas.has(`nivel-silabas:${silaba}`)) {
    tarjeta.classList.add('completada');
  }

  tarjeta.innerHTML = `
    <span class="formula">${formula} =</span>
    <span class="silaba">${silaba}</span>
    <span class="emoji" aria-hidden="true">${emoji}</span>
    <span class="palabra">${palabra}</span>
  `;
  return tarjeta;
}

function mostrarFamiliaSilabica(consonante) {
  selectorConsonantes.querySelectorAll('.boton-consonante').forEach(boton => {
    const activo = boton.dataset.consonante === consonante;
    boton.classList.toggle('activo', activo);
    boton.setAttribute('aria-pressed', String(activo));
  });

    notaSilabas.textContent = notasSilabicas[consonante] || '';
    notaSilabas.hidden = !notasSilabicas[consonante];

  cuadriculaSilabas.replaceChildren(
    ...familiasSilabicas[consonante].map(silaba =>
      crearTarjetaSilaba(consonante, silaba)
    )
  );
}

function mezclarElementos(elementos) {
  const mezcla = [...elementos];
  for (let indice = mezcla.length - 1; indice > 0; indice--) {
    const aleatorio = Math.floor(Math.random() * (indice + 1));
    [mezcla[indice], mezcla[aleatorio]] = [mezcla[aleatorio], mezcla[indice]];
  }
  return mezcla;
}

function renderizarEspaciosPalabra() {
  espaciosPalabra.replaceChildren();
  const palabraActual = palabrasEnRonda[indicePalabraActual];

  palabraActual.silabas.forEach((_, indice) => {
    const espacio = document.createElement('span');
    const seleccion = silabasElegidas[indice];
    espacio.className = 'casilla-silaba';
    espacio.textContent = seleccion ? seleccion.silaba : '';
    espacio.setAttribute(
      'aria-label',
      `Casilla ${indice + 1}: ${seleccion ? seleccion.silaba : 'vacía'}`
    );
    espaciosPalabra.appendChild(espacio);
  });
}

function renderizarOpcionesPalabra() {
  opcionesPalabra.replaceChildren();
  const indicesElegidos = new Set(silabasElegidas.map(seleccion => seleccion.indice));
  const cantidadNecesaria = palabrasEnRonda[indicePalabraActual].silabas.length;

  opcionesActuales.forEach((silaba, indice) => {
    const boton = document.createElement('button');
    boton.className = 'boton-opcion-palabra';
    boton.type = 'button';
    boton.dataset.indice = indice;
    boton.dataset.silaba = silaba;
    boton.textContent = silaba;
    boton.disabled = palabraResuelta
      || silabasElegidas.length >= cantidadNecesaria
      || indicesElegidos.has(indice);
    opcionesPalabra.appendChild(boton);
  });
}

function prepararPalabraActual() {
  const palabraActual = palabrasEnRonda[indicePalabraActual];
  const opcionesAnteriores = opcionesActuales;
  const silabasDistractoras = bancoSilabas.filter(
    silaba => !palabraActual.silabas.includes(silaba)
  );
  let opcionesNuevas;

  do {
    const distractores = mezclarElementos(silabasDistractoras).slice(0, 2);
    opcionesNuevas = mezclarElementos([...palabraActual.silabas, ...distractores]);
  } while (
    palabraActual.silabas.every((silaba, indice) => opcionesNuevas[indice] === silaba)
    || (opcionesNuevas.length === opcionesAnteriores.length
      && opcionesNuevas.every((silaba, indice) => silaba === opcionesAnteriores[indice]))
  );
  opcionesActuales = opcionesNuevas;

  silabasElegidas = [];
  palabraResuelta = false;
  progresoPalabras.textContent = `Palabra ${indicePalabraActual + 1} de ${retoPalabras.length}`;
  emojiPalabra.textContent = palabraActual.emoji;
  mensajeReto.textContent = '';
  celebracionPalabra.hidden = true;
  botonBorrarPalabra.hidden = false;
  renderizarEspaciosPalabra();
  renderizarOpcionesPalabra();
}

function iniciarNuevaRonda() {
  if (temporizadorNuevaRonda !== null) {
    window.clearTimeout(temporizadorNuevaRonda);
    temporizadorNuevaRonda = null;
  }

  palabrasJugadas.clear();
  palabrasEnRonda = mezclarElementos(retoPalabras);
  indicePalabraActual = 0;
  prepararPalabraActual();
}

function renderizarOracionActual() {
  const oracion = oracionesEnRonda[indiceOracionActual];
  let opciones;

  do {
    opciones = mezclarElementos(oracion.opciones);
  } while (
    opciones.length === opcionesOracionAnteriores.length
    && opciones.every((palabra, indice) => palabra === opcionesOracionAnteriores[indice])
  );
  opcionesOracionAnteriores = opciones;

  oracionesMostradas.add(oracion.id);
  oracionResuelta = false;
  progresoOraciones.textContent = `Oración ${indiceOracionActual + 1} de ${bancoOraciones.length}`;
  emojiOracion.textContent = oracion.emoji;
  inicioOracion.textContent = oracion.inicio;
  espacioOracion.textContent = '___';
  finalOracion.textContent = oracion.final;
  mensajeOracion.textContent = '';
  botonSiguienteOracion.hidden = true;
  opcionesOracion.replaceChildren();

  opciones.forEach(palabra => {
    const boton = document.createElement('button');
    boton.className = 'boton-opcion-oracion';
    boton.type = 'button';
    boton.dataset.palabra = palabra;
    boton.textContent = palabra;
    opcionesOracion.appendChild(boton);
  });
}

function iniciarNuevaRondaOraciones() {
  oracionesMostradas.clear();
  oracionesEnRonda = mezclarElementos(bancoOraciones);
  indiceOracionActual = 0;
  renderizarOracionActual();
}

function renderizarHistoriaActual() {
  const historia = historiasEnRonda[indiceHistoriaActual];
  let opciones = mezclarElementos(historia.opciones);
  if (
    opciones.length === opcionesHistoriaAnteriores.length
    && opciones.every((opcion, indice) => opcion === opcionesHistoriaAnteriores[indice])
  ) {
    opciones = [opciones[1], opciones[0], ...opciones.slice(2)];
  }
  opcionesHistoriaAnteriores = opciones;

  historiasMostradas.add(historia.id);
  historiaResuelta = false;
  progresoHistorias.textContent = `Historia ${indiceHistoriaActual + 1} de ${bancoHistorias.length}`;
  tituloHistoria.textContent = historia.titulo;
  emojiHistoria.textContent = historia.emoji;
  textoHistoria.textContent = historia.texto;
  preguntaHistoria.textContent = historia.pregunta;
  mensajeHistoria.textContent = '';
  botonSiguienteHistoria.hidden = true;
  opcionesHistoria.replaceChildren();

  opciones.forEach(opcion => {
    const boton = document.createElement('button');
    boton.className = 'boton-opcion-historia';
    boton.type = 'button';
    boton.dataset.respuesta = opcion;
    boton.textContent = opcion;
    opcionesHistoria.appendChild(boton);
  });
}

function iniciarNuevaRondaHistorias() {
  historiasMostradas.clear();
  historiasEnRonda = mezclarElementos(bancoHistorias);
  indiceHistoriaActual = 0;
  renderizarHistoriaActual();
}

function responderHistoria(boton) {
  if (historiaResuelta) return;

  const historia = historiasEnRonda[indiceHistoriaActual];
  const respuestaElegida = boton.dataset.respuesta;
  hablar(respuestaElegida.toLowerCase());

  if (respuestaElegida === historia.respuesta) {
    historiaResuelta = true;
    boton.classList.add('correcta');
    opcionesHistoria.querySelectorAll('.boton-opcion-historia').forEach(opcion => {
      opcion.disabled = true;
    });
    mensajeHistoria.textContent = '¡Correcto! Comprendiste muy bien la historia.';
    sumarEstrellas(3);
    botonSiguienteHistoria.hidden = false;
    actualizarMensaje(`¡Excelente! Respondiste correctamente: ${respuestaElegida}.`);
    hablar(`¡Muy bien! ${respuestaElegida}.`, true);
    return;
  }

  mensajeHistoria.textContent = '¡Casi! Lee otra vez y prueba una respuesta diferente.';
  actualizarMensaje('¡Buen intento! Piensa un poquito más, tú puedes.');
  boton.classList.remove('opcion-historia-error');
  void boton.offsetWidth;
  boton.classList.add('opcion-historia-error');
  boton.addEventListener('animationend', () => {
    boton.classList.remove('opcion-historia-error');
  }, { once: true });
}

function avanzarHistoria() {
  if (historiasMostradas.size === bancoHistorias.length) {
    marcarNivelCompletado('nivel-historias');
    iniciarNuevaRondaHistorias();
    actualizarMensaje('¡Felicidades! Leíste todas las mini historias. ¡Comienza una nueva ronda!');
    return;
  }

  indiceHistoriaActual++;
  renderizarHistoriaActual();
  actualizarMensaje('¡Muy bien! Vamos a descubrir otra mini historia.');
}

function renderizarDictadoActual() {
  const objetivo = palabrasDictadoEnRonda[indiceDictadoActual];
  const distractores = mezclarElementos(
    bancoDictado.filter(item => item.palabra !== objetivo.palabra)
  ).slice(0, 3).map(item => item.palabra);
  let opciones = mezclarElementos([objetivo.palabra, ...distractores]);

  if (
    opciones.length === opcionesDictadoAnteriores.length
    && opciones.every((opcion, indice) => opcion === opcionesDictadoAnteriores[indice])
  ) {
    opciones = [opciones[1], opciones[0], ...opciones.slice(2)];
  }
  opcionesDictadoAnteriores = opciones;

  palabrasDictadoMostradas.add(objetivo.palabra);
  dictadoResuelto = false;
  progresoDictado.textContent = `Dictado ${indiceDictadoActual + 1} de ${bancoDictado.length}`;
  mensajeDictado.textContent = '';
  emojiPistaDictado.textContent = objetivo.emoji;
  emojiPistaDictado.hidden = true;
  celebracionDictado.hidden = true;
  opcionesDictado.replaceChildren();

  opciones.forEach(palabra => {
    const boton = document.createElement('button');
    boton.className = 'boton-opcion-dictado';
    boton.type = 'button';
    boton.dataset.palabra = palabra;
    boton.textContent = palabra;
    opcionesDictado.appendChild(boton);
  });
}

function iniciarNuevaRondaDictado() {
  palabrasDictadoMostradas.clear();
  palabrasDictadoEnRonda = mezclarElementos(bancoDictado);
  indiceDictadoActual = 0;
  renderizarDictadoActual();
}

function responderDictado(boton) {
  if (dictadoResuelto) return;

  const objetivo = palabrasDictadoEnRonda[indiceDictadoActual];
  const palabraElegida = boton.dataset.palabra;
  hablar(palabraElegida.toLowerCase());

  if (palabraElegida === objetivo.palabra) {
    dictadoResuelto = true;
    boton.classList.add('correcta');
    opcionesDictado.querySelectorAll('.boton-opcion-dictado').forEach(opcion => {
      opcion.disabled = true;
    });
    mensajeDictado.textContent = '¡Muy bien! Escuchaste con atención.';
    textoCelebracionDictado.textContent = `¡Excelente! Encontraste la palabra ${objetivo.palabra}.`;
    celebracionDictado.hidden = false;
    sumarEstrellas(3);
    actualizarMensaje(`¡Fantástico! Escuchaste y encontraste ${objetivo.palabra.toLowerCase()}.`);
    hablar(`¡Excelente! Encontraste la palabra ${objetivo.palabra.toLowerCase()}.`, true);
    return;
  }

  mensajeDictado.textContent = '¡Casi! Vuelve a escuchar e inténtalo otra vez.';
  actualizarMensaje('¡Buen intento! Escucha otra vez, tú puedes encontrarla.');
  boton.classList.remove('opcion-dictado-error');
  void boton.offsetWidth;
  boton.classList.add('opcion-dictado-error');
  boton.addEventListener('animationend', () => {
    boton.classList.remove('opcion-dictado-error');
  }, { once: true });
}

function avanzarDictado() {
  let mensaje;
  if (palabrasDictadoMostradas.size === bancoDictado.length) {
    marcarNivelCompletado('nivel-dictado');
    iniciarNuevaRondaDictado();
    mensaje = '¡Felicidades! Completaste todos los dictados. ¡Comienza una nueva ronda!';
  } else {
    indiceDictadoActual++;
    renderizarDictadoActual();
    mensaje = '¡Vamos con otra palabra! Escucha con atención.';
  }

  actualizarMensaje(mensaje);
  hablar(palabrasDictadoEnRonda[indiceDictadoActual].palabra.toLowerCase());
}

function actualizarMarcadoresRacha() {
  rachaActualElemento.textContent = rachaActual;
  mejorRachaElemento.textContent = mejorRacha;
}

function actualizarVisualTemporizadorRacha() {
  const proporcion = Math.max(0, Math.min(1, tiempoRestanteRacha / duracionRachaMs));
  const segundos = Math.ceil(tiempoRestanteRacha / 1000);
  rellenoTiempoRacha.style.width = `${proporcion * 100}%`;
  rellenoTiempoRacha.style.backgroundColor = proporcion < 0.25
    ? '#ff6b6b'
    : proporcion < 0.5
      ? '#ffb84d'
      : '#4ecdc4';
  textoTemporizadorRacha.textContent = `Tiempo: ${segundos} s`;
  barraTiempoRacha.setAttribute('aria-valuenow', String(segundos));
}

function detenerTemporizadorRacha() {
  if (intervaloRacha !== null) {
    window.clearInterval(intervaloRacha);
    intervaloRacha = null;
  }
}

function iniciarTemporizadorRacha() {
  detenerTemporizadorRacha();
  marcaTiempoRacha = performance.now();
  intervaloRacha = window.setInterval(() => {
    const ahora = performance.now();
    tiempoRestanteRacha -= ahora - marcaTiempoRacha;
    marcaTiempoRacha = ahora;

    if (tiempoRestanteRacha <= 0) {
      tiempoRestanteRacha = 0;
      actualizarVisualTemporizadorRacha();
      terminarRacha('¡Se acabó el tiempo! No pasa nada, puedes iniciar otra ronda.');
      return;
    }

    actualizarVisualTemporizadorRacha();
  }, 100);
}

function iniciarCicloRacha() {
  const palabraAnterior = objetivoRacha;
  bancoRachaEnCiclo = mezclarElementos(bancoRacha);
  if (bancoRachaEnCiclo[0] === palabraAnterior) {
    [bancoRachaEnCiclo[0], bancoRachaEnCiclo[1]] = [
      bancoRachaEnCiclo[1],
      bancoRachaEnCiclo[0]
    ];
  }
  indiceBancoRacha = 0;
}

function mostrarPreguntaRacha() {
  if (indiceBancoRacha >= bancoRachaEnCiclo.length) iniciarCicloRacha();

  objetivoRacha = bancoRachaEnCiclo[indiceBancoRacha];
  indiceBancoRacha++;
  respuestaRachaResuelta = false;
  progresoRacha.textContent = `Reto ${((indiceBancoRacha - 1) % bancoRacha.length) + 1} de ${bancoRacha.length}`;
  mensajeRacha.textContent = '';
  botonRepetirRacha.disabled = false;
  opcionesRacha.replaceChildren();

  const distractores = mezclarElementos(
    bancoRacha.filter(palabra => palabra !== objetivoRacha)
  ).slice(0, 3);
  let opciones = mezclarElementos([objetivoRacha, ...distractores]);
  if (
    opciones.length === opcionesRachaAnteriores.length
    && opciones.every((opcion, indice) => opcion === opcionesRachaAnteriores[indice])
  ) {
    opciones = [opciones[1], opciones[0], ...opciones.slice(2)];
  }
  opcionesRachaAnteriores = opciones;

  opciones.forEach(palabra => {
    const boton = document.createElement('button');
    boton.className = 'boton-opcion-racha';
    boton.type = 'button';
    boton.dataset.palabra = palabra;
    boton.textContent = palabra;
    opcionesRacha.appendChild(boton);
  });

  hablar(objetivoRacha.toLowerCase());
}

function iniciarRondaRacha() {
  detenerTemporizadorRacha();
  if (avanceRachaPendiente !== null) {
    window.clearTimeout(avanceRachaPendiente);
    avanceRachaPendiente = null;
  }

  rachaActual = 0;
  actualizarMarcadoresRacha();
  rachaActiva = true;
  respuestaRachaResuelta = false;
  retoRacha.hidden = false;
  mensajeRacha.textContent = '';

  if (modoRacha.value === 'contrarreloj') {
    tiempoRestanteRacha = duracionRachaMs;
    temporizadorRacha.hidden = false;
    actualizarVisualTemporizadorRacha();
  } else {
    temporizadorRacha.hidden = true;
  }

  mostrarPreguntaRacha();
  actualizarMensaje('¡Racha en marcha! Escucha y elige una respuesta.');
  if (modoRacha.value === 'contrarreloj') iniciarTemporizadorRacha();
}

function terminarRacha(mensaje) {
  detenerTemporizadorRacha();
  if (avanceRachaPendiente !== null) {
    window.clearTimeout(avanceRachaPendiente);
    avanceRachaPendiente = null;
  }

  rachaActiva = false;
  respuestaRachaResuelta = true;
  rachaActual = 0;
  actualizarMarcadoresRacha();
  botonRepetirRacha.disabled = true;
  opcionesRacha.querySelectorAll('.boton-opcion-racha').forEach(boton => {
    boton.disabled = true;
  });
  mensajeRacha.textContent = mensaje;
  actualizarMensaje(mensaje);
}

function avanzarPreguntaRacha() {
  avanceRachaPendiente = null;
  mostrarPreguntaRacha();
  if (modoRacha.value === 'contrarreloj' && intervaloRacha === null) {
    iniciarTemporizadorRacha();
  }
}

function responderRacha(boton) {
  if (!rachaActiva || respuestaRachaResuelta) return;

  const palabraElegida = boton.dataset.palabra;
  hablar(palabraElegida.toLowerCase());

  if (palabraElegida !== objetivoRacha) {
    boton.classList.add('opcion-racha-error');
    terminarRacha('¡Buen intento! La racha vuelve a cero. Puedes iniciar otra ronda cuando quieras.');
    return;
  }

  respuestaRachaResuelta = true;
  boton.classList.add('correcta');
  opcionesRacha.querySelectorAll('.boton-opcion-racha').forEach(opcion => {
    opcion.disabled = true;
  });
  rachaActual++;
  mejorRacha = Math.max(mejorRacha, rachaActual);
  actualizarMarcadoresRacha();
  sumarEstrellas(2);
  mensajeRacha.textContent = `¡Muy bien! Llevas ${rachaActual} aciertos seguidos.`;
  actualizarMensaje(`¡Increíble! Ya tienes una racha de ${rachaActual}.`);
  hablar(`¡Muy bien! Racha de ${rachaActual}.`, true);

  if (modoRacha.value === 'contrarreloj') {
    tiempoRestanteRacha = Math.min(duracionRachaMs, tiempoRestanteRacha + recargaRachaMs);
    actualizarVisualTemporizadorRacha();
  }

  if (rachaActual >= 5) marcarNivelCompletado('nivel-racha');
  avanceRachaPendiente = window.setTimeout(avanzarPreguntaRacha, 650);
}

function cambiarModoRacha() {
  detenerTemporizadorRacha();
  if (avanceRachaPendiente !== null) {
    window.clearTimeout(avanceRachaPendiente);
    avanceRachaPendiente = null;
  }

  rachaActiva = false;
  respuestaRachaResuelta = true;
  rachaActual = 0;
  actualizarMarcadoresRacha();
  retoRacha.hidden = true;
  tiempoRestanteRacha = duracionRachaMs;
  temporizadorRacha.hidden = modoRacha.value !== 'contrarreloj';
  actualizarVisualTemporizadorRacha();
  actualizarMensaje(
    modoRacha.value === 'contrarreloj'
      ? '¡Tienes 40 segundos! Cada acierto te regala un poquito más de tiempo.'
      : 'Modo relajado: juega con calma y construye tu racha.'
  );
}

function renderizarSelectoresCuento() {
  gruposSelectoresCuento.forEach(({ categoria, contenedor }) => {
    const botones = opcionesCreativasCuento[categoria].map((opcion, indice) => {
      const boton = document.createElement('button');
      const emoji = document.createElement('span');
      const etiqueta = document.createElement('span');
      boton.className = 'opcion-creativa-cuento';
      boton.type = 'button';
      boton.dataset.categoria = categoria;
      boton.dataset.indice = indice;
      boton.setAttribute('aria-pressed', 'false');
      emoji.className = 'emoji-opcion-cuento';
      emoji.textContent = opcion.emoji;
      etiqueta.textContent = opcion.etiqueta;
      boton.append(emoji, etiqueta);
      return boton;
    });
    contenedor.replaceChildren(...botones);
  });
}

function combinacionActualCuento() {
  return gruposSelectoresCuento
    .map(({ categoria }) => seleccionCuento[categoria].etiqueta)
    .join('|');
}

function crearCuento() {
  if (!gruposSelectoresCuento.every(({ categoria }) => seleccionCuento[categoria])) return;

  const { personaje, lugar, accion, objeto } = seleccionCuento;
  cuentoActual = `Había una vez ${personaje.etiqueta.toLowerCase()} que vivía ${lugar.etiqueta}. Un día, ${personaje.pronombre} ${accion.etiqueta}. En su aventura, ${personaje.pronombre} usó ${objeto.etiqueta} para ayudar a sus amigos.`;
  combinacionAnteriorCuento = combinacionActualCuento();
  emojiPersonajeCuento.textContent = personaje.emoji;
  emojiLugarCuento.textContent = lugar.emoji;
  emojiAccionCuento.textContent = accion.emoji;
  emojiObjetoCuento.textContent = objeto.emoji;
  encabezadoCuento.textContent = '¡Una aventura fantástica!';
  textoCuento.textContent = cuentoActual;
  mensajePreguntaCuento.textContent = '';
  celebracionPreguntaCuento.hidden = true;
  preguntaCuentoResuelta = false;
  respuestasCuento.replaceChildren();

  const respuestaCorrecta = objeto.etiqueta;
  const distractores = mezclarElementos(
    opcionesCreativasCuento.objeto
      .filter(opcion => opcion.etiqueta !== respuestaCorrecta)
      .map(opcion => opcion.etiqueta)
  ).slice(0, 2);
  const opciones = mezclarElementos([respuestaCorrecta, ...distractores]);
  opciones.forEach(respuesta => {
    const boton = document.createElement('button');
    boton.className = 'respuesta-opcion-cuento';
    boton.type = 'button';
    boton.dataset.respuesta = respuesta;
    boton.textContent = respuesta;
    respuestasCuento.appendChild(boton);
  });

  libroCuento.hidden = false;
  botonCrearCuento.textContent = '🎲 Crear otro cuento';
  actualizarMensaje('¡Tu cuento está listo! Léelo y responde la pregunta.');
  libroCuento.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function seleccionarParteCuento(categoria, indice) {
  const opcion = opcionesCreativasCuento[categoria][indice];
  if (!opcion) return;

  seleccionCuento[categoria] = opcion;
  selectoresCuento.querySelectorAll(`[data-categoria="${categoria}"]`).forEach(boton => {
    const seleccionado = Number(boton.dataset.indice) === indice;
    boton.classList.toggle('seleccionada', seleccionado);
    boton.setAttribute('aria-pressed', String(seleccionado));
  });

  libroCuento.hidden = true;
  botonCrearCuento.disabled = !gruposSelectoresCuento.every(
    ({ categoria: nombre }) => seleccionCuento[nombre]
  );
  if (botonCrearCuento.textContent !== '✨ Crear Cuento') {
    botonCrearCuento.textContent = '✨ Crear Cuento';
  }
  if (botonCrearCuento.disabled) {
    actualizarMensaje('¡Buena elección! Elige una opción en cada grupo para completar tu cuento.');
    return;
  }

  crearCuento();
}

function elegirCuentoSorpresa() {
  const indices = {};
  gruposSelectoresCuento.forEach(({ categoria }) => {
    const opciones = opcionesCreativasCuento[categoria];
    indices[categoria] = Math.floor(Math.random() * opciones.length);
  });

  let combinacionSorpresa = gruposSelectoresCuento
    .map(({ categoria }) => opcionesCreativasCuento[categoria][indices[categoria]].etiqueta)
    .join('|');
  if (combinacionSorpresa === combinacionAnteriorCuento) {
    indices.personaje = (indices.personaje + 1) % opcionesCreativasCuento.personaje.length;
    combinacionSorpresa = gruposSelectoresCuento
      .map(({ categoria }) => opcionesCreativasCuento[categoria][indices[categoria]].etiqueta)
      .join('|');
  }

  gruposSelectoresCuento.forEach(({ categoria, contenedor }) => {
    const indice = indices[categoria];
    seleccionCuento[categoria] = opcionesCreativasCuento[categoria][indice];
    contenedor.querySelectorAll('.opcion-creativa-cuento').forEach(boton => {
      const seleccionado = Number(boton.dataset.indice) === indice;
      boton.classList.toggle('seleccionada', seleccionado);
      boton.setAttribute('aria-pressed', String(seleccionado));
    });
  });

  botonCrearCuento.disabled = false;
  crearCuento();
}

function responderPreguntaCuento(boton) {
  if (preguntaCuentoResuelta) return;

  const respuesta = boton.dataset.respuesta;
  if (respuesta === seleccionCuento.objeto.etiqueta) {
    preguntaCuentoResuelta = true;
    boton.classList.add('correcta');
    respuestasCuento.querySelectorAll('.respuesta-opcion-cuento').forEach(opcion => {
      opcion.disabled = true;
    });
    sumarEstrellas(3);
    marcarNivelCompletado('nivel-cuentos');
    mensajePreguntaCuento.textContent = '¡Exacto! Recordaste el objeto mágico.';
    celebracionPreguntaCuento.hidden = false;
    actualizarMensaje('¡Excelente comprensión! ¡Ganaste 3 estrellas mágicas!');
    hablar(`¡Muy bien! El personaje usó ${respuesta}.`);
    return;
  }

  mensajePreguntaCuento.textContent = '¡Casi! Recuerda qué objeto acompañó al personaje.';
  actualizarMensaje('¡Buen intento! Vuelve a pensar en el objeto mágico de tu cuento.');
  boton.classList.remove('respuesta-cuento-error');
  void boton.offsetWidth;
  boton.classList.add('respuesta-cuento-error');
  boton.addEventListener('animationend', () => {
    boton.classList.remove('respuesta-cuento-error');
  }, { once: true });
}

function reiniciarFabricaCuentos() {
  gruposSelectoresCuento.forEach(({ categoria, contenedor }) => {
    seleccionCuento[categoria] = null;
    contenedor.querySelectorAll('.opcion-creativa-cuento').forEach(boton => {
      boton.classList.remove('seleccionada');
      boton.setAttribute('aria-pressed', 'false');
    });
  });
  libroCuento.hidden = true;
  botonCrearCuento.disabled = true;
  botonCrearCuento.textContent = '✨ Crear Cuento';
  mensajePreguntaCuento.textContent = '';
  celebracionPreguntaCuento.hidden = true;
  preguntaCuentoResuelta = false;
  combinacionAnteriorCuento = null;
}

function crearPreguntasGranFinal() {
  const palabraOrdenar = retoPalabras[Math.floor(Math.random() * retoPalabras.length)];
  const bancoAudio = bancoRacha.filter(palabra => palabra !== palabraOrdenar.palabra);
  const palabraAudio = bancoAudio[Math.floor(Math.random() * bancoAudio.length)];
  const distractoresAudio = mezclarElementos(
    bancoAudio.filter(palabra => palabra !== palabraAudio)
  ).slice(0, 3);
  const silabasDistractoras = mezclarElementos(
    [...new Set(bancoSilabas)].filter(silaba => !palabraOrdenar.silabas.includes(silaba))
  ).slice(0, 4 - palabraOrdenar.silabas.length);
  const historias = mezclarElementos(bancoHistorias).slice(0, 2);
  const oracion = bancoOraciones[Math.floor(Math.random() * bancoOraciones.length)];

  const audio = {
    tipo: 'audio',
    respuesta: palabraAudio,
    opciones: mezclarElementos([palabraAudio, ...distractoresAudio])
  };
  const ordenar = {
    tipo: 'ordenar',
    palabra: palabraOrdenar,
    opciones: mezclarElementos([
      ...palabraOrdenar.silabas.map((silaba, indice) => ({
        id: `correcta-${indice}`,
        silaba
      })),
      ...silabasDistractoras.map((silaba, indice) => ({
        id: `distractor-${indice}`,
        silaba
      }))
    ])
  };
  const completarOracion = {
    tipo: 'oracion',
    pregunta: oracion,
    opciones: mezclarElementos(oracion.opciones)
  };
  const comprenderHistorias = historias.map(historia => ({
    tipo: 'comprension',
    historia,
    opciones: mezclarElementos(historia.opciones)
  }));

  return mezclarElementos([audio, ordenar, completarOracion, ...comprenderHistorias]);
}

function crearBotonFinal(texto, clase, respuesta) {
  const boton = document.createElement('button');
  boton.className = clase;
  boton.type = 'button';
  boton.dataset.respuesta = respuesta;
  boton.textContent = texto;
  return boton;
}

function renderizarPreguntaFinal() {
  const pregunta = preguntasFinales[indicePreguntaFinal];
  if (!pregunta) return;

  progresoFinal.textContent = `Ronda ${indicePreguntaFinal + 1} de ${preguntasFinales.length}`;
  mensajeFinal.textContent = '';
  botonSiguienteFinal.hidden = true;
  botonSiguienteFinal.textContent = indicePreguntaFinal === preguntasFinales.length - 1
    ? '🎓 Completar y ver mi diploma'
    : 'Siguiente Reto';
  contenidoRetoFinal.replaceChildren();
  silabasFinalesElegidas = [];

  if (pregunta.tipo === 'audio') {
    const instruccion = document.createElement('p');
    instruccion.className = 'instruccion-pregunta-final';
    instruccion.textContent = 'Escucha con atención y elige la sílaba o palabra que oigas.';
    const botonAudio = document.createElement('button');
    botonAudio.className = 'boton-audio-final';
    botonAudio.type = 'button';
    botonAudio.textContent = '🔊 Escuchar audio';
    const opciones = document.createElement('div');
    opciones.className = 'opciones-final';
    pregunta.opciones.forEach(opcion => {
      opciones.appendChild(crearBotonFinal(opcion, 'opcion-final', opcion));
    });
    contenidoRetoFinal.append(instruccion, botonAudio, opciones);
    hablar(pregunta.respuesta.toLowerCase());
  } else if (pregunta.tipo === 'ordenar') {
    const instruccion = document.createElement('p');
    instruccion.className = 'instruccion-pregunta-final';
    instruccion.textContent = 'Ordena las sílabas para formar la palabra de esta pista:';
    const emoji = document.createElement('span');
    emoji.className = 'emoji-pista-final';
    emoji.textContent = pregunta.palabra.emoji;
    emoji.setAttribute('aria-hidden', 'true');
    const espacios = document.createElement('div');
    espacios.className = 'espacios-final';
    espacios.setAttribute('aria-label', 'Sílabas ordenadas');
    const opciones = document.createElement('div');
    opciones.className = 'opciones-final';

    pregunta.palabra.silabas.forEach(() => {
      const casilla = document.createElement('span');
      casilla.className = 'casilla-final';
      casilla.textContent = '___';
      espacios.appendChild(casilla);
    });
    pregunta.opciones.forEach(opcion => {
      const boton = crearBotonFinal(opcion.silaba, 'opcion-final opcion-silaba-final', opcion.id);
      boton.dataset.silaba = opcion.silaba;
      opciones.appendChild(boton);
    });
    contenidoRetoFinal.append(instruccion, emoji, espacios, opciones);
  } else if (pregunta.tipo === 'oracion') {
    const texto = document.createElement('p');
    texto.className = 'texto-oracion-final';
    texto.append(
      document.createTextNode(`${pregunta.pregunta.inicio} `)
    );
    const espacio = document.createElement('strong');
    espacio.className = 'espacio-oracion-final';
    espacio.textContent = '___';
    texto.append(espacio, document.createTextNode(pregunta.pregunta.final));
    const opciones = document.createElement('div');
    opciones.className = 'opciones-final';
    pregunta.opciones.forEach(opcion => {
      opciones.appendChild(crearBotonFinal(opcion, 'opcion-final', opcion));
    });
    contenidoRetoFinal.append(texto, opciones);
  } else {
    const historia = document.createElement('p');
    historia.className = 'texto-historia-final';
    historia.textContent = `${pregunta.historia.emoji} ${pregunta.historia.texto}`;
    const enunciado = document.createElement('p');
    enunciado.className = 'instruccion-pregunta-final';
    enunciado.textContent = pregunta.historia.pregunta;
    const opciones = document.createElement('div');
    opciones.className = 'opciones-final';
    pregunta.opciones.forEach(opcion => {
      opciones.appendChild(crearBotonFinal(opcion, 'opcion-final', opcion));
    });
    contenidoRetoFinal.append(historia, enunciado, opciones);
  }
}

function iniciarGranFinal() {
  if (diplomaDesbloqueado) return;
  preguntasFinales = crearPreguntasGranFinal();
  indicePreguntaFinal = 0;
  finalEnMarcha = true;
  botonIniciarFinal.hidden = true;
  retoFinal.hidden = false;
  renderizarPreguntaFinal();
  actualizarMensaje('¡El Gran Final comienza! ¡Tú puedes con estos cinco retos!');
}

function responderPreguntaFinal(esCorrecta, boton) {
  const pregunta = preguntasFinales[indicePreguntaFinal];
  if (!pregunta || pregunta.resuelta) return;

  if (!esCorrecta) {
    mensajeFinal.textContent = '¡Casi! No pasa nada, vuelve a pensar e inténtalo otra vez.';
    actualizarMensaje('¡Buen intento! Respira y prueba de nuevo.');
    if (boton) {
      boton.classList.add('respuesta-final-error');
      boton.addEventListener('animationend', () => {
        boton.classList.remove('respuesta-final-error');
      }, { once: true });
    }

    if (pregunta.tipo === 'ordenar') {
      silabasFinalesElegidas.forEach(seleccion => {
        seleccion.boton.disabled = false;
        seleccion.boton.classList.add('respuesta-final-error');
        seleccion.boton.addEventListener('animationend', () => {
          seleccion.boton.classList.remove('respuesta-final-error');
        }, { once: true });
      });
      silabasFinalesElegidas = [];
      contenidoRetoFinal.querySelectorAll('.casilla-final').forEach(casilla => {
        casilla.textContent = '___';
      });
    }
    return;
  }

  pregunta.resuelta = true;
  if (pregunta.tipo === 'ordenar') {
    silabasFinalesElegidas.forEach(seleccion => {
      seleccion.boton.classList.add('correcta');
    });
  } else if (boton) {
    boton.classList.add('correcta');
  }
  contenidoRetoFinal.querySelectorAll('button').forEach(opcion => {
    opcion.disabled = true;
  });
  mensajeFinal.textContent = '¡Reto superado! ¡Sigue así!';
  actualizarMensaje('¡Muy bien! Superaste este reto del Gran Final.');
  botonSiguienteFinal.hidden = false;
}

function responderOrdenFinal(boton) {
  const pregunta = preguntasFinales[indicePreguntaFinal];
  if (!pregunta || pregunta.resuelta) return;

  silabasFinalesElegidas.push({
    silaba: boton.dataset.silaba,
    boton
  });
  boton.disabled = true;
  const casillas = contenidoRetoFinal.querySelectorAll('.casilla-final');
  silabasFinalesElegidas.forEach((seleccion, indice) => {
    casillas[indice].textContent = seleccion.silaba;
  });

  if (silabasFinalesElegidas.length !== pregunta.palabra.silabas.length) return;
  const esCorrecta = silabasFinalesElegidas.every(
    (seleccion, indice) => seleccion.silaba === pregunta.palabra.silabas[indice]
  );
  responderPreguntaFinal(esCorrecta, null);
}

function actualizarDiploma() {
  nombreDiplomaInput.value = nombreDiploma;
  nombreDiplomaElemento.textContent = nombreDiploma.trim() || 'Súper Lector';
  totalEstrellasDiploma.textContent = estrellas;
  fechaDiplomaElemento.textContent = fechaDiploma;
}

function completarGranFinal() {
  if (diplomaDesbloqueado) return;
  finalEnMarcha = false;
  diplomaDesbloqueado = true;
  fechaDiploma = new Intl.DateTimeFormat('es-MX', { dateStyle: 'long' }).format(new Date());
  retoFinal.hidden = true;
  graduacionFinal.hidden = false;
  botonIniciarFinal.hidden = true;
  actualizarDiploma();
  marcarNivelCompletado('nivel-final');
  sumarEstrellas(5);
  actualizarMensaje('¡Felicidades, Súper Lector! ¡Te ganaste tu diploma oficial!');
  hablar('¡Felicidades, Súper Lector! Completaste el Gran Final y ganaste tu diploma.');
  graduacionFinal.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function avanzarPreguntaFinal() {
  if (indicePreguntaFinal === preguntasFinales.length - 1) {
    completarGranFinal();
    return;
  }
  indicePreguntaFinal++;
  renderizarPreguntaFinal();
}

function textoOracionCompleta(oracion, respuesta) {
  return `${oracion.inicio} ${respuesta}${oracion.final}`;
}

function responderOracion(boton) {
  if (oracionResuelta) return;

  const oracion = oracionesEnRonda[indiceOracionActual];
  const palabraElegida = boton.dataset.palabra;
  hablar(palabraElegida.toLowerCase());

  if (palabraElegida === oracion.respuesta) {
    oracionResuelta = true;
    const textoCompleto = textoOracionCompleta(oracion, oracion.respuesta);
    espacioOracion.textContent = oracion.respuesta;
    mensajeOracion.textContent = '¡Muy bien! Completaste la oración.';
    opcionesOracion.querySelectorAll('.boton-opcion-oracion').forEach(opcion => {
      opcion.disabled = true;
    });
    sumarEstrellas(2);
    botonSiguienteOracion.hidden = false;
    actualizarMensaje(`¡Excelente lectura! ${textoCompleto}`);
    hablar(textoCompleto, true);
    return;
  }

  mensajeOracion.textContent = '¡Casi! Prueba con otra palabra.';
  actualizarMensaje('¡Casi! Sigue intentando, tú puedes encontrar la palabra correcta.');
  boton.classList.remove('opcion-oracion-error');
  void boton.offsetWidth;
  boton.classList.add('opcion-oracion-error');
  boton.addEventListener('animationend', () => {
    boton.classList.remove('opcion-oracion-error');
  }, { once: true });
}

function avanzarOracion() {
  if (oracionesMostradas.size === bancoOraciones.length) {
    marcarNivelCompletado('nivel-oraciones');
    iniciarNuevaRondaOraciones();
    actualizarMensaje('¡Felicidades! Leíste todas las oraciones. ¡Comienza una nueva ronda!');
    return;
  }

  indiceOracionActual++;
  renderizarOracionActual();
  actualizarMensaje('¡Vamos con la siguiente oración!');
}

function completarPalabra() {
  const palabraActual = palabrasEnRonda[indicePalabraActual];
  palabraResuelta = true;
  palabrasJugadas.add(palabraActual.palabra);

  const frase = `¡Excelente! Formaste la palabra ${palabraActual.palabra.toLowerCase()}.`;
  const rondaCompleta = palabrasJugadas.size === retoPalabras.length;
  const fraseCompleta = rondaCompleta
    ? `${frase} ¡Completaste todas las palabras! ¡Comienza una nueva ronda!`
    : frase;
  sumarEstrellas(2);
  if (rondaCompleta) marcarNivelCompletado('nivel-palabras');

  mensajeCelebracionPalabra.textContent = fraseCompleta;
  celebracionPalabra.hidden = false;
  botonBorrarPalabra.hidden = true;
  botonSiguientePalabra.textContent = rondaCompleta
    ? 'Nueva ronda'
    : 'Siguiente Palabra';
  actualizarMensaje(fraseCompleta);
  hablar(fraseCompleta);
  renderizarOpcionesPalabra();

  if (rondaCompleta) {
    temporizadorNuevaRonda = window.setTimeout(() => {
      iniciarNuevaRonda();
      actualizarMensaje('¡Nueva ronda! Escucha la pista y forma una palabra.');
    }, 3000);
  }
}

function elegirSilaba(boton) {
  if (palabraResuelta) return;

  const silaba = boton.dataset.silaba;
  silabasElegidas.push({
    indice: Number(boton.dataset.indice),
    silaba
  });
  hablar(silaba.toLowerCase());
  actualizarMensaje(`¡Muy bien! Elegiste la sílaba ${silaba.toLowerCase()}.`);
  mensajeReto.textContent = '';
  renderizarEspaciosPalabra();
  renderizarOpcionesPalabra();

  const palabraActual = palabrasEnRonda[indicePalabraActual];
  if (silabasElegidas.length === palabraActual.silabas.length) {
    const respuestaCorrecta = silabasElegidas.every(
      (seleccion, indice) => seleccion.silaba === palabraActual.silabas[indice]
    );

    if (respuestaCorrecta) {
      completarPalabra();
    } else {
      mensajeReto.textContent = '¡Casi! Borra el intento y prueba otro orden.';
      actualizarMensaje('¡Casi! Borra el intento y vuelve a ordenar las sílabas.');
    }
  }
}

function reiniciarIntentoPalabra() {
  prepararPalabraActual();
  actualizarMensaje('¡No pasa nada! Prueba de nuevo con otro orden.');
}

function activarNivel(idNivel) {
  registrarNivelVisitado(idNivel);
  if (idNivel !== 'nivel-racha' && rachaActiva) {
    detenerTemporizadorRacha();
    if (avanceRachaPendiente !== null) {
      window.clearTimeout(avanceRachaPendiente);
      avanceRachaPendiente = null;
    }
  }

  panelesNivel.forEach(panel => {
    panel.hidden = panel.id !== idNivel;
  });
  botonesNivel.forEach(boton => {
    const activo = boton.dataset.nivel === idNivel;
    boton.classList.toggle('activo', activo);
    boton.setAttribute('aria-pressed', String(activo));
  });

  if (idNivel === 'nivel-abecedario') {
    actualizarMensaje('¡Vamos a descubrir el abecedario completo!');
  } else if (idNivel === 'nivel-silabas') {
    actualizarMensaje('¡Vamos a formar sílabas! Elige una consonante.');
  } else if (idNivel === 'nivel-palabras') {
    actualizarMensaje('¡Vamos a formar palabras! Escucha la pista y ordena las sílabas.');
  } else if (idNivel === 'nivel-oraciones') {
    actualizarMensaje('¡Vamos a leer! Escucha la oración y elige una palabra.');
  } else if (idNivel === 'nivel-historias') {
    actualizarMensaje('¡Vamos a leer mini historias y descubrir sus respuestas!');
  } else if (idNivel === 'nivel-dictado') {
    actualizarMensaje('¡Escucha con atención y encuentra la palabra mágica!');
    hablar(palabrasDictadoEnRonda[indiceDictadoActual].palabra.toLowerCase());
  } else if (idNivel === 'nivel-racha') {
    actualizarMensaje('¡Vamos a crear una racha mágica! Elige tu modo y empieza.');
    if (rachaActiva) {
      if (respuestaRachaResuelta) {
        avanzarPreguntaRacha();
      } else {
        hablar(objetivoRacha.toLowerCase());
        if (modoRacha.value === 'contrarreloj') iniciarTemporizadorRacha();
      }
    }
  } else if (idNivel === 'nivel-cuentos') {
    actualizarMensaje('¡Elige los ingredientes de tu cuento y deja volar tu imaginación!');
  } else if (idNivel === 'nivel-final') {
    if (diplomaDesbloqueado) {
      retoFinal.hidden = true;
      graduacionFinal.hidden = false;
      botonIniciarFinal.hidden = true;
      actualizarDiploma();
      actualizarMensaje('¡Tu diploma oficial de Súper Lector te espera!');
    } else {
      actualizarMensaje('¡Ya casi llegas al diploma! Completa los cinco retos del Gran Final.');
    }
  } else {
    actualizarMensaje('¡Vamos a practicar las vocales!');
  }
}

function marcarTarjeta(tarjeta) {
  const letra = tarjeta.dataset.letra;
  const palabra = tarjeta.dataset.palabra;
  const clave = `${tarjeta.dataset.nivel}:${letra}`;

  if (tarjeta.dataset.nivel === 'nivel-silabas') {
    actualizarMensaje(`¡Muy bien! La sílaba ${letra} de ${palabra}.`);
    hablar(tarjeta.dataset.fraseVoz);
  } else {
    actualizarMensaje(`¡Muy bien! Esa es la ${letra} de ${palabra}.`);
    hablar(`${letra}... de ${palabra}`);
  }

  if (!tarjetasCompletadas.has(clave)) {
    tarjetasCompletadas.add(clave);
    sumarEstrellas(1);
  }
  tarjeta.classList.add('completada');

  if (tarjeta.dataset.nivel === 'nivel-vocales') {
    const vocalesCompletadas = [...vocales].every(vocal =>
      tarjetasCompletadas.has(`nivel-vocales:${vocal.dataset.letra}`)
    );
    if (vocalesCompletadas) {
      marcarNivelCompletado('nivel-vocales');
      celebracion.hidden = false;
      celebracion.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  if (tarjeta.dataset.nivel === 'nivel-abecedario') {
    const letrasCompletadas = abecedario.every(letra =>
      tarjetasCompletadas.has(`nivel-abecedario:${letra.letra}`)
    );
    if (letrasCompletadas) marcarNivelCompletado('nivel-abecedario');
  }
  if (tarjeta.dataset.nivel === 'nivel-silabas') {
    const silabasCompletadas = Object.entries(familiasSilabicas).every(
      ([consonante, familia]) => familia.every(datosSilaba => {
        const silaba = datosSilaba.silaba || `${consonante}${datosSilaba.vocal}`;
        return tarjetasCompletadas.has(`nivel-silabas:${silaba}`);
      })
    );
    if (silabasCompletadas) marcarNivelCompletado('nivel-silabas');
  }
}

botonesNivel.forEach(boton => {
  boton.addEventListener('click', () => activarNivel(boton.dataset.nivel));
});

document.querySelectorAll('#nivel-vocales .tarjeta').forEach(tarjeta => {
  tarjeta.addEventListener('click', () => marcarTarjeta(tarjeta));
});

cuadriculaAbecedario.addEventListener('click', evento => {
  const tarjeta = evento.target.closest('.tarjeta');
  if (tarjeta) marcarTarjeta(tarjeta);
});

filtroAbecedario.addEventListener('change', aplicarFiltro);

selectorConsonantes.addEventListener('click', evento => {
  const boton = evento.target.closest('.boton-consonante');
  if (boton) mostrarFamiliaSilabica(boton.dataset.consonante);
});

cuadriculaSilabas.addEventListener('click', evento => {
  const tarjeta = evento.target.closest('.tarjeta-silaba');
  if (tarjeta) marcarTarjeta(tarjeta);
});

opcionesPalabra.addEventListener('click', evento => {
  const boton = evento.target.closest('.boton-opcion-palabra');
  if (boton) elegirSilaba(boton);
});

botonPista.addEventListener('click', () => {
  const palabraActual = palabrasEnRonda[indicePalabraActual];
  actualizarMensaje('¡Escucha con atención! ¿Qué palabra será?');
  hablar(palabraActual.palabra.toLowerCase());
});

botonBorrarPalabra.addEventListener('click', reiniciarIntentoPalabra);

botonSiguientePalabra.addEventListener('click', () => {
  if (palabrasJugadas.size === retoPalabras.length) {
    iniciarNuevaRonda();
    actualizarMensaje('¡Nueva ronda! Escucha la pista y forma una palabra.');
  } else {
    indicePalabraActual++;
    prepararPalabraActual();
    actualizarMensaje('¡Vamos con otra palabra! Escucha la pista y ordena las sílabas.');
  }
});

opcionesOracion.addEventListener('click', evento => {
  const boton = evento.target.closest('.boton-opcion-oracion');
  if (boton) responderOracion(boton);
});

botonLeerOracion.addEventListener('click', () => {
  const oracion = oracionesEnRonda[indiceOracionActual];
  hablar(`${oracion.inicio} espacio en blanco${oracion.final}`);
});

botonSiguienteOracion.addEventListener('click', avanzarOracion);

opcionesHistoria.addEventListener('click', evento => {
  const boton = evento.target.closest('.boton-opcion-historia');
  if (boton) responderHistoria(boton);
});

botonLeerHistoria.addEventListener('click', () => {
  const historia = historiasEnRonda[indiceHistoriaActual];
  hablar(`${historia.texto} ${historia.pregunta}`);
});

botonSiguienteHistoria.addEventListener('click', avanzarHistoria);

opcionesDictado.addEventListener('click', evento => {
  const boton = evento.target.closest('.boton-opcion-dictado');
  if (boton) responderDictado(boton);
});

botonEscucharDictado.addEventListener('click', () => {
  const objetivo = palabrasDictadoEnRonda[indiceDictadoActual];
  actualizarMensaje('¡Escucha con atención! Después elige la palabra correcta.');
  hablar(objetivo.palabra.toLowerCase());
});

botonPistaDictado.addEventListener('click', () => {
  emojiPistaDictado.hidden = false;
  actualizarMensaje('¡Aquí tienes una pista! ¿Qué palabra representa este dibujo?');
});

botonSiguienteDictado.addEventListener('click', avanzarDictado);

modoRacha.addEventListener('change', cambiarModoRacha);
botonIniciarRacha.addEventListener('click', iniciarRondaRacha);

opcionesRacha.addEventListener('click', evento => {
  const boton = evento.target.closest('.boton-opcion-racha');
  if (boton) responderRacha(boton);
});

botonRepetirRacha.addEventListener('click', () => {
  if (!rachaActiva || respuestaRachaResuelta) return;
  actualizarMensaje('¡Claro! Escucha otra vez con atención.');
  hablar(objetivoRacha.toLowerCase());
});

selectoresCuento.addEventListener('click', evento => {
  const boton = evento.target.closest('.opcion-creativa-cuento');
  if (boton) {
    seleccionarParteCuento(boton.dataset.categoria, Number(boton.dataset.indice));
  }
});

botonSorpresaCuento.addEventListener('click', elegirCuentoSorpresa);
botonCrearCuento.addEventListener('click', () => {
  if (libroCuento.hidden) {
    crearCuento();
  } else {
    elegirCuentoSorpresa();
  }
});
botonEscucharCuento.addEventListener('click', () => {
  if (!cuentoActual) return;
  actualizarMensaje('¡Disfruta escuchando el cuento que inventaste!');
  hablar(cuentoActual);
});

respuestasCuento.addEventListener('click', evento => {
  const boton = evento.target.closest('.respuesta-opcion-cuento');
  if (boton) responderPreguntaCuento(boton);
});

botonIniciarFinal.addEventListener('click', iniciarGranFinal);

contenidoRetoFinal.addEventListener('click', evento => {
  const botonAudio = evento.target.closest('.boton-audio-final');
  if (botonAudio) {
    hablar(preguntasFinales[indicePreguntaFinal].respuesta.toLowerCase());
    return;
  }

  const botonSilaba = evento.target.closest('.opcion-silaba-final');
  if (botonSilaba) {
    responderOrdenFinal(botonSilaba);
    return;
  }

  const botonOpcion = evento.target.closest('.opcion-final');
  if (!botonOpcion) return;

  const pregunta = preguntasFinales[indicePreguntaFinal];
  let respuestaCorrecta;
  if (pregunta.tipo === 'audio') {
    respuestaCorrecta = pregunta.respuesta;
  } else if (pregunta.tipo === 'oracion') {
    respuestaCorrecta = pregunta.pregunta.respuesta;
  } else {
    respuestaCorrecta = pregunta.historia.respuesta;
  }
  responderPreguntaFinal(botonOpcion.dataset.respuesta === respuestaCorrecta, botonOpcion);
});

botonSiguienteFinal.addEventListener('click', avanzarPreguntaFinal);

nombreDiplomaInput.addEventListener('input', () => {
  nombreDiploma = nombreDiplomaInput.value.slice(0, 40);
  nombreDiplomaElemento.textContent = nombreDiploma.trim() || 'Súper Lector';
  guardarProgresoLocal();
});

botonImprimirDiploma.addEventListener('click', () => {
  window.print();
});

window.addEventListener('beforeinstallprompt', evento => {
  evento.preventDefault();
  eventoInstalacionPendiente = evento;
  botonInstalarApp.hidden = false;
});

botonInstalarApp.addEventListener('click', async () => {
  if (!eventoInstalacionPendiente) return;

  const evento = eventoInstalacionPendiente;
  eventoInstalacionPendiente = null;
  botonInstalarApp.disabled = true;
  try {
    await evento.prompt();
    await evento.userChoice;
  } catch (error) {
    console.error('No se pudo iniciar la instalación de la aplicación.', error);
  } finally {
    botonInstalarApp.disabled = false;
    botonInstalarApp.hidden = true;
  }
});

window.addEventListener('appinstalled', () => {
  eventoInstalacionPendiente = null;
  botonInstalarApp.hidden = true;
});

botonReiniciarProgreso.addEventListener('click', () => {
  const confirmar = window.confirm('¿Quieres borrar todas las estrellas y el progreso guardado? Esta acción no se puede deshacer.');
  if (!confirmar) return;
  try {
    window.localStorage.removeItem(claveProgreso);
  } catch (error) {
    console.error('No se pudo borrar el progreso guardado.', error);
    actualizarMensaje('No se pudo borrar el progreso. Inténtalo otra vez desde este navegador.');
    return;
  }
  window.location.reload();
});

botonReiniciar.addEventListener('click', () => {
  vocales.forEach(vocal => {
    vocal.classList.remove('completada');
  });
  celebracion.hidden = true;
  activarNivel('nivel-vocales');
  actualizarMensaje('¡Vamos a jugar otra vez! Toca las vocales para descubrirlas.');
  vocales[0].focus();
});

window.addEventListener('DOMContentLoaded', () => {
  hablar(mensajeMascota.textContent.trim());
});

aplicarFiltro();
crearBotonesConsonantes();
iniciarNuevaRonda();
iniciarNuevaRondaOraciones();
iniciarNuevaRondaHistorias();
iniciarNuevaRondaDictado();
iniciarCicloRacha();
renderizarSelectoresCuento();
actualizarMarcadoresRacha();
actualizarVisualTemporizadorRacha();
document.querySelectorAll('.tarjeta[data-nivel]').forEach(tarjeta => {
  const clave = `${tarjeta.dataset.nivel}:${tarjeta.dataset.letra}`;
  if (tarjetasCompletadas.has(clave)) {
    tarjeta.classList.add('completada');
  }
});
if ([...vocales].every(vocal =>
  tarjetasCompletadas.has(`nivel-vocales:${vocal.dataset.letra}`)
)) {
  celebracion.hidden = false;
}
registrarNivelVisitado('nivel-vocales');
actualizarEstadoProgreso();
actualizarMarcadorEstrellas();
actualizarDiploma();
if (diplomaDesbloqueado) {
  graduacionFinal.hidden = false;
  botonIniciarFinal.hidden = true;
  nivelesCompletados.add('nivel-final');
  nivelesVisitados.add('nivel-final');
}
actualizarEstadoProgreso();
guardarProgresoLocal();