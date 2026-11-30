import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = createInterface({ input, output });
let anade=0;
//Ej 1
/*Crea un conjunto para registrar números ingresados por el usuario. Si el
número ya existe, muestra un mensaje indicando que ya fue agregado.
Finaliza cuando el usuario introduce el número -1.*/

let ej1=new Set();

do{

    let anade=await rl.question("Dime numero para meterlo:");
    if(ej1.has(anade)){
        console.log("Error: ya esta agregado")
        break;
    }else{
        ej1.add(anade);
        console.log("Agregado!!")
    }

}while(anade!==-1);
console.log(ej1);
//Ej 2
/* Escribe una función que reciba dos conjuntos de nombres y devuelva un
mensaje indicando si ambos conjuntos contienen exactamente los mismos
nombres.*/

unction mismosNombres(conjuntoA, conjuntoB) {
    if (conjuntoA.size !== conjuntoB.size) {
        return "Los dos conjuntos NO contienen exactamente los mismos nombres.";
    }

    for (const nombre of conjuntoA) {
        if (!conjuntoB.has(nombre)) {
            return "Los dos conjuntos NO contienen exactamente los mismos nombres.";
        }
    }

    return "Ambos conjuntos contienen exactamente los mismos nombres.";
}

// Ejemplo de uso:
const grupo1 = new Set(["Ana", "Luis", "Marta"]);
const grupo2 = new Set(["Marta", "Ana", "Luis"]);

console.log(mismosNombres(grupo1, grupo2));


//Ej 3
/*Crea un sistema que permita:
▪ Añadir participantes al evento (sin duplicados).
▪ Eliminar un participante por nombre.
▪ Mostrar la lista de todos los participantes.
o El programa debe ejecutarse en un bucle y permitir realizar estas operaciones
hasta que el usuario elija salir.*/

import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = createInterface({ input, output });
const participantes = new Set();

let opcion = "";

do {
    console.log("\n--- GESTIÓN DE PARTICIPANTES ---");
    console.log("1. Añadir participante");
    console.log("2. Eliminar participante");
    console.log("3. Mostrar participantes");
    console.log("4. Salir");

    opcion = (await rl.question("Elige una opción (1-4): ")).trim();

    switch (opcion) {
        case "1": {
            const nombre = (await rl.question("Nombre del participante: ")).trim();
            if (!nombre) {
                console.log("El nombre no puede estar vacío.");
                break;
            }
            if (participantes.has(nombre)) {
                console.log(`"${nombre}" ya estaba inscrito.`);
            } else {
                participantes.add(nombre);
                console.log(`"${nombre}" añadido al evento.`);
            }
            break;
        }

        case "2": {
            const nombre = (await rl.question("Nombre a eliminar: ")).trim();
            if (participantes.delete(nombre)) {
                console.log(`"${nombre}" eliminado.`);
            } else {
                console.log(`No se encontró a "${nombre}" en la lista.`);
            }
            break;
        }

        case "3": {
            if (participantes.size === 0) {
                console.log("No hay participantes registrados todavía.");
            } else {
                console.log("Lista de participantes:", [...participantes].join(", "));
            }
            break;
        }

        case "4":
            console.log("Saliendo del programa...");
            break;

        default:
            console.log("Opción no válida. Elige entre 1 y 4.");
    }
} while (opcion !== "4");

rl.close();