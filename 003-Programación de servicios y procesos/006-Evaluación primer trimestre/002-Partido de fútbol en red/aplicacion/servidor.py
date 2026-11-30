#!/usr/bin/env python3
"""Fútbol — servidor.

El campo, la pelota y el marcador viven solo aquí. Cada jugador es
una conexión TCP (puerto 5000): alta, equipo y goles. Hacia dónde
quiere moverse llega por UDP (puerto 5001), muchas veces por segundo.

Un hilo lee a cada jugador. Otro hilo es el partido (30 veces por
segundo). Con --un-hilo todos comparten un candado: si uno duerme,
el campo se queda quieto.
"""

import argparse
import math
import socket
import threading
import time

IP = "127.0.0.1"
PUERTO_TCP = 5000
PUERTO_UDP = 5001

ANCHO = 880
ALTO = 500
RADIO = 16
RADIO_PELOTA = 9
BOCA = 90
VEL = 240
EMPUJE = 760
FRICCION = 2.4
TOPE = 460
GOLES = 3
POR_EQUIPO = 4
PAUSA = 1.0
TICK = 1 / 30

UN_SOLO_HILO = False

candado = threading.Lock()
turno = threading.Lock()
envios = threading.Lock()
clientes = {}


def log(texto):
    print(texto, flush=True)


def nombre_valido(nombre):
    if not 1 <= len(nombre) <= 16 or ":" in nombre:
        return False
    return all(c.isalnum() or c in "_-" for c in nombre)


class Jugador:
    def __init__(self, nombre, equipo, x, y):
        self.nombre = nombre
        self.equipo = equipo
        self.casa_x = x
        self.casa_y = y
        self.x = x
        self.y = y
        self.ix = 0
        self.iy = 0
        self.ultimo = 0.0
        self.puesto = 0


