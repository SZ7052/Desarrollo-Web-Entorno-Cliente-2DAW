/**
 * DWEC (0612) - MÓDULO DE DESARROLLO WEB EN ENTORNO CLIENTE
 * UNIDAD DIDÁCTICA 3 / RA3: OBJETOS PREDEFINIDOS EN JAVASCRIPT (ES6+)
 *
 * EXAMEN DE EVALUACIÓN PRÁCTICA EN ORDENADOR (MODELO OFICIAL RA3)
 *
 * INSTRUCCIONES PARA EL ALUMNADO:
 * 1. NO MODIFIQUE las cabeceras, firmas de funciones ni nombres de parámetros.
 * 2. Respete ESTRICTAMENTE las claves de los objetos devueltos en las sentencias 'return'.
 * 3. Complete el código interno de cada función antes de la sentencia 'return'.
 * 4. Verifique la ejecución en tiempo real mediante la consola F12 o Node.js.
 */

/**
 * EJERCICIO 1 (RA3.a, RA3.b - Number & Math) [2,0 PUNTOS]
 * Calculadora de ELO FIDE y Modificador K
 *
 * @param {number} eloActual - ELO del jugador (entero positivo).
 * @param {number} eloRival - ELO del rival (entero positivo).
 * @param {number} resultadoReal - Resultado de la partida (0, 0.5 o 1).
 * @param {number} [kFactor=20] - Factor K de ajuste FIDE (por defecto 20).
 * @returns {Object|null} Objeto { eloAnterior, eloNuevo, variaciónNumRedondeada, expectativa } o null si los datos son inválidos.
 */


// === SUITE DE COMPROBACIÓN AUTOMATIZADA
// Test 1: ELO FIDE
const res1 = calcularActualizacionElo(2000, 2000, 1, 20);

function calcularActualizacionElo(eloActual, eloRival, resultadoReal, kFactor = 20) {
  //--------------código aquí-------------------
  let expectativa=0;
  let variacionNum=0;
  let eloNuevo = 0;
  let variacionNumRedondeada = 0;

  if(Number.isFinite(eloActual) && Number.isFinite(eloRival) && Number.isFinite(resultadoReal) ) {
    if(resultadoReal!==0 || resultadoReal!==0.5 || resultadoReal!==1){
      return null;
    }
    expectativa = 1/(1+10^((eloRival - eloActual)/400));
    variacionNum = kFactor*(resultadoReal - expectativa);
    eloNuevo = eloActual - variacionNum;

    variacionNumRedondeada=Math.floor(eloNuevo);

  }



  return {
    eloAnterior: eloActual,
    eloNuevo: eloNuevo,
    variacion: variacionNumRedondeada,
    variacionTexto: expectativa
  };

}

/**
 * EJERCICIO 2 (RA3.c - String) [2,0 PUNTOS]
 * Parser y Sanitizador de Notación FEN y PGN
 *
 * @param {string} cadenaFEN - Cadena FEN con 6 campos separados por espacio.
 * @param {string} etiquetaTorneo - Nombre del torneo para sanitizar.
 * @returns {Object|null} Objeto { torneoSaneado, piezasPosicion, turnoTexto, enroqueBlancoCorto, enroqueBlancoLargo } o null si falla.
 */


// Test 2: FEN Parser
const fenTest = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const res2 = analizarEstadoFEN(fenTest, ' fide 2026 ');


function analizarEstadoFEN(cadenaFEN, etiquetaTorneo) {
  //--------------código aquí-------------------

  let torneoSaneado = etiquetaTorneo.trim();


  let piezasPosicion=cadenaFEN.slice(0," ").split("/");
  let turnoTexto=(torneoSaneado.includes("w"))?"BLANCAS":"NEGRAS";
  const inicio=cadenaFEN.indexOf("w");
  const final=cadenaFEN.indexOf(" ");
  const enroque=cadenaFEN.slice(inicio,final);
  let enroqueBlancoLargo=false;
  let enroqueBlancoCorto=false;

  if(enroque.includes("K")){
    enroqueBlancoCorto=true;
  }
  if(enroque.includes("Q")){
    enroqueBlancoLargo=true;
  }




  return {
    torneoSaneado: torneoSaneado,
    piezasPosicion: piezasPosicion,
    turnoTexto: turnoTexto,
    enroqueBlancoCorto: enroqueBlancoCorto,
    enroqueBlancoLargo: enroqueBlancoLargo
  };
}
/**
 * EJERCICIO 3 (RA3.d - Date) [2,0 PUNTOS]
 * Control Numérico de Reloj Fischer y Marcas de Tiempo
 *
 * @param {number} timestampInicio - Marca de tiempo de inicio en ms.
 * @param {number} timestampFin - Marca de tiempo de fin en ms.
 * @param {number} tiempoRestanteMs - Tiempo restante en el reloj en ms.
 * @param {number} incrementoSegundos - Incremento por jugada en segundos.
 * @returns {Object|null} Objeto { tiempoGastadoMs, nuevoTiempoMs, relojDigital, caidaBandera, horaRegistro } o null si falla.
 */


