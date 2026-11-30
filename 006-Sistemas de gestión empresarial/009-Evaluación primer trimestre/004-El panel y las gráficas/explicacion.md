# El panel dibuja lo que las otras pantallas ya han calculado

El panel es la pantalla de después de entrar, y es la que más cosas da por hechas. Arriba están los números del balance del selector Viendo: todos los olivares, o uno. Esos importes son los de las tablas, ya con la parte que le tocó a cada finca en las facturas compartidas. `datosPanel` los recorre, junta el gasto por categoría y por campaña, y suma los kilos de cada cosecha.

Con esas listas PHP dibuja el SVG, sin una librería de gráficas. `graficaComparada` hace Ejercicios comparados: ganancias, beneficio, gastos y kilos, y los litros si la cosecha los tiene. La tarta Kilos cosechados por olivar sale de los kilos por finca. Los anillos En qué se va el gasto salen de las categorías, el total y los dos últimos años.

```php
if ($tipo === 'linea' || $tipo === 'barras') {
    $svg .= graficaCartesiana($tipo, $datos, $colores);
} else {
    $svg .= graficaCircular(
        $tipo === 'anillo' ? 'anillo' : 'tarta',
        $datos,
        $colores,
        $textoCentro,
        !$esAnillo
    );
}
```

Si una serie está a cero, en su sitio pone «Sin datos para representar». El mismo arreglo de cifras sale en JSON por `api/consulta.php?ruta=panel`, así la página y la extracción leen el mismo cálculo.
