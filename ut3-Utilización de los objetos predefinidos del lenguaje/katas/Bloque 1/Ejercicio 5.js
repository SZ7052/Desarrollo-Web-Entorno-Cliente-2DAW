/*Ejercicio 5: Selector Aleatorio de Aperturas para Bot (Math.random & Math.floor)
[2,0 Puntos]
Un bot de ajedrez debe seleccionar aleatoriamente una variante de apertura dentro de un catálogo de opciones. Crea
la función seleccionarAperturaAleatoria(listaAperturas, minIndice, maxIndice) que:
• Validación de Entrada: Comprueba que listaAperturas sea un array no vacío y que los índices sean válidos.
• Generador de Enteros Aleatorios en Rango: Genera un entero aleatorio contenido en el rango cerrado
[minIndice, maxIndice] utilizando la fórmula Math.floor(Math.random() * (max - min + 1)) + min.
• Selección y Retorno: Selecciona la apertura ubicada en el índice generado y devuelve un objeto con { indice:
number, apertura: string }.*/

function seleccionarAperturaAleatoria(listaAperturas,minIndice,maxIndice){
    let Aleatoria = 0;
    let min=minIndice;
    let max=maxIndice;
    let apertura="";

    if(listaAperturas!==null && Number.isInteger(minIndice) && Number.isInteger(maxIndice)){

        Aleatoria=Math.floor(Math.random() * (max - min + 1)) + min;
         apertura=listaAperturas[Aleatoria];

    }

    return {
        indice:Aleatoria,
        apertura: apertura
    }


}