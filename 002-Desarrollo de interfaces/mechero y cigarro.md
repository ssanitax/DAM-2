# Reporte de proyecto

## Información de generación

- **Fecha:** 1/12/2026, 15:01:35
- **Proyecto documentado:** `aplicacion`
- **Generador:** jocarsa | documentacion
- **Procesamiento:** local en navegador

## Estructura del proyecto

```text
└── aplicacion
    ├── .gitattributes
    ├── .gitignore
    ├── README.md
    ├── arrancar.md
    ├── index.html
    ├── package-lock.json
    ├── package.json
    ├── src
    │   ├── assets
    │   │   └── mechero.fbx
    │   ├── controles.js
    │   ├── gestures.js
    │   ├── main.js
    │   ├── scene.js
    │   ├── style.css
    │   └── vision.js
    └── vite.config.js
```

## Bases de datos SQLite

Esta sección documenta únicamente el esquema. No se vuelcan registros ni datos de usuario.

No se han encontrado bases SQLite.

## Código (intercalado)

# aplicacion

**arrancar.md**

```markdown
# Arrancar en local

Hace falta Node.js y una cámara. La primera vez, al abrir la página, el navegador baja de internet los modelos de las manos y de la cara.

En esta carpeta:

```bash
npm install
npm run dev
```

`npm install` baja Vite, Three.js y MediaPipe. `npm run dev` arranca Vite y deja la página en http://localhost:5173/ . El puerto es el 5173; si ya está ocupado, Vite se para y hay que liberarlo.

En la tarjeta de inicio, Activar cámara, y aceptar el permiso del navegador. Para parar el servidor, Ctrl+C en esa terminal.
```

**index.html**

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#07101c" />
    <title>Mechero y cigarro</title>
    <link rel="stylesheet" href="./src/style.css" />
  </head>
  <body>
    <canvas id="vista"></canvas>

    <section id="panel" aria-live="polite">
      <div class="manos" role="group" aria-label="¿Eres diestro o zurdo?">
        <button type="button" data-mano="diestro">Diestro</button>
        <button type="button" data-mano="zurdo">Zurdo</button>
      </div>
      <p id="lados">Mechero a la derecha. Cigarro a la izquierda.</p>
      <h1 id="nombre-gesto">Mechero en su sitio</h1>
      <p id="accion">Cigarro en su sitio</p>
      <p id="sensores">Cámara apagada.</p>
      <button id="activar-mini" type="button" hidden disabled>Cargando modelos…</button>
    </section>

    <div id="pie">
      <video id="camara" playsinline muted></video>
      <aside id="leyenda">
        <p class="marca">Cómo se usa</p>
        <p id="leyenda-manos">La mano izquierda mueve el cigarro. La derecha, el mechero.</p>
        <p><strong>Mechero.</strong> Cierra el puño para cogerlo. Estira solo el índice para encender la llama. Abre la mano para soltarlo.</p>
        <p><strong>Cigarro.</strong> Levanta el índice y el corazón en forma de V, separados, y deja plegados el anular y el meñique. Después junta esos dos dedos: así lo coges. Sigue la mano y acércalo a la boca para fumar. Para soltarlo, ábrelos otra vez o abre la mano.</p>
        <p>La punta se enciende al tocar la llama. La ceniza se queda ahí. Junto al cenicero, sacude la mano arriba y abajo para soltarla.</p>
        <p>Junta las cinco puntas de los dedos y el cigarro mira hacia abajo. Apóyalo en la mesa o en el cenicero para apagarlo: deja un rastro de ceniza.</p>
      </aside>
    </div>

    <div id="arranque">
      <div class="tarjeta">
        <p class="marca">Empieza por aquí</p>
        <h2>¿Eres diestro o zurdo?</h2>
        <p id="uso-intro">
          Zurdo es el modo de partida. La derecha lleva el mechero: puño cerrado para cogerlo, solo el índice estirado para la llama y la mano abierta para soltarlo.
          La izquierda lleva el cigarro: levanta el índice y el corazón en forma de V y luego júntalos para cogerlo.
          Diestro lo pone al revés.
        </p>
        <div class="manos" role="group" aria-label="¿Eres diestro o zurdo?">
          <button type="button" data-mano="diestro">Diestro</button>
          <button type="button" data-mano="zurdo">Zurdo</button>
        </div>
        <p id="lados-intro" class="nota">Mechero a la derecha. Cigarro a la izquierda.</p>
        <button id="activar" type="button" disabled>Cargando modelos…</button>
        <button id="probar" type="button">Ver la escena</button>
        <p id="error" class="error" hidden></p>
      </div>
    </div>

    <script type="importmap">
      {
        "imports": {
          "three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
          "three/examples/jsm/": "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/",
          "@mediapipe/tasks-vision": "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.20/vision_bundle.mjs"
        }
      }
    </script>
    <script type="module" src="./src/main.js"></script>
  </body>
