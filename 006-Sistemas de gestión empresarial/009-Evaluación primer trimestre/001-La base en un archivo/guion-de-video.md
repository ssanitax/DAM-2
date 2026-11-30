Vídeo sin audio. Olivikas abierto en http://localhost:8000 . Este es el primero de los cuatro.

1. Entrar con el usuario y la contraseña. Sale el Panel. No hacer nada más en él: sirve para ver que la aplicación ya abre.
2. En el explorador de archivos, abrir la carpeta `datos` y señalar `olivikas.sqlite`.
3. En el editor, `config.php`, dejar a la vista la constante `BD_RUTA`.
4. En `app.php`, la función `obtenerConexion`. Dejar a la vista la línea `new PDO('sqlite:' . $ruta)`. Justo debajo están el `PRAGMA foreign_keys` y la llamada a `inicializarEsquema`.
