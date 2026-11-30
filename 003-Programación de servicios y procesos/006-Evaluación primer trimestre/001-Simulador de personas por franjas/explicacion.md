# Simulador de personas por franjas

Personas por franjas muestra un grupo de gente caminando por un mapa. Cada punto es una persona. Si una sana se acerca a una enferma, puede contagiarse, pasar un tiempo infectada y después recuperarse. Quien mira el mapa quiere ver ese movimiento y, a la vez, poder pararlo, cambiar cuánta gente hay o infectar a alguien con un clic. Si el cálculo y la pantalla van juntos, la página se queda colgada justo cuando intentas tocarla.

El mapa está partido por líneas amarillas. Cada franja la calcula un worker, y la página se ocupa de pintar y de los controles. En el lateral se elige el número de workers, de uno a ocho, y el de personas. Reiniciar pool vuelve a partir el mapa con esos números. Play, Pausa y Paso sirven para seguir, parar o avanzar un solo momento. Infectar 1 al azar, o un clic cerca de un punto, pone a alguien enfermo. Desde ahí también se mueven el radio de contagio, la probabilidad, los días que dura la enfermedad y la velocidad del paseo.

La leyenda distingue sano, infectado y recuperado. El infectado contagia si otro entra en su radio. El recuperado ya no contagia. Cuando alguien cruza una línea amarilla, sale de su franja y el worker que lo tenía se lo pasa al de al lado. El monitor de abajo enseña qué está haciendo cada worker. Con uno solo, el mapa es una única franja. Con cuatro se ve el mismo grupo repartido. No pretende ser un estudio de una epidemia real, y al cerrar la pestaña no guarda la situación.

La página está escrita en HTML y JavaScript. El mapa es un canvas. Cada franja es un Web Worker, un cálculo aparte dentro del navegador: recibe su gente, la mueve, resuelve los contagios y devuelve el resultado. La página espera a que contesten todos antes de pintar el siguiente paso, así quien está cruzando no se cuenta en dos franjas a la vez. Se abre en local con el servidor HTTP de Python, porque los workers necesitan una dirección http.

Al usarlo se ve el mapa entero, con sanos, infectados y recuperados a la vez, y se puede pausar o cambiar las franjas mientras la gente sigue en pantalla.
