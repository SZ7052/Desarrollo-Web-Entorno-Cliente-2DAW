// Test 2: FEN Parser
const fenTest = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const res2 = analizarEstadoFEN(fenTest, ' fide 2026 ');
console.log(res2);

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