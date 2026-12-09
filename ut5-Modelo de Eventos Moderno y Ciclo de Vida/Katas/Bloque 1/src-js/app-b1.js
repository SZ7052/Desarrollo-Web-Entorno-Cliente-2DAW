/**
 * DWEC (0612) - DESARROLLO WEB EN ENTORNO CLIENTE
 * UT5 / RA5 · BLOQUE 1: MODELO DE EVENTOS Y MANEJADORES MODERNOS
 * 
 * PLANTILLA DE TRABAJO PARA EL ALUMNADO:
 * Complete las siguientes 5 funciones aplicando las especificaciones de las Katas.
 * NO altere las firmas de función ni los IDs de los elementos HTML.
 */

/**
 * KATA 1: Detección segura del ciclo de vida del DOM
 * Registra un escuchador sobre 'document' para el evento 'DOMContentLoaded' (con { once: true }).
 * Al dispararse (o inmediatamente si el DOM ya está cargado), actualiza el textContent
 * de '#consola-estado' con 'SALA LISTA' y ejecuta onListoCallback si es una función.
 * @param {Function} [onListoCallback] - Callback opcional a ejecutar tras la carga.
 * @returns {boolean} true si document está disponible y se registró/ejecutó, false en caso contrario.
 */
function inicializarSalaTorneo(onListoCallback) {
    // TODO: Implementar comprobación defensiva de document, registro en DOMContentLoaded y retorno booleano
    return false;



}

/**
 * KATA 2: Botonera de control del reloj (Play / Pause)
 * Alterna el estado activo/pausa al hacer click sobre btnElement.
 * Actualiza el textContent del botón ('PAUSAR' si activo, 'REANUDAR' si inactivo)
 * y alterna la clase CSS 'activo' mediante classList.toggle('activo', activo).
 * @param {HTMLElement} btnElement - Botón de control (#btn-pausa).
 * @param {boolean} [estadoInicial=false] - Estado inicial del reloj.
 */
function configurarBotonPausa(btnElement, estadoInicial = false) {
    // TODO: Registrar listener 'click' con toggle de estado sin usar propiedades onclick


}

/**
 * KATA 3: Alternador de perspectiva del tablero y desvinculación
 * Registra el giro del tablero sobre btnElement usando una función nombrada
 * (rotarTableroHandler) y devuelve un objeto con el método desmontar() para desvincularlo.
 * @param {HTMLElement} btnElement - Botón que dispara el giro (#btn-girar-tablero).
 * @param {HTMLElement} tableroElement - Elemento que recibe la clase 'tablero-rotado'.
 * @returns {Object} Objeto con método desmontar() para desvincular el evento.
 */
function gestionarAlternadorTablero(btnElement, tableroElement) {
    // TODO: Definir función nombrada y retornar { desmontar: () => ... }
    return {
        desmontar: () => {}
    };
}

/**
 * KATA 4: Disparo único con { once: true } para acta de inicio
 * Garantiza que el botón de acta solo ejecute la acción en la primera pulsación.
 * Al pulsar: deshabilita btnActa, escribe `PARTIDA INICIADA: ${new Date().toLocaleTimeString('es-ES')}`
 * en loggerElement.textContent y ejecuta onInicioCallback si es función.
 * @param {HTMLElement} btnActa - Botón de firma de acta (#btn-acta-partida).
 * @param {HTMLElement} loggerElement - Elemento donde escribir la confirmación.
 * @param {Function} [onInicioCallback] - Callback a ejecutar una única vez.
 */
function activarAperturaOficial(btnActa, loggerElement, onInicioCallback) {
    // TODO: Registrar 'click' con opción { once: true } y deshabilitar botón
}

/**
 * KATA 5: Desconexión masiva de controles con AbortController
 * Registra listeners 'click' con { signal } en una lista de botones para escribir
 * `Acción ejecutada por control ${btn.id}` en notificadorElement, y permite
 * desconectarlos a todos llamando a controller.abort().
 * @param {Array<HTMLElement>} botonesArray - Lista de botones a controlar.
 * @param {HTMLElement} notificadorElement - Elemento de mensajes del árbitro.
 * @returns {Object} Objeto con método finalizarSesion().
 */
