# Esas tablas se leen en Informes

Con las tablas ya creadas, Informes las enseña en filas. En el menú de Administración se elige Gastos, Cosechas, Liquidaciones o Subvenciones. La tabla es del usuario que ha entrado y del olivar que marca el selector Viendo, arriba: todos, o uno concreto.

Encima hay un año y una caja de búsqueda. Al pulsar Filtrar, PHP se queda con las filas de ese año y con las que contienen el texto. Si se pulsa una columna, ordena por ese campo. Debajo, la suma y la media de importes, kilos o litros.

```php
if ($busqueda !== '') {
    $aguja = textoMinusculas($busqueda);
    $filas = array_values(array_filter(
        $filas,
        static function (array $fila) use ($aguja): bool {
            $texto = textoMinusculas(implode(' ', array_map(
                static fn ($valor): string => (string) $valor,
                $fila
            )));
            return str_contains($texto, $aguja);
        },
    ));
}
```

El CSV usa el mismo listado. `contenidoCsv` escribe la cabecera y cada fila con `fputcsv`, separando por punto y coma, y el navegador descarga el archivo. En Extracción, el bloque JSON repite esas tablas por `api/consulta.php`. Toda la base es la ruta `salida`: columnas, filas y totales de los cuatro tipos, en un solo JSON. Hace falta la sesión; sin ella la respuesta es 401.

Hasta aquí el importe de una fila es el que está guardado. Cuando una factura es de varias fincas, ese número se parte antes de llegar a esta tabla.
