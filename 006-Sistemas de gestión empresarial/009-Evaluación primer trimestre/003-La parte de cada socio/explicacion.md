# Una factura de varias fincas se parte

En Admin, dentro de un olivar, el recuadro Quién puede verlo marca qué usuarios entran en esa finca. Cada enlace se guarda en `usuario_explotacion`, con un porcentaje. `parteCorrespondiente` multiplica el importe por ese porcentaje y lo divide entre cien.

Lo que se decide en pantalla, y lo que cambia las filas del informe, es el gasto compartido. En Facturas se marcan dos o más fincas y se elige cómo se reparte: según los kilos de la cosecha de ese ejercicio, a partes iguales, o según el número de olivas. Con una sola finca el importe va entero a esa.

```php
if ($reparto === 'igual') {
    return 1.0 / $n;
}

if ($reparto === 'olivas') {
    if ($sumaOlivas <= 0) {
        return 1.0 / $n;
    }
    return $olivasPorOlivar[$explotacionId] / $sumaOlivas;
}

return $kilosPorOlivar[$explotacionId] / $sumaKilos;
```

Eso es `factorRepartoComunEnOlivar`: un factor entre cero y uno para cada finca. Si ese año no hay kilos, el reparto por kilos pasa al número de olivas, para no dejar la factura en cero. La parte de cada finca es la que luego cuenta Informes, el CSV y el panel. El total de la factura sigue siendo el mismo; lo que cambia es cuánto de ese total se anota en cada olivar.
