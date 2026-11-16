/*Ejercicio 1: Validador y Parser de ELO FIDE (Objeto Number) [2,0 Puntos]
Al registrar a un jugador en un torneo web, la puntuación ELO FIDE se recibe como una cadena introducida en un
formulario (ej. " 2350 ", "2100.00" o entradas erróneas como "GranMaestro").
Crea la función validarYParsearElo(entradaRaw) que cumpla los siguientes requerimientos:
• Extracción Numérica: Usa Number.parseInt(entradaRaw, 10) para convertir la entrada.
• Validación de Tipo: Verifica con Number.isNaN() y Number.isInteger() que el resultado sea un entero válido.
• Validación de Rango FIDE: Comprueba que el valor obtenido esté comprendido entre 1000 y 3000 puntos ELO
inclusivos.
• Retorno Estructurado: Devuelve un objeto { valido: true/false, elo: number|null, mensaje: string }.*/



function validarYParsear(entradaRaw){
    let mensaje="";
    let elo = 0;
    let valido = false;

    if(Number.isNaN(entradaRaw)){
        mensaje= "error introducido";
        elo = null;
        valido = false;
    }
    if(Number.isInteger(entradaRaw)){
        if(entradaRaw>=1000 && entradaRaw<=3000){
            elo=Number.parseInt(entradaRaw,10);
            valido = true;
            mensaje= "Challenger";
        }else{
            elo=null;
            valido = false;
            mensaje= "error numerico";
        }


    }
    return {
        valido: valido,
        elo: elo,
        mensaje: mensaje
    }
}