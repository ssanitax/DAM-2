# Resultados de aprendizaje 3

**Módulo:** 0490 — Programación de servicios y procesos  
**Unidad:** Programación de comunicaciones en red  

## Resultado de aprendizaje

Programa mecanismos de comunicación en red empleando sockets y analizando el escenario de ejecución.

## Enunciado

> Programa una aplicación en red, con sockets, en la que varios clientes juegan un partido de fútbol. Cada cliente es un jugador. El servidor mueve la pelota y el marcador. Gana quien llega antes a 3 goles.

### Cómo se cumple el enunciado

| Exigencia del enunciado | Respuesta en la entrega |
|-------------------------|-------------------------|
| Una aplicación **en red** | `servidor.py` y `cliente.py` hablan por `127.0.0.1`, puertos 5000 y 5001 |
| Empleando **sockets** | `SOCK_STREAM` para el partido y `SOCK_DGRAM` para el mando |
| Varios **clientes** | Una ventana por jugador. Cada `accept` tiene su hilo |
| Cada cliente **es un jugador** | Un círculo, hasta 4 por equipo. El noveno ve el partido y no juega |
| El servidor **mueve la pelota y el marcador** | El cliente solo envía la dirección y dibuja la línea `ESTADO` |
| **3 goles** | Al tercero el campo se para y se lee el ganador |

---

## Criterios de evaluación

### a) Se han identificado escenarios que precisan establecer comunicación en red entre varias aplicaciones.

Varios jugadores ven el mismo campo y la misma pelota. Son aplicaciones distintas: no comparten variables. Si cada una moviera la pelota en su memoria, cada ventana tendría una pelota en un sitio.

**En la aplicación:** Ana empuja y Luis ve la pelota moverse, porque el servidor se lo manda. Hasta que no llega la línea `ESTADO`, la ventana de Luis no se entera.

### b) Se han identificado los roles de cliente y de servidor y sus funciones asociadas.

| Rol | Funciones en el partido |
|-----|-------------------------|
| Servidor | `bind`, `listen`, `accept` en el TCP 5000. `bind` y `recvfrom` en el UDP 5001. Reparte lados, mueve círculos y pelota, cuenta goles, reenvía el campo |
| Cliente | `connect` al TCP. `send` / `recv` de líneas. `sendto` de la dirección. Dibuja. No escucha a otros jugadores |

El servidor no dibuja. El cliente no decide si ha sido gol: empuja y pinta lo que le devuelven.

### c) Se han reconocido librerías y mecanismos del lenguaje de programación que permiten programar aplicaciones en red.

Biblioteca estándar de Python, sin paquetes de pip:

| Módulo | Uso |
|--------|-----|
| `socket` | `SOCK_STREAM`, `SOCK_DGRAM`, `bind`, `listen`, `accept`, `connect`, `sendall`, `recv`, `sendto`, `recvfrom` |
| `threading` | Un hilo por jugador, un hilo para el UDP, un hilo para el partido, `Lock` para el campo y para los envíos |
| `tkinter` | La ventana. No interviene en la red |

En clase se vieron también sockets en C y un servidor con `websockets`. Aquí se usa la librería `socket` del lenguaje, que deja ver el tipo (`STREAM` / `DGRAM`) y las llamadas de enlace.

### d) Se ha analizado el concepto de socket, sus tipos y características.

Un socket es un extremo: IP, puerto y tipo. El servidor abre dos en `127.0.0.1`.

| | TCP, puerto 5000 | UDP, puerto 5001 |
|--|------------------|------------------|
| Tipo | `SOCK_STREAM`, con conexión | `SOCK_DGRAM`, sin conexión |
| Qué viaja | `UNIRSE`, `ASIGNADO`, `ESTADO`, `GOL`, `FIN` | `Ana 1 0` (derecha), `Luis 0 -1` (arriba) |
| Característica que se usa | Llega y en orden. Hay que partir el flujo por `\n` | Un datagrama es un mensaje. Puede no llegar |

El gol va por TCP: si se perdiera, una ventana seguiría 0–0. El mando va por UDP unas 20 veces por segundo: si se pierde un aviso, el siguiente corrige el círculo. El cliente no recibe confirmación del datagrama; lo ve en la `ESTADO` siguiente. Detalle en `1.-Ejercicios/001-Tipos-de-socket.md`.

### e) Se han utilizado sockets para programar una aplicación cliente que se comunique con un servidor.

`aplicacion/cliente.py`:

1. `create_connection((IP, 5000))`.
2. Hilo lector del TCP. Las líneas pasan a la ventana por una cola, porque tkinter se pinta en su hilo.
3. `UNIRSE nombre`. El servidor responde `ASIGNADO I` o `ASIGNADO D`.
4. Flechas o WASD: `sendto` de `nombre ix iy` al puerto 5001, también cada 50 ms mientras la tecla sigue pulsada.
5. Dibuja cada línea `ESTADO`: círculos, pelota y marcador.

