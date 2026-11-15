/*Ejercicio 5: Formateador de Lista de Movimientos (split, trim, join) [2,0 Puntos]
Se recibe una cadena de texto con casillas o jugadas separadas por comas o punto y coma con espacios desordenados (ej. ' e4 , e5 ;
Nf3 , Nc6 '). Crea la función formatearSecuenciaMovimientos(cadenaRaw) que:
• Separación de Elementos (0,75 pts): Convierta la cadena en un array separando por comas o punto y coma usando replaceAll() y
split().
• Procesamiento Individual (0,75 pts): Recorra el array eliminando espacios de cada jugada con trim() y convirtiéndolas a
mayúsculas.
• Reagrupación Formateada (0,5 pts): Vuelva a unir las jugadas con el separador de flecha ' -> ' empleando join().*/