</html>
```

**package-lock.json**

```json
{
  "name": "gestos-3d",
  "version": "0.1.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "gestos-3d",
      "version": "0.1.0",
      "dependencies": {
        "@mediapipe/tasks-vision": "0.10.20",
        "three": "0.170.0"
      },
      "devDependencies": {
        "vite": "6.2.4"
      }
    },
    "node_modules/@esbuild/aix-ppc64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/aix-ppc64/-/aix-ppc64-0.25.12.tgz",
      "integrity": "sha512-Hhmwd6CInZ3dwpuGTF8fJG6yoWmsToE+vYgD4nytZVxcu1ulHpUQRAB1UJ8+N1Am3Mz4+xOByoQoSZf4D+CpkA==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "aix"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/android-arm": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/android-arm/-/android-arm-0.25.12.tgz",
      "integrity": "sha512-VJ+sKvNA/GE7Ccacc9Cha7bpS8nyzVv0jdVgwNDaR4gDMC/2TTRc33Ip8qrNYUcpkOHUT5OZ0bUcNNVZQ9RLlg==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/android-arm64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/android-arm64/-/android-arm64-0.25.12.tgz",
      "integrity": "sha512-6AAmLG7zwD1Z159jCKPvAxZd4y/VTO0VkprYy+3N2FtJ8+BQWFXU+OxARIwA46c5tdD9SsKGZ/1ocqBS/gAKHg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/android-x64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/android-x64/-/android-x64-0.25.12.tgz",
      "integrity": "sha512-5jbb+2hhDHx5phYR2By8GTWEzn6I9UqR11Kwf22iKbNpYrsmRB18aX/9ivc5cabcUiAT/wM+YIZ6SG9QO6a8kg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/darwin-arm64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/darwin-arm64/-/darwin-arm64-0.25.12.tgz",
      "integrity": "sha512-N3zl+lxHCifgIlcMUP5016ESkeQjLj/959RxxNYIthIg+CQHInujFuXeWbWMgnTo4cp5XVHqFPmpyu9J65C1Yg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/darwin-x64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/darwin-x64/-/darwin-x64-0.25.12.tgz",
      "integrity": "sha512-HQ9ka4Kx21qHXwtlTUVbKJOAnmG1ipXhdWTmNXiPzPfWKpXqASVcWdnf2bnL73wgjNrFXAa3yYvBSd9pzfEIpA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/freebsd-arm64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/freebsd-arm64/-/freebsd-arm64-0.25.12.tgz",
      "integrity": "sha512-gA0Bx759+7Jve03K1S0vkOu5Lg/85dou3EseOGUes8flVOGxbhDDh/iZaoek11Y8mtyKPGF3vP8XhnkDEAmzeg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/freebsd-x64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/freebsd-x64/-/freebsd-x64-0.25.12.tgz",
      "integrity": "sha512-TGbO26Yw2xsHzxtbVFGEXBFH0FRAP7gtcPE7P5yP7wGy7cXK2oO7RyOhL5NLiqTlBh47XhmIUXuGciXEqYFfBQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-arm": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-arm/-/linux-arm-0.25.12.tgz",
      "integrity": "sha512-lPDGyC1JPDou8kGcywY0YILzWlhhnRjdof3UlcoqYmS9El818LLfJJc3PXXgZHrHCAKs/Z2SeZtDJr5MrkxtOw==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-arm64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-arm64/-/linux-arm64-0.25.12.tgz",
      "integrity": "sha512-8bwX7a8FghIgrupcxb4aUmYDLp8pX06rGh5HqDT7bB+8Rdells6mHvrFHHW2JAOPZUbnjUpKTLg6ECyzvas2AQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-ia32": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-ia32/-/linux-ia32-0.25.12.tgz",
      "integrity": "sha512-0y9KrdVnbMM2/vG8KfU0byhUN+EFCny9+8g202gYqSSVMonbsCfLjUO+rCci7pM0WBEtz+oK/PIwHkzxkyharA==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-loong64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-loong64/-/linux-loong64-0.25.12.tgz",
      "integrity": "sha512-h///Lr5a9rib/v1GGqXVGzjL4TMvVTv+s1DPoxQdz7l/AYv6LDSxdIwzxkrPW438oUXiDtwM10o9PmwS/6Z0Ng==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-mips64el": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-mips64el/-/linux-mips64el-0.25.12.tgz",
      "integrity": "sha512-iyRrM1Pzy9GFMDLsXn1iHUm18nhKnNMWscjmp4+hpafcZjrr2WbT//d20xaGljXDBYHqRcl8HnxbX6uaA/eGVw==",
      "cpu": [
        "mips64el"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-ppc64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-ppc64/-/linux-ppc64-0.25.12.tgz",
      "integrity": "sha512-9meM/lRXxMi5PSUqEXRCtVjEZBGwB7P/D4yT8UG/mwIdze2aV4Vo6U5gD3+RsoHXKkHCfSxZKzmDssVlRj1QQA==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-riscv64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-riscv64/-/linux-riscv64-0.25.12.tgz",
      "integrity": "sha512-Zr7KR4hgKUpWAwb1f3o5ygT04MzqVrGEGXGLnj15YQDJErYu/BGg+wmFlIDOdJp0PmB0lLvxFIOXZgFRrdjR0w==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-s390x": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-s390x/-/linux-s390x-0.25.12.tgz",
      "integrity": "sha512-MsKncOcgTNvdtiISc/jZs/Zf8d0cl/t3gYWX8J9ubBnVOwlk65UIEEvgBORTiljloIWnBzLs4qhzPkJcitIzIg==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/linux-x64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-x64/-/linux-x64-0.25.12.tgz",
      "integrity": "sha512-uqZMTLr/zR/ed4jIGnwSLkaHmPjOjJvnm6TVVitAa08SLS9Z0VM8wIRx7gWbJB5/J54YuIMInDquWyYvQLZkgw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/netbsd-arm64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/netbsd-arm64/-/netbsd-arm64-0.25.12.tgz",
      "integrity": "sha512-xXwcTq4GhRM7J9A8Gv5boanHhRa/Q9KLVmcyXHCTaM4wKfIpWkdXiMog/KsnxzJ0A1+nD+zoecuzqPmCRyBGjg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "netbsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/netbsd-x64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/netbsd-x64/-/netbsd-x64-0.25.12.tgz",
      "integrity": "sha512-Ld5pTlzPy3YwGec4OuHh1aCVCRvOXdH8DgRjfDy/oumVovmuSzWfnSJg+VtakB9Cm0gxNO9BzWkj6mtO1FMXkQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "netbsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/openbsd-arm64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/openbsd-arm64/-/openbsd-arm64-0.25.12.tgz",
      "integrity": "sha512-fF96T6KsBo/pkQI950FARU9apGNTSlZGsv1jZBAlcLL1MLjLNIWPBkj5NlSz8aAzYKg+eNqknrUJ24QBybeR5A==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openbsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/openbsd-x64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/openbsd-x64/-/openbsd-x64-0.25.12.tgz",
      "integrity": "sha512-MZyXUkZHjQxUvzK7rN8DJ3SRmrVrke8ZyRusHlP+kuwqTcfWLyqMOE3sScPPyeIXN/mDJIfGXvcMqCgYKekoQw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openbsd"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/openharmony-arm64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/openharmony-arm64/-/openharmony-arm64-0.25.12.tgz",
      "integrity": "sha512-rm0YWsqUSRrjncSXGA7Zv78Nbnw4XL6/dzr20cyrQf7ZmRcsovpcRBdhD43Nuk3y7XIoW2OxMVvwuRvk9XdASg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/sunos-x64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/sunos-x64/-/sunos-x64-0.25.12.tgz",
      "integrity": "sha512-3wGSCDyuTHQUzt0nV7bocDy72r2lI33QL3gkDNGkod22EsYl04sMf0qLb8luNKTOmgF/eDEDP5BFNwoBKH441w==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "sunos"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/win32-arm64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/win32-arm64/-/win32-arm64-0.25.12.tgz",
      "integrity": "sha512-rMmLrur64A7+DKlnSuwqUdRKyd3UE7oPJZmnljqEptesKM8wx9J8gx5u0+9Pq0fQQW8vqeKebwNXdfOyP+8Bsg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/win32-ia32": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/win32-ia32/-/win32-ia32-0.25.12.tgz",
      "integrity": "sha512-HkqnmmBoCbCwxUKKNPBixiWDGCpQGVsrQfJoVGYLPT41XWF8lHuE5N6WhVia2n4o5QK5M4tYr21827fNhi4byQ==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@esbuild/win32-x64": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/@esbuild/win32-x64/-/win32-x64-0.25.12.tgz",
      "integrity": "sha512-alJC0uCZpTFrSL0CCDjcgleBXPnCrEAhTBILpeAp7M/OFgoqtAetfBzX0xM00MUsVVPpVjlPuMbREqnZCXaTnA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@mediapipe/tasks-vision": {
      "version": "0.10.20",
      "resolved": "https://registry.npmjs.org/@mediapipe/tasks-vision/-/tasks-vision-0.10.20.tgz",
      "integrity": "sha512-wYk/9wBjcCZbKcv+ZVEojpKi9f0J9ou0MKRQrG8JdtSVtkkqt/LZMqwdmIMaRIO3DfPJs815BlVPIoestQiWqw==",
      "license": "Apache-2.0"
    },
    "node_modules/@napi-rs/lzma-linux-x64-gnu": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@napi-rs/lzma-linux-x64-gnu/-/lzma-linux-x64-gnu-1.5.1.tgz",
      "integrity": "sha512-oTXEIha4SsuXdTA4Iyskj0kpdx2yVXdhd75c2v3xGrHFfVMsbhTPZU/nMPL4sWKo4pBHm3aucLaqGlF696dTyQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^22.20 || ^24.12 || >=25"
      }
    },
    "node_modules/@rollup/rollup-android-arm-eabi": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-android-arm-eabi/-/rollup-android-arm-eabi-4.67.2.tgz",
      "integrity": "sha512-qB7Gzl1QI45zP1zXgqLKzjFmOBGQw2s2MLtdw0eB4xdFGPNE8LhmOnItFgyYJXXNSW8Go9c2ovvXrUUzw5sAMQ==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/@rollup/rollup-android-arm64": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-android-arm64/-/rollup-android-arm64-4.67.2.tgz",
      "integrity": "sha512-8+hXNO1J+GsYCGHwyJuBlnhyozivEvIEm/P6NkJeuoVUN+60TDvYYXk38UTm5bKRTLhIpqEQYx4d9CeN6kjh0Q==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/@rollup/rollup-android-x64": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-android-x64/-/rollup-android-x64-4.67.2.tgz",
      "integrity": "sha512-/uEZY+tcWDE8DXa/rajU3Bwv6IfvQavvzjmbkn39GgQenT+UYtAxfEMdB7VKr74y8aonncm0eQa1EbiNfg+Cjg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/@rollup/rollup-darwin-arm64": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-darwin-arm64/-/rollup-darwin-arm64-4.67.2.tgz",
      "integrity": "sha512-3tCLEgakEvb5M3/KyYdhPjoteyWYziMTeznoXfcs/31eeFu+Vgs0VNRlb6Zc+YC07/sLa84OwTDF5zHOMFk92Q==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ]
    },
    "node_modules/@rollup/rollup-darwin-x64": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-darwin-x64/-/rollup-darwin-x64-4.67.2.tgz",
      "integrity": "sha512-z31ODzkdkX7OOJCssvpz++hhtkQKWKw2L0eO2HAxFP7RMSXXedzkrTjesqCUxs4XLckRShjNfxsNxjGY5DQCGg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ]
    },
    "node_modules/@rollup/rollup-freebsd-arm64": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-freebsd-arm64/-/rollup-freebsd-arm64-4.67.2.tgz",
      "integrity": "sha512-CTvrb0KTAQqcrpcj7rg8FgAI0+jRWnCl+En6exqXDZztCo7vspxlRUX8z9Hp/J/ja2XRnQ1JDbexkBtRyD9jSw==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ]
    },
    "node_modules/@rollup/rollup-freebsd-x64": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-freebsd-x64/-/rollup-freebsd-x64-4.67.2.tgz",
      "integrity": "sha512-SJdblZpBkbOh1e4JwMM5pJJ2PdVmD3WWbMTXvncMSRLA3DdZuwU+P93RaSChOAXN4Mu53tBoFp1ADPzi3dIVAA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ]
    },
    "node_modules/@rollup/rollup-linux-arm-gnueabihf": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm-gnueabihf/-/rollup-linux-arm-gnueabihf-4.67.2.tgz",
      "integrity": "sha512-pUBEd7uI9dAu3TpbPcvi9eU2aJslsjIomormeTaQHmzWNhyqNx3mmq+ekC6blGNZu8F3uTHngTibKp7tbblF0A==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-arm-musleabihf": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm-musleabihf/-/rollup-linux-arm-musleabihf-4.67.2.tgz",
      "integrity": "sha512-wW6ARw2Ah0/teOBTgTeSJIpVdPKaxQmEgZ/irkUfr3F9sgimqpApCv/NbQzjm0Nfi5EFilHh1H8kz01uQLaq5Q==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-arm64-gnu": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm64-gnu/-/rollup-linux-arm64-gnu-4.67.2.tgz",
      "integrity": "sha512-xcFYMHNL42fRu2MFipvxznr+zd+DRqwL98bhNvDWbMPRcFtMYf34NAz4xVOlnEhzgpNRE5htSemcqAsAxf2eQg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-arm64-musl": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm64-musl/-/rollup-linux-arm64-musl-4.67.2.tgz",
      "integrity": "sha512-U9HrnJ9PFXqA//P/oEGaXBIJraEqzYMS9yuQOdOcPCvHZIC1FFOlnd8ocAaeDDPDpY8xOrhfxMRtr6KqKi3gyg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-loong64-gnu": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-loong64-gnu/-/rollup-linux-loong64-gnu-4.67.2.tgz",
      "integrity": "sha512-2hZN8CFGfsbDw+DNtImkPRitpLNjVM2XEbi4ZQ5igLxMFD4gI/P6Zo9czGxuvQXtRyZtZyZp8Kr4ERsAipplBw==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-loong64-musl": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-loong64-musl/-/rollup-linux-loong64-musl-4.67.2.tgz",
      "integrity": "sha512-HZO7UfWEsReAnkdVByyQaFsNXJCtvdfun/LFb2Xd4qnhgF1ZfhikpbgqrTRtNMmB5OgNnSwFLiPobOT8oNT9iw==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-ppc64-gnu": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-ppc64-gnu/-/rollup-linux-ppc64-gnu-4.67.2.tgz",
      "integrity": "sha512-AdYIihuLkJ2TScy9BpSPiDex3zOMjkNJLsFlk9NeJ0U3WEtOx4W8z0nOkPEhDS2S4gwsRWBa6ZZexJ9e6OxyzQ==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-ppc64-musl": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-ppc64-musl/-/rollup-linux-ppc64-musl-4.67.2.tgz",
      "integrity": "sha512-iZE0NXcAGqLoCWeHRPkBxJe93JT4Q981z1ZqR+y7qAiIksdRlWhw8hmqHFo1B4ZnU66He31NUb52Iyv+vwMEBQ==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-riscv64-gnu": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-riscv64-gnu/-/rollup-linux-riscv64-gnu-4.67.2.tgz",
      "integrity": "sha512-vC7EAtJpSqSrrbg8huMfgxtwlR8fUsFCe5rStDk1WA8POky/6EEp52dxENMmqLKjSfdM3TT1WWPcZ01hiYZcdw==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-riscv64-musl": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-riscv64-musl/-/rollup-linux-riscv64-musl-4.67.2.tgz",
      "integrity": "sha512-DdqG6x72MHpQOlkK/cqrru9b2QMJHLkNojCB3bteB5fmkE/7XEAkReJMANp8wgef8eiEC99SvdP/BH7Ho/BpLA==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-s390x-gnu": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-s390x-gnu/-/rollup-linux-s390x-gnu-4.67.2.tgz",
      "integrity": "sha512-F10mjdnRmGg9K+LGdqQVeUYFr08f3fVBOh7YNE5p1KIpTzhtKKOLqcQEsqZG6yEM2eouXaMo2AZzeDAcseVTrQ==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-x64-gnu": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-x64-gnu/-/rollup-linux-x64-gnu-4.67.2.tgz",
      "integrity": "sha512-ChzK9f3iE4N5GInBquiZtzWOqh+CYS5nlLlXGJxeG3d2T9rk8L1Hxg0s+v2Eh6vmAc/1T6IhOVkQU0ORP2eV7g==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-linux-x64-musl": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-x64-musl/-/rollup-linux-x64-musl-4.67.2.tgz",
      "integrity": "sha512-95WwzC+KH9hPHtbgwvwwW6MkKME6vMAdAQLS2diCvoi/iUiYdC0Y1RIPYVESx0iWqkN5ZaZq6qD1BflLcyTMEQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@rollup/rollup-openbsd-x64": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-openbsd-x64/-/rollup-openbsd-x64-4.67.2.tgz",
      "integrity": "sha512-eKbpwlolQmDKd/dbFjvqB1+2qdYQLrgxi3Mtbijp7/3yBBvO9OoHtQ3ecYIaCdW46ijSjy5/yydyrrxHI416/g==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openbsd"
      ]
    },
    "node_modules/@rollup/rollup-openharmony-arm64": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-openharmony-arm64/-/rollup-openharmony-arm64-4.67.2.tgz",
      "integrity": "sha512-is9lnlv6khapl+H9Hjp0gIVsUVtDxQga2nwMHpQbhDXMCMGcNmlel4/q9ihf/3FvvbL4GdGOPOGvWoei2RCggg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ]
    },
    "node_modules/@rollup/rollup-win32-arm64-msvc": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-arm64-msvc/-/rollup-win32-arm64-msvc-4.67.2.tgz",
      "integrity": "sha512-yTq+7YjsgbBcMdlk7Wq+VoJilGQtdtRc4PyTvN7vhO958atCO2nQeIjCF/YANSD/Z/fnrCr27fYsGgC6PFTndQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@rollup/rollup-win32-ia32-msvc": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-ia32-msvc/-/rollup-win32-ia32-msvc-4.67.2.tgz",
      "integrity": "sha512-nAvZib4Xz1zx8OKhtRuyCsSmCmbfegv1AGbfpG+CowQKxCBW1pLlfYWjcr1+GI3BzRKQbBl7l9640GwWAwOF7g==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@rollup/rollup-win32-x64-gnu": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-x64-gnu/-/rollup-win32-x64-gnu-4.67.2.tgz",
      "integrity": "sha512-R3CVbEbNa1OXjpldD1tOLarb5rB08xjQiRMpe7PZKtT8eHCZhrV4ClSPfLLbSgRMM1RfLtmAfouBRf14f47lMA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@rollup/rollup-win32-x64-msvc": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-x64-msvc/-/rollup-win32-x64-msvc-4.67.2.tgz",
      "integrity": "sha512-DeuVFilvaGtoS9TFIbTIQ0Kt4CBqP3xnjJ8SFqWWbXlFbrpmCdivEW7Rm38trRA8rZzQQ8lhs73nEetWotJpTg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@types/estree": {
      "version": "1.0.10",
      "resolved": "https://registry.npmjs.org/@types/estree/-/estree-1.0.10.tgz",
      "integrity": "sha512-lTyOMnOcmRBzdCv6/4zUZCrEhV0xrqQiUZBZtVcbmLHBXKLnN8q89v/wKRF/Q0HbwVsqbIG3o5HDoFl9sduM+g==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/esbuild": {
      "version": "0.25.12",
      "resolved": "https://registry.npmjs.org/esbuild/-/esbuild-0.25.12.tgz",
      "integrity": "sha512-bbPBYYrtZbkt6Os6FiTLCTFxvq4tt3JKall1vRwshA3fdVztsLAatFaZobhkBC8/BrPetoa0oksYoKXoG4ryJg==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "bin": {
        "esbuild": "bin/esbuild"
      },
      "engines": {
        "node": ">=18"
      },
      "optionalDependencies": {
        "@esbuild/aix-ppc64": "0.25.12",
        "@esbuild/android-arm": "0.25.12",
        "@esbuild/android-arm64": "0.25.12",
        "@esbuild/android-x64": "0.25.12",
        "@esbuild/darwin-arm64": "0.25.12",
        "@esbuild/darwin-x64": "0.25.12",
        "@esbuild/freebsd-arm64": "0.25.12",
        "@esbuild/freebsd-x64": "0.25.12",
        "@esbuild/linux-arm": "0.25.12",
        "@esbuild/linux-arm64": "0.25.12",
        "@esbuild/linux-ia32": "0.25.12",
        "@esbuild/linux-loong64": "0.25.12",
        "@esbuild/linux-mips64el": "0.25.12",
        "@esbuild/linux-ppc64": "0.25.12",
        "@esbuild/linux-riscv64": "0.25.12",
        "@esbuild/linux-s390x": "0.25.12",
        "@esbuild/linux-x64": "0.25.12",
        "@esbuild/netbsd-arm64": "0.25.12",
        "@esbuild/netbsd-x64": "0.25.12",
        "@esbuild/openbsd-arm64": "0.25.12",
        "@esbuild/openbsd-x64": "0.25.12",
        "@esbuild/openharmony-arm64": "0.25.12",
        "@esbuild/sunos-x64": "0.25.12",
        "@esbuild/win32-arm64": "0.25.12",
        "@esbuild/win32-ia32": "0.25.12",
        "@esbuild/win32-x64": "0.25.12"
      }
    },
    "node_modules/fsevents": {
      "version": "2.3.3",
      "resolved": "https://registry.npmjs.org/fsevents/-/fsevents-2.3.3.tgz",
      "integrity": "sha512-5xoDfX+fL7faATnagmWPpbFtwh/R77WmMMqqHGS65C3vvB0YHrgF+B1YmZ3441tMj5n63k0212XNoJwzlhffQw==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^8.16.0 || ^10.6.0 || >=11.0.0"
      }
    },
    "node_modules/nanoid": {
      "version": "3.3.20",
      "resolved": "https://registry.npmjs.org/nanoid/-/nanoid-3.3.20.tgz",
      "integrity": "sha512-uKdg2G3GNCKQn9byYOpxbGqrT2fGO5KRt5J/8b3pok8rT6qxGWF6hxMyJiEYtAf+FVyYuD9hRaDqX5uPFYJ4ZQ==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "bin": {
        "nanoid": "bin/nanoid.cjs"
      },
      "engines": {
        "node": "^10 || ^12 || ^13.7 || ^14 || >=15.0.1"
      }
    },
    "node_modules/picocolors": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/picocolors/-/picocolors-1.1.1.tgz",
      "integrity": "sha512-xceH2snhtb5M9liqDsmEw56le376mTZkEX/jEb/RxNFyegNul7eNslCXP9FDj/Lcu0X8KEyMceP2ntpaHrDEVA==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/postcss": {
      "version": "8.5.32",
      "resolved": "https://registry.npmjs.org/postcss/-/postcss-8.5.32.tgz",
      "integrity": "sha512-LJlKCCAUFKOuZxipUdYw1NzIITEsPcgyOG9LkvRJvuKj/bRzbuRY0ARXvL0pWGpsZvn8jku+LMep2eU0seHp8g==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/postcss"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.20",
        "picocolors": "^1.1.1",
        "source-map-js": "^1.2.2"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      }
    },
    "node_modules/rollup": {
      "version": "4.67.2",
      "resolved": "https://registry.npmjs.org/rollup/-/rollup-4.67.2.tgz",
      "integrity": "sha512-sFZk5BeRUQzkjmuClrJI41BowIP4yv/40d5gM9vtjxVLEt+8JG9FGlBps6cliTP2KhFiw22oqNGo0G9pVpPZlw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/estree": "^1.0.10"
      },
      "bin": {
        "rollup": "dist/bin/rollup"
      },
      "engines": {
        "node": ">=18.0.0",
        "npm": ">=8.0.0"
      },
      "optionalDependencies": {
        "@napi-rs/lzma-linux-x64-gnu": "1.5.1",
        "@rollup/rollup-android-arm-eabi": "4.67.2",
        "@rollup/rollup-android-arm64": "4.67.2",
        "@rollup/rollup-android-x64": "4.67.2",
        "@rollup/rollup-darwin-arm64": "4.67.2",
        "@rollup/rollup-darwin-x64": "4.67.2",
        "@rollup/rollup-freebsd-arm64": "4.67.2",
        "@rollup/rollup-freebsd-x64": "4.67.2",
        "@rollup/rollup-linux-arm-gnueabihf": "4.67.2",
        "@rollup/rollup-linux-arm-musleabihf": "4.67.2",
        "@rollup/rollup-linux-arm64-gnu": "4.67.2",
        "@rollup/rollup-linux-arm64-musl": "4.67.2",
        "@rollup/rollup-linux-loong64-gnu": "4.67.2",
        "@rollup/rollup-linux-loong64-musl": "4.67.2",
        "@rollup/rollup-linux-ppc64-gnu": "4.67.2",
        "@rollup/rollup-linux-ppc64-musl": "4.67.2",
        "@rollup/rollup-linux-riscv64-gnu": "4.67.2",
        "@rollup/rollup-linux-riscv64-musl": "4.67.2",
        "@rollup/rollup-linux-s390x-gnu": "4.67.2",
        "@rollup/rollup-linux-x64-gnu": "4.67.2",
        "@rollup/rollup-linux-x64-musl": "4.67.2",
        "@rollup/rollup-openbsd-x64": "4.67.2",
        "@rollup/rollup-openharmony-arm64": "4.67.2",
        "@rollup/rollup-win32-arm64-msvc": "4.67.2",
        "@rollup/rollup-win32-ia32-msvc": "4.67.2",
        "@rollup/rollup-win32-x64-gnu": "4.67.2",
        "@rollup/rollup-win32-x64-msvc": "4.67.2",
        "fsevents": "~2.3.2"
      }
    },
    "node_modules/source-map-js": {
      "version": "1.2.2",
      "resolved": "https://registry.npmjs.org/source-map-js/-/source-map-js-1.2.2.tgz",
      "integrity": "sha512-KGj/8Y43x35aZVDtt+J4mK1hoLGHULMYfSkODJNQjNDC3oW1PqPoxMwo0pLUsWM/UEGzON/NxeHywEfNXNP3Vw==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/three": {
      "version": "0.170.0",
      "resolved": "https://registry.npmjs.org/three/-/three-0.170.0.tgz",
      "integrity": "sha512-FQK+LEpYc0fBD+J8g6oSEyyNzjp+Q7Ks1C568WWaoMRLW+TkNNWmenWeGgJjV105Gd+p/2ql1ZcjYvNiPZBhuQ==",
      "license": "MIT"
    },
    "node_modules/vite": {
      "version": "6.2.4",
      "resolved": "https://registry.npmjs.org/vite/-/vite-6.2.4.tgz",
      "integrity": "sha512-veHMSew8CcRzhL5o8ONjy8gkfmFJAd5Ac16oxBUjlwgX3Gq2Wqr+qNC3TjPIpy7TPV/KporLga5GT9HqdrCizw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "esbuild": "^0.25.0",
        "postcss": "^8.5.3",
        "rollup": "^4.30.1"
      },
      "bin": {
        "vite": "bin/vite.js"
      },
      "engines": {
        "node": "^18.0.0 || ^20.0.0 || >=22.0.0"
      },
      "funding": {
        "url": "https://github.com/vitejs/vite?sponsor=1"
      },
      "optionalDependencies": {
        "fsevents": "~2.3.3"
      },
      "peerDependencies": {
        "@types/node": "^18.0.0 || ^20.0.0 || >=22.0.0",
        "jiti": ">=1.21.0",
        "less": "*",
        "lightningcss": "^1.21.0",
        "sass": "*",
        "sass-embedded": "*",
        "stylus": "*",
        "sugarss": "*",
        "terser": "^5.16.0",
        "tsx": "^4.8.1",
        "yaml": "^2.4.2"
      },
      "peerDependenciesMeta": {
        "@types/node": {
          "optional": true
        },
        "jiti": {
          "optional": true
        },
        "less": {
          "optional": true
        },
        "lightningcss": {
          "optional": true
        },
        "sass": {
          "optional": true
        },
        "sass-embedded": {
          "optional": true
        },
        "stylus": {
          "optional": true
        },
        "sugarss": {
          "optional": true
        },
        "terser": {
          "optional": true
        },
        "tsx": {
          "optional": true
        },
        "yaml": {
          "optional": true
        }
      }
    }
  }
}
```

**package.json**

```json
{
  "name": "gestos-3d",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@mediapipe/tasks-vision": "0.10.20",
    "three": "0.170.0"
  },
  "devDependencies": {
    "vite": "6.2.4"
  }
}
```

**README.md**

```markdown
# Mechero y cigarro