class Mundo:
    def __init__(self):
        self.jugadores = {}
        self.pelota_x = ANCHO / 2
        self.pelota_y = ALTO / 2
        self.vx = 0.0
        self.vy = 0.0
        self.goles_i = 0
        self.goles_d = 0
        self.en_juego = True
        self.pausa_hasta = 0.0
        self.ultimo_gol = None
        self.ultimo_toque = None
        self.autor_gol = None

    def entrar(self, nombre):
        if nombre in self.jugadores:
            return self.jugadores[nombre].equipo
        en_i = sum(1 for j in self.jugadores.values() if j.equipo == "I")
        en_d = len(self.jugadores) - en_i
        if en_i <= en_d and en_i < POR_EQUIPO:
            equipo = "I"
        elif en_d < POR_EQUIPO:
            equipo = "D"
        elif en_i < POR_EQUIPO:
            equipo = "I"
        else:
            return None
        ocupados = {j.puesto for j in self.jugadores.values() if j.equipo == equipo}
        puesto = next(i for i in range(POR_EQUIPO) if i not in ocupados)
        x, y = self.casa(equipo, puesto)
        jugador = Jugador(nombre, equipo, x, y)
        jugador.puesto = puesto
        self.jugadores[nombre] = jugador
        return equipo

    def salir(self, nombre):
        self.jugadores.pop(nombre, None)

    def casa(self, equipo, puesto):
        alturas = (0.20, 0.40, 0.60, 0.80)
        y = ALTO * alturas[puesto]
        x = 130 if equipo == "I" else ANCHO - 130
        return x, y

    def mando(self, nombre, ix, iy):
        jugador = self.jugadores.get(nombre)
        if jugador is None or not self.en_juego:
            return
        jugador.ix = max(-1, min(1, ix))
        jugador.iy = max(-1, min(1, iy))
        jugador.ultimo = time.monotonic()

    def revancha(self):
        if self.en_juego:
            return False
        self.goles_i = 0
        self.goles_d = 0
        self.en_juego = True
        self.ultimo_gol = None
        self.autor_gol = None
        self._saque()
        for jugador in self.jugadores.values():
            jugador.x = jugador.casa_x
            jugador.y = jugador.casa_y
            jugador.ix = 0
            jugador.iy = 0
        return True

    def paso(self, dt):
        ahora = time.monotonic()
        for jugador in self.jugadores.values():
            if ahora - jugador.ultimo > 0.3:
                jugador.ix = 0
                jugador.iy = 0
            jugador.x += jugador.ix * VEL * dt
            jugador.y += jugador.iy * VEL * dt
            jugador.x = min(max(jugador.x, RADIO), ANCHO - RADIO)
            jugador.y = min(max(jugador.y, RADIO), ALTO - RADIO)
        self._separar()
        if not self.en_juego or ahora < self.pausa_hasta:
            self.vx = 0.0
            self.vy = 0.0
            self.pelota_x = ANCHO / 2
            self.pelota_y = ALTO / 2
            return
        self._empujar(dt)
        self.vx *= max(0.0, 1 - FRICCION * dt)
        self.vy *= max(0.0, 1 - FRICCION * dt)
        if math.hypot(self.vx, self.vy) < 12:
            self.vx = 0.0
            self.vy = 0.0
        self.pelota_x += self.vx * dt
        self.pelota_y += self.vy * dt
        self._bordes()

    def linea(self):
        trozos = [
            "ESTADO",
            str(self.goles_i),
            str(self.goles_d),
            "1" if self.en_juego else "0",
            f"{self.pelota_x:.1f}",
            f"{self.pelota_y:.1f}",
        ]
        for jugador in self.jugadores.values():
            trozos.append(jugador.nombre)
            trozos.append(f"{jugador.x:.1f}")
            trozos.append(f"{jugador.y:.1f}")
            trozos.append(jugador.equipo)
        return " ".join(trozos)

    def _separar(self):
        lista = list(self.jugadores.values())
        for i, uno in enumerate(lista):
            for otro in lista[i + 1 :]:
                dx = otro.x - uno.x
                dy = otro.y - uno.y
                dist = math.hypot(dx, dy) or 0.01
                minimo = RADIO * 2
                if dist >= minimo:
                    continue
                empuje = (minimo - dist) / 2
                nx, ny = dx / dist, dy / dist
                uno.x -= nx * empuje
                uno.y -= ny * empuje
                otro.x += nx * empuje
                otro.y += ny * empuje

    def _empujar(self, dt):
        for jugador in self.jugadores.values():
            dx = self.pelota_x - jugador.x
            dy = self.pelota_y - jugador.y
            dist = math.hypot(dx, dy) or 0.01
            minimo = RADIO + RADIO_PELOTA
            if dist >= minimo:
                continue
            nx, ny = dx / dist, dy / dist
            self.pelota_x += nx * (minimo - dist)
            self.pelota_y += ny * (minimo - dist)
            self.vx += nx * EMPUJE * dt + jugador.ix * VEL * 0.35 * dt
            self.vy += ny * EMPUJE * dt + jugador.iy * VEL * 0.35 * dt
            self.ultimo_toque = jugador.nombre
        velocidad = math.hypot(self.vx, self.vy)
        if velocidad > TOPE:
            self.vx = self.vx / velocidad * TOPE
            self.vy = self.vy / velocidad * TOPE

    def _bordes(self):
        if self.pelota_y < RADIO_PELOTA:
            self.pelota_y = RADIO_PELOTA
            self.vy = abs(self.vy)
        elif self.pelota_y > ALTO - RADIO_PELOTA:
            self.pelota_y = ALTO - RADIO_PELOTA
            self.vy = -abs(self.vy)

        mitad = ALTO / 2
        if self.pelota_x < RADIO_PELOTA:
            if abs(self.pelota_y - mitad) <= BOCA and self.pelota_x <= 0:
                self._gol("D")
            else:
                self.pelota_x = RADIO_PELOTA
                self.vx = abs(self.vx)
        elif self.pelota_x > ANCHO - RADIO_PELOTA:
            if abs(self.pelota_y - mitad) <= BOCA and self.pelota_x >= ANCHO:
                self._gol("I")
            else:
                self.pelota_x = ANCHO - RADIO_PELOTA
                self.vx = -abs(self.vx)

    def _gol(self, equipo):
        if equipo == "I":
            self.goles_i += 1
            llevados = self.goles_i
        else:
            self.goles_d += 1
            llevados = self.goles_d
        self.ultimo_gol = equipo
        self.autor_gol = self.ultimo_toque
        self._saque()
        quien = self.autor_gol or "-"
        if llevados >= GOLES:
            self.en_juego = False
            log(f"FIN {equipo} {quien} {self.goles_i}-{self.goles_d}")
        else:
            self.pausa_hasta = time.monotonic() + PAUSA
            log(f"GOL {equipo} {quien} {self.goles_i}-{self.goles_d}")

    def _saque(self):
        self.pelota_x = ANCHO / 2
        self.pelota_y = ALTO / 2
        self.vx = 0.0
        self.vy = 0.0
        for jugador in self.jugadores.values():
            jugador.x = jugador.casa_x
            jugador.y = jugador.casa_y


