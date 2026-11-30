# Partido de fútbol en red

El partido junta a varias personas en el mismo campo, cada una desde su ventana. En la tuya controlas un círculo, azul o rojo, con las flechas o con WASD. Te acercas a la pelota, la empujas y, si entra, en el centro sale el cartel de GOL con quien marcó. Arriba, el marcador de Azules y Rojos cambia en todas las ventanas. Gana el equipo que llega antes a tres goles.

El campo, la pelota y el marcador están en el servidor. Él es quien decide si la pelota ha entrado, y por eso lo que hace una persona se ve en las demás ventanas. Hay cuatro plazas por equipo. Quien llega de más entra igual, pero se queda de espectador: ve el partido y no tiene círculo. En la barra de abajo, Otro partido pone el marcador a cero y deja el campo listo para seguir. Dormir 5 s deja quieto a tu jugador un momento, y el resto del campo sigue en movimiento. No hay portero, ni faltas, ni fuera de juego. Se entiende al verlo, y se juega en este ordenador.

Está programado en Python. La ventana de cada jugador es tkinter: el campo, el marcador en colores y la barra de abajo. Tu círculo lleva la palabra «tú». El nombre del resto se lee debajo de cada uno. Entrar al partido, el equipo y el gol van por TCP, en el puerto 5000, porque esos datos tienen que llegar enteros. Hacia dónde te mueves va por UDP, en el 5001, muchas veces por segundo. Si un aviso se pierde, el siguiente coloca al jugador donde está. En el servidor, cada jugador tiene su hilo. Otro hilo lleva el partido unas treinta veces por segundo: mueve la pelota, mira las porterías y reparte el estado a todas las ventanas.

Con dos ventanas abiertas estáis en el mismo campo. Lo que empuja uno lo ve el otro, y el gol es el mismo para los dos.
