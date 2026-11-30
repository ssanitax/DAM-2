En Ubuntu hace falta Node.js 20 o más, y npm. La primera vez, dentro de la carpeta del programa:

```bash
cd aplicacion
npm install
npm start
```

Eso abre la aplicación de escritorio. Si solo quieres verla en el navegador:

```bash
cd aplicacion
npm run serve:ng
```

Para que MejorIA escriba textos, hace falta Ollama en el PC y un modelo descargado. Si no está arrancado, el programa intenta abrirlo. Si no lo tienes instalado, la práctica normal sigue igual.

```bash
ollama pull gemma3
ollama list
```

El modelo se elige en Ajustes o en MejorIA. Para cerrar, cierra la ventana o Ctrl+C en la terminal donde lanzaste `npm start`.