function crearControladorSesionJuego(botonesArray, notificadorElement) {
    // TODO: Instanciar AbortController, vincular { signal } y retornar { finalizarSesion: () => ... }
    return {
        finalizarSesion: () => {}
    };
}

// ============================================================================
// ARRANQUE AUTOMÁTICO EN EL NAVEGADOR (NO MODIFICAR)
// Conecta tus 5 funciones de Kata con la interfaz HTML de index-b1.html
// ============================================================================
if (typeof document !== 'undefined' && typeof module === 'undefined') {
    inicializarSalaTorneo(() => {
        const btnIniciar = document.querySelector('#btn-iniciar');
        const btnPausa = document.querySelector('#btn-pausa');
        const btnTurno = document.querySelector('#btn-cambiar-turno');
        const btnGirar = document.querySelector('#btn-girar-tablero');
        const btnActa = document.querySelector('#btn-acta-partida');
        const btnFinalizar = document.querySelector('#btn-finalizar');
        const tablero = document.querySelector('#tablero');
        const consola = document.querySelector('#consola-estado');
        const displayBlancas = document.querySelector('#display-blancas');
        const displayNegras = document.querySelector('#display-negras');
        const cajaBlancas = document.querySelector('#caja-blancas');
        const cajaNegras = document.querySelector('#caja-negras');

        // Estado interno del reloj de torneo (5 minutos = 300s por jugador)
        let tiempoBlancas = 300;
        let tiempoNegras = 300;
        let turno = 'blancas';
        let intervaloId = null;

        const formatear = (seg) => {
            const m = String(Math.floor(seg / 60)).padStart(2, '0');
            const s = String(seg % 60).padStart(2, '0');
            return `${m}:${s}`;
        };

        const actualizarTurnoVisual = () => {
            if (!cajaBlancas || !cajaNegras) return;
            cajaBlancas.classList.toggle('turno-activo', turno === 'blancas');
            cajaNegras.classList.toggle('turno-activo', turno === 'negras');
        };

        const iniciarCuentaAtras = () => {
            if (intervaloId !== null) return;
            actualizarTurnoVisual();
            intervaloId = setInterval(() => {
                if (turno === 'blancas') {
                    if (tiempoBlancas > 0) tiempoBlancas--;
                    if (displayBlancas) displayBlancas.textContent = formatear(tiempoBlancas);
                } else {
                    if (tiempoNegras > 0) tiempoNegras--;
                    if (displayNegras) displayNegras.textContent = formatear(tiempoNegras);
                }
            }, 1000);
        };

        const detenerCuentaAtras = () => {
            if (intervaloId !== null) {
                clearInterval(intervaloId);
                intervaloId = null;
            }
        };

        // Enlace de las 5 Katas
        configurarBotonPausa(btnPausa, false);
        const gestorGiro = gestionarAlternadorTablero(btnGirar, tablero);
        activarAperturaOficial(btnActa, consola);
        const sesion = crearControladorSesionJuego(
            [btnIniciar, btnPausa, btnTurno],
            consola
        );

        // Lógica de reloj conectada a los botones de la sesión
        if (btnIniciar) {
            btnIniciar.addEventListener('click', () => {
                iniciarCuentaAtras();
                if (btnPausa && btnPausa.textContent === 'REANUDAR') {
                    btnPausa.click();
                }
            });
        }

        if (btnPausa) {
            btnPausa.addEventListener('click', () => {
                if (btnPausa.classList.contains('activo')) {
                    iniciarCuentaAtras();
                } else {
                    detenerCuentaAtras();
                }
            });
        }

        if (btnTurno) {
            btnTurno.addEventListener('click', () => {
                turno = turno === 'blancas' ? 'negras' : 'blancas';
                actualizarTurnoVisual();
            });
        }

        if (btnFinalizar) {
            btnFinalizar.addEventListener('click', () => {
                detenerCuentaAtras();
                gestorGiro.desmontar();
                sesion.finalizarSesion();
                if (cajaBlancas) cajaBlancas.classList.remove('turno-activo');
                if (cajaNegras) cajaNegras.classList.remove('turno-activo');
            });
        }
    });
}