Escena 3D que se maneja con la cámara del ordenador. La cara y las manos mueven un mechero y un cigarro: se encienden, se fuman y la ceniza se suelta en un cenicero.

La página publicada está en [ssanitax.github.io/simulador_gestos_fumar](https://ssanitax.github.io/simulador_gestos_fumar/).

## Cómo se usa

La mano izquierda mueve lo que está a la izquierda. La derecha, lo de la derecha. Si se marca **zurdo**, el mechero queda a la derecha y el cigarro a la izquierda. En **diestro**, al revés.

- **Mechero:** puño cerrado para cogerlo, un dedo levantado para la llama y la mano abierta para soltarlo.
- **Cigarro:** el gesto de victoria y, después, juntar esos dos dedos. Mientras está cogido, sigue la mano. Si los dedos se acercan a la boca, el cigarro se coloca ahí, se consume el doble de rápido y sale humo. Al apartarlos, se exhala.
- La punta se enciende al tocar la llama. El cigarro se va consumiendo durante dos minutos, hasta un poco antes del filtro, y entonces se apaga.
- La ceniza se queda en la punta. Cerca del cenicero, sacudir la mano arriba y abajo la suelta: cae dentro o fuera según dónde se sacuda.
- Juntar todos los dedos pone el cigarro mirando hacia abajo. Apoyarlo en la mesa o en el cenicero lo apaga y deja un rastro de ceniza.

Hace falta una cámara y dar permiso al navegador. La primera vez también hace falta internet, porque los modelos de las manos y de la cara se descargan al abrirla.

## Qué se ha usado

La aplicación es una página web, sin servidor. El navegador lee la cámara, reconoce los gestos y dibuja la escena.

| Pieza | Para qué |
| --- | --- |
| HTML y CSS | La página, la cámara y las instrucciones |
| JavaScript (módulos) | Une la cámara, los gestos y la escena |
| [Vite](https://vitejs.dev/) | Arranca el proyecto en local y prepara la versión que se publica |
| [Three.js](https://threejs.org/) | La escena 3D: cigarro, cenicero, humo, ceniza y luces |
| [MediaPipe Tasks Vision](https://ai.google.dev/edge/mediapipe/solutions/vision/gesture_recognizer) | Reconoce las dos manos y la cara en el vídeo |
| `getUserMedia` | Pide la cámara al navegador |
| Modelo FBX | El mechero, un mechero BIC ya modelado |

MediaPipe se ejecuta en la CPU para no pelearse con la tarjeta gráfica, que la usa Three.js. El mechero se carga con el lector FBX de Three.js.

## Arrancar en local

```bash
npm install
npm run dev
```

Se abre en `http://localhost:5173/`. `npm run build` genera la carpeta `dist`, que es la que se publica en GitHub Pages.
```

## aplicacion/src

**controles.js**

```js
// Ángulo en el nudillo: recto ≈ 3.14, cerrado ≈ 1.3.
const PUNO = 2.2;
const DEDO_RECTO = 2.45;
const OTROS_ABAJO = 2.25;
const VICTORIA = 2.5;
const VICTORIA_ABIERTA = 0.5;
const VICTORIA_CERRADA = 0.32;
const DEDOS_JUNTOS = 0.9;

const ALCANCE_X = 6.4;
const ALCANCE_Y = 3.55;

export function crearEstado() {
  return {
    llama: false,
    cogidoMechero: false,
    esperaMechero: 0,
    armado: false,
    cogido: false,
    esperaCigarro: 0,
    ultimoMechero: null,
    ultimoCigarro: null,
    suaveLuz: null,
    suaveFumar: null,
  };
}

export function asignar(zurdo) {
  return zurdo
    ? { mechero: "derecha", cigarro: "izquierda" }
    : { mechero: "izquierda", cigarro: "derecha" };
}

export function medirMano(puntos) {
  if (!puntos || puntos.length < 21) return null;
  const escala = distancia(puntos[0], puntos[9]) || 1;
  return {
    indice: anguloDedo(puntos, 5),
    medio: anguloDedo(puntos, 9),
    anular: anguloDedo(puntos, 13),
    menique: anguloDedo(puntos, 17),
    apertura: distancia(puntos[8], puntos[12]) / escala,
    juntos: dispersionPuntas(puntos) / escala,
  };
}

export function aMundo(punto) {
  return {
    x: acotar((0.5 - punto.x) * ALCANCE_X, -2.7, 2.7),
    y: acotar((0.78 - punto.y) * ALCANCE_Y, -0.45, 2.65),
    z: 0.12,
  };
}

export function avanzar(estado, manos, asignacion) {
  const luz = manos?.[asignacion.mechero] ?? null;
  const fumado = manos?.[asignacion.cigarro] ?? null;
  const suaveLuz = suavizar(estado.suaveLuz, luz?.medicion ?? null);
  const suaveFumar = suavizar(estado.suaveFumar, fumado?.medicion ?? null);
  const mechero = pasoMechero(estado, suaveLuz);
  const cigarro = pasoCigarro(estado, suaveFumar);
  const destinoMechero = mechero.cogidoMechero
    ? (luz ? aMundo(luz.palma) : estado.ultimoMechero)
    : null;
  const destinoCigarro = cigarro.cogido
    ? (fumado ? aMundo(fumado.pellizco) : estado.ultimoCigarro)
    : null;

  return {
    llama: mechero.llama,
    cogidoMechero: mechero.cogidoMechero,
    esperaMechero: mechero.esperaMechero,
    armado: cigarro.armado,
    cogido: cigarro.cogido,
    esperaCigarro: cigarro.esperaCigarro,
    ultimoMechero: destinoMechero ?? estado.ultimoMechero,
    ultimoCigarro: destinoCigarro ?? estado.ultimoCigarro,
    suaveLuz,
    suaveFumar,
    destinoMechero,
    destinoCigarro,
    pellizcoCigarro: fumado?.pellizco ?? null,
    puntaAbajo: cigarro.puntaAbajo,
  };
}

function suavizar(previo, medicion) {
  if (!medicion) return null;
  if (!previo) return medicion;
  return {
    indice: mezclar(previo.indice, medicion.indice),
    medio: mezclar(previo.medio, medicion.medio),
    anular: mezclar(previo.anular, medicion.anular),
    menique: mezclar(previo.menique, medicion.menique),
    apertura: mezclar(previo.apertura, medicion.apertura),
    juntos: mezclar(previo.juntos ?? medicion.juntos, medicion.juntos),
  };
}

function mezclar(actual, objetivo) {
  return actual + (objetivo - actual) * 0.72;
}

export function describir(estado, manos, visual) {
  const izquierda = manos?.izquierda ? "sí" : "no";
  const derecha = manos?.derecha ? "sí" : "no";
  const encendido = Boolean(visual?.encendido);
  let cigarro = "Cigarro en su sitio";
  if (visual?.consumido) cigarro = "El cigarro se ha apagado";
  else if (visual?.apoyado) cigarro = "Cigarro apoyado y apagado";
  else if (encendido && visual?.enBoca) cigarro = "Cigarro en la boca";
  else if (encendido) cigarro = "La punta está encendida";
  else if (estado.cogido) cigarro = "Cigarro siguiendo la mano";
  const titulo = estado.cogidoMechero
    ? (estado.llama ? "Mechero en la mano, con llama" : "Mechero en la mano")
    : "Mechero en su sitio";
  return {
    titulo,
    accion: cigarro,
    sensores: `Izquierda: ${izquierda} · Derecha: ${derecha}`,
  };
}

function pasoMechero(estado, medicion) {
  if (!medicion) {
    const espera = estado.esperaMechero + 1;
    if (estado.cogidoMechero && espera < 12) {
      return { cogidoMechero: true, llama: estado.llama, esperaMechero: espera };
    }
    return { cogidoMechero: false, llama: false, esperaMechero: espera };
  }

  let cogidoMechero = estado.cogidoMechero;
  let llama = estado.llama;
  if (esPuno(medicion)) {
    cogidoMechero = true;
    llama = false;
  } else if (esUnDedo(medicion)) {
    cogidoMechero = true;
    llama = true;
  } else if (esPalma(medicion)) {
    cogidoMechero = false;
    llama = false;
  }
  return { cogidoMechero, llama, esperaMechero: 0 };
}

function esPuno(medicion) {
  return medicion.indice < PUNO
    && medicion.medio < PUNO
    && medicion.anular < PUNO
    && medicion.menique < PUNO;
}

function esUnDedo(medicion) {
  return medicion.indice > DEDO_RECTO
    && medicion.medio < OTROS_ABAJO
    && medicion.anular < OTROS_ABAJO
    && medicion.menique < OTROS_ABAJO;
}

function esPalma(medicion) {
  return [medicion.indice, medicion.medio, medicion.anular, medicion.menique]
    .filter((anguloDedoActual) => anguloDedoActual > DEDO_RECTO).length >= 3;
}

function pasoCigarro(estado, medicion) {
  if (!medicion) {
    const espera = estado.esperaCigarro + 1;
    if (estado.cogido && espera < 12) {
      return { armado: estado.armado, cogido: true, esperaCigarro: espera, puntaAbajo: false };
    }
    return { armado: false, cogido: false, esperaCigarro: espera, puntaAbajo: false };
  }

  const victoria = medicion.indice > VICTORIA
    && medicion.medio > VICTORIA
    && medicion.anular < OTROS_ABAJO
    && medicion.menique < OTROS_ABAJO
    && medicion.apertura > VICTORIA_ABIERTA;
  const cerrado = medicion.apertura < VICTORIA_CERRADA;

  let armado = estado.armado;
  let cogido = estado.cogido;
  if (!cogido && victoria) armado = true;
  if (!cogido && armado && cerrado) {
    cogido = true;
    armado = false;
  }
  const puntaAbajo = cogido && medicion.juntos < DEDOS_JUNTOS;
  if (cogido && !puntaAbajo && (victoria || esPalma(medicion))) {
    cogido = false;
    armado = false;
  }

  return { armado, cogido, esperaCigarro: 0, puntaAbajo };
}

function dispersionPuntas(puntos) {
  const ids = [4, 8, 12, 16, 20];
  let maximo = 0;
  for (let i = 0; i < ids.length; i += 1) {
    for (let j = i + 1; j < ids.length; j += 1) {
      maximo = Math.max(maximo, distancia(puntos[ids[i]], puntos[ids[j]]));
    }
  }
  return maximo;
}

function anguloDedo(puntos, mcp) {
  return angulo(puntos[mcp], puntos[mcp + 1], puntos[mcp + 2]);
}

function angulo(a, b, c) {
  const abx = a.x - b.x;
  const aby = a.y - b.y;
  const abz = a.z - b.z;
  const cbx = c.x - b.x;
  const cby = c.y - b.y;
  const cbz = c.z - b.z;
  const producto = abx * cbx + aby * cby + abz * cbz;
  const magnitud = Math.hypot(abx, aby, abz) * Math.hypot(cbx, cby, cbz);
  if (magnitud === 0) return Math.PI;
  return Math.acos(acotar(producto / magnitud, -1, 1));
}

function distancia(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}

function acotar(valor, minimo, maximo) {
  return Math.max(minimo, Math.min(maximo, valor));
}
```

**gestures.js**

```js
// Cada gesto conocido se traduce a números que la escena entiende.
// Para añadir uno: copia un bloque, cambia el id al nombre de MediaPipe
// y ajusta altura, escala, giro, color y emisión.

export const GESTOS = [
  {
    id: "Open_Palm",
    tecla: "1",
    codigos: ["Digit1", "Numpad1"],
    nombre: "Palma abierta",
    accion: "Sube",
    frase: "Gesto reconocido",
    altura: 2.35,
    escala: 1.08,
    giro: 0.8,
    color: "#e7fbff",
    emision: 1.45,
  },
  {
    id: "Closed_Fist",
    tecla: "2",
    codigos: ["Digit2", "Numpad2"],
    nombre: "Puño",
    accion: "Baja",
    frase: "Gesto reconocido",
    altura: 0.42,
    escala: 0.82,
    giro: 0.15,
    color: "#ff6b5a",
    emision: 0.75,
  },
  {
    id: "Pointing_Up",
    tecla: "3",
    codigos: ["Digit3", "Numpad3"],
    nombre: "Señalar arriba",
    accion: "Impulso",
    frase: "Gesto reconocido",
    altura: 1.25,
    escala: 1,
    giro: 1.1,
    color: "#ffe08a",
    emision: 1.15,
  },
  {
    id: "Thumb_Up",
    tecla: "4",
    codigos: ["Digit4", "Numpad4"],
    nombre: "Pulgar arriba",
    accion: "Crece",
    frase: "Gesto reconocido",
    altura: 1.15,
    escala: 1.75,
    giro: 0.4,
    color: "#ffd15c",
    emision: 0.95,
  },
  {
    id: "Thumb_Down",
    tecla: "5",
    codigos: ["Digit5", "Numpad5"],
    nombre: "Pulgar abajo",
    accion: "Encoge",
    frase: "Gesto reconocido",
    altura: 0.72,
    escala: 0.5,
    giro: 0.25,
    color: "#8ea0b8",
    emision: 0.28,
  },
  {
    id: "Victory",
    tecla: "6",
    codigos: ["Digit6", "Numpad6"],
    nombre: "Victoria",
    accion: "Gira",
    frase: "Gesto reconocido",
    altura: 1.4,
    escala: 1.05,
    giro: 7,
    color: "#d28bff",
    emision: 1.15,
  },
  {
    id: "ILoveYou",
    tecla: "7",
    codigos: ["Digit7", "Numpad7"],
    nombre: "Te quiero",
    accion: "Brilla",
    frase: "Gesto reconocido",
    altura: 1.55,
    escala: 1.18,
    giro: 1.3,
    color: "#ff7ab8",
    emision: 1.8,
  },
];

const REPOSO = {
  id: "",
  nombre: "Sin gesto",
  accion: "Espera",
  frase: "Esperando un gesto",
  altura: 0.95,
  escala: 1,
  giro: 0.45,
  color: "#8ee7ff",
  emision: 0.55,
};

const POR_ID = new Map(GESTOS.map((gesto) => [gesto.id, gesto]));
const POR_TECLA = new Map(GESTOS.flatMap((gesto) => gesto.codigos.map((codigo) => [codigo, gesto.id])));

export function interpretar(id) {
  return POR_ID.get(id) ?? REPOSO;
}

export function gestoPorTecla(codigo) {
  return POR_TECLA.get(codigo) ?? "";
}
```

**main.js**

```js
// cámara -> vision.js lee cada mano
// controles.js decide llama, agarre y a qué objeto va cada mano
// scene.js dibuja el mechero y el cigarro

import { asignar, avanzar, crearEstado, describir, medirMano } from "./controles.js";
import { crearMundo } from "./scene.js";
import { leerFrame, prepararVision } from "./vision.js";

const video = document.querySelector("#camara");
const arranque = document.querySelector("#arranque");
const activar = document.querySelector("#activar");
const activarMini = document.querySelector("#activar-mini");
const probar = document.querySelector("#probar");
const errorEl = document.querySelector("#error");
const nombreEl = document.querySelector("#nombre-gesto");
const accionEl = document.querySelector("#accion");
const sensoresEl = document.querySelector("#sensores");
const ladosEl = document.querySelector("#lados");
const ladosIntroEl = document.querySelector("#lados-intro");
const usoIntroEl = document.querySelector("#uso-intro");
const leyendaManosEl = document.querySelector("#leyenda-manos");

const mundo = crearMundo(document.querySelector("#vista"));

let camaraActiva = false;
let zurdo = false;
let estado = crearEstado();
let ultimoVideo = -1;
let reloj = 0;

probar.addEventListener("click", cerrarIntro);
activar.addEventListener("click", abrirCamara);
activarMini.addEventListener("click", abrirCamara);
for (const boton of document.querySelectorAll("[data-mano]")) {
  boton.addEventListener("click", () => aplicarMano(boton.dataset.mano === "zurdo"));
}
aplicarMano(leerMano(), true);

prepararVision()
  .then(() => {
    activar.disabled = false;
    activar.textContent = "Activar cámara";
    activarMini.disabled = false;
    activarMini.textContent = "Activar cámara";
  })
  .catch((error) => {
    console.error(error);
    mostrarError("No pude cargar los modelos de visión. Hace falta internet la primera vez.");
    activar.textContent = "Modelos no disponibles";
    activarMini.textContent = "Modelos no disponibles";
  });

requestAnimationFrame(cuadro);

function cuadro(ahora) {
  requestAnimationFrame(cuadro);
  const dt = reloj === 0 ? 0.016 : Math.min(0.05, (ahora - reloj) / 1000);
  reloj = ahora;

  let lectura = null;
  if (camaraActiva && video.currentTime !== ultimoVideo) {
    ultimoVideo = video.currentTime;
    lectura = leerFrame(video);
  }

  const manos = conMedicion(lectura?.manos);
  estado = avanzar(estado, manos, asignar(zurdo));
  const visual = mundo.actualizar({ cara: lectura?.cara ?? null, control: estado }, dt);
  mundo.dibujar();
  pintar(manos, visual);
}

function conMedicion(manos) {
  return {
    izquierda: medir(manos?.izquierda),
    derecha: medir(manos?.derecha),
  };
}

function medir(mano) {
  if (!mano) return null;
  return { ...mano, medicion: medirMano(mano.puntos) };
}

function pintar(manos, visual) {
  const texto = describir(estado, camaraActiva ? manos : null, visual);
  ponerTexto(nombreEl, texto.titulo);
  ponerTexto(accionEl, texto.accion);
  ponerTexto(sensoresEl, camaraActiva ? texto.sensores : "Cámara apagada.");
}

function aplicarMano(esZurdo, inmediato = false) {
  zurdo = esZurdo;
  mundo.fijarMano(zurdo, inmediato);
  const texto = zurdo
    ? "Mechero a la derecha. Cigarro a la izquierda."
    : "Mechero a la izquierda. Cigarro a la derecha.";
  const uso = zurdo
    ? "Zurdo es el modo de partida. La derecha lleva el mechero: puño cerrado para cogerlo, solo el índice estirado para la llama y la mano abierta para soltarlo. La izquierda lleva el cigarro: levanta el índice y el corazón en forma de V y luego júntalos para cogerlo."
    : "Diestro pone la escena al revés. La izquierda lleva el mechero: puño cerrado para cogerlo, solo el índice estirado para la llama y la mano abierta para soltarlo. La derecha lleva el cigarro: levanta el índice y el corazón en forma de V y luego júntalos para cogerlo.";
  const leyenda = zurdo
    ? "La mano izquierda mueve el cigarro. La derecha, el mechero."
    : "La mano derecha mueve el cigarro. La izquierda, el mechero.";
  ponerTexto(ladosEl, texto);
  ponerTexto(ladosIntroEl, texto);
  ponerTexto(usoIntroEl, uso);
  ponerTexto(leyendaManosEl, leyenda);
  for (const boton of document.querySelectorAll("[data-mano]")) {
    const activo = (boton.dataset.mano === "zurdo") === zurdo;
    boton.classList.toggle("activo", activo);
    boton.setAttribute("aria-pressed", String(activo));
  }
  try {
    localStorage.setItem("mano-dominante", zurdo ? "zurdo" : "diestro");
  } catch {
    // Si el navegador bloquea el almacenamiento, la elección vale solo en esta visita.
  }
}

function leerMano() {
  try {
    return localStorage.getItem("mano-dominante") !== "diestro";
  } catch {
    return true;
  }
}

function ponerTexto(elemento, texto) {
  if (elemento.textContent !== texto) elemento.textContent = texto;
}

function cerrarIntro() {
  arranque.hidden = true;
  if (!camaraActiva) activarMini.hidden = false;
}

async function abrirCamara() {
  mostrarError("");
  activar.disabled = true;
  activarMini.disabled = true;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
      audio: false,
    });
    video.srcObject = stream;
    await video.play();
    camaraActiva = true;
    video.classList.add("visible");
    arranque.hidden = true;
    activarMini.hidden = true;
  } catch (error) {
    activar.disabled = false;
    activarMini.disabled = false;
    mostrarError(mensajeCamara(error));
  }
}

function mensajeCamara(error) {
  if (error?.name === "NotAllowedError") return "El navegador bloqueó la cámara. Permítela y vuelve a pulsar.";
  if (error?.name === "NotFoundError") return "No hay ninguna cámara disponible.";
  return "No se pudo abrir la cámara.";
}

function mostrarError(texto) {
  errorEl.hidden = !texto;
  errorEl.textContent = texto;
  if (texto) {
    arranque.hidden = false;
    activarMini.hidden = true;
  }
}
```

**scene.js**

```js
import * as THREE from "three";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const MODELO_MECHERO = new URL("./assets/mechero.fbx", import.meta.url).href;
const ALTO_MECHERO = 1.48;

const SEPARACION = 0.95;
const FILTRO = 0.78;
const DURACION_FUMADA = 120;
const ORIGEN_PAPEL = -0.52;
const LARGO_ENTERO = 1.18;
const LARGO_MINIMO = 0.14;
const BOCA = { x: 0, y: 1.32, z: 3.55 };
const EXHALACION = { x: 0, y: 1.4, z: 3.7 };
const YAW_BOCA = Math.PI / 2;
const ALTURA_MESA = -0.42;
const CENICERO = { x: 0, z: 0.06 };
const RADIO_CUENCO = 0.36;
const RADIO_CERCA = 0.95;

export function crearMundo(canvas) {
  const escena = new THREE.Scene();
  escena.background = new THREE.Color("#07101c");
  escena.fog = new THREE.Fog("#07101c", 12, 28);

  const camara = new THREE.PerspectiveCamera(46, 1, 0.1, 80);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  crearLuces(escena);
  crearSuelo(escena);

  const mechero = crearMechero();
  const cigarro = crearCigarro();
  const humo = crearHumo(escena);
  const cenizaSuelta = crearCenizaSuelta(escena);
  crearCenicero(escena, renderer);
  escena.add(mechero.grupo);
  escena.add(cigarro.grupo);

  const punta = new THREE.Vector3();
  const llamaPunto = new THREE.Vector3();

  let zurdo = false;
  let encendido = false;
  let agotado = false;
  let consumo = 0;
  let factorBoca = 0;
  let esperaBoca = 0;
  let enBocaFirme = false;
  let cenizaSoltada = 0;
  let ultimaSacudida = -1;
  let factorAbajo = 0;
  let estabaApoyado = false;
  const muestrasMano = [];
  let tiempo = 0;
  let poseMechero = { x: -SEPARACION, y: ALTURA_MESA, z: 0.05 };
  let poseCigarro = { x: SEPARACION, y: ALTURA_MESA + 0.1, z: 0.05 };
  let giroMechero = 0.4;
  let giroCigarro = Math.PI;
  let azimut = 0;
  let alturaCamara = 2.35;

  function reposo() {
    const lado = zurdo ? 1 : -1;
    return {
      mechero: { x: lado * SEPARACION, y: ALTURA_MESA, z: 0.05 },
      cigarro: { x: -lado * SEPARACION, y: ALTURA_MESA + 0.1, z: 0.05 },
      giroMechero: zurdo ? Math.PI - 0.5 : 0.5,
      giroCigarro: zurdo ? 0 : Math.PI,
    };
  }

  function fijarMano(esZurdo, inmediato = false) {
    zurdo = esZurdo;
    if (!inmediato) return;
    const base = reposo();
    poseMechero = { ...base.mechero };
    poseCigarro = { ...base.cigarro };
    giroMechero = base.giroMechero;
    giroCigarro = base.giroCigarro;
    colocar();
  }

  function colocar() {
    mechero.grupo.position.set(poseMechero.x, poseMechero.y, poseMechero.z);
    mechero.grupo.rotation.y = giroMechero;
    cigarro.grupo.position.set(poseCigarro.x, poseCigarro.y, poseCigarro.z);
    cigarro.grupo.rotation.y = giroCigarro;
  }

  function ajustar() {
    const ancho = window.innerWidth;
    const alto = Math.max(window.innerHeight, 1);
    camara.aspect = ancho / alto;
    camara.updateProjectionMatrix();
    renderer.setSize(ancho, alto);
  }

  function actualizar(entrada, dt) {
    const base = reposo();
    const control = entrada?.control;
    tiempo += dt;

    const llevaMechero = Boolean(control?.destinoMechero);
    const llevaCigarro = Boolean(control?.destinoCigarro);
    const metaMechero = llevaMechero
      ? {
          x: control.destinoMechero.x,
          y: Math.max(ALTURA_MESA, control.destinoMechero.y - 1.22),
          z: control.destinoMechero.z,
        }
      : base.mechero;
    const enLaBoca = acercamiento(entrada?.cara, control, encendido && llevaCigarro && !control?.puntaAbajo, dt);
    factorAbajo = seguir(factorAbajo, llevaCigarro && control?.puntaAbajo ? 1 : 0, 8, dt);
    giroMechero = seguir(giroMechero, base.giroMechero, 8, dt);
    let yaw = base.giroCigarro;
    if (llevaCigarro && control?.destinoCigarro) {
      const dx = poseMechero.x - control.destinoCigarro.x;
      const dz = poseMechero.z - control.destinoCigarro.z;
      if (Math.hypot(dx, dz) > 0.12) yaw = Math.atan2(-dz, dx);
    }
    giroCigarro = seguirAngulo(giroCigarro, mezclarAngulo(yaw, YAW_BOCA, enLaBoca), llevaCigarro ? 10 : 6, dt);
    let metaCigarro = llevaCigarro && control?.destinoCigarro
      ? desdeFiltro(control.destinoCigarro, giroCigarro)
      : base.cigarro;
    if (llevaCigarro && control?.destinoCigarro && factorAbajo > 0) {
      metaCigarro = mezclarPunto(metaCigarro, {
        x: control.destinoCigarro.x,
        y: control.destinoCigarro.y - FILTRO,
        z: control.destinoCigarro.z,
      }, factorAbajo);
    }
    if (enLaBoca > 0) metaCigarro = mezclarPunto(metaCigarro, BOCA, enLaBoca);

    poseMechero = seguirPunto(poseMechero, metaMechero, llevaMechero ? 26 : 5, dt);
    poseCigarro = seguirPunto(poseCigarro, metaCigarro, llevaCigarro ? 26 : 5, dt);
    colocar();
    orientarCigarro(cigarro.grupo, giroCigarro, factorAbajo);

    const llama = Boolean(control?.llama);
    mechero.animarLlama(tiempo, llama);

    mechero.grupo.updateMatrixWorld(true);
    cigarro.grupo.updateMatrixWorld(true);
    if (llama && !encendido && !agotado) {
      mechero.ancla.getWorldPosition(llamaPunto);
      cigarro.ancla.getWorldPosition(punta);
      if (llamaPunto.distanceTo(punta) < 0.42) encendido = true;
    }
    const enLaPunta = enLaBoca > 0.7 && encendido;
    if (encendido) {
      const ritmo = enLaPunta ? 2 : 1;
      consumo = Math.min(1, consumo + (dt * ritmo) / DURACION_FUMADA);
      if (consumo >= 1) {
        encendido = false;
        agotado = true;
      }
    }
    const largoPapel = LARGO_ENTERO + (LARGO_MINIMO - LARGO_ENTERO) * consumo;
    const quemado = LARGO_ENTERO - largoPapel;
    let largoCeniza = Math.max(0, quemado - cenizaSoltada);
    aplicarConsumo(cigarro, consumo, largoCeniza, encendido);
    aplicarPunta(cigarro, encendido, consumo, tiempo);
    cigarro.grupo.updateMatrixWorld(true);
    cigarro.ancla.getWorldPosition(punta);
    let apoyado = false;
    if (factorAbajo > 0.55) {
      const suelo = ALTURA_MESA + 0.03;
      if (punta.y < suelo) {
        const sube = suelo - punta.y;
        poseCigarro.y += sube;
        cigarro.grupo.position.y += sube;
        punta.y = suelo;
        apoyado = true;
        if (!estabaApoyado) {
          encendido = false;
          aplicarPunta(cigarro, false, consumo, tiempo);
          cenizaSuelta.soltar(punta, 0.22);
        }
      }
    }
    estabaApoyado = apoyado;
    if (llevaCigarro && control?.pellizcoCigarro && largoCeniza > 0.06 && factorAbajo < 0.4) {
      const cerca = Math.hypot(punta.x - CENICERO.x, punta.z - CENICERO.z) < RADIO_CERCA;
      if (!cerca) muestrasMano.length = 0;
      else if (esSacudida(muestrasMano, control.pellizcoCigarro.y, tiempo) && tiempo - ultimaSacudida > 0.5) {
        cenizaSuelta.soltar(punta, largoCeniza);
        cenizaSoltada = quemado;
        ultimaSacudida = tiempo;
        muestrasMano.length = 0;
        largoCeniza = 0;
        aplicarConsumo(cigarro, consumo, 0, encendido);
      }
    } else if (!llevaCigarro) {
      muestrasMano.length = 0;
    }
    cenizaSuelta.actualizar(dt);
    const sigueEnBoca = enLaBoca > 0.7 && encendido;
    const exhalar = enBocaFirme && enLaBoca < 0.45;
    if (exhalar) enBocaFirme = false;
    else if (sigueEnBoca) enBocaFirme = true;
    humo.actualizar(sigueEnBoca, exhalar, punta, dt);

    const cara = entrada?.cara;
    const azimutObjetivo = cara ? THREE.MathUtils.clamp((0.5 - cara.x) * 0.35, -0.16, 0.16) : 0;
    const alturaObjetivo = cara
      ? THREE.MathUtils.clamp(2.35 + (0.5 - cara.y) * 0.45, 1.9, 2.8)
      : 2.35;
    azimut = seguir(azimut, azimutObjetivo, 3, dt);
    alturaCamara = seguir(alturaCamara, alturaObjetivo, 3, dt);
    const radio = 5.3;
    camara.position.set(Math.sin(azimut) * radio, alturaCamara, Math.cos(azimut) * radio);
    camara.lookAt(0, 0.55, 0);

    return { encendido, consumido: agotado, enBoca: enLaBoca > 0.55, apoyado };
  }

  function acercamiento(cara, control, activo, dt) {
    const pellizco = control?.pellizcoCigarro;
    let objetivo = 0;
    if (activo && pellizco && cara?.boca && cara.cercania > 0.02) {
      const dist = Math.hypot(pellizco.x - cara.boca.x, pellizco.y - cara.boca.y) / cara.cercania;
      objetivo = curva((1.85 - dist) / (1.85 - 0.42));
      esperaBoca = 0;
    } else if (activo && esperaBoca < 1.5) {
      esperaBoca += dt;
      objetivo = factorBoca;
    }
    factorBoca = seguir(factorBoca, objetivo, 5, dt);
    return factorBoca;
  }

  function dibujar() {
    renderer.render(escena, camara);
  }

  fijarMano(false, true);
  ajustar();
  window.addEventListener("resize", ajustar);
  return { actualizar, dibujar, fijarMano };
}

function desdeFiltro(pellizco, giro) {
  const ox = -FILTRO * Math.cos(giro);
  const oz = FILTRO * Math.sin(giro);
  return { x: pellizco.x - ox, y: pellizco.y, z: pellizco.z - oz };
}

function aplicarConsumo(cigarro, consumo, largoCeniza = 0, encendido = false) {
  const largo = LARGO_ENTERO + (LARGO_MINIMO - LARGO_ENTERO) * consumo;
  cigarro.papel.scale.x = largo;
  const extremo = ORIGEN_PAPEL + largo;
  const hayCeniza = largoCeniza > 0.03;
  cigarro.ceniza.visible = hayCeniza;
  cigarro.ceniza.position.x = extremo + 0.055;
  cigarro.ceniza.scale.y = Math.max(largoCeniza - 0.04, 0.001);
  const punta = extremo + (hayCeniza ? largoCeniza : encendido ? 0.072 : 0);
  cigarro.casquete.visible = !hayCeniza;
  cigarro.casquete.position.x = extremo - 0.008;
  cigarro.brasa.position.x = extremo + 0.018;
  cigarro.carbon.position.x = extremo + 0.05;
  cigarro.ancla.position.x = punta + 0.03;
  cigarro.luzPunta.position.x = extremo + 0.02;
  cigarro.materialCasquete.color.set(hayCeniza || encendido ? "#6e6963" : "#f3ead8");
}

function esSacudida(muestras, altura, ahora) {
  muestras.push({ t: ahora, y: altura });
  while (muestras.length && ahora - muestras[0].t > 0.65) muestras.shift();
  if (muestras.length < 5) return false;
  let minimo = muestras[0].y;
  let maximo = muestras[0].y;
  let cambios = 0;
  let signoPrevio = 0;
  for (let i = 1; i < muestras.length; i += 1) {
    minimo = Math.min(minimo, muestras[i].y);
    maximo = Math.max(maximo, muestras[i].y);
    const delta = muestras[i].y - muestras[i - 1].y;
    if (Math.abs(delta) < 0.012) continue;
    const signo = Math.sign(delta);
    if (signoPrevio && signo !== signoPrevio) cambios += 1;
    signoPrevio = signo;
  }
  return cambios >= 2 && maximo - minimo > 0.045;
}

function aplicarPunta(cigarro, encendido, consumo, tiempo) {
  const fade = encendido ? (consumo > 0.82 ? 1 - (consumo - 0.82) / 0.18 : 1) : 0;
  const brasa = cigarro.materialBrasa;
  const carbon = cigarro.materialCarbon;
  const quedaMarca = consumo > 0.02;
  cigarro.brasa.visible = encendido || quedaMarca;
  cigarro.carbon.visible = encendido || quedaMarca;
  if (fade > 0) {
    const pulso = 0.86 + Math.sin(tiempo * 17) * 0.1 + Math.sin(tiempo * 29) * 0.05;
    brasa.color.set("#ffffff");
    brasa.emissive.set("#ff5a18");
    brasa.emissiveIntensity = 1.05 * fade * pulso;
    carbon.color.set("#5c4036");
    carbon.emissive.set("#4a2410");
    carbon.emissiveIntensity = 0.12 * fade * pulso;
    cigarro.luzPunta.intensity = 0.62 * fade * pulso;
  } else {
    brasa.color.set("#3a332e");
    brasa.emissive.set("#000000");
    brasa.emissiveIntensity = 0;
    carbon.color.set("#4a433c");
    carbon.emissive.set("#000000");
    carbon.emissiveIntensity = 0;
    cigarro.luzPunta.intensity = 0;
  }
}

function curva(valor) {
  const x = Math.max(0, Math.min(1, valor));
  return x * x * (3 - 2 * x);
}

function mezclarPunto(a, b, t) {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    z: a.z + (b.z - a.z) * t,
  };
}

