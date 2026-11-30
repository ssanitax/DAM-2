# Arquitectura — Mecanografía del Conde Dos

## 1. Stack

| Capa | Tecnología |
|------|------------|
| UI | Angular (TypeScript, standalone components preferidos) |
| Escritorio | Electron (proceso main + preload + renderer) |
| Persistencia MVP | Almacenamiento local (JSON vía Electron `userData` / API segura desde preload) |
| Gráficas | Librería ligera en el renderer (p. ej. Chart.js o similar) |
| Periódicos | Feeds RSS/Atom públicos (sin scraping agresivo) |
| Empaquetado | Sin instalador en MVP; electron-builder/NSIS en post-MVP |

Objetivos de aprendizaje: Angular + Electron, con una estructura clara y tipada.

---

## 2. Diagrama lógico

```mermaid
flowchart LR
  subgraph desktop [Electron]
    Main[Main process]
    Preload[Preload bridge]
  end
  subgraph ui [Angular]
    Profiles[Perfiles]
    FreeZone[Zona libre]
    Engine[Motor escritura]
    Stats[Estadisticas]
    Aids[Teclado y dedos]
  end
  Store[Almacenamiento local]
  News[Fuentes RSS periodicos]
  Main --> Preload --> ui
  Profiles --> Store
  Stats --> Store
  FreeZone --> News
  FreeZone --> Engine
  Engine --> Aids
  Engine --> Stats
```

---

## 3. Procesos Electron

### Main

- Crea la ventana `BrowserWindow`.
- Expone IPC para: leer/escribir datos de perfiles y sesiones; opcionalmente fetch de RSS si CORS lo requiere.
- Ruta de datos: `app.getPath('userData')`.

### Preload

- Bridge mínimo con `contextBridge` (sin exponer Node completo al renderer).
- API tipada: `profiles`, `sessions`, `settings`, `fetchFeed` (si aplica).

### Renderer (Angular)

- Toda la UI y el motor de mecanografía.
- No accede a `fs` directamente.

---

## 4. Módulos Angular previstos

| Área | Responsabilidad |
|------|-----------------|
| `profiles` | Crear / seleccionar / listar perfiles |
| `typing` | Motor de sesión: estado por carácter, PPM, errores, backspace |
| `keyboard` | Layout ES-España, mapa dedo↔tecla, teclado clicable |
| `free-zone` | Texto propio + selector de periódicos / aleatorio |
| `news` | Lista de fuentes RSS y extracción de texto plano |
| `stats` | Agregación por letra, dedo, confusiones; historial y gráficas |
| `audio` | Sonido al fallar |
| `core` | Modelos, almacenamiento abstracto, utilidades |

---

## 5. Modelo de datos (local)

### Perfil

```ts
interface Profile {
  id: string;
  name: string;
  createdAt: string; // ISO
  settings: {
    showKeyboard: boolean;
    showFingers: boolean;
  };
}
```

### Sesión de práctica

```ts
interface PracticeSession {
  id: string;
  profileId: string;
  mode: 'free' | 'news' | 'course'; // course reservado post-MVP
  sourceLabel?: string; // p. ej. nombre del periódico
  startedAt: string;
  finishedAt: string;
  textLength: number;
  wpm: number;
  accuracy: number; // 0–1 o 0–100 (definir en código y ser consistente)
  errorRate: number;
  // Detalle
  perKey: Record<string, { correct: number; errors: number; corrected: number }>;
  confusions: Array<{ expected: string; typed: string; count: number }>;
  perFinger: Record<string, { correct: number; errors: number; wpmEstimate?: number }>;
}
```

### Store en disco

- `profiles.json` — lista de perfiles.
- `sessions/{profileId}.json` — historial de sesiones (o un único `sessions.json` indexado).
- Formato JSON legible para depuración en desarrollo.

---

## 6. Motor de escritura

Estados por índice de carácter del texto objetivo:

- `pending` | `correct` | `corrected` | `wrong`

Reglas:

1. Pulsación correcta en un carácter aún no fallado → `correct` (verde).
2. Pulsación incorrecta → marca error, reproduce sonido; el usuario puede Backspace o avanzar.
3. Si corrige después de errar → `corrected` (naranja).
4. Si avanza dejando el error → `wrong` (rojo).

Cálculo PPM: convención habitual (caracteres / 5 / minutos), documentada en el código del motor.

Mapa de dedos: tabla estática para layout **ES-España**.

---

## 7. Periódicos (RSS)

### Enfoque

1. Lista configurable de feeds (El País, ABC, El Mundo, RTVE, etc.) donde el feed sea público.
2. Usuario elige medio o “aleatorio”.
3. Se obtiene el feed → se elige un ítem → se limpia HTML a texto plano → se recorta a una longitud razonable para practicar.
4. Si un feed falla (bloqueo, 404, CORS), se registra y se prueba el siguiente (modo aleatorio) o se muestra error claro (modo elegido).

### Por qué RSS y no scraping

- Menos frágil legalmente y técnicamente.
- Encaja con “los que no me bloqueen”.

El fetch puede hacerse desde el **main process** de Electron para evitar CORS del renderer.

---

## 8. Seguridad Electron (mínimo razonable)

- `contextIsolation: true`
- `nodeIntegration: false`
- Preload con API explícita
- No cargar URLs remotas arbitrarias en la ventana principal (solo datos RSS como texto)

---

## 9. Roadmap técnico

### MVP (este repositorio, fase actual)

1. Documentación (`docs/`, `README.md`).
2. Scaffold Angular + Electron (sin instalador).
3. Perfiles + navegación.
4. Motor de escritura + sonido al fallar.
5. Zona libre (texto propio) + toggles teclado/dedos.
6. Estadísticas + gráficas + historial.
7. Integración periódicos vía RSS.

### Post-MVP

1. Curso por dedos (umbrales 20 % fallos / 20 PPM; repetir lección entera).
2. Instalador Windows (electron-builder / NSIS).
3. Ajustes extra (silenciar sonido, temas, etc.).
4. Posible i18n.

---

## 10. Estructura de carpetas prevista

```
mecanografia_del_conde_dos/
  README.md
  docs/
    REQUISITOS.md
    ARQUITECTURA.md
  electron/
    main.ts (o .js)
    preload.ts
  src/                 # Angular
    app/
      core/
      profiles/
      typing/
      keyboard/
      free-zone/
      news/
      stats/
      audio/
  package.json
```

Los nombres exactos pueden ajustarse al generar el proyecto con Angular CLI, manteniendo estas responsabilidades.
