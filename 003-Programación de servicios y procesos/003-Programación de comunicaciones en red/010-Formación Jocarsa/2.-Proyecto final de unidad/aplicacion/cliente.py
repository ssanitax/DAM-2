#!/usr/bin/env python3
"""Fútbol — cliente.

TCP 5000: entras, te asignan lado y recibes el campo entero.
UDP 5001: hacia dónde te mueves, unas 20 veces por segundo.

La ventana solo pinta. El servidor mueve la pelota y suma los goles.
"""

import queue
import socket
import threading
import time

try:
    import tkinter as tk
except ImportError:
    print("Hace falta tkinter (en Debian/Ubuntu: sudo apt install python3-tk).")
    raise SystemExit(1)

IP = "127.0.0.1"
PUERTO_TCP = 5000
PUERTO_UDP = 5001

ANCHO = 880
ALTO = 500
OX = 64
OY = 18
RADIO = 16
RADIO_PELOTA = 9
BOCA = 90

CESPED = "#2f7a45"
CESPED_B = "#297244"
LINEA = "#f4f7f2"
IZQUIERDA = "#3d7eff"
DERECHA = "#e23b3b"
PELOTA = "#f7f4ef"
FONDO = "#16351f"
TINTA = "#f4f7f2"
CABEZA = "#102418"


def nombre_valido(nombre):
    if not 1 <= len(nombre) <= 16 or ":" in nombre:
        return False
    return all(c.isalnum() or c in "_-" for c in nombre)


