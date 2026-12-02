/**
 * DWEC (0612) - MÓDULO DE DESARROLLO WEB EN ENTORNO CLIENTE
 * UNIDAD DIDÁCTICA 4 / RA4: ESTRUCTURAS DEFINIDAS POR EL USUARIO EN ES6+
 * 
 * TAREA ENTREGABLE INTEGRADORA: MOTOR DE ANÁLISIS DE PARTIDAS FIDE
 * 
 * ============================================================================
 * INSTRUCCIONES GENERALES Y REGLAS DE ORO (ESTÁNDAR PROFESIONAL DWEC):
 * 1. NO MODIFIQUE los nombres de las funciones, clases, métodos ni parámetros.
 * 2. PROHIBIDO el uso de 'var' o comparaciones no estrictas ('==').
 * 3. PROHIBIDO mutar directamente los arrays u objetos recibidos por parámetro.
 * 4. Para validar su trabajo, ejecute este archivo con Node.js ('node app-tarea-ra4.js')
 *    o a través de la terminal integrada de WebStorm.
 * ============================================================================
 */

/**
 * EJERCICIO 1: Cartografía del Tablero e Inmutabilidad (Arrays 2D)
 * 
 * Crea una matriz bidimensional cuadrada (dimension x dimension) donde cada celda
 * contenga inicialmente el valor 'piezaDefecto'.
 * RESTRICCIÓN OBLIGATORIA: Debe emplearse Array.from() de forma que ninguna fila
 * comparta referencias de memoria con otra.
 * 
 * @param {number} [dimension=8] - Tamaño del tablero (filas y columnas). Entero > 0.
 * @param {*} [piezaDefecto=null] - Contenido inicial de cada casilla.
 * @returns {Array<Array<*>>} Matriz 2D generada.
 * @throws {TypeError} Si dimension no es un número entero positivo.
 */
function crearMatrizTablero(dimension = 8, piezaDefecto = null) {
    if (!Number.isInteger(dimension) || dimension <= 0) {
        throw new TypeError("La dimensión debe ser un número entero positivo.");
    }

    return Array.from({ length: dimension }, () =>
        Array.from({ length: dimension }, () => piezaDefecto)
    );
}

/**
 * Posiciona una pieza en una casilla dada devolviendo un NUEVO tablero (inmutable).
 * 
 * @param {Array<Array<*>>} tablero - Matriz 2D origen.
 * @param {number} fila - Índice de fila (0 a dimension-1).
 * @param {number} columna - Índice de columna (0 a dimension-1).
 * @param {*} pieza - Identificador o dato de la pieza.
 * @returns {Array<Array<*>>} Nuevo tablero con la pieza colocada sin mutar el original.
 * @throws {TypeError} Si el tablero no es una matriz válida.
 * @throws {RangeError} Si las coordenadas están fuera de los límites del tablero.
 */
function posicionarPieza(tablero, fila, columna, pieza) {
    if (
        !Array.isArray(tablero) ||
        tablero.length === 0 ||
        !tablero.every((f) => Array.isArray(f) && f.length === tablero.length)
    ) {
        throw new TypeError("El tablero proporcionado no es una matriz cuadrada válida.");
    }

    const dimension = tablero.length;

    if (
        !Number.isInteger(fila) ||
        !Number.isInteger(columna) ||
        fila < 0 ||
        fila >= dimension ||
        columna < 0 ||
        columna >= dimension
    ) {
        throw new RangeError("Las coordenadas están fuera de los límites del tablero.");
    }

    return tablero.map((filaActual, idxFila) =>
        idxFila === fila
            ? filaActual.map((celda, idxCol) => (idxCol === columna ? pieza : celda))
            : [...filaActual]
    );
}

/**
 * EJERCICIO 2: Operaciones Agregadas (Pipeline Funcional Inmutable)
 * 
 * Procesa un listado de partidas para generar un ranking de rendimiento por jugador.
 * RESTRICCIÓN ANTI-CHEAT: PROHIBIDO el uso de bucles imperativos ('for', 'while', 'forEach').
 * Resuelva la agregación EXCLUSIVAMENTE encadenando filter(), map(), reduce() y sort().
 * 
 * Reglas de procesamiento:
 * 1. Filtrar solo partidas con finalizada === true, elo >= eloMinimo y con precisiones válidas.
 * 2. Calcular la precisión media de cada partida redondeada a 2 decimales.
 * 3. Consolidar por jugador (normalizando el nombre en mayúsculas sin espacios).
 * 4. Ordenar descendentemente por precisionMedia; en caso de empate, por mayor Elo.
 * 
 * @param {Array<Object>} partidasArray - Lista de objetos de partidas.
 * @param {number} [eloMinimo=2000] - Umbral mínimo de ELO.
 * @returns {Array<Object>} Array de objetos { jugador, elo, precisionMedia, partidasEvaluadas }
 * @throws {TypeError} Si partidasArray no es un array.
 */
