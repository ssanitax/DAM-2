# Tipos de socket en el partido

## Socket

Un socket es un extremo de una comunicación: dirección IP + puerto + tipo. El servidor abre dos, los dos en `127.0.0.1`.

| | **TCP (`SOCK_STREAM`)** | **UDP (`SOCK_DGRAM`)** |
|--|-------------------------|------------------------|
| Puerto | 5000 | 5001 |
| Conexión | `connect` / `accept`. La sesión sigue abierta | No hay conexión. Cada envío lleva su destino |
| Qué garantiza | Llega, y llega en orden | Puede perderse |
| Cómo es el dato | Un flujo de bytes. El salto de línea separa mensajes | Un datagrama ya es un mensaje |
| Uso en el partido | Alta, lado del campo, goles, el campo entero (`ESTADO`) | Hacia dónde te mueves: `Ana 1 0` |

## Por qué el movimiento va por UDP

El gol no puede perderse: si se pierde el `GOL`, el marcador de una ventana miente. Por eso el marcador y la línea `ESTADO` van por TCP.

El mando son muchos avisos iguales, unas 20 veces por segundo (`Ana 0 -1` es «arriba»). Si uno se pierde, el siguiente llega enseguida y el círculo sigue. No hace falta confirmar cada flecha.

El cliente no recibe un «llegó» del datagrama. Se entera de que el servidor lo ha aplicado porque en la siguiente `ESTADO` su círculo está más allá.
