let conjuntoConValores = new Set([1,2,3,4,5]);
let conjuntoConValores2 = new Set([5,6,7,8,9]);
conjuntoConValores.add(2);
conjuntoConValores.delete(1);
console.log(conjuntoConValores.has(3));
const union = new Set([...conjuntoConValores,...conjuntoConValores2]);
const diferencia = new Set ([...conjuntoA].filter(x=>!conjuntoConValores2.has(x)));
const interseccion = new Set ([...conjuntoA].filter(x=>conjuntoConValores2.has(x)));
