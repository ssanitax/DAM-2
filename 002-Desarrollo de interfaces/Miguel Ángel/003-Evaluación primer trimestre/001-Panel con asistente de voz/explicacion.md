# Panel con asistente de voz

El panel reúne en una sola pantalla el listado de clientes, los productos y los pedidos. Arriba están el buscador y el botón Nuevo. A la izquierda, el menú. En el centro, la vista que toque: tabla, gráficos o formulario. Abajo a la derecha hay un chat. Se escribe en la caja, o se pulsa el micrófono y se habla, y el panel hace la orden.

«Nuevo cliente» abre el cajón lateral. «Abrir gráficos» cambia el centro. «Buscar Laura» filtra el listado. «Modo noche» oscurece la página. Si un campo tiene el foco, el micrófono escribe ahí. El altavoz lee la respuesta. La pantalla de acceso pide email y contraseña, y al pulsar Entrar se abre el panel. Esas credenciales no se comprueban.

Está en HTML, CSS y JavaScript. Los datos salen de JSON y las filas y el formulario de plantillas HTML que el JavaScript clona. El cajón se ensancha arrastrando el borde. La voz entra con `SpeechRecognition` y sale con `speechSynthesis`. Cada frase pasa primero por un intérprete en JavaScript, contra los JSON ya cargados: «ver a Laura» abre su ficha, «teléfono de Carlos» dice el número, «clientes de Valencia» filtra. Si la frase no está en esa lista, se manda a `ollama.php`, que llama a phi4-mini y puede devolver una línea `ACCIONES:` para que el panel cambie de vista, busque o abra el formulario. Hay que servirlo con PHP, en Chrome o Edge. Sin Ollama, las órdenes y las consultas de datos siguen funcionando.

Escribes o dices una frase corta y el panel se mueve.