function analizarRendimientoJugadores(partidasArray, eloMinimo = 2000) {
    if (!Array.isArray(partidasArray)) {
        throw new TypeError("El parámetro partidasArray debe ser un array.");
    }

    const consolidado = partidasArray
        .filter(
            (partida) =>
                partida !== null &&
                typeof partida === "object" &&
                partida.finalizada === true &&
                typeof partida.elo === "number" &&
                partida.elo >= eloMinimo &&
                Array.isArray(partida.precisiones) &&
                partida.precisiones.length > 0 &&
                partida.precisiones.every((p) => typeof p === "number" && !Number.isNaN(p)) &&
                typeof partida.jugador === "string" &&
                partida.jugador.trim().length > 0
        )
        .map((partida) => {
            const sumaPrecisiones = partida.precisiones.reduce((acc, val) => acc + val, 0);
            const mediaPartida = Number((sumaPrecisiones / partida.precisiones.length).toFixed(2));
            const jugadorNormalizado = partida.jugador.replace(/\s+/g, "").toUpperCase();

            return {
                jugador: jugadorNormalizado,
                elo: partida.elo,
                precisionPartida: mediaPartida
            };
        })
        .reduce((acc, item) => {
            if (!acc[item.jugador]) {
                acc[item.jugador] = {
                    jugador: item.jugador,
                    elo: item.elo,
                    sumaPrecisiones: item.precisionPartida,
                    partidasEvaluadas: 1
                };
            } else {
                acc[item.jugador].elo = Math.max(acc[item.jugador].elo, item.elo);
                acc[item.jugador].sumaPrecisiones += item.precisionPartida;
                acc[item.jugador].partidasEvaluadas += 1;
            }
            return acc;
        }, {});

    return Object.values(consolidado)
        .map(({ jugador, elo, sumaPrecisiones, partidasEvaluadas }) => ({
            jugador,
            elo,
            precisionMedia: Number((sumaPrecisiones / partidasEvaluadas).toFixed(2)),
            partidasEvaluadas
        }))
        .sort((a, b) => {
            if (b.precisionMedia !== a.precisionMedia) {
                return b.precisionMedia - a.precisionMedia;
            }
            return b.elo - a.elo;
        });
}

/**
 * EJERCICIO 3: Funciones de Orden Superior, Closures y Encapsulamiento
 * 
 * Fábrica de relojes de ajedrez Fischer con estado privado blindado en un closure.
 * RESTRICCIÓN: Las variables 'tiempoRestante', 'jugadasContadas' y 'activo' NO deben
 * ser accesibles desde fuera del objeto retornado ni guardarse en variables globales.
 * 
 * @param {number} tiempoInicialSegundos - Tiempo inicial de la partida.
 * @param {number} [incrementoSegundos=0] - Bonificación por jugada completada.
 * @returns {Object} Objeto controlador con métodos: iniciar(), detener(), marcarJugada(segundos), obtenerEstado()
 * @throws {TypeError} Si los parámetros no son enteros válidos.
 */
function crearRelojAjedrez(tiempoInicialSegundos, incrementoSegundos = 0) {
    if (!Number.isInteger(tiempoInicialSegundos) || tiempoInicialSegundos <= 0) {
        throw new TypeError("El tiempo inicial debe ser un entero positivo.");
    }
    if (!Number.isInteger(incrementoSegundos) || incrementoSegundos < 0) {
        throw new TypeError("El incremento debe ser un entero mayor o igual a cero.");
    }

    let tiempoRestante = tiempoInicialSegundos;
    let jugadasContadas = 0;
    let activo = false;

    return {
        iniciar() {
            if (tiempoRestante <= 0) {
                return false;
            }
            activo = true;
            return true;
        },
        detener() {
            if (!activo) {
                return false;
            }
            activo = false;
            return true;
        },
        marcarJugada(segundosConsumidos) {
            if (typeof segundosConsumidos !== "number" || Number.isNaN(segundosConsumidos) || segundosConsumidos < 0) {
                throw new TypeError("Los segundos consumidos deben ser un número no negativo.");
            }
            if (!activo) {
                throw new Error("No se puede marcar una jugada con el reloj detenido.");
            }

            tiempoRestante = Math.max(0, tiempoRestante - segundosConsumidos);

            if (tiempoRestante === 0) {
                activo = false;
            } else {
                tiempoRestante += incrementoSegundos;
            }

            jugadasContadas += 1;
            return tiempoRestante;
        },
        obtenerEstado() {
            return {
                tiempoRestante,
                jugadasContadas,
                caidaBandera: tiempoRestante <= 0,
                activo
            };
        }
    };
}

/**
 * EJERCICIO 4: Programación Orientada a Objetos en ES6+ (Clases, Privacidad y Polimorfismo)
 */
class PiezaAjedrez {
    #id;
    #color;
    #posicion;

    constructor(id, color, posicion) {
        if (new.target === PiezaAjedrez) {
            throw new TypeError("No se puede instanciar directamente la clase abstracta PiezaAjedrez.");
        }
        if (typeof id !== "string" || id.trim() === "") {
            throw new TypeError("El id de la pieza debe ser una cadena no vacía.");
        }
        if (color !== "BLANCAS" && color !== "NEGRAS") {
            throw new TypeError("El color debe ser 'BLANCAS' o 'NEGRAS'.");
        }

        this.#id = id;
        this.#color = color;
        this.posicion = posicion;
    }

