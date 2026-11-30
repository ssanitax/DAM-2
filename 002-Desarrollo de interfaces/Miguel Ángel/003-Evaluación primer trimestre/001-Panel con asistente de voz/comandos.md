Hace falta PHP, y Chrome o Edge. El reconocimiento de voz no está en Firefox. La primera vez, para las frases que no son una orden del panel:

```bash
ollama pull phi4-mini
```

Dentro de la carpeta del panel:

```bash
cd aplicacion
php -S localhost:8000
```

Abrir http://localhost:8000/login.html . Para parar el servidor, Ctrl+C en esa terminal.

Ollama tiene que estar en marcha (`ollama serve`). Si no lo está, el chat de la esquina sigue ejecutando las órdenes cortas: nuevo cliente, abrir gráficos, buscar un nombre, modo noche.
