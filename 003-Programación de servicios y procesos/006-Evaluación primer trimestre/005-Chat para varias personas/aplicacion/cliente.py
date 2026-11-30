#!/usr/bin/env python3
"""Ventana del chat. El servidor es quien reparte los mensajes."""

import queue
import socket
import sys
import threading
import time
import tkinter as tk
from tkinter import font as tkfont

IP = "127.0.0.1"
PUERTO = 5200
MAX_CARACTERES = 200

TINTA = "#f4efe6"
FONDO = "#161311"
BARRA = "#221e1a"
BURBUJA_MIA = "#c4622d"
BURBUJA_SUYA = "#2c2722"
NOMBRE = "#e2b07a"
SUAVE = "#a3988c"
AVISO = "#8d8478"
PELIGRO = "#e07a5f"
CAMPO = "#2a2420"


class Chat:
    def __init__(self, nombre_inicial=""):
        self.nombre = ""
        self.tcp = None
        self.cola = queue.Queue()
        self.bloqueo_hasta = 0.0
        self._cortar_silencio = False
        self.ventana = tk.Tk()
        self.ventana.title("Chat")
        self.ventana.configure(bg=FONDO)
        self.ventana.geometry("460x680")
        self.ventana.minsize(380, 520)
        self._fuentes()
        self._construir(nombre_inicial)
        self.ventana.after(40, self._bombear)
        self.ventana.protocol("WM_DELETE_WINDOW", self._cerrar)
        if nombre_inicial:
            self.ventana.after(200, self._entrar)

    def _fuentes(self):
        self.f_titulo = tkfont.Font(family="DejaVu Sans", size=18, weight="bold")
        self.f_suave = tkfont.Font(family="DejaVu Sans", size=9)
        self.f_nombre = tkfont.Font(family="DejaVu Sans", size=8, weight="bold")
        self.f_texto = tkfont.Font(family="DejaVu Sans", size=11)
        self.f_boton = tkfont.Font(family="DejaVu Sans", size=10, weight="bold")

    def _construir(self, nombre_inicial):
        cabeza = tk.Frame(self.ventana, bg=BARRA, padx=18, pady=14)
        cabeza.pack(fill="x")
        tk.Label(cabeza, text="Chat", bg=BARRA, fg=TINTA, font=self.f_titulo).pack(anchor="w")
        self.estado = tk.Label(
            cabeza,
            text="Aún no estás dentro",
            bg=BARRA,
            fg=SUAVE,
            font=self.f_suave,
        )
        self.estado.pack(anchor="w", pady=(2, 0))

        cuerpo = tk.Frame(self.ventana, bg=FONDO)
        cuerpo.pack(fill="both", expand=True, padx=12, pady=(10, 0))
        self.lienzo = tk.Canvas(cuerpo, bg=FONDO, highlightthickness=0, bd=0)
        barra = tk.Scrollbar(cuerpo, command=self.lienzo.yview, width=8)
        self.lienzo.configure(yscrollcommand=barra.set)
        barra.pack(side="right", fill="y")
        self.lienzo.pack(side="left", fill="both", expand=True)
        self.mensajes = tk.Frame(self.lienzo, bg=FONDO)
        self.hueco = self.lienzo.create_window((0, 0), window=self.mensajes, anchor="nw")
        self.mensajes.bind("<Configure>", self._al_crecer)
        self.lienzo.bind("<Configure>", self._al_ancho)
        self.lienzo.bind_all("<MouseWheel>", self._rueda)
        self.lienzo.bind_all("<Button-4>", lambda e: self.lienzo.yview_scroll(-1, "units"))
        self.lienzo.bind_all("<Button-5>", lambda e: self.lienzo.yview_scroll(1, "units"))

        pie = tk.Frame(self.ventana, bg=FONDO, padx=12, pady=12)
        pie.pack(fill="x")
        self.aviso = tk.Label(pie, text="", bg=FONDO, fg=PELIGRO, font=self.f_suave)
        self.aviso.pack(anchor="w")

        fila_nombre = tk.Frame(pie, bg=FONDO)
        fila_nombre.pack(fill="x", pady=(0, 8))
        self.entrada_nombre = tk.Entry(
            fila_nombre,
            bg=CAMPO,
            fg=TINTA,
            insertbackground=TINTA,
            disabledbackground=CAMPO,
            disabledforeground=TINTA,
            relief="flat",
            font=self.f_texto,
        )
        self.entrada_nombre.pack(side="left", fill="x", expand=True, ipady=6, padx=(0, 8))
        self.entrada_nombre.insert(0, nombre_inicial)
        self.boton_entrar = tk.Button(
            fila_nombre,
            text="Entrar",
            command=self._entrar,
            bg=BURBUJA_MIA,
            fg="white",
            activebackground="#a84e22",
            activeforeground="white",
            relief="flat",
            font=self.f_boton,
            padx=14,
            pady=4,
        )
        self.boton_entrar.pack(side="right")

        fila = tk.Frame(pie, bg=FONDO)
        fila.pack(fill="x")
        self.entrada = tk.Entry(
            fila,
            bg=CAMPO,
            fg=TINTA,
            insertbackground=TINTA,
            disabledbackground=CAMPO,
            disabledforeground=SUAVE,
            relief="flat",
            font=self.f_texto,
            state="disabled",
        )
        self.entrada.pack(side="left", fill="x", expand=True, ipady=8, padx=(0, 8))
        self.entrada.bind("<Return>", lambda e: self._enviar())
        self.entrada.bind("<KeyRelease>", lambda e: self._contar())
        self.boton = tk.Button(
            fila,
            text="Enviar",
            command=self._enviar,
            bg=BURBUJA_MIA,
            fg="white",
            activebackground="#a84e22",
            activeforeground="white",
            relief="flat",
            font=self.f_boton,
            padx=14,
            pady=6,
            state="disabled",
        )
        self.boton.pack(side="right")
        self.cuenta = tk.Label(pie, text=f"0 / {MAX_CARACTERES}", bg=FONDO, fg=SUAVE, font=self.f_suave)
        self.cuenta.pack(anchor="e", pady=(4, 0))

    def _al_crecer(self, _evento):
        self.lienzo.configure(scrollregion=self.lienzo.bbox("all"))
        self.lienzo.yview_moveto(1)

    def _al_ancho(self, evento):
        self.lienzo.itemconfigure(self.hueco, width=evento.width)

    def _rueda(self, evento):
        self.lienzo.yview_scroll(int(-evento.delta / 120), "units")

    def _burbuja(self, quien, texto, mia):
        fila = tk.Frame(self.mensajes, bg=FONDO)
        fila.pack(fill="x", pady=3, padx=4)
        ancho = max(180, self.lienzo.winfo_width() - 80)
        caja = tk.Frame(fila, bg=BURBUJA_MIA if mia else BURBUJA_SUYA, padx=12, pady=8)
        caja.pack(side="right" if mia else "left", anchor="e" if mia else "w")
        if not mia:
            tk.Label(caja, text=quien, bg=caja["bg"], fg=NOMBRE, font=self.f_nombre).pack(anchor="w")
        tk.Label(
            caja,
            text=texto,
            bg=caja["bg"],
            fg="white" if mia else TINTA,
            font=self.f_texto,
            wraplength=ancho,
            justify="left",
        ).pack(anchor="w")

    def _nota(self, texto):
        tk.Label(self.mensajes, text=texto, bg=FONDO, fg=AVISO, font=self.f_suave).pack(pady=6)

    def _entrar(self):
        if self.tcp is not None:
            return
        nombre = self.entrada_nombre.get().strip()
        if not nombre:
            self.aviso.configure(text="Escribe un nombre.")
            return
        try:
            tcp = socket.create_connection((IP, PUERTO), timeout=5)
        except OSError:
            self.aviso.configure(text="No hay servidor. Arranca servidor.py antes.")
            return
        self.tcp = tcp
        self.nombre = nombre
        self._mandar(f"ENTRAR {nombre}")
        self.entrada_nombre.configure(state="disabled")
        self.boton_entrar.configure(state="disabled")
        self.entrada.configure(state="normal")
        self.boton.configure(state="normal")
        self.aviso.configure(text="")
        self.ventana.title(f"Chat · {nombre}")
        threading.Thread(target=self._leer, daemon=True).start()

    def _leer(self):
        buffer = ""
        try:
            while True:
                datos = self.tcp.recv(4096)
                if not datos:
                    break
                buffer += datos.decode("utf-8", errors="replace")
                while "\n" in buffer:
                    linea, buffer = buffer.split("\n", 1)
                    self.cola.put(linea.strip())
        except OSError:
            pass
        self.cola.put("OFF")

    def _mandar(self, texto):
        try:
            self.tcp.sendall((texto + "\n").encode("utf-8"))
        except OSError:
            self.aviso.configure(text="Se cortó la conexión.")

    def _enviar(self):
        if self.tcp is None or self.entrada["state"] == "disabled":
            return
        if time.monotonic() < self.bloqueo_hasta:
            return
        texto = self.entrada.get().strip()
        if not texto:
            return
        if len(texto) > MAX_CARACTERES:
            self.aviso.configure(text=f"Máximo {MAX_CARACTERES} caracteres.")
            return
        self._mandar(f"MENSAJE {texto}")
        self.entrada.delete(0, "end")
        self._contar()

    def _contar(self):
        n = len(self.entrada.get())
        self.cuenta.configure(text=f"{n} / {MAX_CARACTERES}", fg=PELIGRO if n > MAX_CARACTERES else SUAVE)

    def _bombear(self):
        while True:
            try:
                linea = self.cola.get_nowait()
            except queue.Empty:
                break
            self._aplicar(linea)
        if self.bloqueo_hasta and time.monotonic() >= self.bloqueo_hasta:
            self.bloqueo_hasta = 0.0
            self.aviso.configure(text="")
            if self.tcp is not None:
                self.entrada.configure(state="normal")
                self.boton.configure(state="normal")
        elif self.bloqueo_hasta:
            quedan = int(self.bloqueo_hasta - time.monotonic()) + 1
            self.aviso.configure(text=f"Demasiados mensajes. Espera {quedan} s.")
        self.ventana.after(40, self._bombear)

    def _aplicar(self, linea):
        if linea == "OFF":
            if self._cortar_silencio:
                self._cortar_silencio = False
                return
            self.aviso.configure(text="Se cortó la conexión.")
            self.entrada.configure(state="disabled")
            self.boton.configure(state="disabled")
            self.tcp = None
            self.entrada_nombre.configure(state="normal")
            self.boton_entrar.configure(state="normal")
            return
        if linea == "OK":
            self.estado.configure(text="Dentro de la conversación")
            return
        if linea.startswith("ERROR "):
            self.aviso.configure(text=linea[6:])
            if "nombre" in linea and self.tcp is not None:
                sock = self.tcp
                self.tcp = None
                self._cortar_silencio = True
                try:
                    sock.close()
                except OSError:
                    pass
                self.entrada_nombre.configure(state="normal")
                self.boton_entrar.configure(state="normal")
                self.entrada.configure(state="disabled")
                self.boton.configure(state="disabled")
            return
        if linea.startswith("BLOQUEO "):
            try:
                segundos = int(linea.split()[1])
            except (IndexError, ValueError):
                segundos = 60
            self.bloqueo_hasta = time.monotonic() + segundos
            self.entrada.configure(state="disabled")
            self.boton.configure(state="disabled")
            return
        if linea.startswith("GENTE "):
            try:
                n = int(linea.split()[1])
            except (IndexError, ValueError):
                return
            texto = "1 persona dentro" if n == 1 else f"{n} personas dentro"
            self.estado.configure(text=texto)
            return
        if linea.startswith("AVISO "):
            self._nota(linea[6:])
            return
        if linea.startswith("DICHO "):
            resto = linea[6:]
            quien, _, texto = resto.partition(" ")
            self._burbuja(quien, texto, quien == self.nombre)

    def _cerrar(self):
        if self.tcp is not None:
            try:
                self._mandar("SALIR")
                self.tcp.close()
            except OSError:
                pass
        self.ventana.destroy()

    def run(self):
        self.ventana.mainloop()


if __name__ == "__main__":
    inicial = sys.argv[1] if len(sys.argv) > 1 else ""
    Chat(inicial).run()
