/*Ejercicio 1: Validador y Extractor de Posición FEN (split, includes, startsWith) [2,0 Puntos]
Una cadena FEN (Forsyth-Edwards Notation) representa el estado de una partida en 6 campos separados por espacio (ej.
'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'). Crea la función analizarFEN(cadenaFEN) que:
• Validación Básica (0,5 pts): Verifique que el parámetro sea un string no vacío y contenga espacios empleando includes(' ').
• Desglose de Campos (0,5 pts): Divida la cadena en sus 6 bloques usando split(' ').
• Comprobación de Turno (0,5 pts): Verifique con startsWith('w') o startsWith('b') qué bando mueve.
• Filas del Tablero (0,5 pts): Extraiga el primer bloque (disposición de piezas) y divídelo en las 8 filas utilizando split('/'),
devolviendo un objeto con la información.*/