function seguir(actual, objetivo, rapidez, dt) {
  return actual + (objetivo - actual) * (1 - Math.exp(-rapidez * dt));
}

function diferenciaAngulo(desde, hasta) {
  let delta = hasta - desde;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  return delta;
}

function seguirAngulo(actual, objetivo, rapidez, dt) {
  return actual + diferenciaAngulo(actual, objetivo) * (1 - Math.exp(-rapidez * dt));
}

function mezclarAngulo(a, b, t) {
  return a + diferenciaAngulo(a, b) * t;
}

const EJE_CIGARRO = new THREE.Vector3();
const REF_CIGARRO = new THREE.Vector3();
const Y_CIGARRO = new THREE.Vector3();
const Z_CIGARRO = new THREE.Vector3();
const BASE_CIGARRO = new THREE.Matrix4();

function orientarCigarro(grupo, yaw, abajo) {
  const alfa = abajo * (Math.PI / 2);
  const horizontal = Math.cos(alfa);
  EJE_CIGARRO.set(Math.cos(yaw) * horizontal, -Math.sin(alfa), -Math.sin(yaw) * horizontal).normalize();
  REF_CIGARRO.set(-Math.sin(yaw), 0.35, -Math.cos(yaw)).normalize();
  Z_CIGARRO.crossVectors(EJE_CIGARRO, REF_CIGARRO).normalize();
  Y_CIGARRO.crossVectors(Z_CIGARRO, EJE_CIGARRO).normalize();
  grupo.quaternion.setFromRotationMatrix(BASE_CIGARRO.makeBasis(EJE_CIGARRO, Y_CIGARRO, Z_CIGARRO));
}

