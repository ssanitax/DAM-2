# Chat para varias personas

El chat sirve para que varias personas hablen a la vez, cada una desde su ventana. Entras con un nombre, escribes abajo y pulsas Enviar. El mensaje sale en las demás, en una burbuja y con tu nombre encima. Arriba se lee cuánta gente hay dentro. Si una persona escribe sin parar, sus mensajes tapan los de los demás. A los diez en un minuto, esa ventana espera sesenta segundos y enseña el tiempo que falta. Las otras siguen pudiendo escribir. Un mensaje no pasa de doscientos caracteres, y un contador bajo el campo lo va marcando según escribes.

El nombre es una sola palabra, de uno a dieciséis caracteres, con letras, números, guion o guion bajo. Si ya hay alguien con ese nombre, el servidor no deja entrar y se puede probar con otro. No hay cuentas ni contraseña: el nombre es la etiqueta de la burbuja. Entrar se usa al abrir la ventana. Si la conexión se corta, el botón vuelve a activarse y el nombre se puede cambiar. Al cerrar no queda historial. La charla existe mientras las ventanas están abiertas, en este ordenador.

Está programado en Python. La ventana de cada persona es tkinter, con el fondo oscuro, las burbujas y el botón de enviar. El servidor escucha en el puerto 5200, solo en esta máquina, y abre un hilo por cada persona que entra. Por eso la espera de una no congela al resto. El texto viaja en líneas: una para entrar, otra para cada mensaje, un aviso si algo no se acepta y otra con cuánta gente hay. La conexión se mantiene abierta mientras estás dentro, para que cada línea llegue entera y en el orden en que se escribió. El servidor reparte cada mensaje aceptado al resto de ventanas.

Escribes en una ventana y, en la de al lado, el mensaje aparece con tu nombre. Si te pasas de ritmo, esperas tú. Los demás siguen la charla.