mundo = Mundo()


def enviar(conexion, linea):
    datos = (linea + "\n").encode("utf-8")
    with envios:
        conexion.sendall(datos)


def publicar(extra=None):
    with candado:
        linea = mundo.linea()
        destinos = list(clientes.keys())
        gol = mundo.ultimo_gol
    for conexion in destinos:
        try:
            lineas = [linea]
            if extra:
                lineas.insert(0, extra)
            datos = "".join(t + "\n" for t in lineas).encode("utf-8")
            with envios:
                conexion.sendall(datos)
        except OSError:
            pass
    return gol


def procesar_linea(conexion, direccion, nombre_actual, linea):
    partes = linea.strip().split()
    if not partes:
        return nombre_actual
    orden = partes[0].upper()
    sitio = f"{direccion[0]}:{direccion[1]}"

    if orden == "UNIRSE":
        if len(partes) != 2 or not nombre_valido(partes[1]):
            enviar(conexion, "ERROR el nombre es una sola palabra, sin espacios")
            return nombre_actual
        nombre = partes[1]
        if nombre_actual and nombre_actual != nombre:
            enviar(conexion, "ERROR ya estás unido")
            return nombre_actual
        with candado:
            otros = [n for c, n in clientes.items() if n == nombre and c is not conexion]
            if otros:
                enviar(conexion, "ERROR nombre ocupado")
                log(f"TCP {sitio} UNIRSE {nombre} → nombre ocupado")
                return nombre_actual
            clientes[conexion] = nombre
            equipo = mundo.entrar(nombre)
        if equipo is None:
            log(f"TCP {sitio} hilo {threading.get_ident()} UNIRSE {nombre} → completo")
            enviar(conexion, "ESPECTADOR")
            publicar()
            return nombre
        lado = "izquierda" if equipo == "I" else "derecha"
        log(f"TCP {sitio} hilo {threading.get_ident()} UNIRSE {nombre} → {lado}")
        enviar(conexion, f"ASIGNADO {equipo}")
        publicar()
        return nombre

    if not nombre_actual:
        enviar(conexion, "ERROR primero UNIRSE")
        return nombre_actual

    if orden == "REVANCHA":
        with candado:
            hecho = mundo.revancha()
        if hecho:
            log(f"REVANCHA pedida por {nombre_actual}")
            publicar("REVANCHA")
        return nombre_actual

    if orden == "DORMIR":
        ident = threading.get_ident()
        if UN_SOLO_HILO:
            aviso = "modo un hilo: el partido espera"
        else:
            aviso = "el resto sigue"
        log(f"TCP hilo {ident} DORMIR {nombre_actual} (5 s) — {aviso}")
        time.sleep(5)
        try:
            enviar(conexion, "DESPIERTO")
        except OSError:
            pass
        log(f"TCP hilo {ident} {nombre_actual} despierto")
        return nombre_actual

    enviar(conexion, "ERROR orden desconocida")
    return nombre_actual


