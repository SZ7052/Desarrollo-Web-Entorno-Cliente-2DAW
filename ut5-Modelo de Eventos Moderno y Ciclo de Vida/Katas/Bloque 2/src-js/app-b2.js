/**
 * DWEC (0612) - DESARROLLO WEB EN ENTORNO CLIENTE
 * UT5 / RA5 · BLOQUE 2: PROPAGACIÓN, OBJETO EVENT Y DELEGACIÓN
 *
 * PLANTILLA DE TRABAJO PARA EL ALUMNADO:
 * Implemente las 5 funciones siguiendo el contrato exacto de las Katas.
 * NO altere los nombres de función ni los IDs del HTML.
 */

/**
 * KATA 1: Inspección de target frente a currentTarget
 * Registra un listener 'click' en casillaElement que escriba en consolaElement.textContent:
 * `Target: ${e.target.tagName} | Current: ${e.currentTarget.id} | Pos: ${e.currentTarget.dataset.pos}`
 * @param {HTMLElement} casillaElement - Casilla individual donde se registra el listener.
 * @param {HTMLElement} consolaElement - Elemento donde imprimir la inspección.
 * @returns {boolean} true si se registró correctamente, false si falta algún parámetro.
 */
function inspeccionarEventoCasilla(casillaElement, consolaElement) {
    // TODO: Validar parámetros, registrar 'click' e inspeccionar e.target y e.currentTarget
    return false;
}

/**
 * KATA 2: Patrón de Delegación de Eventos sobre el tablero
 * Registra UN ÚNICO listener 'click' en tableroElement.
 * Debe localizar la casilla con e.target.closest('.casilla') y verificar que pertenece al tablero.
 * Alterna la clase 'seleccionada' en la casilla e invoca onCasillaSelect(casilla.dataset.pos, casilla).
 * @param {HTMLElement} tableroElement - Contenedor padre (#tablero).
 * @param {Function} [onCasillaSelect] - Callback opcional con (pos, casillaElement).
 * @returns {Function|null} Referencia al handler registrado, o null si no hay tableroElement.
 */
function configurarDelegacionTablero(tableroElement, onCasillaSelect) {
    // TODO: Implementar delegación con e.target.closest('.casilla') y retornar el handler
    return null;
}

/**
 * KATA 3: Prevención por defecto y corte de propagación
 * Al hacer click en enlaceElement: llama a e.preventDefault(), e.stopPropagation()
 * y escribe 'NAVEGACION_BLOQUEADA' en loggerElement.textContent.
 * En contenedorPadre, registra un listener 'click' que escriba 'PROPAGACION_PADRE'.
 * @param {HTMLElement} enlaceElement - Enlace <a> protegido.
 * @param {HTMLElement} contenedorPadre - Contenedor padre que escucha en burbujeo.
 * @param {HTMLElement} loggerElement - Elemento de salida de mensajes.
 * @returns {boolean} true si se configuró correctamente, false en caso contrario.
 */
function protegerEnlaceYPropagacion(enlaceElement, contenedorPadre, loggerElement) {
    // TODO: Registrar listeners en enlaceElement y contenedorPadre
    return false;
}

/**
 * KATA 4: Flujo de fases (Captura -> Objetivo -> Burbujeo)
 * Registra tres listeners 'click':
 * 1) En padreElement con { capture: true } -> añade 'PADRE_CAPTURA' a registroArray.
 * 2) En hijoElement (sin capture) -> añade 'HIJO_OBJETIVO' a registroArray.
 * 3) En padreElement en burbujeo -> añade 'PADRE_BURBUJEO' a registroArray.
 * @param {HTMLElement} padreElement - Elemento contenedor.
 * @param {HTMLElement} hijoElement - Elemento hijo disparador.
 * @param {Array<string>} registroArray - Array donde registrar el orden de ejecución.
 * @returns {Object} Objeto con método limpiar() para desvincular los 3 listeners exactamente.
 */
function registrarFlujoCapturaYBurbujeo(padreElement, hijoElement, registroArray) {
    // TODO: Registrar captura, objetivo y burbujeo; retornar { limpiar: () => ... }
    return {
        limpiar: () => {}
    };
}

/**
 * KATA 5: Resalte delegado con mouseover y mouseout
 * Registra 'mouseover' y 'mouseout' delegados sobre tableroElement.
 * Al entrar en una '.casilla', añade la clase 'resaltada' y actualiza visorPosElement.textContent
 * con casilla.dataset.pos. Al salir ('mouseout'), retira la clase 'resaltada'.
 * @param {HTMLElement} tableroElement - Contenedor del tablero.
 * @param {HTMLElement} visorPosElement - Elemento donde mostrar la coordenada actual.
 * @returns {boolean} true si se configuró correctamente, false en caso contrario.
 */
function gestionarResalteHoverDelegado(tableroElement, visorPosElement) {
    // TODO: Implementar mouseover y mouseout delegados con closest('.casilla')
    return false;
}

// ============================================================================
// ARRANQUE AUTOMÁTICO EN EL NAVEGADOR
// ============================================================================
if (typeof document !== 'undefined' && typeof module === 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        const tablero = document.querySelector('#tablero');
        const consola = document.querySelector('#consola-eventos');
        const visorPos = document.querySelector('#visor-pos');
        const casillaA4 = document.querySelector('#casilla-a4');

        inspeccionarEventoCasilla(casillaA4, consola);
        configurarDelegacionTablero(tablero, (pos) => {
            if (consola) consola.textContent = `Delegación -> Casilla seleccionada: ${pos}`;
        });
        gestionarResalteHoverDelegado(tablero, visorPos);

        const enlace = document.querySelector('#enlace-reglamento');
        const contProt = document.querySelector('#contenedor-protegido');
        protegerEnlaceYPropagacion(enlace, contProt, consola);

        const zonaFases = document.querySelector('#zona-fases');
        const btnFases = document.querySelector('#btn-disparar-fases');
        const salidaFases = document.querySelector('#salida-fases');
        const traza = [];
        registrarFlujoCapturaYBurbujeo(zonaFases, btnFases, traza);
        if (btnFases && salidaFases) {
            btnFases.addEventListener('click', () => {
                setTimeout(() => {
                    salidaFases.textContent = `Orden: ${traza.join(' -> ')}`;
                    traza.length = 0;
                }, 0);
            });
        }
    });
}
