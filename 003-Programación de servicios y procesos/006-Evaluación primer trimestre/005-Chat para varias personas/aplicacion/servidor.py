#!/usr/bin/env python3
"""Chat en el que caben varias personas a la vez.

Parte del servidor de clase, que solo aceptaba a un cliente y contestaba
por la terminal. Aquí cada conexión tiene su hilo. Si alguien manda más
de 10 mensajes en un minuto, o más de 200 caracteres, se le corta.
"""

import socket
import threading
import time
from collections import deque

IP = "127.0.0.1"
PUERTO = 5200
MAX_CARACTERES = 200
MAX_MENSAJES = 10
VENTANA = 60
BLOQUEO = 60

clientes = {}
candado = threading.Lock()


def linea(conexion, texto):
    conexion.sendall((texto + "\n").encode("utf-8"))


def nombre_valido(nombre):
    return (
        1 <= len(nombre) <= 16
        and " " not in nombre
        and all(c.isalnum() or c in "_-" for c in nombre)
    )


def difundir(texto, menos=None):
    with candado:
        destinos = [c for c in clientes if c is not menos]
    for conexion in destinos:
        try:
            linea(conexion, texto)
        except OSError:
            pass


def gente():
    with candado:
        return len(clientes)


def atender(conexion, direccion):
    nombre = None
    historial = deque()
    bloqueado_hasta = 0.0
    buffer = ""
    try:
        while True:
            datos = conexion.recv(4096)
            if not datos:
                break
            buffer += datos.decode("utf-8", errors="replace")
            while "\n" in buffer:
                cruda, buffer = buffer.split("\n", 1)
                orden = cruda.strip()
                if not orden:
                    continue
                if nombre is None:
                    partes = orden.split(" ", 1)
                    if len(partes) != 2 or partes[0].upper() != "ENTRAR" or not nombre_valido(partes[1]):
                        linea(conexion, "ERROR el nombre es una sola palabra, de hasta 16 letras")
                        continue
                    propuesto = partes[1]
                    with candado:
                        if propuesto in clientes.values():
                            linea(conexion, "ERROR ese nombre ya está dentro")
                            continue
                        clientes[conexion] = propuesto
                    nombre = propuesto
                    linea(conexion, "OK")
                    difundir(f"AVISO {nombre} entra")
                    difundir(f"GENTE {gente()}")
                    print(f"{nombre} entra desde {direccion[0]}:{direccion[1]}", flush=True)
                    continue

                if orden.upper() == "SALIR":
                    return

                partes = orden.split(" ", 1)
                if len(partes) != 2 or partes[0].upper() != "MENSAJE":
                    linea(conexion, "ERROR no entiendo")
                    continue
                texto = partes[1].strip()
                ahora = time.monotonic()
                if ahora < bloqueado_hasta:
                    restantes = int(bloqueado_hasta - ahora) + 1
                    linea(conexion, f"BLOQUEO {restantes}")
                    continue
                if not texto:
                    continue
                if len(texto) > MAX_CARACTERES:
                    linea(conexion, f"ERROR máximo {MAX_CARACTERES} caracteres")
                    continue
                while historial and ahora - historial[0] >= VENTANA:
                    historial.popleft()
                if len(historial) >= MAX_MENSAJES:
                    bloqueado_hasta = ahora + BLOQUEO
                    historial.clear()
                    linea(conexion, f"BLOQUEO {BLOQUEO}")
                    print(f"{nombre} bloqueado {BLOQUEO} s", flush=True)
                    continue
                historial.append(ahora)
                difundir(f"DICHO {nombre} {texto}")
    except (ConnectionError, OSError, UnicodeError):
        pass
    finally:
        with candado:
            clientes.pop(conexion, None)
        try:
            conexion.close()
        except OSError:
            pass
        if nombre:
            print(f"{nombre} sale", flush=True)
            difundir(f"AVISO {nombre} sale")
            difundir(f"GENTE {gente()}")


def main():
    servidor = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    servidor.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    servidor.bind((IP, PUERTO))
    servidor.listen()
    print(f"Chat en {IP}:{PUERTO}", flush=True)
    print("Varias personas. 10 mensajes por minuto, 200 caracteres.", flush=True)
    while True:
        conexion, direccion = servidor.accept()
        threading.Thread(target=atender, args=(conexion, direccion), daemon=True).start()


if __name__ == "__main__":
    main()