### f) Se ha desarrollado una aplicación servidor en red y verificado su funcionamiento.

`aplicacion/servidor.py` escucha en los dos puertos, corre el partido 30 veces por segundo y escribe el registro por stdout (`UNIRSE`, `GOL`, `FIN`).

**Verificación:** dos clientes. Al empujar Ana, la pelota se mueve en la ventana de Luis. Cuando entra en la red de la derecha, las dos ventanas pasan a 1–0. Al tercero, las dos leen el ganador. Los pasos están en `2.-Proyecto final de unidad/001-Descripcion-del-proyecto.md`, apartado 5.

### g) Se han desarrollado aplicaciones que utilizan sockets para intercambiar información.

La información es el campo. El cliente manda la dirección por UDP (`Ana 1 0`). El servidor mueve ese círculo, empuja la pelota si la toca y devuelve el campo a todos:

```text
ESTADO 1 0 1 640.0 250.0 Ana 500.0 260.0 I Luis 700.0 180.0 D
```

`1 0` es el marcador (izquierda, derecha). El `1` siguiente significa que el partido sigue (`0` si ya hay ganador). Luego la pelota y cada jugador: nombre, x, y, equipo.

También se intercambian el alta (`UNIRSE` / `ASIGNADO`), el gol (`GOL I`), el final (`FIN D`) y la orden `DORMIR` / `DESPIERTO`.

### h) Se han utilizado hilos para posibilitar la comunicación simultánea de varios clientes con el servidor.

Por cada `accept` se crea un `threading.Thread` que lee a ese jugador. Otro hilo se bloquea en `recvfrom`. Otro hilo es el partido. El campo va bajo un `Lock`.

Varios círculos se mueven a la vez: cada uno tiene su hilo y el partido no se queda esperando a leer a uno solo.

**Prueba:** **Dormir 5 s** para el hilo de ese jugador. Con el servidor normal, el otro sigue moviéndose. Con `python3 servidor.py --un-hilo`, el partido y el UDP comparten un candado durante esos 5 segundos y el campo se queda quieto. Apunte: `1.-Ejercicios/003-Hilos-por-cliente.md`.

### i) Se han caracterizado los modelos de comunicación más usuales en las arquitecturas de aplicaciones distribuidas.

El partido es **cliente-servidor**. La pelota no está repartida entre las ventanas.

- Petición-respuesta: `UNIRSE` / `ASIGNADO`.
- Difusión: el servidor empuja `ESTADO` a todos los TCP abiertos. Nadie pregunta en bucle.

P2P y publicación-suscripción se caracterizan en `1.-Ejercicios/002-Modelos-de-comunicacion.md`: en P2P cada jugador necesitaría la dirección de los otros, y cada uno tendría su propia pelota.

Frente al RA1 (workers en el mismo navegador, sin red), aquí el estado cruza sockets entre procesos.

### j) Se han depurado y documentado las aplicaciones desarrolladas.

**Documentación**

| Ubicación | Contenido |
|-----------|-----------|
| `1.-Ejercicios/` | Carpetas de clase, TCP/UDP, modelos, hilos |
| `2.-Proyecto final de unidad/001-Descripcion-del-proyecto.md` | Escenario, arquitectura, prueba, decisiones |
| `3.-Resultados de aprendizaje/RA3-Comunicaciones-en-red.md` | Este informe |
| Comentarios en `servidor.py` y `cliente.py` | Rol de cada puerto, hilo del partido, cola de tkinter |
| `README.md` | Índice y cómo ejecutarlo |

**Depuración**

| Incidencia | Causa | Solución |
|------------|-------|----------|
| La pelota de Ana y la de Luis no coincidían si cada uno la movía | Dos memorias | Solo el servidor suma velocidad a la pelota. El cliente pinta `ESTADO` |
| Dos órdenes en un solo `recv` | TCP entrega un flujo, no mensajes | Buffer hasta `\n` |
| La ventana se quedaba colgada al leer el socket | tkinter no se usa desde el hilo de red | Cola; la ventana vacía la cola con `after` y se queda con el último `ESTADO` |
| El círculo se paraba solo con la flecha pulsada | La repetición de tecla suelta y vuelve a pulsar | La suelta se confirma 40 ms después, por si era una repetición |
| El campo es de todos los hilos | Memoria compartida del proceso | `Lock` alrededor del campo y otro en los `sendall` |

---

## Evidencia rápida de prueba

1. `python3 servidor.py` y dos `python3 cliente.py`.  
2. Empujar la pelota en uno → se mueve en el otro.  
3. Gol en la red de enfrente → el marcador cambia en las dos ventanas.  
4. Al tercer gol, se lee el ganador. **Otro partido** reinicia.  
5. `--un-hilo` y **Dormir** → el campo espera. Sin esa opción, no espera.
