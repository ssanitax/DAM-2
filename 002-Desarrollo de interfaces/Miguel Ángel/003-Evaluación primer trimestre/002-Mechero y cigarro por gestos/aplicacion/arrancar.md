# Arrancar en local

Hace falta Node.js y una cámara. La primera vez, al abrir la página, el navegador baja de internet los modelos de las manos y de la cara.

En esta carpeta:

```bash
npm install
npm run dev
```

`npm install` baja Vite, Three.js y MediaPipe. `npm run dev` arranca Vite y deja la página en http://localhost:5173/ . El puerto es el 5173; si ya está ocupado, Vite se para y hay que liberarlo.

En la tarjeta de inicio, Activar cámara, y aceptar el permiso del navegador. Para parar el servidor, Ctrl+C en esa terminal.
