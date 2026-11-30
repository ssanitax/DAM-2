# Resultados de aprendizaje 4

**Módulo:** 0491 — Sistemas de gestión empresarial  
**Unidad:** Implantación de sistemas ERP-CRM en una empresa  

## Resultado de aprendizaje

Adapta sistemas ERP-CRM identificando los requerimientos de un supuesto empresarial y utilizando las herramientas proporcionadas por los mismos.

## Enunciado

Entregar el sistema de gestión empresarial con datos lo más reales posibles e implementado todo lo que sea posible de lo visto en la asignatura.

Entrega en `2.-Proyecto final de unidad/Olivikas`.

---

## Criterios de evaluación

### a) Se han identificado las posibilidades de adaptación del ERP-CRM.

El supuesto es una explotación olivarera compartida entre socios: varios olivares, campañas por cierre de cosecha, gastos propios y comunes, ventas, subvenciones y liquidaciones. **Olivikas** se adapta a eso con módulos de olivares, gastos, cosechas, liquidaciones, subvenciones, panel, informes, extracción, catastro, calendario, incidencias, laboratorio e integración.

No es un ERP genérico de tienda: el dominio fuerza campos como participación por olivar, litros de aceite, reparto por kilos u olivas, valor catastral y planes de usuario (básico / pro).

### b) Se han adaptado definiciones de campos, tablas y vistas de la base de datos del ERP-CRM.

El esquema vive en `sql/olivikas.sql` (SQLite en `datos/olivikas.sqlite`). Tablas principales: `usuarios`, `explotaciones`, `usuario_explotacion`, `gastos`, `cosechas`, `liquidaciones`, `subvenciones`, más tablas de enlace para comunes, catastro, incidencias y operaciones.

El historial de adaptaciones está en `sql/cambios/` (participación por olivar, gastos y ventas comunes, cartografía, superficie, catastro, PDF de factura, litros, planes, etc.). Aunque la app ya no usa MySQL, esos scripts documentan cómo se fue ampliando el modelo.

Vistas SQL: `v_gastos`, `v_cosechas`, `v_liquidaciones`, `v_subvenciones`, `v_gastos_por_anio`, `v_cosecha_por_olivar`.

### c) Se han adaptado consultas.

Las consultas de negocio están en `app.php` (balances por olivar o «solo lo mío», panel, informes filtrados) y en la API `api/consulta.php` (`ruta=panel`, `gastos`, `cosechas`, `liquidaciones`, `subvenciones`, `salida`, `estado`). Las vistas resumen lo que hace falta para listar e integrar sin tocar las tablas base a mano.

### d) Se han adaptado interfaces de entrada de datos y de procesos.

Cada módulo tiene su formulario en `paginas/` (alta de gastos con PDF, cosechas con kilos y litros, liquidaciones, subvenciones, olivares con mote y cartografía, etc.). El instalador crea el administrador. En administración se configuran marca, socios y porcentajes. La vista de balance (`total` / `mio`) cambia el proceso de consulta sin duplicar pantallas.

### e) Se han personalizado informes.

La página **Informes** lista gastos, cosechas, liquidaciones y subvenciones con filtro, orden, sumas y exportación. **Extracción** saca CSV y JSON de esos mismos bloques. El informe no es genérico: las columnas y totales siguen el dominio olivarero (kg, litros, campaña, olivar).

### f) Se han creado paneles de control.

**Panel** (`?p=panel`) muestra KPIs globales y series por año (ganancias, beneficio, gastos, kilos, litros) con gráficas SVG (`graficas.php`: barras, línea, tarta, anillo). El orden de tarjetas se puede guardar por usuario.

### g) Se han adaptado procedimientos almacenados de servidor.

En SQLite no hay procedimientos almacenados al estilo MySQL. El equivalente está en la lógica de servidor de `app.php`: cálculos de reparto común, ejercicio por cierre de cosecha, participación contable, importación CSV, alta en laboratorio, registro de operaciones, etc. Se ejecutan en el servidor al procesar cada petición, no en el navegador.

### h) Se han realizado pruebas.

Se ha comprobado el flujo real con la base cargada (olivares, cientos de gastos, cosechas, liquidaciones y subvenciones). La API responde panel y listados con sesión iniciada. El laboratorio permite montar otro modelo en `datos/laboratorio.sqlite` sin romper las cuentas del olivar. `api/consulta.php?ruta=estado` sirve para ver tablas y tamaño del almacén. Las incidencias abiertas o resueltas dejan constancia de lo que falló al probar.

### i) Se han documentado las operaciones realizadas y las incidencias observadas.

- Operaciones: tabla `operaciones` (`registrarOperacion`) y README del proyecto.
- Incidencias: página `incidencias` (abrir, resolver, reabrir) con título, detalle y solución.
- Cambios de esquema: `sql/cambios/LEEME.md`.

Incidencias que sí aparecieron al adaptar: el paso de MySQL a SQLite, el % que pasó de usuario a olivar, el ejercicio contable ligado al cierre de cosecha (sin campo SQL extra) y el riesgo de mezclar el laboratorio con la base real (por eso van en archivos distintos).

### j) Se han realizado integraciones con otro sistema de gestión empresarial.

- **API JSON** autenticada para que otro programa lea panel, gastos, cosechas, liquidaciones, subvenciones o la salida completa.
- **Importación CSV** de gastos desde otro sistema (`integracion`).
- **Laboratorio**: segundo SGE en `laboratorio.sqlite`, instalable desde un modelo de texto, con CRUD propio. Olivikas y el laboratorio no comparten tablas.

### Datos del supuesto

La base de entrega incluye datos reales de trabajo (varios olivares, movimientos de gastos, cosechas, liquidaciones y subvenciones), no un juego vacío de demostración.

### Conclusión

Olivikas queda adaptado al supuesto olivarero: modelo y vistas, consultas e interfaces, informes, panel, lógica de servidor, pruebas, documentación de incidencias e integración con otro almacén de datos. Eso cubre el RA4 de implantación y adaptación del ERP-CRM en una empresa.
