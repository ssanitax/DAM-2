# Modelos de comunicación

## El que usa el partido: cliente-servidor

Hay un programa que escucha (el servidor, dueño del campo) y varios que se conectan (los jugadores). Un jugador no abre un socket hacia otro jugador. Ana ve a Luis porque el servidor le manda la línea `ESTADO`, no porque Ana le pregunte a Luis.

| Forma | Dónde |
|-------|--------|
| Petición-respuesta | `UNIRSE Ana` → `ASIGNADO I` |
| Difusión | Cada tick el servidor empuja `ESTADO` a todos los TCP abiertos. Ahí van círculos, pelota y marcador |

## Otros modelos

| Modelo | Cómo sería un partido así | Por qué no se ha programado |
|--------|---------------------------|-----------------------------|
| **P2P** | Cada jugador conocería la IP de los demás y les mandaría su sitio | Ana no tiene por qué saber dónde está Luis. Si cada uno moviera la pelota en su casa, habría dos pelotas |
| **Publicación-suscripción** | Un tema «pelota», otro «marcador», y cada ventana se suscribe | Aquí siempre se quiere el campo entero, y el servidor ya lo empuja |
| **Petición-respuesta pura** | La ventana preguntaría `DAME_CAMPO` cada poco | El círculo se movería a tirones, solo cuando alguien pregunta |

Lo distribuido, frente a lo paralelo del RA1: allí los workers estaban en el mismo navegador y no había red. Aquí cada ventana es otro proceso y la pelota cruza el stack de red, aunque la demo use `127.0.0.1`.
