# Mecanografía del Conde Dos

Aplicación de escritorio para practicar mecanografía en español (*conde dos* / *con dedos*).

Construida con **Angular** + **Electron**, datos locales, teclado español de España.

## Documentación

- [Requisitos de producto y UX](docs/REQUISITOS.md)
- [Arquitectura técnica](docs/ARQUITECTURA.md)

## Alcance actual (MVP)

- Perfiles locales (varios por PC)
- Zona libre: texto propio, periódicos (RSS) y Wikipedia
- MejorIA: textos generados con **Ollama** (modelo local **elegible** en Ajustes) centrados en tus teclas peores
- Motor de escritura con feedback verde / amarillo / rojo
- Sonido al fallar
- Teclado y guía de dedos opcionales
- Estadísticas detalladas e historial con gráficas

**Aún no incluido:** curso introductorio completo e instalador Windows (ver docs).

## Requisitos de desarrollo

- Node.js 20+ (recomendado; Node 24 puede mostrar avisos de Angular)
- npm
- Para **MejorIA**: [Ollama](https://ollama.com) instalado y al menos un modelo descargado. Al abrir la app se intenta **arrancar Ollama solo** si no estaba en marcha. En Ajustes / MejorIA eliges el modelo. Ejemplo:

```bash
ollama pull gemma3
# o cualquier otro: ollama pull llama3.2
ollama list
```

## Arranque

```bash
npm install
npm start
```

Si PowerShell bloquea `npm` (`npm.ps1` / Execution Policy), usa una de estas:

- Doble clic en `arranque.cmd`
- En la terminal: `npm.cmd start`

Esto levanta Angular en `http://127.0.0.1:4200` y abre Electron apuntando a esa URL.

## Scripts útiles

| Script | Descripción |
|--------|-------------|
| `npm start` | Desarrollo: Angular + Electron |
| `npm run serve:ng` | Solo Angular en el navegador |
| `npm run build` | Build de producción del renderer |
| `npm run electron` | Build + abrir Electron con archivos locales |

## Licencia

Uso educativo / proyecto personal.
