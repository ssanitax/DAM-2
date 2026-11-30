#!/usr/bin/env python3
"""Una foto, varios hilos, una franja cada vez.

Es el ejercicio del lienzo de clase: gris, sepia o negativo. Aquí los
hilos comparten la lista de filas. Con el candado, cada fila se hace una
vez. Sin él, dos hilos cogen la misma y otras se quedan sin tocar.
"""

import threading
import time
import tkinter as tk
from tkinter import filedialog, font as tkfont

from PIL import Image, ImageTk

FONDO = "#121416"
PANEL = "#1c2126"
TINTA = "#e7eef2"
SUAVE = "#93a1ab"
ACENTO = "#3d8bfd"
CAMPO = "#262c33"
FILTROS = ("grises", "sepia", "negativo")


def aplicar(pixel, filtro):
    r, g, b = pixel[:3]
    if filtro == "grises":
        m = (r + g + b) // 3
        return (m, m, m)
    if filtro == "sepia":
        nr = min(255, int(r * 0.393 + g * 0.769 + b * 0.189))
        ng = min(255, int(r * 0.349 + g * 0.686 + b * 0.168))
        nb = min(255, int(r * 0.272 + g * 0.534 + b * 0.131))
        return (nr, ng, nb)
    return (255 - r, 255 - g, 255 - b)


def procesar(filas, filtro, hilos, candado):
    """Devuelve las filas nuevas y cuántas quedaron sin hacer.

    Con candado, cada hilo coge la siguiente fila y el contador avanza de uno
    en uno. Sin candado, los hilos leen el contador a la vez y todos escriben
    el mismo salto, así que hay filas que no coge nadie. La barrera solo
    sirve para que ese choque se vea siempre, no solo si el sistema los
    hace coincidir.
    """
    alto = len(filas)
    n = max(1, hilos)
    salida = [tuple(fila) for fila in filas]
    hecha = [False] * alto
    lock = threading.Lock()
    barrera = threading.Barrier(n)
    siguiente = [0]

    def tomar():
        if candado:
            with lock:
                if siguiente[0] >= alto:
                    return None
                y = siguiente[0]
                siguiente[0] += 1
                return y
        try:
            barrera.wait(timeout=1)
        except threading.BrokenBarrierError:
            return None
        y = siguiente[0]
        if y >= alto:
            return None
        siguiente[0] = y + n
        return y

    def trabajar():
        while True:
            y = tomar()
            if y is None:
                return
            salida[y] = tuple(aplicar(px, filtro) for px in filas[y])
            hecha[y] = True

    grupo = [threading.Thread(target=trabajar) for _ in range(n)]
    for hilo in grupo:
        hilo.start()
    for hilo in grupo:
        hilo.join()
    sin_tocar = sum(1 for marca in hecha if not marca)
    return salida, sin_tocar


