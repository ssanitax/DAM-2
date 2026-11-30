# Proyecto final de unidad — Fútbol

**Módulo:** 0490 — Programación de servicios y procesos  
**Unidad:** Programación de comunicaciones en red  
**RA3:** Programa mecanismos de comunicación en red empleando sockets y analizando el escenario de ejecución.

## Enunciado

Programa una aplicación en red, con sockets, en la que varios clientes juegan un partido de fútbol. Cada cliente es un jugador. El servidor mueve la pelota y el marcador. Gana quien llega antes a 3 goles.

---

## 1. Qué he desarrollado

Un campo verde, dos porterías con red y una pelota. Cada ventana es un círculo:

- Azul juega a la izquierda y marca en la portería de la derecha.
- Rojo juega a la derecha y marca en la de la izquierda.
- Al entrar, el primero va a la izquierda, el segundo a la derecha, y así, hasta 4 por equipo. El noveno ve el campo y no tiene círculo. Si alguien se va, su sitio queda libre.
- Te mueves con las flechas o con WASD. Si tu círculo toca la pelota, la empuja.
- A 3 goles el partido se para y se lee quién ha ganado. **Otro partido** lo reinicia.

No hay portero, ni faltas, ni fuera de juego.

## 2. Escenario (por qué hace falta la red)

Ana y Luis no comparten memoria: cada uno es un programa. Si cada ventana moviera la pelota por su cuenta, Ana la vería en un sitio y Luis en otro. Hace falta un tercer programa, el servidor, que es el único que decide dónde está la pelota y cuándo es gol. Las ventanas solo dicen hacia dónde quieren ir y pintan lo que el servidor les manda.

En la demo los procesos están en el mismo PC y usan `127.0.0.1`. El camino es el stack de red: hay puertos, `connect`, `accept` y datagramas. La IP está en una constante al inicio de cada programa por si se abre a otra máquina del aula.

## 3. Arquitectura

```
[cliente Ana, azul]                  [cliente Luis, rojo]
   |  TCP :5000  UNIRSE Ana             |  TCP :5000  UNIRSE Luis
   |  <-- ASIGNADO I                    |  <-- ASIGNADO D
   |  UDP :5001  "Ana 1 0"              |  UDP :5001  "Luis -1 0"
   v                                    v
[servidor — dueño del campo]
   |  hilo TCP por jugador + hilo UDP + hilo del partido (30 veces/s)
   |  mueve círculos, empuja la pelota, mira si ha entrado
   v
   TCP a todos: ESTADO 1 0 1 640.0 250.0 Ana ... Luis ...
```

**Código:** carpeta `aplicacion/`

| Archivo | Rol |
|---------|-----|
| `servidor.py` | Escucha, reparte lados, mueve el campo, cuenta goles, reenvía el estado |
| `cliente.py` | Se conecta, manda la dirección y dibuja el campo que recibe |

## 4. Cómo ejecutarlo

```bash
cd "2.-Proyecto final de unidad/aplicacion"
python3 servidor.py
```

En otras terminales:

```bash
python3 cliente.py Ana
python3 cliente.py Luis
```

Hace falta tkinter (`python3-tk`). No hay librerías de pip: se usa `socket`, `threading` y `tkinter`.

Para ver el campo congelado si no hay un hilo por jugador:

```bash
python3 servidor.py --un-hilo
```

**Dormir 5 s** en un jugador. El otro no se mueve hasta que pasan los 5 segundos. Sin `--un-hilo`, el otro sigue.

## 5. Prueba recomendada (evidencia)

1. Servidor y dos clientes. Ana sale azul, a la izquierda. Luis sale rojo, a la derecha.
2. Ana se acerca a la pelota y la empuja. En la ventana de Luis la pelota se mueve igual.
3. La pelota entra en la red de la derecha. El marcador pasa a 1–0 en las dos ventanas y los círculos vuelven a su sitio.
4. Al llegar a 3, el campo escribe quién gana. **Otro partido** pone el marcador a 0–0.
5. Hasta 4 azules y 4 rojos. El noveno recibe `ESPECTADOR`: ve el campo y no mueve ningún círculo. Si uno se desconecta, el siguiente ocupa su sitio.
6. Con `--un-hilo`, **Dormir 5 s** deja quietos al otro jugador y a la pelota. Sin esa opción, no.

## 6. Decisiones técnicas

| Decisión | Motivo |
|----------|--------|
| `socket` de la biblioteca estándar, no el navegador | El criterio pide sockets. El navegador no abre un TCP o UDP en crudo |
| El mando por UDP y el campo por TCP | La flecha se repite muchas veces; si se pierde una, la siguiente corrige. El gol no puede perderse |
| El servidor empuja la pelota, el cliente no | Si cada ventana la moviera, habría dos pelotas |
| Un hilo por `accept`, uno para el UDP y uno para el partido | Varios círculos se mueven a la vez. Es el patrón del multiservidor de la unidad 004 |
| A 3 goles se acaba | Se ve un ganador. **Otro partido** permite seguir la demo sin reiniciar el servidor |
| Sin portero ni faltas | El partido se entiende mirándolo: círculos, pelota y red |
