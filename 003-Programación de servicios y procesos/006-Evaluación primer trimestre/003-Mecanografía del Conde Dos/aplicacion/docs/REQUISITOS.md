# Requisitos — Mecanografía del Conde Dos

Documento de producto y UX acordado en la fase de definición.  
Nombre: **Mecanografía del Conde Dos** (juego de palabras: *conde dos* / *con dedos*).

---

## 1. Visión

Aplicación de escritorio para aprender y practicar mecanografía en **español de España**, con:

1. Un **curso introductorio** (post-MVP) para colocar bien los dedos en todos los caracteres del teclado.
2. Una **zona libre** (MVP) para practicar con texto propio o textos tomados de periódicos / Wikipedia.
3. Una sección **MejorIA** que usa **Ollama** (modelo local **elegible** por el usuario) para generar textos con sentido centrados en las teclas con más fallos.

Estética: **elegante y educativa**. Idioma de la interfaz: **solo español** (ampliación de idiomas posible más adelante).

---

## 2. Plataforma y tecnología

| Decisión | Valor |
|----------|--------|
| Framework UI | Angular (TypeScript) — objetivo de aprendizaje |
| Escritorio | Electron — objetivo de aprendizaje |
| SO objetivo | Windows |
| Datos | Solo locales en el PC (sin cuentas online en esta fase) |
| Instalador | **Fuera del MVP** (se documenta para más adelante) |

---

## 3. Teclado

- Distribuciones soportadas:
  - **Español (España)** (`es-ES`)
  - **Español (Latinoamérica)** (`es-LATAM`)
- Por defecto la app **detecta el layout activo de Windows** (no el idioma del sistema) y dibuja el teclado / guía de dedos en consecuencia.
- En **Ajustes** se puede forzar un layout o dejar **Automática (sistema)**.
- Si el teclado del SO no está soportado, se usa `es-ES` y se muestra un aviso.
- El mapeo dedo ↔ tecla y el plan de Mayús/tildes deben respetar la distribución activa.

---

## 4. Perfiles

- Varios **perfiles por PC** (p. ej. distintos usuarios en la misma máquina).
- Progreso, sesiones y estadísticas se guardan **por perfil**.
- Sin autenticación online.

---

## 5. Zona libre (MVP)

### 5.1 Fuentes de texto

- Pegar o escribir **texto propio**.
- Textos desde **periódicos españoles**:
  - Lista fija de medios (El País, ABC, El Mundo, etc., según disponibilidad).
  - El usuario puede **elegir** un medio o pedir **aleatorio**.
  - Priorizar fuentes que **no bloqueen** (p. ej. RSS / feeds públicos). Si un medio no es viable, se omite o se sustituye.
- Textos desde **Wikipedia en español** (API pública, artículo aleatorio).

### 5.2 Evaluación

- Es **práctica libre**: no hay umbral de “aprobado”.
- Al terminar (o al consultar resultados) se muestran **estadísticas detalladas** (ver §7).

### 5.3 MejorIA (Ollama · modelo local elegible)

- Apartado propio en la navegación (**MejorIA**).
- Requiere **Ollama** instalado en el PC (`http://127.0.0.1:11434`).
- Al **arrancar la aplicación** (Electron), si Ollama no responde se intenta **arrancar automáticamente** (`ollama serve`). Si no está instalado o falla el arranque, la UI lo indica.
- El usuario **elige qué modelo** de los que tenga instalados en Ollama quiere usar (selector en **Ajustes** y también en **MejorIA**). El valor se guarda **por perfil**.
- Predeterminado sugerido: **`gemma3`** (`ollama pull gemma3`). Puede usar cualquier otro modelo ya descargado (`ollama list`), p. ej. `llama3.2`, `qwen2.5`, etc.
- Si no hay modelos o el elegido no está instalado, la UI lo indica y no deja generar hasta resolverlo (instalar un modelo o cambiar de modelo).
- Toma los **15 peores** del perfil (ponderados en el tiempo; distingue mayúsculas de minúsculas e incluye la tecla **Mayús** cuando se olvida el Shift) y pide al modelo un texto en español **con sentido**, que force la práctica de esos caracteres.
- Ese ranking es **el mismo** que el de Estadísticas (top 10 allí / top 15 aquí): cuenta **todas** las sesiones del perfil (zona libre, periódicos, Wikipedia y MejorIA).
- La sesión se guarda en el historial como el resto.

---

## 6. Motor de escritura y feedback visual

### 6.1 Corrección

El usuario **puede corregir** con Backspace o **dejar el error** y seguir.

### 6.2 Colores por carácter

| Estado | Color | Significado |
|--------|--------|-------------|
| Bien a la primera | **Verde** | Pulsación correcta sin haber fallado antes en ese carácter |
| Corregido | **Naranja** | Hubo error y luego se corrigió |
| Mal sin corregir | **Rojo** | Error dejado sin corregir |

### 6.3 Sonido

- Sonido **solo al fallar**.
- (Opcional futuro: silenciar en ajustes.)