function seguirPunto(actual, objetivo, rapidez, dt) {
  return {
    x: seguir(actual.x, objetivo.x, rapidez, dt),
    y: seguir(actual.y, objetivo.y, rapidez, dt),
    z: seguir(actual.z, objetivo.z, rapidez, dt),
  };
}

function crearHumo(escena) {
  const textura = texturaHumo();
  const libres = [];
  const vivos = [];
  const origenExhala = new THREE.Vector3(EXHALACION.x, EXHALACION.y, EXHALACION.z);
  let acumulado = 0;

  for (let i = 0; i < 64; i += 1) {
    const material = new THREE.SpriteMaterial({
      map: textura,
      color: "#d7dee8",
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: false,
    });
    const sprite = new THREE.Sprite(material);
    sprite.visible = false;
    sprite.renderOrder = 2;
    escena.add(sprite);
    libres.push({
      sprite,
      material,
      vel: new THREE.Vector3(),
      vida: 0,
      total: 1,
      escala0: 0.08,
      escala1: 0.2,
      opacidad: 0.4,
    });
  }

  function soltar(origen, opciones) {
    const particula = libres.pop();
    if (!particula) return;
    particula.vida = opciones.vida;
    particula.total = opciones.vida;
    particula.escala0 = opciones.escala0;
    particula.escala1 = opciones.escala1;
    particula.opacidad = opciones.opacidad;
    particula.vel.set(opciones.vx, opciones.vy, opciones.vz);
    particula.sprite.visible = true;
    particula.sprite.position.copy(origen);
    const dispersion = opciones.dispersion;
    particula.sprite.position.x += (Math.random() - 0.5) * dispersion;
    particula.sprite.position.y += (Math.random() - 0.5) * dispersion;
    particula.sprite.position.z += (Math.random() - 0.5) * dispersion;
    particula.material.opacity = opciones.opacidad;
    particula.sprite.scale.setScalar(opciones.escala0);
    vivos.push(particula);
  }

  function actualizar(enLaPunta, exhalar, origenPunta, dt) {
    if (enLaPunta) {
      acumulado += dt;
      while (acumulado > 0.07) {
        acumulado -= 0.07;
        soltar(origenPunta, {
          vx: (Math.random() - 0.5) * 0.14,
          vy: 0.28 + Math.random() * 0.22,
          vz: 0.05 + Math.random() * 0.1,
          vida: 0.9 + Math.random() * 0.6,
          escala0: 0.05,
          escala1: 0.22,
          opacidad: 0.46,
          dispersion: 0.04,
        });
      }
    } else {
      acumulado = 0;
    }

    if (exhalar) {
      for (let i = 0; i < 26; i += 1) {
        const angulo = Math.random() * Math.PI * 2;
        const radio = 0.15 + Math.random() * 0.85;
        soltar(origenExhala, {
          vx: Math.cos(angulo) * radio * 0.42,
          vy: 0.18 + Math.random() * 0.5,
          vz: 0.2 + Math.random() * 0.45,
          vida: 1.6 + Math.random() * 1.1,
          escala0: 0.16,
          escala1: 0.55 + Math.random() * 0.35,
          opacidad: 0.36,
          dispersion: 0.22,
        });
      }
    }

    for (let i = vivos.length - 1; i >= 0; i -= 1) {
      const particula = vivos[i];
      particula.vida -= dt;
      if (particula.vida <= 0) {
        particula.sprite.visible = false;
        particula.material.opacity = 0;
        vivos.splice(i, 1);
        libres.push(particula);
        continue;
      }
      particula.vel.y += dt * 0.16;
      if (particula.sprite.position.z > 4.55) particula.vel.z *= 0.35;
      particula.sprite.position.x += particula.vel.x * dt;
      particula.sprite.position.y += particula.vel.y * dt;
      particula.sprite.position.z += particula.vel.z * dt;
      const queda = particula.vida / particula.total;
      const avance = 1 - queda;
      particula.sprite.scale.setScalar(particula.escala0 + (particula.escala1 - particula.escala0) * avance);
      particula.material.opacity = particula.opacidad * queda * queda;
    }
  }

  return { actualizar };
}

