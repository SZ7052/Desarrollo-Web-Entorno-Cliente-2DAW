/**
 * DWEC (0612) - DESARROLLO WEB EN ENTORNO CLIENTE
 * UT5 / RA5 · BLOQUE 1: MODELO DE EVENTOS Y MANEJADORES MODERNOS
 * SOLUCIONARIO OFICIAL Y SUITE DE PRUEBAS AUTOMATIZADAS
 */

function inicializarSalaTorneo(onListoCallback) {
    if (typeof document === 'undefined') return false;

    const handler = () => {
        const consola = document.querySelector('#consola-estado');
        if (consola) {
            consola.textContent = 'SALA LISTA';
        }
        if (typeof onListoCallback === 'function') {
            onListoCallback();
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', handler, { once: true });
    } else {
        handler();
    }

    return true;
}

function configurarBotonPausa(btnElement, estadoInicial = false) {
    if (!btnElement) return;

    let activo = estadoInicial;
    btnElement.textContent = activo ? 'PAUSAR' : 'REANUDAR';
    btnElement.classList.toggle('activo', activo);

    btnElement.addEventListener('click', () => {
        activo = !activo;
        btnElement.textContent = activo ? 'PAUSAR' : 'REANUDAR';
        btnElement.classList.toggle('activo', activo);
    });
}

function gestionarAlternadorTablero(btnElement, tableroElement) {
    if (!btnElement || !tableroElement) return { desmontar: () => {} };

    function rotarTableroHandler() {
        tableroElement.classList.toggle('tablero-rotado');
    }

    btnElement.addEventListener('click', rotarTableroHandler);

    return {
        desmontar: () => {
            btnElement.removeEventListener('click', rotarTableroHandler);
        }
    };
}

function activarAperturaOficial(btnActa, loggerElement, onInicioCallback) {
    if (!btnActa) return;

    btnActa.addEventListener('click', () => {
        btnActa.disabled = true;
        if (loggerElement) {
            loggerElement.textContent = `PARTIDA INICIADA: ${new Date().toLocaleTimeString('es-ES')}`;
        }
        if (typeof onInicioCallback === 'function') {
            onInicioCallback();
        }
    }, { once: true });
}

function crearControladorSesionJuego(botonesArray, notificadorElement) {
    if (!Array.isArray(botonesArray)) return { finalizarSesion: () => {} };

    const controller = new AbortController();

    botonesArray.forEach((btn) => {
        if (!btn) return;
        btn.addEventListener('click', () => {
            if (notificadorElement) {
                notificadorElement.textContent = `Acción ejecutada por control ${btn.id}`;
            }
        }, { signal: controller.signal });
    });

    return {
        finalizarSesion: () => {
            controller.abort();
            if (notificadorElement) {
                notificadorElement.textContent = 'SESIÓN CERRADA: Controles desvinculados.';
            }
        }
    };
}

// ============================================================================
// ARRANQUE AUTOMÁTICO EN EL NAVEGADOR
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

        configurarBotonPausa(btnPausa, false);
        const gestorGiro = gestionarAlternadorTablero(btnGirar, tablero);
        activarAperturaOficial(btnActa, consola);
        const sesion = crearControladorSesionJuego(
            [btnIniciar, btnPausa, btnTurno],
            consola
        );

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

// ============================================================================
// SUITE DE VERIFICACIÓN EN ENTORNO SIMULADO / NODE (MOCK DOM)
// ============================================================================
if (typeof module !== 'undefined') {
    class MockClassList extends Set {
        toggle(cls, force) {
            if (force === true) this.add(cls);
            else if (force === false) this.delete(cls);
            else if (this.has(cls)) this.delete(cls);
            else this.add(cls);
        }
    }

    class MockElement {
        constructor(id = '') {
            this.id = id;
            this.textContent = '';
            this.classList = new MockClassList();
            this.disabled = false;
            this.listeners = {};
        }

        addEventListener(type, listener, options = {}) {
            if (!this.listeners[type]) this.listeners[type] = [];
            this.listeners[type].push({ listener, options });
            if (options.signal) {
                options.signal.addEventListener('abort', () => {
                    this.removeEventListener(type, listener);
                });
            }
        }

        removeEventListener(type, listener) {
            if (!this.listeners[type]) return;
            this.listeners[type] = this.listeners[type].filter(l => l.listener !== listener);
        }

        click() {
            if (this.disabled) return;
            if (!this.listeners['click']) return;
            const handlers = [...this.listeners['click']];
            handlers.forEach(({ listener, options }) => {
                listener({ target: this, currentTarget: this });
                if (options.once) {
                    this.removeEventListener('click', listener);
                }
            });
        }
    }

    console.log('=== VERIFICANDO SOLUCIONARIO BLOQUE 1 (EVENTOS MODERNOS) ===');

    // Test Kata 1: Retorno defensivo sin document en Node
    const resultadoSinDom = inicializarSalaTorneo();
    console.assert(resultadoSinDom === false, 'Test Kata 1 Fallado: Debe devolver false si document no existe');

    // Test Kata 2: Botón Pausa
    const btnMock = new MockElement('btn-pausa');
    configurarBotonPausa(btnMock, false);
    console.assert(btnMock.textContent === 'REANUDAR', 'Test Kata 2 Fallado: Esperaba REANUDAR inicial');
    btnMock.click();
    console.assert(btnMock.textContent === 'PAUSAR' && btnMock.classList.has('activo'), 'Test Kata 2 Fallado: Toggle a PAUSAR');

    // Test Kata 3: Desmontar Giro
    const btnGirar = new MockElement('btn-girar-tablero');
    const tableroMock = new MockElement('tablero');
    const gestor = gestionarAlternadorTablero(btnGirar, tableroMock);
    btnGirar.click();
    console.assert(tableroMock.classList.has('tablero-rotado'), 'Test Kata 3 Fallado: Tablero debe rotar');
    gestor.desmontar();
    btnGirar.click();
    console.assert(tableroMock.classList.has('tablero-rotado'), 'Test Kata 3 Fallado: Desmontar debe desactivar listener');

    // Test Kata 4: Disparo Único con marca de tiempo
    const btnActa = new MockElement('btn-acta-partida');
    const logMock = new MockElement('consola-estado');
    let contadorInicios = 0;
    activarAperturaOficial(btnActa, logMock, () => contadorInicios++);
    btnActa.click();
    console.assert(
        contadorInicios === 1 && btnActa.disabled === true && logMock.textContent.startsWith('PARTIDA INICIADA: '),
        'Test Kata 4 Fallado: Primer click debe ejecutar y registrar hora'
    );
    btnActa.click();
    console.assert(contadorInicios === 1, 'Test Kata 4 Fallado: Segundo click no debe disparar (once: true)');

    // Test Kata 5: AbortController
    const btn1 = new MockElement('btn-iniciar');
    const btn2 = new MockElement('btn-pausa');
    const notif = new MockElement('consola-estado');
    const sesion = crearControladorSesionJuego([btn1, btn2], notif);
    btn1.click();
    console.assert(notif.textContent.includes('btn-iniciar'), 'Test Kata 5 Fallado: Click antes de abort');
    sesion.finalizarSesion();
    btn2.click();
    console.assert(notif.textContent.includes('SESIÓN CERRADA'), 'Test Kata 5 Fallado: Click posterior a abort no debe ejecutarse');

    console.log('=== TODOS LOS TESTS DEL BLOQUE 1 SUPERADOS CON ÉXITO ===');
}
