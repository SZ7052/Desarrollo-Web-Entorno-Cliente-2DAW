// Kata 1.2: Captura de Pieza
// Enunciado: Escribe una función capturarPieza(capturadas, pieza)
// que añada la pieza al array y devuelva la nueva longitud.



let capturadas=[];

console.log(capturarPieza(capturadas,"peon"));
console.log(capturarPieza(capturadas,"peon"));

function capturarPieza(capturadas,pieza){

capturadas.push(pieza);

let longitud=capturadas.length;

return `${longitud} Piezas capturadas`;

}