function texturaHumo() {
  const lienzo = document.createElement("canvas");
  lienzo.width = 64;
  lienzo.height = 64;
  const contexto = lienzo.getContext("2d");
  const gradiente = contexto.createRadialGradient(32, 32, 2, 32, 32, 32);
  gradiente.addColorStop(0, "rgba(255,255,255,0.9)");
  gradiente.addColorStop(0.35, "rgba(255,255,255,0.35)");
  gradiente.addColorStop(1, "rgba(255,255,255,0)");
  contexto.fillStyle = gradiente;
  contexto.fillRect(0, 0, 64, 64);
  const textura = new THREE.CanvasTexture(lienzo);
  textura.colorSpace = THREE.SRGBColorSpace;
  return textura;
}

function texturaLlama() {
  const ancho = 128;
  const alto = 256;
  const lienzo = document.createElement("canvas");
  lienzo.width = ancho;
  lienzo.height = alto;
  const contexto = lienzo.getContext("2d");
  contexto.filter = "blur(8px)";
  contexto.fillStyle = "#ffffff";
  contexto.beginPath();
  contexto.moveTo(64, 22);
  contexto.bezierCurveTo(112, 100, 98, 188, 64, 236);
  contexto.bezierCurveTo(30, 188, 16, 100, 64, 22);
  contexto.fill();
  contexto.filter = "none";
  contexto.globalCompositeOperation = "source-in";
  const cuerpo = contexto.createLinearGradient(0, 236, 0, 16);
  cuerpo.addColorStop(0, "rgba(90,150,255,0.4)");
  cuerpo.addColorStop(0.1, "rgba(255,255,230,1)");
  cuerpo.addColorStop(0.32, "rgba(255,186,36,0.96)");
  cuerpo.addColorStop(0.68, "rgba(255,78,8,0.5)");
  cuerpo.addColorStop(1, "rgba(255,30,0,0)");
  contexto.fillStyle = cuerpo;
  contexto.fillRect(0, 0, ancho, alto);
  const textura = new THREE.CanvasTexture(lienzo);
  textura.colorSpace = THREE.SRGBColorSpace;
  return textura;
}

function crearCenicero(escena, renderer) {
  const perfil = [
    [0, 0.032],
    [0.08, 0.031],
    [0.16, 0.03],
    [0.24, 0.029],
    [0.3, 0.032],
    [0.34, 0.042],
    [0.362, 0.058],
    [0.378, 0.076],
    [0.394, 0.092],
    [0.422, 0.104],
    [0.45, 0.11],
    [0.468, 0.104],
    [0.478, 0.086],
    [0.47, 0.062],
    [0.448, 0.04],
    [0.4, 0.024],
    [0.28, 0.018],
    [0.12, 0.016],
    [0, 0.016],
  ].map(([x, y]) => new THREE.Vector2(x, y));

  const segmentos = 128;
  const geometria = new THREE.LatheGeometry(perfil, segmentos);
  const posicion = geometria.attributes.position;
  const colores = new Float32Array(posicion.count * 3);
  const centros = [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2];
  const ancho = 0.32;
  const enElFilo = new Set([8, 9, 10, 11, 12, 13]);

  for (let i = 0; i <= segmentos; i += 1) {
    const phi = (i / segmentos) * Math.PI * 2;
    let peso = 0;
    for (const centro of centros) {
      let distancia = Math.abs(phi - centro);
      if (distancia > Math.PI) distancia = Math.PI * 2 - distancia;
      if (distancia >= ancho) continue;
      const t = 1 - distancia / ancho;
      peso = Math.max(peso, t * t * (3 - 2 * t));
    }
    for (let j = 0; j < perfil.length; j += 1) {
      const indice = j + i * perfil.length;
      let rojo = 0.86;
      let verde = 0.9;
      let azul = 0.94;
      if (j <= 6) {
        rojo = 0.34;
        verde = 0.37;
        azul = 0.4;
      } else if (j >= 16) {
        rojo = 0.58;
        verde = 0.62;
        azul = 0.66;
      }
      if (enElFilo.has(j) && peso > 0) {
        const x = posicion.getX(indice);
        const y = posicion.getY(indice);
        const z = posicion.getZ(indice);
        const radio = Math.hypot(x, z) || 1;
        const cresta = j >= 9 && j <= 11;
        const canto = j >= 12 && j <= 13;
        const fuerza = cresta ? 1 : canto ? 0.82 : 0.55;
        const nuevoRadio = Math.max(0.33, radio - (canto ? 0.02 : 0.034) * peso * fuerza);
        posicion.setXYZ(indice, (x / radio) * nuevoRadio, y - 0.058 * peso * fuerza, (z / radio) * nuevoRadio);
        const sombra = 1 - peso * 0.5;
        rojo *= sombra;
        verde *= sombra;
        azul *= sombra;
      }
      colores[indice * 3] = rojo;
      colores[indice * 3 + 1] = verde;
      colores[indice * 3 + 2] = azul;
    }
  }
  geometria.setAttribute("color", new THREE.BufferAttribute(colores, 3));
  geometria.computeVertexNormals();

  const pmrem = new THREE.PMREMGenerator(renderer);
  const entorno = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const malla = new THREE.Mesh(
    geometria,
    new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      metalness: 0.86,
      roughness: 0.42,
      clearcoat: 0.12,
      clearcoatRoughness: 0.55,
      envMap: entorno,
      envMapIntensity: 0.48,
      vertexColors: true,
    }),
  );
  malla.castShadow = true;
  malla.receiveShadow = true;
  malla.position.set(CENICERO.x, ALTURA_MESA, CENICERO.z);
  escena.add(malla);
}

