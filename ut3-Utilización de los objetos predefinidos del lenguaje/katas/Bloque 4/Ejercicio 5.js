/*Kata 5: Reloj de Cuenta Atrás Blitz con setInterval y clearInterval [2,0 Puntos]
Crea la función iniciarRelojAjedrez(segundosIniciales, callbackTurno, callbackFin) que controle el tiempo restante
de un jugador:
• Bucle de Tiempo: Inicia un setInterval de 1000 ms que decremente en 1 segundo el tiempo restante.
• Notificación de Turno: En cada intervalo, invoca la función callbackTurno(segundosRestantes).
• Caída de Bandera: Cuando el tiempo llegue a 0, detén el temporizador inmediatamente con clearInterval e
invoca callbackFin('¡Caída de bandera! Fin del tiempo.').
• Retorno: Devuelve el identificador timerId generado por setInterval.*/