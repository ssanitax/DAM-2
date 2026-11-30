En Ubuntu, si la ventana no abre:

```bash
sudo apt install python3-tk
```

En una terminal, dentro de la carpeta del chat:

```bash
cd aplicacion
python3 servidor.py
```

Tiene que quedarse ahí, escuchando en 127.0.0.1:5200. En otras terminales, una ventana por persona:

```bash
cd aplicacion
python3 cliente.py Ana
```

```bash
cd aplicacion
python3 cliente.py Luis
```

También puedes abrir `python3 cliente.py` y escribir el nombre en la ventana. Para parar el servidor, Ctrl+C en su terminal.
