# Asistente de voz e IA

El asistente es el chat de la esquina del panel. Se escribe en la caja, o se pulsa el micrófono y se habla, y el panel hace la orden. «Nuevo cliente» abre el cajón. «Abrir gráficos» cambia el centro. «Buscar Laura» filtra el listado. «Ver a Laura» abre su ficha. «Teléfono de Carlos» dice el número. «Clientes de Valencia» deja solo esa ciudad. «Pedidos de Laura» y «stock del portátil» contestan con los datos, sin salir de la página. «Modo noche» oscurece la página. Si un campo tiene el foco, el micrófono escribe ahí en vez de mandar la frase al chat. El altavoz lee la respuesta, y se puede callar.

La voz es la Web Speech API del navegador, en español (`es-ES`). El micrófono usa `SpeechRecognition`, que en Chrome y Edge llega como `webkitSpeechRecognition`. El altavoz usa `speechSynthesis` con un `SpeechSynthesisUtterance`. Hay que abrirlo en Chrome o Edge. Cada frase pasa primero por un intérprete en JavaScript, contra los JSON de clientes, productos y pedidos que ya están cargados. Si encaja, el panel actúa y el modelo no hace falta.

Si la frase no está en esa lista, el JavaScript la manda con `fetch` a `ollama.php`, junto con un resumen de lo que hay en pantalla. Ese PHP llama a Ollama en el propio ordenador, en `http://127.0.0.1:11434/api/chat`, con el modelo phi4-mini. La respuesta puede traer una línea `ACCIONES:`, por ejemplo `vista=Gráficos` o `buscar=Laura`, y el JavaScript la quita del texto y mueve la interfaz. Sin Ollama, las órdenes y las consultas de datos siguen funcionando.

Escribes o dices una frase corta y la pantalla cambia.
