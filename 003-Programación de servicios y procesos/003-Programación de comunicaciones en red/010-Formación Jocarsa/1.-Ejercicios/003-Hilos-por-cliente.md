# Un hilo por jugador

El servidor acepta conexiones en bucle y, por cada `accept`, arranca un `threading.Thread` que se queda en `recv` de ese jugador. Es el mismo esquema que `004-Sockets. Tipos. Características/003-multiservidor.py`.

Además hay un hilo solo para el `recvfrom` del puerto UDP, y otro hilo que es el partido: unas 30 veces por segundo mueve círculos y pelota y reenvía el campo.

## Qué se comparte

El campo es memoria del proceso servidor. El hilo de cada jugador, el del UDP y el del partido lo tocan, así que va protegido por un `threading.Lock`. Los `sendall` pasan por otro candado: el TCP es un flujo y dos hilos no pueden escribir el mismo socket a la vez.

## La prueba de dormir

El botón **Dormir 5 s** manda `DORMIR` por TCP. El hilo de ese jugador ejecuta `time.sleep(5)`.

Con el servidor normal, el partido sigue: otro jugador se mueve y la pelota también. El hilo dormido no arrastra a los demás.

Con `python3 servidor.py --un-hilo`, el partido y el UDP comparten un candado que se mantiene durante esos 5 segundos. El campo no se mueve hasta que el hilo despierta. Sirve para enseñar qué se pierde cuando no hay un hilo por jugador. La partida normal se ejecuta sin esa opción.
