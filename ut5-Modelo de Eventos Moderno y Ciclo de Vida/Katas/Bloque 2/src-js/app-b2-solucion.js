/**
 * DWEC (0612) - DESARROLLO WEB EN ENTORNO CLIENTE
 * UT5 / RA5 · BLOQUE 2: PROPAGACIÓN, OBJETO EVENT Y DELEGACIÓN
 * SOLUCIONARIO OFICIAL Y SUITE DE PRUEBAS AUTOMATIZADAS
 */

function inspeccionarEventoCasilla(casillaElement, consolaElement) {
    if (!casillaElement || !consolaElement) return false;

    casillaElement.addEventListener('click', (e) => {
        const tag = e.target ? e.target.tagName : 'UNKNOWN';
        const currentId = e.currentTarget ? e.currentTarget.id : '';
        const pos = (e.currentTarget && e.currentTarget.dataset) ? e.currentTarget.dataset.pos : '';
        consolaElement.textContent = `Target: ${tag} | Current: ${currentId} | Pos: ${pos}`;
    });

    return true;
}

function configurarDelegacionTablero(tableroElement, onCasillaSelect) {
    if (!tableroElement) return null;

    function delegadoClickHandler(e) {
        if (!e.target || typeof e.target.closest !== 'function') return;
        const casilla = e.target.closest('.casilla');
        if (!casilla || !tableroElement.contains(casilla)) return;

        casilla.classList.toggle('seleccionada');
        if (typeof onCasillaSelect === 'function') {
            onCasillaSelect(casilla.dataset.pos, casilla);
        }
    }

    tableroElement.addEventListener('click', delegadoClickHandler);
    return delegadoClickHandler;
}

function protegerEnlaceYPropagacion(enlaceElement, contenedorPadre, loggerElement) {
    if (!enlaceElement || !contenedorPadre || !loggerElement) return false;

    enlaceElement.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        loggerElement.textContent = 'NAVEGACION_BLOQUEADA';
    });

    contenedorPadre.addEventListener('click', () => {
        loggerElement.textContent = 'PROPAGACION_PADRE';
    });

    return true;
}

function registrarFlujoCapturaYBurbujeo(padreElement, hijoElement, registroArray) {
    if (!padreElement || !hijoElement || !Array.isArray(registroArray)) {
        return { limpiar: () => {} };
    }

    const onCaptura = () => registroArray.push('PADRE_CAPTURA');
    const onObjetivo = () => registroArray.push('HIJO_OBJETIVO');
    const onBurbujeo = () => registroArray.push('PADRE_BURBUJEO');

    padreElement.addEventListener('click', onCaptura, { capture: true });
    hijoElement.addEventListener('click', onObjetivo);
    padreElement.addEventListener('click', onBurbujeo, { capture: false });

    return {
        limpiar: () => {
            padreElement.removeEventListener('click', onCaptura, { capture: true });
            hijoElement.removeEventListener('click', onObjetivo);
            padreElement.removeEventListener('click', onBurbujeo, { capture: false });
        }
    };
}

