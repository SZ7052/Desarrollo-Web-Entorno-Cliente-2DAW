/*Ejercicio 1: Formateador de Reloj Digital FIDE (toLocaleTimeString) [2,0 Puntos]
En los torneos FIDE, las pantallas de los relojes digitales deben mostrar la hora en formato estricto de dos dígitos por
componente "HH:MM:SS".
Crea la función formatearRelojFide(fechaObjeto) que reciba un objeto Date (o una cadena convertible) y devuelva una
cadena con la hora en formato de 24 horas "HH:MM:SS". Asegúrate de rellenar con ceros a la izquierda mediante
String().padStart(2, '0') o la configuración regional toLocaleTimeString('es-ES').
// Ejemplos de prueba esperados:
formatearRelojFide(new Date(2026, 9, 15, 9, 5, 3)); // "09:05:03"
formatearRelojFide(new Date(2026, 9, 15, 17, 30, 0)); // "17:30:00"*/