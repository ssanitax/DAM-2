# Programación de comunicaciones en red — RA3

**Módulo:** 0490 — Programación de servicios y procesos

## Enunciado

Programa una aplicación en red, con sockets, en la que varios clientes juegan un partido de fútbol. Cada cliente es un jugador. El servidor mueve la pelota y el marcador. Gana quien llega antes a 3 goles.

## Resultado de aprendizaje 3

Programa mecanismos de comunicación en red empleando sockets y analizando el escenario de ejecución.

## Contenido

```
010-Formación Jocarsa/
├── 1.-Ejercicios/
├── 2.-Proyecto final de unidad/
│   ├── 001-Descripcion-del-proyecto.md
│   └── aplicacion/
│       ├── servidor.py
│       └── cliente.py
└── 3.-Resultados de aprendizaje/
    └── RA3-Comunicaciones-en-red.md
```

## Ejecutar la aplicación

En una terminal:

```bash
cd "2.-Proyecto final de unidad/aplicacion"
python3 servidor.py
```

En otras terminales, una ventana por jugador:

```bash
python3 cliente.py Ana
python3 cliente.py Luis
```

El primero entra a la izquierda y marca en la portería de la derecha. El segundo, al revés. Se van turnando hasta 4 por equipo. El noveno ya no juega: ve el partido. Flechas o WASD. Si tu círculo toca la pelota, la empuja. A 3 goles se para el partido; **Otro partido** lo vuelve a empezar.

`python3 servidor.py --un-hilo` hace que el botón **Dormir 5 s** congele el campo entero. Sin esa opción, dormir a un jugador no para a los demás.
