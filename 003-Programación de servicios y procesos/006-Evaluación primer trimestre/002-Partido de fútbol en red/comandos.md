Hace falta la interfaz de ventanas de Python. En Ubuntu, si al abrir el cliente se queja de tkinter:

```bash
sudo apt install python3-tk
```

En una terminal, dentro de la carpeta del partido:

```bash
cd aplicacion
python3 servidor.py
```

En otras terminales, una ventana por persona:

```bash
cd aplicacion
python3 cliente.py Ana
```

```bash
python3 cliente.py Luis
```

El primero entra a la izquierda. El segundo, a la derecha. Flechas o WASD. Para parar el servidor, Ctrl+C.

Si quieres ver qué pasa cuando no hay un hilo por jugador, arranca el servidor así y luego pulsa Dormir 5 s en un cliente. El campo entero se queda quieto.

```bash
python3 servidor.py --un-hilo
```