function gestionarResalteHoverDelegado(tableroElement, visorPosElement) {
    if (!tableroElement || !visorPosElement) return false;

    tableroElement.addEventListener('mouseover', (e) => {
        if (!e.target || typeof e.target.closest !== 'function') return;
        const casilla = e.target.closest('.casilla');
        if (casilla && tableroElement.contains(casilla)) {
            casilla.classList.add('resaltada');
            visorPosElement.textContent = casilla.dataset.pos || '--';
        }
    });

    tableroElement.addEventListener('mouseout', (e) => {
        if (!e.target || typeof e.target.closest !== 'function') return;
        const casilla = e.target.closest('.casilla');
        if (casilla && tableroElement.contains(casilla)) {
            casilla.classList.remove('resaltada');
        }
    });

    return true;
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
            if (consola && consola.textContent !== 'NAVEGACION_BLOQUEADA') {
                consola.textContent = `Delegación -> Casilla seleccionada: ${pos}`;
            }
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

// ============================================================================
// SUITE DE VERIFICACIÓN EN ENTORNO SIMULADO / NODE (MOCK DOM CON FASES)
// ============================================================================
if (typeof module !== 'undefined') {
    class MockClassList extends Set {
        remove(cls) { this.delete(cls); }
        toggle(cls, force) {
            if (force === true) this.add(cls);
            else if (force === false) this.delete(cls);
            else if (this.has(cls)) this.delete(cls);
            else this.add(cls);
        }
    }

    class MockNode {
        constructor(tagName = 'DIV', id = '', classes = [], dataset = {}) {
            this.tagName = tagName.toUpperCase();
            this.id = id;
            this.classList = new MockClassList(classes);
            this.dataset = { ...dataset };
            this.textContent = '';
            this.parentNode = null;
            this.children = [];
            this.listeners = {};
        }

        appendChild(child) {
            child.parentNode = this;
            this.children.push(child);
            return child;
        }

        contains(node) {
            let curr = node;
            while (curr) {
                if (curr === this) return true;
                curr = curr.parentNode;
            }
            return false;
        }

        closest(selector) {
            const cls = selector.startsWith('.') ? selector.slice(1) : null;
            let curr = this;
            while (curr) {
                if (cls && curr.classList.has(cls)) return curr;
                curr = curr.parentNode;
            }
            return null;
        }

        addEventListener(type, listener, options = {}) {
            const capture = typeof options === 'boolean' ? options : Boolean(options.capture);
            if (!this.listeners[type]) this.listeners[type] = [];
            this.listeners[type].push({ listener, capture });
        }

        removeEventListener(type, listener, options = {}) {
            const capture = typeof options === 'boolean' ? options : Boolean(options.capture);
            if (!this.listeners[type]) return;
            this.listeners[type] = this.listeners[type].filter(
                l => !(l.listener === listener && l.capture === capture)
            );
        }

        dispatchEvent(type) {
            const path = [];
            let curr = this;
            while (curr) {
                path.unshift(curr);
                curr = curr.parentNode;
            }

            const eventObj = {
                type,
                target: this,
                currentTarget: null,
                defaultPrevented: false,
                _stopped: false,
                preventDefault() { this.defaultPrevented = true; },
                stopPropagation() { this._stopped = true; }
            };

            // 1. Fase de Captura (ancestros -> objetivo excluyendo objetivo)
            for (let i = 0; i < path.length - 1; i++) {
                if (eventObj._stopped) break;
                const node = path[i];
                eventObj.currentTarget = node;
                const list = (node.listeners[type] || []).filter(l => l.capture);
                for (const item of list) item.listener(eventObj);
            }

            // 2. Fase Objetivo
            if (!eventObj._stopped) {
                eventObj.currentTarget = this;
                const list = this.listeners[type] || [];
                for (const item of list) item.listener(eventObj);
            }

            // 3. Fase Burbujeo (objetivo padre -> raíz)
            for (let i = path.length - 2; i >= 0; i--) {
                if (eventObj._stopped) break;
                const node = path[i];
                eventObj.currentTarget = node;
                const list = (node.listeners[type] || []).filter(l => !l.capture);
                for (const item of list) item.listener(eventObj);
            }

            return eventObj;
        }
    }

    console.log('=== VERIFICANDO SOLUCIONARIO BLOQUE 2 (PROPAGACIÓN Y DELEGACIÓN) ===');

    // Test Kata 1: target vs currentTarget
    const casillaA4 = new MockNode('DIV', 'casilla-a4', ['casilla'], { pos: 'a4' });
    const piezaTorre = new MockNode('SPAN', '', ['pieza'], { pieza: 'torre-n' });
    casillaA4.appendChild(piezaTorre);
    const consolaMock = new MockNode('DIV', 'consola-eventos');
    const ok1 = inspeccionarEventoCasilla(casillaA4, consolaMock);
    console.assert(ok1 === true, 'Test Kata 1: debe retornar true');
    piezaTorre.dispatchEvent('click');
    console.assert(
        consolaMock.textContent === 'Target: SPAN | Current: casilla-a4 | Pos: a4',
        `Test Kata 1 Fallado: ${consolaMock.textContent}`
    );

    // Test Kata 2: Delegación con closest('.casilla')
    const tableroMock = new MockNode('DIV', 'tablero');
    const casillaE4 = new MockNode('DIV', 'casilla-e4', ['casilla'], { pos: 'e4' });
    const peonE4 = new MockNode('SPAN', '', ['pieza']);
    casillaE4.appendChild(peonE4);
    tableroMock.appendChild(casillaE4);
    let posSeleccionada = null;
    const handlerK2 = configurarDelegacionTablero(tableroMock, (pos) => { posSeleccionada = pos; });
    console.assert(typeof handlerK2 === 'function', 'Test Kata 2: debe retornar función handler');
    peonE4.dispatchEvent('click');
    console.assert(posSeleccionada === 'e4' && casillaE4.classList.has('seleccionada'), 'Test Kata 2 Fallado: Delegación desde hijo <span>');

    // Test Kata 3: preventDefault y stopPropagation
    const padreProt = new MockNode('DIV', 'contenedor-protegido');
    const enlace = new MockNode('A', 'enlace-reglamento');
    padreProt.appendChild(enlace);
    const loggerK3 = new MockNode('DIV', 'logger');
    protegerEnlaceYPropagacion(enlace, padreProt, loggerK3);
    const evK3 = enlace.dispatchEvent('click');
    console.assert(evK3.defaultPrevented === true, 'Test Kata 3: preventDefault debe activarse');
    console.assert(loggerK3.textContent === 'NAVEGACION_BLOQUEADA', `Test Kata 3: stopPropagation falló (${loggerK3.textContent})`);

    // Test Kata 4: Fases Captura -> Objetivo -> Burbujeo y limpieza
    const padreF = new MockNode('DIV', 'zona-fases');
    const hijoF = new MockNode('BUTTON', 'btn-fases');
    padreF.appendChild(hijoF);
    const traza = [];
    const gestorFases = registrarFlujoCapturaYBurbujeo(padreF, hijoF, traza);
    hijoF.dispatchEvent('click');
    console.assert(
        traza.join(',') === 'PADRE_CAPTURA,HIJO_OBJETIVO,PADRE_BURBUJEO',
        `Test Kata 4 Fallado: ${traza.join(',')}`
    );
    traza.length = 0;
    gestorFases.limpiar();
    hijoF.dispatchEvent('click');
    console.assert(traza.length === 0, 'Test Kata 4: limpiar() debe desvincular todos los listeners');

    // Test Kata 5: Hover delegado (mouseover / mouseout)
    const visorPos = new MockNode('DIV', 'visor-pos');
    gestionarResalteHoverDelegado(tableroMock, visorPos);
    peonE4.dispatchEvent('mouseover');
    console.assert(casillaE4.classList.has('resaltada') && visorPos.textContent === 'e4', 'Test Kata 5 Fallado: mouseover');
    peonE4.dispatchEvent('mouseout');
    console.assert(!casillaE4.classList.has('resaltada'), 'Test Kata 5 Fallado: mouseout');

    console.log('=== TODOS LOS TESTS DEL BLOQUE 2 SUPERADOS CON ÉXITO ===');
}
