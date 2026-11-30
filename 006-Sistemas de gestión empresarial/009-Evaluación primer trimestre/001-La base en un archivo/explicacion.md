# Olivikas guarda la contabilidad en un archivo

Olivikas anota lo que cuesta y lo que rinde un olivar: gastos, cosechas, ventas y subvenciones. Lo primero es dónde se guarda. La base es un solo archivo, `datos/olivikas.sqlite`. La página está en HTML y PHP, y PHP es quien abre ese archivo con PDO. El navegador pide la pantalla y recibe ya el resultado.

La ruta está en `config.php`, en la constante `BD_RUTA`. Para dejar el archivo en otro sitio se copia `config.local.php.ejemplo` a `config.local.php` y se cambia esa constante. Si la carpeta `datos` no existe, PHP la crea al entrar. Si todavía no hay ningún usuario, la primera pantalla es el instalador: pide el usuario y la contraseña del administrador, y con eso ya se puede trabajar.

Quien abre el archivo es `obtenerConexion`, en `app.php`. La línea que cuenta es esta:

```php
$conexion = new PDO('sqlite:' . $ruta);
```

`$ruta` es el valor de `BD_RUTA`, así que PHP abre `datos/olivikas.sqlite`. Si el archivo todavía no está, SQLite lo crea en ese momento. Si la apertura falla, la función corta y avisa, en vez de seguir con una base a medias. Cada fila que se lee llega con el nombre de la columna, para poder pedir `$fila['importe']` y no un número de posición.

Después, `PRAGMA foreign_keys = ON` obliga a que un gasto o una cosecha apunten a un olivar que exista. `inicializarEsquema` lee `sql/olivikas.sql`, quita los comentarios y ejecuta cada sentencia. Las tablas usan `CREATE TABLE IF NOT EXISTS`, así que entrar otra vez no borra lo anotado. Ahí quedan usuarios, olivares, gastos, cosechas, liquidaciones y subvenciones. Lo que se ve después, en los listados y en el panel, sale de estas tablas.