function crearCenizaSuelta(escena) {
  const tonos = ["#b3ada4", "#8e8880", "#6a6560", "#9c8f84"].map(
    (color) => new THREE.MeshStandardMaterial({ color, roughness: 1, metalness: 0 }),
  );
  const formas = variantesCeniza();
  const libres = [];
  const vivos = [];
  for (let i = 0; i < 64; i += 1) {
    const malla = new THREE.Mesh(formas[i % formas.length], tonos[i % tonos.length]);
    malla.visible = false;
    malla.castShadow = true;
    escena.add(malla);
    libres.push({ malla, vel: new THREE.Vector3(), giro: new THREE.Vector3(), quieta: false });
  }

  function soltar(origen, largo) {
    const cantidad = Math.min(16, Math.max(5, Math.round(largo * 11)));
    for (let i = 0; i < cantidad; i += 1) {
      let trozo = libres.pop();
      if (!trozo) {
        const indice = vivos.findIndex((item) => item.quieta);
        if (indice < 0) return;
        trozo = vivos.splice(indice, 1)[0];
      }
      trozo.quieta = false;
      trozo.malla.visible = true;
      trozo.malla.position.set(
        origen.x + (Math.random() - 0.5) * 0.06,
        origen.y + Math.random() * 0.03,
        origen.z + (Math.random() - 0.5) * 0.06,
      );
      const tamano = 0.75 + Math.random() * 0.9;
      trozo.malla.scale.set(tamano, tamano * (0.75 + Math.random() * 0.5), tamano);
      trozo.malla.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      trozo.vel.set((Math.random() - 0.5) * 0.35, 0.15 + Math.random() * 0.55, (Math.random() - 0.5) * 0.35);
      trozo.giro.set((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 9);
      vivos.push(trozo);
    }
  }

  function actualizar(dt) {
    for (const trozo of vivos) {
      if (trozo.quieta) continue;
      trozo.vel.y -= 5.2 * dt;
      trozo.malla.position.addScaledVector(trozo.vel, dt);
      trozo.malla.rotation.x += trozo.giro.x * dt;
      trozo.malla.rotation.y += trozo.giro.y * dt;
      trozo.malla.rotation.z += trozo.giro.z * dt;
      const punto = trozo.malla.position;
      const dist = Math.hypot(punto.x - CENICERO.x, punto.z - CENICERO.z);
      const suelo = ALTURA_MESA + (dist < RADIO_CUENCO ? 0.045 : 0.02);
      if (punto.y <= suelo) {
        punto.y = suelo + 0.006;
        trozo.vel.set(0, 0, 0);
        trozo.giro.set(0, 0, 0);
        trozo.malla.rotation.x = Math.PI / 2 + (Math.random() - 0.5) * 0.45;
        trozo.malla.rotation.y = Math.random() * Math.PI * 2;
        trozo.malla.rotation.z = (Math.random() - 0.5) * 0.35;
        trozo.quieta = true;
      }
    }
  }

  return { soltar, actualizar };
}

function variantesCeniza() {
  const formas = [];
  for (let i = 0; i < 4; i += 1) formas.push(copoCurvo(0.045 + i * 0.006, 0.07 + i * 0.018, 1.15 + i * 0.35, i + 1));
  for (let i = 0; i < 3; i += 1) formas.push(copoPlano(0.028 + i * 0.012, i + 4));
  for (let i = 0; i < 3; i += 1) formas.push(copoAstilla(i + 8));
  return formas;
}

function copoCurvo(radio, largo, arco, semilla) {
  const geometria = new THREE.CylinderGeometry(radio * 0.9, radio, largo, 7, 3, true, semilla, arco);
  arrugar(geometria, semilla, 0.004);
  geometria.computeVertexNormals();
  return geometria;
}

function copoPlano(ancho, semilla) {
  const geometria = new THREE.CircleGeometry(ancho, 7);
  const posicion = geometria.attributes.position;
  for (let i = 0; i < posicion.count; i += 1) {
    const x = posicion.getX(i);
    const y = posicion.getY(i);
    const distancia = Math.hypot(x, y);
    if (distancia < 0.0001) continue;
    const mella = 0.62 + 0.4 * Math.abs(Math.sin(semilla * 1.7 + Math.atan2(y, x) * 3));
    posicion.setXY(i, x * mella, y * mella);
    posicion.setZ(i, Math.sin(semilla + x * 30) * 0.004);
  }
  geometria.computeVertexNormals();
  return geometria;
}

function copoAstilla(semilla) {
  const geometria = new THREE.BoxGeometry(0.05 + semilla * 0.004, 0.012, 0.022);
  const posicion = geometria.attributes.position;
  for (let i = 0; i < posicion.count; i += 1) {
    posicion.setX(i, posicion.getX(i) + Math.sin(semilla + i) * 0.006);
    posicion.setY(i, posicion.getY(i) + Math.cos(semilla * 1.3 + i) * 0.003);
    posicion.setZ(i, posicion.getZ(i) * (0.7 + (i % 3) * 0.15));
  }
  geometria.computeVertexNormals();
  return geometria;
}

function arrugar(geometria, semilla, amplitud) {
  const posicion = geometria.attributes.position;
  for (let i = 0; i < posicion.count; i += 1) {
    const x = posicion.getX(i);
    const y = posicion.getY(i);
    const z = posicion.getZ(i);
    const radio = Math.hypot(x, z);
    if (radio < 0.001) continue;
    const onda = Math.sin(semilla * 2 + Math.atan2(z, x) * 4 + y * 28) * amplitud;
    const factor = (radio + onda) / radio;
    posicion.setX(i, x * factor);
    posicion.setZ(i, z * factor);
  }
}

function crearMechero() {
  const grupo = new THREE.Group();
  const ancla = new THREE.Object3D();
  ancla.position.set(0, ALTO_MECHERO, 0);
  grupo.add(ancla);

  const llama = new THREE.Group();
  llama.position.copy(ancla.position);
  const textura = texturaLlama();
  const lenguas = [
    { color: "#ff5a12", ancho: 0.16, alto: 0.46, y: 0.2, opacidad: 0.55 },
    { color: "#ffb01a", ancho: 0.1, alto: 0.36, y: 0.16, opacidad: 0.8 },
    { color: "#fff4c2", ancho: 0.05, alto: 0.22, y: 0.12, opacidad: 0.95 },
    { color: "#7eb6ff", ancho: 0.045, alto: 0.09, y: 0.03, opacidad: 0.9 },
  ].map((dato) => {
    const material = new THREE.SpriteMaterial({
      map: textura,
      color: dato.color,
      transparent: true,
      opacity: dato.opacidad,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const sprite = new THREE.Sprite(material);
    sprite.position.y = dato.y;
    sprite.scale.set(dato.ancho, dato.alto, 1);
    llama.add(sprite);
    return { sprite, material, ...dato };
  });
  const luz = new THREE.PointLight("#ff8a2a", 0, 3.2, 2);
  luz.position.y = 0.16;
  llama.add(luz);
  llama.visible = false;
  grupo.add(llama);

  function animarLlama(tiempoActivo, encendida) {
    llama.visible = encendida;
    if (!encendida) {
      luz.intensity = 0;
      return;
    }
    lenguas.forEach((lengua, indice) => {
      const fase = tiempoActivo * (14 + indice * 2.4) + indice * 1.7;
      const respiracion = 0.86 + Math.sin(fase) * 0.16 + Math.sin(fase * 2.2) * 0.06;
      lengua.sprite.scale.set(lengua.ancho * (0.92 + Math.sin(fase * 1.6) * 0.1), lengua.alto * respiracion, 1);
      lengua.sprite.position.x = Math.sin(fase * 1.15) * 0.014;
      lengua.sprite.position.y = lengua.y + Math.max(0, Math.sin(fase) * 0.02);
      lengua.material.opacity = lengua.opacidad * (0.72 + Math.sin(fase * 1.9) * 0.28);
    });
    luz.intensity = 1.7 + Math.sin(tiempoActivo * 21) * 0.45 + Math.sin(tiempoActivo * 37) * 0.2;
  }

  const cargador = new FBXLoader();
  cargador.load(MODELO_MECHERO, (modelo) => {
    prepararModelo(modelo);
    grupo.add(modelo);
    grupo.updateMatrixWorld(true);
    const caja = new THREE.Box3().setFromObject(modelo);
    const cima = new THREE.Vector3((caja.min.x + caja.max.x) / 2, caja.max.y, (caja.min.z + caja.max.z) / 2);
    grupo.worldToLocal(cima);
    ancla.position.copy(cima);
    llama.position.copy(cima);
  });

  return { grupo, llama, ancla, luz, animarLlama };
}

function prepararModelo(modelo) {
  modelo.rotation.x = -Math.PI / 2;
  const caja = new THREE.Box3().setFromObject(modelo);
  const alto = Math.max(caja.max.y - caja.min.y, 0.001);
  const escala = ALTO_MECHERO / alto;
  modelo.scale.setScalar(escala);
  modelo.position.y = -caja.min.y * escala;
  modelo.traverse((objeto) => {
    if (!objeto.isMesh) return;
    objeto.castShadow = true;
    objeto.receiveShadow = true;
    const materiales = Array.isArray(objeto.material) ? objeto.material : [objeto.material];
    for (const material of materiales) {
      if (!material) continue;
      if (material.name === "Brass - Old") material.color?.set("#c6a15b");
      if ("shininess" in material) material.shininess = material.name?.includes("Glossy") || material.name?.includes("Chrome") ? 90 : 30;
    }
  });
}

function ruido(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function texturaPapel() {
  const lienzo = document.createElement("canvas");
  lienzo.width = 128;
  lienzo.height = 256;
  const contexto = lienzo.getContext("2d");
  contexto.fillStyle = "#f6f0e3";
  contexto.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 180; i += 1) {
    const x = ruido(i, 1) * 128;
    const y = ruido(i, 2) * 256;
    contexto.strokeStyle = "rgba(220,214,200,0.22)";
    contexto.beginPath();
    contexto.moveTo(x, y);
    contexto.lineTo(x + 8, y);
    contexto.stroke();
  }
  const costura = contexto.createLinearGradient(0, 0, 16, 0);
  costura.addColorStop(0, "rgba(214,206,190,0.45)");
  costura.addColorStop(1, "rgba(246,240,227,0)");
  contexto.fillStyle = costura;
  contexto.fillRect(0, 0, 22, 256);
  const textura = new THREE.CanvasTexture(lienzo);
  textura.colorSpace = THREE.SRGBColorSpace;
  textura.wrapS = THREE.RepeatWrapping;
  textura.wrapT = THREE.RepeatWrapping;
  textura.anisotropy = 8;
  return textura;
}

function texturaCorcho() {
  const lienzo = document.createElement("canvas");
  lienzo.width = 128;
  lienzo.height = 256;
  const contexto = lienzo.getContext("2d");
  contexto.fillStyle = "#d48945";
  contexto.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 900; i += 1) {
    const x = ruido(i, 11) * 128;
    const y = ruido(i, 12) * 256;
    const ancho = 3 + ruido(i, 13) * 9;
    const alto = 2 + ruido(i, 14) * 6;
    const oscuro = ruido(i, 15) > 0.45;
    contexto.fillStyle = oscuro ? `rgba(92,48,22,${0.35 + ruido(i, 16) * 0.5})` : `rgba(236,186,120,${0.25 + ruido(i, 17) * 0.45})`;
    contexto.beginPath();
    contexto.ellipse(x, y, ancho, alto, ruido(i, 18) * Math.PI, 0, Math.PI * 2);
    contexto.fill();
  }
  const textura = new THREE.CanvasTexture(lienzo);
  textura.colorSpace = THREE.SRGBColorSpace;
  textura.wrapS = THREE.RepeatWrapping;
  textura.wrapT = THREE.RepeatWrapping;
  textura.anisotropy = 8;
  return textura;
}

function texturaBrasa() {
  const lienzo = document.createElement("canvas");
  lienzo.width = 32;
  lienzo.height = 64;
  const contexto = lienzo.getContext("2d");
  const cuerpo = contexto.createLinearGradient(0, 64, 0, 0);
  cuerpo.addColorStop(0, "#ffe0b0");
  cuerpo.addColorStop(0.22, "#ff5a14");
  cuerpo.addColorStop(0.62, "#9a3010");
  cuerpo.addColorStop(1, "#5c463c");
  contexto.fillStyle = cuerpo;
  contexto.fillRect(0, 0, 32, 64);
  const textura = new THREE.CanvasTexture(lienzo);
  textura.colorSpace = THREE.SRGBColorSpace;
  return textura;
}

function geometriaCeniza() {
  const geometria = new THREE.CylinderGeometry(0.066, 0.07, 1, 28, 1);
  geometria.translate(0, 0.5, 0);
  return geometria;
}

function crearCigarro() {
  const grupo = new THREE.Group();
  const radioPapel = 0.072;
  const papel = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.86, metalness: 0, map: texturaPapel() });
  const corcho = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.78, metalness: 0, map: texturaCorcho() });
  const mapaBrasa = texturaBrasa();
  const materialBrasa = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    map: mapaBrasa,
    emissive: "#ff5a18",
    emissiveMap: mapaBrasa,
    emissiveIntensity: 0,
    roughness: 0.62,
  });
  const materialCarbon = new THREE.MeshStandardMaterial({
    color: "#9a3414",
    emissive: "#6e200c",
    emissiveIntensity: 0,
    roughness: 0.8,
  });
  const materialCasquete = new THREE.MeshStandardMaterial({ color: "#f3ead8", roughness: 0.9 });

  const papelGrupo = new THREE.Group();
  papelGrupo.position.x = ORIGEN_PAPEL;
  const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(radioPapel, radioPapel, 1, 32, 1, true), papel);
  cuerpo.rotation.z = -Math.PI / 2;
  cuerpo.position.x = 0.5;
  cuerpo.castShadow = true;
  papelGrupo.add(cuerpo);
  papelGrupo.scale.x = LARGO_ENTERO;
  grupo.add(papelGrupo);

  const boquilla = new THREE.Mesh(new THREE.CylinderGeometry(radioPapel, radioPapel, 0.418, 32), corcho);
  boquilla.rotation.z = Math.PI / 2;
  boquilla.position.x = -0.727;
  boquilla.castShadow = true;
  grupo.add(boquilla);

  const extremo = ORIGEN_PAPEL + LARGO_ENTERO;
  const materialCeniza = new THREE.MeshStandardMaterial({
    color: "#b7b2aa",
    roughness: 0.95,
    metalness: 0,
  });
  const ceniza = new THREE.Mesh(geometriaCeniza(), materialCeniza);
  ceniza.rotation.z = -Math.PI / 2;
  ceniza.visible = false;
  ceniza.castShadow = true;
  grupo.add(ceniza);

  const brasa = new THREE.Mesh(new THREE.CylinderGeometry(0.073, 0.07, 0.032, 28), materialBrasa);
  brasa.rotation.z = -Math.PI / 2;
  brasa.position.x = extremo;
  brasa.visible = false;
  grupo.add(brasa);

  const carbon = new THREE.Mesh(new THREE.CylinderGeometry(0.069, 0.067, 0.024, 28), materialCarbon);
  carbon.rotation.z = -Math.PI / 2;
  carbon.position.x = extremo;
  carbon.visible = false;
  grupo.add(carbon);

  const casquete = new THREE.Mesh(new THREE.SphereGeometry(radioPapel, 24, 12), materialCasquete);
  casquete.scale.set(0.22, 0.92, 0.92);
  casquete.position.x = extremo - 0.01;
  casquete.castShadow = true;
  grupo.add(casquete);

  const ancla = new THREE.Object3D();
  ancla.position.set(extremo + 0.04, 0, 0);
  grupo.add(ancla);

  const luzPunta = new THREE.PointLight("#ff6a2a", 0, 1.3, 2);
  luzPunta.position.set(extremo, 0, 0);
  grupo.add(luzPunta);

  return {
    grupo,
    materialBrasa,
    materialCarbon,
    materialCasquete,
    ancla,
    luzPunta,
    papel: papelGrupo,
    brasa,
    carbon,
    casquete,
    ceniza,
  };
}