def atender(conexion, direccion):
    nombre = None
    buffer = ""
    try:
        while True:
            datos = conexion.recv(1024)
            if not datos:
                break
            buffer += datos.decode("utf-8", errors="replace")
            while "\n" in buffer:
                linea, buffer = buffer.split("\n", 1)
                if linea.strip().upper() == "SALIR":
                    return
                if UN_SOLO_HILO:
                    with turno:
                        nombre = procesar_linea(conexion, direccion, nombre, linea)
                else:
                    nombre = procesar_linea(conexion, direccion, nombre, linea)
    except (ConnectionError, OSError):
        pass
    finally:
        with candado:
            nombre = clientes.pop(conexion, None)
            if nombre:
                mundo.salir(nombre)
        try:
            conexion.close()
        except OSError:
            pass
        log(f"TCP {direccion[0]}:{direccion[1]} desconectado ({nombre or 'sin nombre'})")
        if nombre:
            publicar()


def procesar_udp(datos):
    partes = datos.decode("utf-8", errors="replace").split()
    if len(partes) != 3:
        return
    nombre, ix, iy = partes
    if ix not in ("-1", "0", "1") or iy not in ("-1", "0", "1"):
        return
    with candado:
        mundo.mando(nombre, int(ix), int(iy))


def bucle_udp(udp):
    while True:
        try:
            datos, _direccion = udp.recvfrom(256)
        except OSError:
            break
        if UN_SOLO_HILO:
            with turno:
                procesar_udp(datos)
        else:
            procesar_udp(datos)


def bucle_partido():
    ultimo = time.perf_counter()
    marcador = (0, 0, True)
    while True:
        ahora = time.perf_counter()
        dt = min(0.05, ahora - ultimo)
        ultimo = ahora
        if UN_SOLO_HILO:
            with turno:
                with candado:
                    mundo.paso(dt)
                    linea = mundo.linea()
                    destinos = list(clientes.keys())
                    ahora_marcador = (mundo.goles_i, mundo.goles_d, mundo.en_juego)
                    autor = mundo.autor_gol or "-"
        else:
            with candado:
                mundo.paso(dt)
                linea = mundo.linea()
                destinos = list(clientes.keys())
                ahora_marcador = (mundo.goles_i, mundo.goles_d, mundo.en_juego)
                autor = mundo.autor_gol or "-"
        aviso = None
        if ahora_marcador != marcador:
            if ahora_marcador[0] > marcador[0]:
                aviso = ("FIN" if not ahora_marcador[2] else "GOL") + f" I {autor}"
            elif ahora_marcador[1] > marcador[1]:
                aviso = ("FIN" if not ahora_marcador[2] else "GOL") + f" D {autor}"
            marcador = ahora_marcador
        for conexion in destinos:
            try:
                texto = linea if not aviso else aviso + "\n" + linea
                with envios:
                    conexion.sendall((texto + "\n").encode("utf-8"))
            except OSError:
                pass
        time.sleep(max(0.0, TICK - (time.perf_counter() - ahora)))


def main():
    global UN_SOLO_HILO
    parser = argparse.ArgumentParser(description="Servidor de fútbol")
    parser.add_argument(
        "--un-hilo",
        action="store_true",
        help="Todos comparten un candado. Dormir congela el partido.",
    )
    args = parser.parse_args()
    UN_SOLO_HILO = args.un_hilo

    tcp = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    tcp.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    tcp.bind((IP, PUERTO_TCP))
    tcp.listen()

    udp = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    udp.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    udp.bind((IP, PUERTO_UDP))

    threading.Thread(target=bucle_udp, args=(udp,), daemon=True).start()
    threading.Thread(target=bucle_partido, daemon=True).start()

    modo = "un solo hilo de atención" if UN_SOLO_HILO else "un hilo por jugador"
    log(f"Partido escuchando TCP {IP}:{PUERTO_TCP}  UDP {IP}:{PUERTO_UDP}")
    log(f"A {GOLES} goles.  {modo}")
    log("Abre cliente.py en otra terminal. Máximo 4 por equipo.")

    while True:
        conexion, direccion = tcp.accept()
        conexion.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
        log(f"TCP accept {direccion[0]}:{direccion[1]}")
        threading.Thread(target=atender, args=(conexion, direccion), daemon=True).start()


if __name__ == "__main__":
    main()
