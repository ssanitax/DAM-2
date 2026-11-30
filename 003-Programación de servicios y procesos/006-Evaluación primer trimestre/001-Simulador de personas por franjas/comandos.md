Desde la carpeta del simulador, en Ubuntu:

```bash
cd aplicacion
python3 -m http.server 8765
```

En el navegador, abre http://localhost:8765/

No lo abras con doble clic sobre el html. Los workers no arrancan bien desde un archivo suelto. Para parar el servidor, Ctrl+C en esa terminal.