    get id() {
        return this.#id;
    }

    get color() {
        return this.#color;
    }

    get posicion() {
        return this.#posicion;
    }

    set posicion(nuevaPos) {
        if (
            nuevaPos === null ||
            typeof nuevaPos !== "object" ||
            !Number.isInteger(nuevaPos.fila) ||
            !Number.isInteger(nuevaPos.columna)
        ) {
            throw new TypeError("La posición debe ser un objeto con fila y columna enteras.");
        }

        if (
            nuevaPos.fila < 0 ||
            nuevaPos.fila > 7 ||
            nuevaPos.columna < 0 ||
            nuevaPos.columna > 7
        ) {
            throw new RangeError("Las coordenadas de posición deben estar entre 0 y 7.");
        }

        this.#posicion = Object.freeze({
            fila: nuevaPos.fila,
            columna: nuevaPos.columna
        });
    }

    calcularCasillasAlcanzables() {
        throw new Error("Método abstracto.");
    }
}

class Torre extends PiezaAjedrez {
    constructor(id, color, posicion) {
        super(id, color, posicion);
    }

    calcularCasillasAlcanzables(dimension = 8) {
        const { fila, columna } = this.posicion;
        const casillas = [];

        for (let i = 0; i < dimension; i++) {
            if (i !== columna) {
                casillas.push({ fila, columna: i });
            }
            if (i !== fila) {
                casillas.push({ fila: i, columna });
            }
        }

        return casillas;
    }
}

class Caballo extends PiezaAjedrez {
    constructor(id, color, posicion) {
        super(id, color, posicion);
    }

    calcularCasillasAlcanzables() {
        const { fila, columna } = this.posicion;
        const desplazamientos = [
            [-2, -1], [-2, 1],
            [-1, -2], [-1, 2],
            [1, -2],  [1, 2],
            [2, -1],  [2, 1]
        ];

        return desplazamientos
            .map(([df, dc]) => ({ fila: fila + df, columna: columna + dc }))
            .filter(
                (pos) =>
                    pos.fila >= 0 &&
                    pos.fila < 8 &&
                    pos.columna >= 0 &&
                    pos.columna < 8
            );
    }
}

/**
 * EJERCICIO 5: Estructuras Avanzadas (Set, Map) y Patrón Singleton
 * 
 * Gestor oficial de emparejamientos del torneo.
 * RESTRICCIÓN: Debe aplicar el patrón Singleton. Emplear un Map interno para asociar fideId
 * con datos del jugador y un Set para registrar emparejamientos únicos canónicos.
 */
class GestorTorneoFIDE {
    static #instancia = null;
    #jugadoresMap;
    #emparejamientosSet;

    constructor() {
        if (GestorTorneoFIDE.#instancia !== null) {
            return GestorTorneoFIDE.#instancia;
        }
        this.#jugadoresMap = new Map();
        this.#emparejamientosSet = new Set();
        GestorTorneoFIDE.#instancia = this;
    }

    static getInstancia() {
        if (GestorTorneoFIDE.#instancia === null) {
            GestorTorneoFIDE.#instancia = new GestorTorneoFIDE();
        }
        return GestorTorneoFIDE.#instancia;
    }

    registrarJugador(fideId, datosObj) {
        if (typeof fideId !== "string" || fideId.trim() === "") {
            throw new TypeError("El fideId debe ser una cadena válida.");
        }
        if (datosObj === null || typeof datosObj !== "object" || Array.isArray(datosObj)) {
            throw new TypeError("datosObj debe ser un objeto válido.");
        }

        const copiaCongelada = Object.freeze({ ...datosObj });
        this.#jugadoresMap.set(fideId, copiaCongelada);
        return this.#jugadoresMap.size;
    }

    obtenerJugador(fideId) {
        return this.#jugadoresMap.get(fideId) ?? null;
    }

    registrarEmparejamiento(fideId1, fideId2) {
        if (fideId1 === fideId2) {
            return false;
        }
        if (!this.#jugadoresMap.has(fideId1) || !this.#jugadoresMap.has(fideId2)) {
            return false;
        }

        const claveCanonica = [fideId1, fideId2].sort().join("::");

        if (this.#emparejamientosSet.has(claveCanonica)) {
            return false;
        }

        this.#emparejamientosSet.add(claveCanonica);
        return true;
    }

    totalEmparejamientosUnicos() {
        return this.#emparejamientosSet.size;
    }
}

// ============================================================================
// SUITE DE AUTOEVALUACIÓN CON console.assert()
// Descomente y ejecute para comprobar el progreso de sus funciones
// ============================================================================
console.log("=== EJECUTANDO PRUEBAS DE TAREA ENTREGABLE ===");
// const t1 = crearMatrizTablero(8, null);
// console.assert(t1.length === 8 && t1[0].length === 8, "Error en crearMatrizTablero");
console.log("=== FIN DE PRUEBAS ===");
