# Mechero y cigarro por gestos

Mechero y cigarro es una escena en tres dimensiones que se maneja con las manos, delante de la cámara. No hay ratón. Al entrar pregunta si eres diestro o zurdo. Zurdo es el modo de partida: la derecha lleva el mechero y la izquierda el cigarro. Diestro lo pone en espejo y cambia el objeto de mano. El puño lo coge, el índice estirado enciende la llama y la palma abierta lo suelta. La otra mano, con la V y después los dedos juntos, coge el cigarro.

La punta se enciende al tocar la llama. El cigarro se consume, más rápido cerca de la boca, y entonces sale humo. Al apartar los dedos, se exhala. Sacudir cerca del cenicero suelta la ceniza. Apoyarlo en la mesa o en el cenicero lo apaga. Arriba, un texto dice qué está pasando. Al entrar se pide permiso para la cámara. La primera vez hace falta internet, para bajar los modelos de las manos y de la cara. Al recargar, el cigarro vuelve a estar entero.

Está en HTML, CSS y JavaScript, en módulos que Vite sirve en local. Cada fotograma, con `requestAnimationFrame`, lee el vídeo, actualiza el estado y vuelve a dibujar. `getUserMedia` abre la cámara. MediaPipe devuelve 21 puntos por mano y los de la boca, en la CPU, para dejar la tarjeta gráfica al dibujo. El JavaScript mide el ángulo de cada dedo y así distingue el puño, el índice, la palma, la V y el pellizco. Esos puntos pasan al mundo de Three.js y el mechero y el cigarro siguen la mano con un suavizado. El cigarro es una malla que se acorta al quemarse. El humo son partículas. La ceniza que se sacude cae suelta. El mechero llega de un modelo FBX y la llama se anima encima cuando el gesto la enciende.

Las manos hacen el gesto, la cámara lo lee y en la escena el mechero enciende, el cigarro se fuma y la ceniza cae.
