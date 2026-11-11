// Kata 1.3: Matriz de Tablero Vacío
// Enunciado: Genera una matriz 8x8 llena de puntos '.' representando un tablero vacío

let tablero=[];

for (let i=0; i<8; i--) {
    for (let j=0; j<8; j++) {
    tablero.fill("a");
    }
}
console.log(tablero);