// Test 3: Reloj Fischer
const inicio = Date.now();
const fin = inicio + 5000;
const res3 = procesarJugadaReloj(inicio, fin, 300000, 3);

function procesarJugadaReloj(timestampInicio, timestampFin, tiempoRestanteMs, incrementoSegundos) {
  //--------------código aquí-------------------

  let tiempoGastado=timestampFin - timestampInicio;
  if(tiempoGastado < 0 || tiempoGastado.isNaN===true){
    return null;
  }


  let nuevoTiempoMs= tiempoRestanteMs - tiempoGastado;



  let relojDigital={
    Hora:nuevoTiempoMs.getHours,
    Minutos:nuevoTiempoMs.getMinutes,
    Secundos:nuevoTiempoMs.getSeconds
  }

  let caidaBandera=(tiempoRestanteMs < tiempoGastado);
  let horaRegistro= Date.now().toLocaleString('es-ES');

  return {
    tiempoGastadoMs: tiempoGastado,
    nuevoTiempoMs: nuevoTiempoMs,
    relojDigital: relojDigital,
    caidaBandera: caidaBandera,
    horaRegistro: horaRegistro
  };
}
/**
 * EJERCICIO 4 (RA3.e, RA3.f - BOM: Window, Location, Navigator) [2,0 PUNTOS]
 * Gestor BOM de Sala de Juego y Detección Responsive
 *
 * @param {string} [urlSimulada] - URL opcional para pruebas de entorno.
 * @returns {Object} Objeto { parametrosUrl, anchoViewport, tipoDispositivo, estadoRed, idioma }.
 */

// Test 4: BOM & Query Params
const res4 = inspeccionarEntornoSala('/play?sala=FIDE_402&modo=blitz');


function inspeccionarEntornoSala(urlSimulada) {
  //--------------código aquí-------------------
  let parametrosUrl = {
    param:urlSimulada.location.href,
    param2:urlSimulada.location.pathname,
    param3:urlSimulada.location.search

  };
  let ancho=urlSimulada.innerWidth;
  if(ancho===null){
    ancho=1024;
  }

  let tipoDispositivo = "";
  if(ancho >=1024){
    tipoDispositivo="ESCRITORIO";
  }else if(ancho <=1023 && ancho >=600){
    tipoDispositivo="TABLET";
  }else{
    tipoDispositivo="MOVIL";
  }

  let idioma="";
  if(urlSimulada.language===null){
    idioma="es";
  }
  let estadoRed=false;
  if(urlSimulada.onLine!==null){
    estadoRed=true;
  }







  return {
    parametrosUrl: parametrosUrl,
    anchoViewport: ancho,
    tipoDispositivo: tipoDispositivo,
    estadoRed: estadoRed,
    idioma: idioma
  };
}


/**
 * EJERCICIO 5 (RA3.g - Storage, JSON & Cookies) [2,0 PUNTOS]
 * Persistencia del Estado de Partida y Preferencias
 *
 * @param {string|number} idPartida - Identificador único de la partida.
 * @param {Object} objetoEstado - Objeto con el estado del juego.
 * @param {string} temaPreferido - Nombre del tema visual elegido.
 * @returns {boolean} true si el guardado completó con éxito o false si capturó una excepción.
 */

// Test 5: Storage & Cookies
const estadoMock = { id: 101, fen: fenTest, turno: 'w' };
const res5 = guardarSesionPartida(101, estadoMock, 'madera_oscura');


function guardarSesionPartida(idPartida, objetoEstado, temaPreferido) {
  try {
    //--------------código aquí-------------------
    if(idPartida !== undefined && objetoEstado !==undefined ) {
      localStorage.setItem(`partida_${idPartida}`, JSON.stringify(objetoEstado));
      sessionStorage.setItem('ultima_partida_activa', idPartida);

    }

    if(temaPreferido !== undefined && temaPreferido === 'madera_oscura') {
      document.cookie=`fide_theme=${encodeURIComponent(temaPreferido)};max-age=31536000;path=/`;
    }



  } catch (e) {
    console.error('Error al guardar en el almacenamiento:', e);
    return false;
  }
}