def dibujar_campo(c, estado, yo, cartel=None):
    c.delete("all")
    ancho = ANCHO + OX * 2
    alto = ALTO + OY * 2
    c.create_rectangle(0, 0, ancho, alto, fill=FONDO, outline="")

    for i in range(0, ANCHO, 80):
        color = CESPED if (i // 80) % 2 == 0 else CESPED_B
        c.create_rectangle(OX + i, OY, OX + min(i + 80, ANCHO), OY + ALTO, fill=color, outline="")

    mitad_y = OY + ALTO / 2
    boca_1 = mitad_y - BOCA
    boca_2 = mitad_y + BOCA
    # La portería es el hueco del fondo, con red. Ahí hay que meter la pelota.
    for x1, x2 in ((6, OX), (OX + ANCHO, ancho - 6)):
        c.create_rectangle(x1, boca_1, x2, boca_2, fill="#f4f7f2", outline=LINEA, width=3)
        for y in range(int(boca_1) + 8, int(boca_2), 12):
            c.create_line(x1 + 3, y, x2 - 3, y, fill="#16351f")
        for x in range(int(x1) + 10, int(x2), 12):
            c.create_line(x, boca_1 + 3, x, boca_2 - 3, fill="#16351f")

    c.create_line(OX, OY, OX + ANCHO, OY, fill=LINEA, width=2)
    c.create_line(OX, OY + ALTO, OX + ANCHO, OY + ALTO, fill=LINEA, width=2)
    c.create_line(OX, OY, OX, boca_1, fill=LINEA, width=2)
    c.create_line(OX, boca_2, OY, OY + ALTO, fill=LINEA, width=2)
    c.create_line(OX + ANCHO, OY, OX + ANCHO, boca_1, fill=LINEA, width=2)
    c.create_line(OX + ANCHO, boca_2, OX + ANCHO, OY + ALTO, fill=LINEA, width=2)
    c.create_line(OX + ANCHO / 2, OY, OX + ANCHO / 2, OY + ALTO, fill=LINEA, width=2)
    c.create_oval(OX + ANCHO / 2 - 60, mitad_y - 60, OX + ANCHO / 2 + 60, mitad_y + 60, outline=LINEA, width=2)
    c.create_oval(OX + ANCHO / 2 - 4, mitad_y - 4, OX + ANCHO / 2 + 4, mitad_y + 4, fill=LINEA, outline="")

    for jugador in estado["jugadores"]:
        color = IZQUIERDA if jugador["equipo"] == "I" else DERECHA
        x = OX + jugador["x"]
        y = OY + jugador["y"]
        ancho_aro = 4 if jugador["nombre"] == yo else 2
        c.create_oval(x - RADIO, y - RADIO, x + RADIO, y + RADIO, fill=color, outline="white", width=ancho_aro)
        if jugador["nombre"] == yo:
            c.create_text(x, y + RADIO + 12, text="tú", fill="#ffe08a", font=("DejaVu Sans", 9, "bold"))
        else:
            c.create_text(x, y + RADIO + 12, text=jugador["nombre"], fill=TINTA, font=("DejaVu Sans", 9))

    bx = OX + estado["pelota"][0]
    by = OY + estado["pelota"][1]
    c.create_oval(bx - RADIO_PELOTA, by - RADIO_PELOTA, bx + RADIO_PELOTA, by + RADIO_PELOTA, fill=PELOTA, outline="#222")

    if cartel:
        c.create_rectangle(OX + 220, OY + ALTO / 2 - 36, OX + ANCHO - 220, OY + ALTO / 2 + 36, fill="#102418", outline=LINEA, width=2)
        c.create_text(OX + ANCHO / 2, OY + ALTO / 2 - 10, text="GOL", fill="#ffe08a", font=("DejaVu Sans", 28, "bold"))
        if cartel.strip():
            c.create_text(OX + ANCHO / 2, OY + ALTO / 2 + 18, text=cartel, fill=TINTA, font=("DejaVu Sans", 14))
    elif not estado["en_juego"] and estado["goles_i"] + estado["goles_d"] > 0:
        if estado["goles_i"] > estado["goles_d"]:
            texto = "Ganan los azules"
        else:
            texto = "Ganan los rojos"
        c.create_rectangle(OX + 180, OY + ALTO / 2 - 28, OX + ANCHO - 180, OY + ALTO / 2 + 28, fill="#102418", outline=LINEA)
        c.create_text(OX + ANCHO / 2, OY + ALTO / 2, text=texto, fill=TINTA, font=("DejaVu Sans", 16, "bold"))


class Partido:
    def __init__(self, nombre_inicial="", posicion=None, escala=1):
        self.ventana = tk.Tk()
        self.ventana.title("fútbol")
        self.ventana.configure(bg=CABEZA)
        self.ventana.resizable(False, False)

        self.cola = queue.Queue()
        self.envio = threading.Lock()
        self.tcp = None
        self.udp = None
        self.nombre = ""
        self.equipo = None
        self.espectador = False
        self.escala = escala if escala > 0 else 1
        self.teclas = set()
        self._suelta = {}
        self.estado = {
            "goles_i": 0,
            "goles_d": 0,
            "en_juego": True,
            "pelota": (ANCHO / 2, ALTO / 2),
            "jugadores": [],
        }
        self.cartel = None
        self.cartel_hasta = 0.0

        self._construir(nombre_inicial)
        if posicion:
            self.ventana.geometry(f"+{posicion[0]}+{posicion[1]}")
        self.ventana.protocol("WM_DELETE_WINDOW", self.cerrar)
        self.ventana.bind_all("<KeyPress>", self._pulsar)
        self.ventana.bind_all("<KeyRelease>", self._soltar)
        self.ventana.after(40, self.bombear)
        self.ventana.after(50, self.latido)
        self._pintar()
        if nombre_inicial:
            self.ventana.after(200, self.conectar)

    def _construir(self, nombre_inicial):
        cabecera = tk.Frame(self.ventana, bg=CABEZA)
        cabecera.pack(fill="x")
        tk.Label(
            cabecera, text="fútbol", bg=CABEZA, fg=TINTA,
            font=("DejaVu Sans", 16), padx=14, pady=8,
        ).pack(side="left")
        self.marca_rojos = tk.Label(
            cabecera, text="Rojos", bg=CABEZA, fg=DERECHA,
            font=("DejaVu Sans", 14, "bold"),
        )
        self.marca_rojos.pack(side="right", padx=(0, 14))
        self.marca_numeros = tk.Label(
            cabecera, text="0  –  0", bg=CABEZA, fg=TINTA,
            font=("DejaVu Sans", 18, "bold"),
        )
        self.marca_numeros.pack(side="right")
        self.marca_azules = tk.Label(
            cabecera, text="Azules", bg=CABEZA, fg=IZQUIERDA,
            font=("DejaVu Sans", 14, "bold"), padx=8,
        )
        self.marca_azules.pack(side="right")

        self.lienzo = tk.Canvas(
            self.ventana,
            width=int((ANCHO + OX * 2) * self.escala),
            height=int((ALTO + OY * 2) * self.escala),
            highlightthickness=0, bg=FONDO,
        )
        self.lienzo.pack()

        barra = tk.Frame(self.ventana, bg="#0c1c12")
        barra.pack(fill="x")
        self.entrada = tk.Entry(barra, font=("DejaVu Sans", 12), width=14, bg="#f4f7f2", fg="#102418", relief="flat")
        self.entrada.pack(side="left", padx=10, pady=8, ipady=3)
        self.entrada.insert(0, nombre_inicial)
        self.entrada.bind("<Return>", lambda _e: self.conectar())
        self.boton = tk.Button(
            barra, text="Entrar", command=self.conectar,
            bg=TINTA, fg=CABEZA, relief="flat", padx=10,
        )
        self.boton.pack(side="left")
        self.estado_txt = tk.Label(
            barra, text="Flechas o WASD. Empuja la pelota.",
            bg="#0c1c12", fg=TINTA, font=("DejaVu Sans", 10),
            wraplength=220, justify="left",
        )
        self.estado_txt.pack(side="left", padx=12)
        self.boton_otro = tk.Button(
            barra, text="Otro partido", command=self.revancha, state="disabled",
            bg="#1d4d30", fg=TINTA, relief="flat",
        )
        self.boton_otro.pack(side="right", padx=10, pady=8)
        self.boton_dormir = tk.Button(
            barra, text="Dormir 5 s", command=self.dormir, state="disabled",
            bg="#1d4d30", fg=TINTA, relief="flat",
        )
        self.boton_dormir.pack(side="right", padx=(0, 4), pady=8)

    def decir(self, texto):
        self.estado_txt.configure(text=texto)

    def conectar(self):
        if self.tcp is not None:
            return
        nombre = self.entrada.get().strip()
        if not nombre_valido(nombre):
            self.decir("El nombre es una sola palabra, de hasta 16 letras.")
            return
        try:
            tcp = socket.create_connection((IP, PUERTO_TCP), timeout=5)
            tcp.settimeout(None)
            tcp.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
            udp = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        except OSError as error:
            self.decir(f"No hay partido en {IP}:{PUERTO_TCP}. {error}")
            return
        self.tcp = tcp
        self.udp = udp
        self.nombre = nombre
        self.entrada.configure(state="disabled")
        self.boton.configure(state="disabled")
        self.boton_dormir.configure(state="normal")
        self.lienzo.focus_set()
        threading.Thread(target=self.leer, daemon=True).start()
        self.mandar(f"UNIRSE {nombre}")
        self.decir(f"{nombre} conectado. Esperando lado…")

    def leer(self):
        buffer = ""
        try:
            while True:
                datos = self.tcp.recv(4096)
                if not datos:
                    self.cola.put(("OFF", "El servidor ha cerrado la conexión"))
                    break
                buffer += datos.decode("utf-8", errors="replace")
                while "\n" in buffer:
                    linea, buffer = buffer.split("\n", 1)
                    if linea.strip():
                        self.cola.put(("LINEA", linea.strip()))
        except OSError as error:
            self.cola.put(("OFF", f"Conexión cerrada ({error})"))

    def bombear(self):
        estado = None
        while True:
            try:
                tipo, texto = self.cola.get_nowait()
            except queue.Empty:
                break
            if tipo == "OFF":
                self.decir(texto)
            elif texto.startswith("ESTADO "):
                estado = texto
            else:
                self._aviso(texto)
        if estado:
            self._aplicar_estado(estado)
            self._pintar()
        self.ventana.after(30, self.bombear)

    def _aviso(self, linea):
        if linea == "ESPECTADOR":
            self.espectador = True
            self.equipo = None
            self.decir("El partido está completo: 4 contra 4. Puedes verlo, sin círculo.")
        elif linea.startswith("ASIGNADO"):
            self.espectador = False
            self.equipo = linea.split()[1]
            lado = "la izquierda (marca a la derecha)" if self.equipo == "I" else "la derecha (marca a la izquierda)"
            self.decir(f"Juegas en {lado}. Empuja la pelota con tu círculo.")
        elif linea.startswith("GOL") or linea.startswith("FIN"):
            partes = linea.split()
            equipo = partes[1] if len(partes) > 1 else ""
            nombre = partes[2] if len(partes) > 2 and partes[2] != "-" else ""
            self.cartel = f"de {nombre}" if nombre else " "
            self.cartel_hasta = time.monotonic() + 1.2
            if linea.startswith("GOL"):
                self.decir(f"Gol de {nombre}." if nombre else "Gol.")
            else:
                lado = "azules" if equipo == "I" else "rojos"
                self.decir(f"Fin del partido. Ganan los {lado}.")
                self.boton_otro.configure(state="normal")
        elif linea == "REVANCHA":
            self.cartel = None
            self.cartel_hasta = 0.0
            self.boton_otro.configure(state="disabled")
            self.decir("Nuevo partido. A 3 goles.")
        elif linea == "DESPIERTO":
            self.boton_dormir.configure(state="normal")
            self.decir("El servidor ya te atiende otra vez.")
        elif linea.startswith("ERROR"):
            self.decir(linea)

    def _aplicar_estado(self, linea):
        partes = linea.split()
        if len(partes) < 6:
            return
        self.estado["goles_i"] = int(partes[1])
        self.estado["goles_d"] = int(partes[2])
        self.estado["en_juego"] = partes[3] == "1"
        self.estado["pelota"] = (float(partes[4]), float(partes[5]))
        jugadores = []
        resto = partes[6:]
        for i in range(0, len(resto) - 3, 4):
            jugadores.append({
                "nombre": resto[i],
                "x": float(resto[i + 1]),
                "y": float(resto[i + 2]),
                "equipo": resto[i + 3],
            })
        self.estado["jugadores"] = jugadores
        self.marca_numeros.configure(text=f"{self.estado['goles_i']}  –  {self.estado['goles_d']}")
        if not self.estado["en_juego"] and self.estado["goles_i"] + self.estado["goles_d"] > 0:
            self.boton_otro.configure(state="normal")

    def _pintar(self):
        cartel = None
        if time.monotonic() < self.cartel_hasta:
            cartel = self.cartel or ""
        dibujar_campo(self.lienzo, self.estado, self.nombre, cartel)
        if self.escala != 1:
            self.lienzo.scale("all", 0, 0, self.escala, self.escala)

    def direccion(self):
        ix = int("Right" in self.teclas or "d" in self.teclas or "D" in self.teclas)
        ix -= int("Left" in self.teclas or "a" in self.teclas or "A" in self.teclas)
        iy = int("Down" in self.teclas or "s" in self.teclas or "S" in self.teclas)
        iy -= int("Up" in self.teclas or "w" in self.teclas or "W" in self.teclas)
        return max(-1, min(1, ix)), max(-1, min(1, iy))

    def _pulsar(self, evento):
        self._suelta[evento.keysym] = None
        self.teclas.add(evento.keysym)
        self._enviar_mando()

    def _soltar(self, evento):
        # La repetición de tecla suelta y vuelve a pulsar enseguida.
        # Si se quita del tirón, el jugador se para a cada repetición.
        marca = time.monotonic()
        self._suelta[evento.keysym] = marca

        def confirmar(tecla=evento.keysym, marca=marca):
            if self._suelta.get(tecla) == marca:
                self.teclas.discard(tecla)

        self.ventana.after(40, confirmar)

    def latido(self):
        self._enviar_mando()
        self.ventana.after(50, self.latido)

    def _enviar_mando(self):
        if self.udp is None or not self.nombre or self.espectador:
            return
        ix, iy = self.direccion()
        self.udp.sendto(f"{self.nombre} {ix} {iy}".encode("utf-8"), (IP, PUERTO_UDP))

    def revancha(self):
        if self.tcp is not None:
            self.mandar("REVANCHA")

    def dormir(self):
        if self.tcp is None:
            return
        self.boton_dormir.configure(state="disabled")
        self.mandar("DORMIR")
        self.decir("Tu hilo en el servidor duerme 5 s. Los demás pueden seguir.")

    def mandar(self, linea):
        with self.envio:
            self.tcp.sendall((linea + "\n").encode("utf-8"))

    def cerrar(self):
        try:
            if self.tcp is not None:
                self.mandar("SALIR")
                self.tcp.close()
        except OSError:
            pass
        self.ventana.destroy()

    def run(self):
        self.ventana.mainloop()


def main():
    import sys
    nombre = sys.argv[1] if len(sys.argv) > 1 else ""
    posicion = None
    escala = 1
    if len(sys.argv) >= 4:
        posicion = (int(sys.argv[2]), int(sys.argv[3]))
    if len(sys.argv) >= 5:
        escala = float(sys.argv[4])
    Partido(nombre, posicion, escala).run()


if __name__ == "__main__":
    main()
