/*Ejercicio 5: Analizador de Días de Torneo y Fin de Semana (getDay) [2,0 Puntos]
Los torneos de ajedrez sabatinos y dominicales tienen doble sesión de partidas.
Crea la función analizarFechaTorneo(fechaObjeto) que reciba un objeto Date y:
1. Determine si cae en fin de semana evaluando getDay() === 0 || getDay() === 6 (0=Domingo, 6=Sábado).
2. Formatee la fecha en español mediante toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day:
'numeric' }).
3. Devuelva un mensaje con la fecha formateada indicando si es "Sesión Doble (Fin de Semana)" o "Sesión Única
(Laborable)".
// Ejemplos de salida esperada:
analizarFechaTorneo(new Date(2026, 9, 17));
// "sábado, 17 de octubre de 2026 — Sesión Doble (Fin de Semana)"*/