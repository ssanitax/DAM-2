# Revelado de fotos

Revelado de fotos pone un filtro a una imagen sin dejar la ventana congelada. Abres una foto y el programa la recorre fila a fila para pasarla a gris, a sepia o a negativo. En una imagen grande, hacer eso de un golpe deja la ventana parada hasta que termina. Aquí el trabajo se reparte entre varios hilos y, al acabar, se ve la foto y cuánto ha tardado.

A la izquierda están los controles y a la derecha la imagen. Abrir foto carga el archivo. El filtro se elige entre esas tres opciones, y los hilos con un número del uno al ocho. Candado al coger fila viene marcado. Revelar lanza el trabajo. Con el candado, cada fila se procesa una vez y la foto queda uniforme. Debajo se lee el tiempo en segundos y que cada fila se hizo una sola vez. Si quitas el candado y revelas otra vez, varios hilos leen el mismo número de fila y saltan las del medio. Esas franjas se quedan con el color original, y la ventana cuenta cuántas no tocó nadie. No guarda una copia: la foto filtrada se ve ahí y se pierde al cerrar. Solo tiene esos tres filtros.

Está programado en Python. La ventana es tkinter. La imagen la abre Pillow, que también la reduce si no cabe en el hueco de la derecha. Los hilos comparten un contador, el número de la siguiente fila. El candado solo cubre el momento de leer ese número y avanzarlo. El color de la fila se calcula ya fuera: la media de los tres canales para el gris, un tono cálido para el sepia, o cada canal restado de 255 para el negativo. Sin candado, los hilos leen el contador a la vez y avanzan de golpe, así el salto de filas se ve siempre y no depende de la suerte.

Al cerrar has visto la foto entera o la misma foto con franjas sin filtrar, y el tiempo que ha costado cada una.