### 6.4 Ayudas visuales (opcionales, conmutables)

1. **Teclado en pantalla**
   - Se puede mostrar u ocultar.
   - Al hacer clic en una tecla, se **ilumina / cambia de color**.
2. **Guía de dedos**
   - Se puede mostrar u ocultar.
   - El dedo correspondiente se muestra **encima de la tecla** que toca pulsar.

---

## 7. Estadísticas e historial

Objetivo: información **útil y precisa** para mejorar.

### 7.1 Métricas deseadas

- Velocidad (**PPM** — palabras por minuto).
- Precisión / porcentaje de fallos.
- Fallos **por letra**.
- Confusiones: pulsaste **X** cuando tocaba **Y**.
- Fallo y velocidad **por dedo**.
- Cualquier agregación similar que ayude al aprendizaje.

### 7.2 Historial

- Historial en el tiempo con **gráficas** de evolución (por perfil).
- Sesiones asociadas a fecha y modo (zona libre; más adelante también curso).

---

## 8. Curso introductorio (POST-MVP — no implementar aún)

Inspirado en **EdClub** / TypingClub, estructurado **por dedos** (meñiques, anulares, etc.), no solo por filas.

### 8.1 Umbrales iniciales (aprendizaje básico de cada letra nueva)

| Criterio | Valor |
|----------|--------|
| Fallos máximos | **20 %** |
| Velocidad mínima | **20 PPM** |

### 8.2 Si no se cumple el mínimo

- **Repetir la lección entera** (no solo el fragmento fallado).

### 8.3 Progreso entre lecciones

- Pendiente de confirmar al implementar: bloqueo estricto vs. recomendado con aviso. Preferencia hablada: llegar a un mínimo para avanzar (estilo EdClub).

### 8.4 Alcance futuro

- Cubrir **todos los caracteres** del teclado español de España (letras, números, signos, tildes, etc.).

---

## 9. Instalador (POST-MVP — no implementar aún)

- Empaquetado Windows con instalador (p. ej. electron-builder / NSIS).
- En el MVP la app se ejecuta en modo desarrollo / empaquetado básico sin instalador formal.

---

## 10. Alcance del MVP vs fuera de alcance

### Incluido en MVP

- [x] Documentación de requisitos y arquitectura
- [x] Shell Electron + Angular
- [x] Perfiles locales múltiples
- [x] Motor de escritura (verde / naranja / rojo + sonido al fallar)
- [x] Zona libre (texto propio)
- [x] Ayudas: teclado y dedos opcionales
- [x] Estadísticas detalladas + historial con gráficas
- [x] Textos desde periódicos (fuentes no bloqueantes / RSS)

### Fuera del MVP

- Curso introductorio completo
- Instalador Windows
- Cuentas online / sincronización
- Idiomas distintos del español
- Distribuciones de teclado distintas de las soportadas (`es-ES`, `es-LATAM`)

---

## 11. Métricas de acierto

- **Acierto real:** solo caracteres bien a la primera (sin haber fallado antes en esa posición).
- **Acierto:** caracteres dejados bien al final (verde + naranja; el rojo cuenta como fallo).

### Ponderación temporal

Las medias del teclado, top fallos y tarjetas resumen dan **más peso a sesiones recientes**.  
El peso se reduce a la mitad cada ~**2,5 semanas** (a ~1 mes queda ~1/3; a ~2 meses, ~1/9).  
Las gráficas de evolución (PPM y aciertos) muestran la **media por día**; si un día no hay práctica, se mantiene el valor del **último día con sesiones**.

## 12. Parametrización

### Ya en ajustes

- Tamaño del texto de práctica (por defecto **20 px**, configurable 10–28)
- Mostrar teclado / guía de dedos
- **Modelo de Ollama** para MejorIA (lista de modelos instalados en el PC)

### Pendiente

- Sonido al fallar: on/off y volumen
- Longitud del texto de periódicos (corto / medio / largo)
- Medios favoritos / excluidos
- Modo estricto (obligar a corregir) vs dejar errores
- Tras terminar: quedarse en el resumen o ir automático a estadísticas
- Umbrales del curso (cuando exista): % fallos y PPM mínimos

## 13. Historial de decisiones (resumen de la conversación)

1. Tecnología: Angular para aprenderlo.
2. Escritorio con Electron (instalador más adelante).
3. Datos solo locales.
4. Teclado español de España.
5. Curso por dedos, estilo EdClub, con mínimos (post-MVP).
6. Periódicos: lista fija + aleatorio; los que no bloqueen.
7. Letra nueva (curso): ≤20 % fallos, ≥20 PPM; repetir lección entera.
8. Teclado y dedos opcionales; clic en tecla la resalta.
9. Zona libre con stats muy detalladas.
10. Historial con gráficas; varios perfiles.
11. Corregir o dejar mal → naranja / rojo / verde; sonido al fallar.
12. Nombre juego de palabras; estilo elegante y educativo; UI solo español.
13. MVP: todo menos instalador y curso básico; documentar primero.