class Revelado:
    def __init__(self):
        self.original = None
        self.foto = None
        self.ventana = tk.Tk()
        self.ventana.title("Revelado")
        self.ventana.configure(bg=FONDO)
        self.ventana.geometry("980x680")
        self.ventana.minsize(820, 560)
        self.f_titulo = tkfont.Font(family="DejaVu Sans", size=18, weight="bold")
        self.f_texto = tkfont.Font(family="DejaVu Sans", size=11)
        self.f_suave = tkfont.Font(family="DejaVu Sans", size=9)
        self.f_boton = tkfont.Font(family="DejaVu Sans", size=10, weight="bold")
        self._construir()

    def _construir(self):
        cabeza = tk.Frame(self.ventana, bg=PANEL, padx=18, pady=14)
        cabeza.pack(fill="x")
        tk.Label(cabeza, text="Revelado", bg=PANEL, fg=TINTA, font=self.f_titulo).pack(anchor="w")
        tk.Label(
            cabeza,
            text="Varios hilos se reparten las filas de la foto",
            bg=PANEL,
            fg=SUAVE,
            font=self.f_suave,
        ).pack(anchor="w")

        cuerpo = tk.Frame(self.ventana, bg=FONDO)
        cuerpo.pack(fill="both", expand=True)

        lado = tk.Frame(cuerpo, bg=PANEL, padx=16, pady=16, width=250)
        lado.pack(side="left", fill="y")
        lado.pack_propagate(False)

        self._boton(lado, "Abrir foto", self._abrir).pack(fill="x", pady=(0, 14))

        tk.Label(lado, text="Filtro", bg=PANEL, fg=SUAVE, font=self.f_suave).pack(anchor="w")
        self.filtro = tk.StringVar(value="sepia")
        for nombre in FILTROS:
            tk.Radiobutton(
                lado,
                text=nombre.capitalize(),
                value=nombre,
                variable=self.filtro,
                bg=PANEL,
                fg=TINTA,
                selectcolor=CAMPO,
                activebackground=PANEL,
                activeforeground=TINTA,
                font=self.f_texto,
            ).pack(anchor="w", pady=1)

        tk.Label(lado, text="Hilos", bg=PANEL, fg=SUAVE, font=self.f_suave).pack(anchor="w", pady=(12, 0))
        self.hilos = tk.Spinbox(
            lado, from_=1, to=8, width=6, font=self.f_texto, bg=CAMPO, fg=TINTA, buttonbackground=CAMPO, relief="flat"
        )
        self.hilos.delete(0, "end")
        self.hilos.insert(0, "4")
        self.hilos.pack(anchor="w", pady=4, ipady=3)

        self.candado = tk.BooleanVar(value=True)
        tk.Checkbutton(
            lado,
            text="Candado al coger fila",
            variable=self.candado,
            bg=PANEL,
            fg=TINTA,
            selectcolor=CAMPO,
            activebackground=PANEL,
            activeforeground=TINTA,
            font=self.f_texto,
        ).pack(anchor="w", pady=(10, 14))

        self._boton(lado, "Revelar", self._revelar).pack(fill="x")
        self.estado = tk.Label(
            lado,
            text="Abre una foto para empezar.",
            bg=PANEL,
            fg=SUAVE,
            font=self.f_suave,
            wraplength=210,
            justify="left",
        )
        self.estado.pack(anchor="w", pady=(16, 0))

        marco = tk.Frame(cuerpo, bg=FONDO)
        marco.pack(side="left", fill="both", expand=True, padx=16, pady=16)
        self.lienzo = tk.Label(marco, bg="#0c0e10", fg=SUAVE, text="Sin foto", font=self.f_texto)
        self.lienzo.pack(fill="both", expand=True)

    def _boton(self, padre, texto, orden):
        return tk.Button(
            padre,
            text=texto,
            command=orden,
            bg=ACENTO,
            fg="white",
            activebackground="#2f6ed4",
            activeforeground="white",
            relief="flat",
            font=self.f_boton,
            pady=6,
        )

    def _abrir(self):
        ruta = filedialog.askopenfilename(
            title="Abrir foto",
            filetypes=[("Imágenes", "*.png *.jpg *.jpeg *.gif *.bmp"), ("Todas", "*.*")],
        )
        if not ruta:
            return
        imagen = Image.open(ruta).convert("RGB")
        imagen.thumbnail((720, 560))
        self.original = imagen
        self._mostrar(imagen)
        self.estado.configure(text=f"{imagen.width} × {imagen.height} px. Elige filtro y revela.")

    def _mostrar(self, imagen):
        self.foto = ImageTk.PhotoImage(imagen)
        self.lienzo.configure(image=self.foto, text="")

    def _revelar(self):
        if self.original is None:
            self.estado.configure(text="Primero abre una foto.")
            return
        try:
            n = int(self.hilos.get())
        except ValueError:
            n = 4
        n = max(1, min(8, n))
        filas = []
        ancho, alto = self.original.size
        pixeles = self.original.load()
        for y in range(alto):
            filas.append(tuple(pixeles[x, y] for x in range(ancho)))
        self.estado.configure(text=f"{n} hilos trabajando…")
        self.ventana.update_idletasks()
        t0 = time.perf_counter()
        salida, sin_tocar = procesar(filas, self.filtro.get(), n, self.candado.get())
        nueva = Image.new("RGB", (ancho, alto))
        nueva.putdata([px for fila in salida for px in fila])
        self._mostrar(nueva)
        duracion = time.perf_counter() - t0
        if self.candado.get():
            self.estado.configure(text=f"Listo en {duracion:.2f} s. Cada fila, una vez.")
        else:
            self.estado.configure(
                text=f"Sin candado, en {duracion:.2f} s. Filas que nadie tocó: {sin_tocar}."
            )

    def run(self):
        self.ventana.mainloop()


if __name__ == "__main__":
    Revelado().run()