function crearLuces(escena) {
  escena.add(new THREE.AmbientLight("#9aafc8", 0.38));
  escena.add(new THREE.HemisphereLight("#e4eeff", "#3a2a22", 0.55));

  const sol = new THREE.DirectionalLight("#fff4e0", 2.4);
  sol.position.set(3.5, 7, 4);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  sol.shadow.camera.near = 0.5;
  sol.shadow.camera.far = 20;
  sol.shadow.camera.left = -6;
  sol.shadow.camera.right = 6;
  sol.shadow.camera.top = 6;
  sol.shadow.camera.bottom = -6;
  escena.add(sol);

  const contra = new THREE.DirectionalLight("#9eb6dd", 0.9);
  contra.position.set(-4, 3, -3);
  escena.add(contra);
}

function crearSuelo(escena) {
  const suelo = new THREE.Mesh(
    new THREE.CylinderGeometry(3.2, 3.4, 0.22, 72),
    new THREE.MeshStandardMaterial({ color: "#1a2838", roughness: 0.9, metalness: 0.04 }),
  );
  suelo.position.y = ALTURA_MESA - 0.11;
  suelo.receiveShadow = true;
  escena.add(suelo);

  const rejilla = new THREE.GridHelper(6, 12, "#355070", "#1c2c40");
  rejilla.position.y = ALTURA_MESA + 0.012;
  const materiales = Array.isArray(rejilla.material) ? rejilla.material : [rejilla.material];
  for (const material of materiales) {
    material.transparent = true;
    material.opacity = 0.4;
  }
  escena.add(rejilla);
}
```

**style.css**

```css
:root {
  color-scheme: dark;
  --fondo: #07101c;
  --panel: rgba(8, 14, 24, 0.78);
  --linea: rgba(214, 228, 255, 0.14);
  --texto: #edf3fb;
  --suave: #9aabc2;
  --acento: #f0d78c;
  font-family: "Segoe UI", system-ui, sans-serif;
}

* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  height: 100%;
  background: var(--fondo);
  color: var(--texto);
  overflow: hidden;
}

button {
  font: inherit;
}

button:focus-visible {
  outline: 2px solid var(--acento);
  outline-offset: 2px;
}

#vista {
  position: fixed;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

#pie {
  position: fixed;
  right: 16px;
  bottom: 16px;
  left: 16px;
  z-index: 2;
  display: flex;
  align-items: flex-end;
  gap: 12px;
  pointer-events: none;
}

#camara {
  flex: 0 0 240px;
  width: 240px;
  height: auto;
  min-height: 148px;
  object-fit: cover;
  pointer-events: none;
  background: #0b121c;
  border: 1px solid var(--linea);
  border-radius: 16px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
  transform: scaleX(-1);
}

#camara:not(.visible) {
  display: none;
}

#panel {
  position: fixed;
  top: 10px;
  right: 10px;
  left: 10px;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  width: auto;
  padding: 10px 12px;
  background: var(--panel);
  border: 1px solid var(--linea);
  border-radius: 18px;
  backdrop-filter: blur(16px);
}

.marca {
  margin: 0;
  color: var(--acento);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

#nombre-gesto {
  margin: 0;
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.03em;
}

#panel #lados,
#panel #accion,
#panel #sensores {
  margin: 0;
}

#accion,
#sensores,
.nota,
.pista,
.error {
  margin: 4px 0 0;
  color: var(--suave);
  font-size: 13px;
  line-height: 1.35;
}

.manos {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  width: min(220px, 100%);
  margin-top: 0;
}

.tarjeta .manos {
  width: 100%;
  margin-top: 12px;
}

.manos button {
  border: 1px solid var(--linea);
  border-radius: 10px;
  padding: 8px 10px;
  color: var(--texto);
  background: transparent;
  cursor: pointer;
}

.manos button.activo {
  color: #241c08;
  background: var(--acento);
  border-color: transparent;
}

#activar-mini,
#activar,
#probar {
  border: 0;
  border-radius: 12px;
  cursor: pointer;
}

#activar-mini {
  margin-top: 0;
  padding: 8px 12px;
  font-weight: 650;
  color: #241c08;
  background: var(--acento);
}

#activar-mini:disabled,
#activar:disabled {
  cursor: progress;
  opacity: 0.65;
}

#leyenda {
  position: fixed;
  top: 108px;
  left: 16px;
  width: fit-content;
  max-width: min(340px, calc(100vw - 32px));
  margin: 0;
  padding: 8px 10px 9px;
  background: var(--panel);
  border: 1px solid var(--linea);
  border-radius: 14px;
  backdrop-filter: blur(16px);
}

#leyenda p {
  margin: 4px 0 0;
  color: var(--suave);
  font-size: 12px;
  line-height: 1.4;
}

#leyenda strong {
  color: var(--texto);
  font-weight: 650;
}

#arranque {
  position: fixed;
  inset: 0;
  z-index: 3;
  display: grid;
  place-items: center;
  pointer-events: none;
  background: linear-gradient(180deg, rgba(7, 16, 28, 0.12), rgba(7, 16, 28, 0.62));
}

#arranque[hidden] {
  display: none;
}

.tarjeta {
  width: min(460px, calc(100vw - 32px));
  padding: 26px 26px 22px;
  pointer-events: auto;
  background: rgba(8, 14, 24, 0.9);
  border: 1px solid var(--linea);
  border-radius: 22px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.4);
}

.tarjeta h2 {
  margin: 8px 0 0;
  font-size: 32px;
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.12;
}

.tarjeta p {
  line-height: 1.5;
}

#activar,
#probar {
  width: 100%;
  margin-top: 12px;
  padding: 12px 16px;
  font-weight: 650;
}

#activar {
  color: #241c08;
  background: var(--acento);
}

#probar {
  color: var(--texto);
  background: transparent;
  border: 1px solid var(--linea);
}

.error {
  color: #ffb4a8;
}

@media (max-width: 720px) {
  #pie {
    left: 10px;
    right: 10px;
    bottom: 10px;
    gap: 8px;
  }

  #camara {
    flex-basis: 128px;
    width: 128px;
    min-height: 96px;
  }

  #leyenda {
    left: 10px;
    max-width: min(280px, calc(100vw - 32px));
  }
}
```

**vision.js**

```js
import { FaceLandmarker, FilesetResolver, GestureRecognizer } from "@mediapipe/tasks-vision";

// La versión del wasm tiene que coincidir con la del package.json.
const VERSION = "0.10.20";
const WASM = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${VERSION}/wasm`;
const MODELO_MANO =
  "https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task";
const MODELO_CARA =
  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";

const VACIO = { manos: { izquierda: null, derecha: null }, cara: null };

let lectorManos;
let lectorCara;
let ultimoTiempo = -1;

export async function prepararVision() {
  const vision = await FilesetResolver.forVisionTasks(WASM);
  // CPU a propósito: el espacio 3D ya usa la tarjeta gráfica.
  lectorManos = await GestureRecognizer.createFromOptions(vision, {
    baseOptions: { modelAssetPath: MODELO_MANO, delegate: "CPU" },
    runningMode: "VIDEO",
    numHands: 2,
  });
  lectorCara = await FaceLandmarker.createFromOptions(vision, {
    baseOptions: { modelAssetPath: MODELO_CARA, delegate: "CPU" },
    runningMode: "VIDEO",
    numFaces: 1,
    outputFaceBlendshapes: false,
    outputFacialTransformationMatrixes: false,
  });
}

export function leerFrame(video) {
  if (!lectorManos || !lectorCara || video.readyState < 2 || video.videoWidth === 0) return VACIO;

  const tiempo = siguienteTiempo();
  try {
    const manos = lectorManos.recognizeForVideo(video, tiempo);
    const caras = lectorCara.detectForVideo(video, tiempo);
    return { manos: manosDe(manos), cara: caraDe(caras) };
  } catch (error) {
    console.warn(error);
    return VACIO;
  }
}

function siguienteTiempo() {
  let tiempo = Math.round(performance.now());
  if (tiempo <= ultimoTiempo) tiempo = ultimoTiempo + 1;
  ultimoTiempo = tiempo;
  return tiempo;
}

function manosDe(resultado) {
  const salida = { izquierda: null, derecha: null };
  const marcas = resultado.landmarks ?? [];
  for (let i = 0; i < marcas.length; i += 1) {
    const categoria = resultado.handedness?.[i]?.[0];
    const nombre = categoria?.categoryName ?? "";
    // Left/Right son las manos de la persona si el vídeo no está espejado.
    const lado = nombre === "Left" ? "izquierda" : nombre === "Right" ? "derecha" : "";
    if (!lado || !marcas[i] || marcas[i].length < 21) continue;
    const mano = {
      lado,
      puntuacion: categoria?.score ?? 0,
      puntos: resultado.worldLandmarks?.[i]?.length >= 21 ? resultado.worldLandmarks[i] : marcas[i],
      muneca: marcas[i][0],
      palma: marcas[i][9],
      pellizco: puntoMedio(marcas[i][8], marcas[i][12]),
    };
    const previa = salida[lado];
    if (!previa || mano.puntuacion > previa.puntuacion) salida[lado] = mano;
  }
  return salida;
}

function puntoMedio(a, b) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: (a.z + b.z) / 2 };
}

function caraDe(caras) {
  const puntos = caras.faceLandmarks?.[0];
  if (!puntos) return null;
  const nariz = puntos[1];
  const ojoA = puntos[33];
  const ojoB = puntos[263];
  const labioAlto = puntos[13];
  const labioBajo = puntos[14];
  return {
    x: nariz.x,
    y: nariz.y,
    boca: labioAlto && labioBajo
      ? { x: (labioAlto.x + labioBajo.x) / 2, y: (labioAlto.y + labioBajo.y) / 2 }
      : { x: nariz.x, y: nariz.y + 0.06 },
    cercania: Math.hypot(ojoA.x - ojoB.x, ojoA.y - ojoB.y),
  };
}
```

# aplicacion

**vite.config.js**

```js
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  server: {
    port: 5173,
    strictPort: true,
  },
});
```

