# Reporte de proyecto

## Información de generación

- **Fecha:** 1/12/2026, 14:59:41
- **Proyecto documentado:** `aplicacion`
- **Generador:** jocarsa | documentacion
- **Procesamiento:** local en navegador

## Estructura del proyecto

```text
└── aplicacion
    ├── Imagen pegada.png
    ├── README.md
    ├── css
    │   └── estilo.css
    ├── data
    │   ├── clientes.json
    │   ├── datos.json
    │   ├── entidades.json
    │   ├── graficos.json
    │   ├── menu.json
    │   ├── pedidos.json
    │   └── productos.json
    ├── favicon.svg
    ├── formularios.html
    ├── index.html
    ├── js
    │   ├── componentes.js
    │   ├── demo-ui.js
    │   ├── iconos.js
    │   └── tema.js
    ├── login.html
    ├── ollama.php
    ├── templates
    │   ├── article.html
    │   ├── celda.html
    │   ├── fila.html
    │   ├── formulario-ui.html
    │   ├── formulario.html
    │   ├── nav.html
    │   └── toast.html
    └── toasts.html
```

## Bases de datos SQLite

Esta sección documenta únicamente el esquema. No se vuelcan registros ni datos de usuario.

No se han encontrado bases SQLite.

## Código (intercalado)

## aplicacion/css

**estilo.css**

```css
@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,700&family=Outfit:wght@400;500;600&display=swap");
:root {
  --tono:268;
  --saturacion:42%;
  --brillo:18%;
  --escalon:20%;
  --relleno:12px;
  --texto:13px;
  --chaflan:16px;
  --carbon:#3a2a22;
  --carbon-2:#4e3a30;
  --carbon-3:#6d5648;
  --columna:#efe4d6;
  --papel:#f7f1e8;
  --papel-2:#fffaf4;
  --linea:#e4d5c4;
  --tinta:#241812;
  --muted:#6f5c50;
  --violeta:#9a4b2b;
  --lavanda:#f3d7c4;
  --acento:#c4622d;
  --color0:#2c211c;
  --color:var(--carbon);
  --color2:var(--carbon-2);
  --color3:var(--papel);
  --color4:#efe4d6;
  --texto-nav:#f4f4f5;
  --ancho-nav:210px;
  --ancho-section:260px;
  --alto-header:64px;
  --fondo:var(--papel);
  --superficie:#fffaf4;
  --superficie-2:#f3eadf;
  --superficie-3:var(--columna);
  --tinta-ui:var(--tinta);
  --muted-ui:var(--muted);
  --linea-ui:var(--linea);
  --acento-ui:#c4622d;
  --acento-2:#e08a52;
  --acento-3:#f3c7a6;
  --acento-suave:#f8efe6;
  --lavanda-ui:#f3d7c4;
  --sobre:#ffffff;
  --pista:#eadfd2;
  --trazo:#c4622d;
  --trazo-suave:#e08a52;
  --radio:10px;
  --sombra:0 10px 28px rgba(58,32,22,.08);
  --fuente-ui:Outfit,Arial,sans-serif;
  --fuente-marca:Fraunces,Georgia,serif
}
* {
  box-sizing:border-box
}
html,body {
  width:100%;
  height:100%;
  margin:0
}
.jocarsa-iu {
  font-family:var(--fuente-ui);
  font-weight:500;
  font-size:var(--texto);
  display:flex;
  flex-direction:column;
  overflow:hidden;
  background:var(--color3)
}
header {
  height:var(--alto-header);
  flex:none;
  background:var(--color);
  display:flex;
  align-items:center;
  gap:12px;
  padding:12px;
  color:var(--texto-nav)
}
.corporativo {
  display:flex;
  align-items:center;
  gap:10px;
  flex:1
}
.corporativo img {
  width:28px;
  height:28px
}
.corporativo h1 {
  font-size:20px;
  font-weight:bold;
  margin:0
}
header input,header button {
  border:0;
  padding:8px 10px;
  background:var(--color2);
  color:inherit;
  outline:none
}
header input {
  min-width:260px;
  background:var(--color0)
}
main {
  display:flex;
  flex:1;
  min-height:0
}
nav,section {
  position:relative;
  display:flex;
  flex-direction:column;
  gap:10px;
  padding:12px;
  background:var(--color);
  color:white;
  overflow:hidden;
  flex:none;
  transition:width .25s
}
nav {
  width:var(--ancho-nav)
}
section {
  width:var(--ancho-section);
  background:var(--color2);
  color:#111;
  padding-left:3px;
}
.titulo-columna {
  font-weight:bold;
  opacity:.75
}
.contenido-columna {
  display:flex;
  flex-direction:column;
  gap:10px;
  overflow:auto;
  min-height:0
}
.contenido-columna a,.contenido-columna article {
  display:flex;
  align-items:center;
  gap:9px;
  padding:9px;
  background:var(--color2);
  color:inherit;
  text-decoration:none;
  cursor:pointer;
  clip-path:polygon(0 0,calc(100% - var(--chaflan)) 0,100% var(--chaflan),100% 100%,0 100%);
  transition:.2s
}
.contenido-columna article {
  background:var(--color3)
}
.contenido-columna .activo {
  transform:translateX(8px);
}
.ficha {
  width:28px;
  height:28px;
  display:grid;
  place-items:center;
  border-radius:50%;
  color:white;
  font-weight:bold;
  flex:none
}
.minimizar {
  position:absolute;
  right:5px;
  bottom:5px;
  border:0;
  width:28px;
  height:28px;
  cursor:pointer
}
.compacto {
  width:58px!important
}
.compacto .titulo-columna,.compacto .etiqueta {
  display:none
}
.compacto .contenido-columna {
  overflow:hidden
}
.separador {
  width:5px;
  cursor:col-resize;
  background:var(--color0);
  flex:none
}
.escenario {
  flex:1;
  min-width:0;
  padding:14px;
  overflow:auto;
  background:var(--color3);
  padding-left: 5px;position:relative;z-index:1000;
}
table {
  width:100%;
  border-collapse:collapse;
  background:white
}
caption {
  text-align:left;
  padding:12px;
  background:var(--color2);
  font-weight:bold
}
th,td {
  padding:10px;
  border-bottom:1px solid #ddd;
  text-align:left
}
thead {
  background:var(--color)
}
tbody tr:hover {
  background:#f1f1f1
}
.panel {
  background:white;
  padding:16px;
  max-width:1000px
}
.campos {
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
  gap:12px
}
.campo {
  display:flex;
  flex-direction:column;
  gap:5px
}
.campo input,.campo textarea,.campo select {
  padding:9px;
  border:1px solid #bbb
}
.campo textarea {
  min-height:90px
}
.acciones {
  display:flex;
  gap:8px;
  margin-top:14px
}
.acciones button {
  padding:9px 14px;
  border:0;
  background:var(--color);
  color:white
}
.drag-over {
  outline:3px dashed var(--color0)
}
.estado {
  margin:0 0 10px;
  padding:8px;
  background:rgba(255,255,255,.55)
}
/* =========================================================
   REGLAS 010: SEPARADORES + MENUS CONTRAIDOS
   ========================================================= */
nav,section {
  transition:width .3s ease,flex-basis .3s ease,padding .3s ease
}
.separador {
  flex:0 0 7px;
  width:7px;
  min-width:7px;
  padding:0;
  cursor:col-resize;
  position:relative;
  z-index:4;
  transition:background .3s ease
}
nav + .separador {
  background:var(--color2)
}
section + .separador {
  background:var(--color3)
}
.separador:hover {
  background:var(--color4)
}
body.redimensionando {
  cursor:col-resize;
  user-select:none
}
body.redimensionando * {
  cursor:col-resize!important
}
.minimizar {
  position:absolute;
  bottom:var(--relleno);
  left:var(--relleno);
  right:var(--relleno);
  width:auto;
  height:28px;
  border:0;
  background:var(--color2);
  color:inherit;
  cursor:pointer;
  font:inherit;
  z-index:20;
  transition:left .3s,right .3s,width .3s,background .3s
}
section .minimizar {
  background:var(--color3)
}
.minimizar:hover {
  background:var(--color4)
}
nav.compacto,section.compacto {
  flex-basis:52px!important;
  width:52px!important;
  padding-left:6px;
  padding-right:6px;
  align-items:center
}
nav.compacto .contenido-columna,section.compacto .contenido-columna {
  width:40px;
  overflow:hidden;
  align-items:center
}
nav.compacto .contenido-columna a,section.compacto .contenido-columna article {
  width:40px!important;
  min-width:40px;
  max-width:40px;
  height:40px;
  min-height:40px;
  max-height:40px;
  padding:6px;
  justify-content:center;
  overflow:hidden;
  flex:none;
  transform:none!important
}
nav.compacto .titulo-columna,section.compacto .titulo-columna,nav.compacto .etiqueta,section.compacto .etiqueta {
  display:none
}
nav.compacto .minimizar,section.compacto .minimizar {
  left:6px;
  right:6px;
  width:40px
}
/* =========================================================
   LIBRERIA: FORMULARIOS
   ========================================================= */
.ju-card {
  background:white;
  padding:18px;
  clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%)
}
.ju-form-grid {
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:16px;
  margin-top:16px
}
.ju-form-full {
  grid-column:1/-1
}
.ju-form-grid label {
  display:flex;
  flex-direction:column;
  gap:8px;
  font-size:14px;
  font-weight:500
}
.ju-form-grid input,.ju-form-grid select,.ju-form-grid textarea {
  width:100%;
  border:1px solid #d8dfeb;
  background:#f8fafc;
  color:#172033;
  padding:12px 14px;
  font:inherit;
  outline:none;
  clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%)
}
.ju-form-grid textarea {
  min-height:110px;
  resize:vertical
}
.ju-form-grid input:focus,.ju-form-grid select:focus,.ju-form-grid textarea:focus {
  border-color:var(--color);
  box-shadow:0 0 0 4px color-mix(in srgb,var(--color) 18%,transparent);
  background:white
}
.ju-check {
  display:inline-flex!important;
  flex-direction:row!important;
  align-items:center;
  gap:10px!important
}
.ju-check input {
  width:18px!important;
  height:18px;
  clip-path:none!important
}
.ju-btn {
  border:0;
  padding:11px 16px;
  background:var(--color);
  color:white;
  cursor:pointer;
  font:inherit;
  clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%)
}
.ju-btn.secondary {
  background:var(--color2);
  color:#111
}
.ju-button-row {
  display:flex;
  gap:10px;
  flex-wrap:wrap;
  margin-top:16px
}
/* LOGIN jocarsa-iu */
.ju-login-page {
  min-height:100vh;
  display:flex;
  align-items:center;
  justify-content:center;
  background:radial-gradient(circle at top left,var(--color4),transparent 35%),linear-gradient(180deg,var(--color3),var(--color4));
  padding:30px
}
.ju-login-layout {
  width:min(920px,100%);
  display:grid;
  grid-template-columns:minmax(280px,400px) minmax(320px,520px);
  gap:24px
}
.ju-login-side,.ju-login-card {
  padding:28px;
  clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%)
}
.ju-login-side {
  background:linear-gradient(180deg,var(--color0),var(--color));
  color:white;
  display:flex;
  flex-direction:column;
  justify-content:center
}
.ju-login-card {
  background:white
}
.ju-login-brand {
  text-align:center
}
.ju-login-brand img {
  width:72px;
  height:72px
}
.ju-login-product-title {
  font-size:28px;
  margin:12px 0 6px
}
.ju-login-card h2 {
  margin-top:0
}
.ju-login-actions {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:14px
}
.ju-text-link {
  color:var(--color);
  font-weight:bold;
  text-decoration:none
}
/* TOASTS jocarsa-iu */
.ju-toast-stack {
  position:fixed;
  right:22px;
  bottom:22px;
  z-index:1000;
  width:min(420px,calc(100vw - 44px));
  display:flex;
  flex-direction:column;
  gap:12px;
  pointer-events:none
}
.ju-toast {
  pointer-events:auto;
  position:relative;
  display:grid;
  grid-template-columns:42px 1fr auto;
  gap:12px;
  align-items:start;
  padding:14px;
  background:rgba(255,255,255,.97);
  box-shadow:0 18px 38px rgba(0,0,0,.14);
  clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%);
  transform:translateX(22px);
  opacity:0;
  animation:juToastIn .28s ease forwards
}
.ju-toast:before {
  content:"";
  position:absolute;
  left:0;
  top:0;
  bottom:0;
  width:7px;
  background:#3b82f6
}
.ju-toast.is-success:before {
  background:#22c55e
}
.ju-toast.is-warning:before {
  background:#f59e0b
}
.ju-toast.is-danger:before {
  background:#ef4444
}
.ju-toast-icon {
  width:42px;
  height:42px;
  display:grid;
  place-items:center;
  background:var(--color3);
  font-weight:800
}
.ju-toast-title {
  margin:0 0 3px;
  font-weight:800
}
.ju-toast-text {
  margin:0;
  color:#667085;
  font-size:13px
}
.ju-toast-close {
  border:0;
  background:transparent;
  font-size:20px;
  cursor:pointer
}
.ju-toast.is-leaving {
  animation:juToastOut .22s ease forwards
}
@keyframes juToastIn {
  to {
    transform:translateX(0);
    opacity:1
  }
}
@keyframes juToastOut {
  to {
    transform:translateX(24px);
    opacity:0
  }
}
@media(max-width:800px) {
  .ju-form-grid,.ju-login-layout {
    grid-template-columns:1fr
  }
}
/* =========================================================
   V3 · AJUSTES DE COHERENCIA JOCARSA-IU
   ========================================================= */
html,body,button,input,select,textarea {
  font-family:var(--fuente-ui);
  font-weight:500
}
/* Las cajas de ambas columnas quedan centradas dentro de su menú. */
nav .contenido-columna,section .contenido-columna {
  align-items:center;
  width:100%
}
nav .contenido-columna>a,section .contenido-columna>article {
  width:100%;
  margin-left:auto;
  margin-right:auto
}
nav.compacto .contenido-columna,section.compacto .contenido-columna {
  margin-left:auto;
  margin-right:auto
}
/* Login: composición centrada y fondo de proyecto. jocarsa.png vive en la raíz. */
.ju-login-page {
  position:relative;
  isolation:isolate;
  min-height:100vh;
  margin:0;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:40px 20px;
  background-image:linear-gradient(rgba(215,230,227,.72),rgba(215,230,227,.72)),url('../jocarsa.png');
  background-size:cover;
  background-position:center;
  background-repeat:no-repeat;
}
.ju-login-layout {
  width:min(980px,100%);
  margin:auto;
  align-items:stretch
}
.ju-login-side,.ju-login-card {
  min-height:450px
}
.ju-login-card {
  display:flex;
  flex-direction:column;
  justify-content:center
}
.ju-login-brand {
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  text-align:center
}
/* Páginas de demostración de la librería */
.ju-demo-page {
  min-height:100vh;
  overflow:auto;
  background:var(--color3);
  color:#172033
}
.ju-demo-header {
  min-height:64px;
  background:var(--color);
  color:white;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  padding:12px 20px
}
.ju-demo-header h1 {
  margin:0;
  font-size:20px;
  font-weight:500
}
.ju-demo-header p {
  margin:3px 0 0;
  opacity:.75
}
.ju-demo-header nav {
  width:auto!important;
  background:transparent;
  padding:0;
  display:flex;
  flex-direction:row;
  gap:8px;
  overflow:visible
}
.ju-demo-header a {
  color:white;
  text-decoration:none;
  padding:10px 14px;
  background:var(--color2);
  clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%)
}
.ju-demo-main {
  width:min(1100px,calc(100% - 40px));
  margin:32px auto;
  display:grid;
  gap:20px
}
.ju-demo-grid {
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:20px
}
.ju-demo-page .ju-card h2,.ju-demo-page .ju-card h3 {
  margin-top:0
}
.ju-fieldset {
  border:1px solid #e2e8f0;
  background:#f8fafc;
  padding:16px;
  display:flex;
  flex-direction:column;
  gap:12px
}
.ju-check-group {
  display:flex;
  gap:18px;
  flex-wrap:wrap
}
@media(max-width:800px) {
  .ju-demo-grid {
    grid-template-columns:1fr
  }
  .ju-demo-header {
    align-items:flex-start;
    flex-direction:column
  }
  .ju-demo-header nav {
    flex-wrap:wrap
  }
}
/* =========================================================
   V4 · fidelidad jocarsa-iu 010
   ========================================================= */
/* Header completo: corporativo / herramientas / usuario */
header .corporativo {
  flex:1
}
header #herramientas {
  display:flex;
  gap:var(--relleno);
  align-items:center;
  justify-content:center;
  flex:2;
  height:100%
}
header #usuario {
  display:flex;
  align-items:center;
  justify-content:flex-end;
  gap:var(--relleno);
  flex:1;
  height:100%
}
header #usuario .imagen {
  width:28px;
  height:28px;
  background:var(--color2);
  border-radius:100px;
  flex:none
}
header #usuario>div:last-child {
  display:flex;
  align-items:center;
  gap:var(--relleno);
  flex:none
}
header #usuario p {
  margin:0;
  white-space:nowrap
}
header #usuario a {
  background:var(--color2);
  border:0;
  padding:calc(var(--relleno)/2);
  height:28px;
  display:flex;
  align-items:center;
  color:var(--texto-nav);
  text-decoration:none;
  font:inherit
}
/* Las fichas de letra son cuadrados achaflanados, nunca círculos */
.ficha {
  border-radius:0!important;
  clip-path:polygon(0 0,calc(100% - 7px) 0,100% 7px,100% 100%,0 100%)
}
/* El destacado atraviesa visualmente el separador, sin provocar scroll horizontal. */
nav {
  overflow:visible!important;
  z-index:3
}
nav .contenido-columna {
  overflow-y:auto;
  overflow-x:visible;
  padding-right:0
}
section {
  overflow:visible!important;
  z-index:200;
}
section .contenido-columna {
  overflow-y:auto;
  overflow-x:visible;
  padding-right:0
}
.contenido-columna .activo {
  transform:none
}
#navegacion .contenido-columna a,#entidades .contenido-columna article {
  width:100%;
  height:40px;
  flex:none;
  transition:width .3s ease,background .3s ease
}
#navegacion .contenido-columna a:hover,#entidades .contenido-columna article:hover {
  width:calc(100% + var(--relleno)*.9)
}
#navegacion .contenido-columna a.activo,#entidades .contenido-columna article.activo {
  width:calc(100% + var(--relleno)*2);
  position:relative;
  z-index:10
}
nav.compacto .contenido-columna a:hover,nav.compacto .contenido-columna a.activo,section.compacto .contenido-columna article:hover,section.compacto .contenido-columna article.activo {
  width:40px!important
}
/* Login realmente centrado + fondo jocarsa.png de la raíz */
body.ju-login-page {
  width:100%;
  height:100vh;
  min-height:100vh;
  margin:0;
  display:grid!important;
  place-items:center;
  overflow:auto;
  padding:30px;
  background:linear-gradient(rgba(235,244,243,.72),rgba(235,244,243,.72)),url('../jocarsa.png') center center/cover no-repeat fixed
}
body.ju-login-page main.ju-login-layout {
  flex:none!important;
  min-height:0!important;
  margin:0!important;
  width:min(920px,calc(100vw - 60px));
  align-self:center;
  justify-self:center
}
/* Páginas de demostración: mismo esqueleto de dos menús + escenario */
body.ju-library-page {
  font-family:var(--fuente-ui);
  font-weight:500;
  font-size:var(--texto);
  display:flex;
  flex-direction:column;
  overflow:hidden;
  background:var(--color3)
}
body.ju-library-page main {
  display:flex;
  flex:1;
  min-height:0;
  overflow:hidden
}
body.ju-library-page .library-nav {
  width:var(--ancho-nav);
  flex:0 0 var(--ancho-nav);
  background:var(--color);
  color:white;
  padding:12px;
  position:relative;
  overflow:visible;
  display:flex;
  flex-direction:column;
  gap:10px
}
body.ju-library-page .library-section {
  width:var(--ancho-section);
  flex:0 0 var(--ancho-section);
  background:var(--color2);
  color:#111;
  padding:12px 12px 12px 3px;
  position:relative;
  overflow:visible;
  display:flex;
  flex-direction:column;
  gap:10px
}
body.ju-library-page .library-nav .contenido-columna,body.ju-library-page .library-section .contenido-columna {
  overflow-y:auto;
  overflow-x:visible
}
body.ju-library-page .library-nav a,body.ju-library-page .library-section a {
  height:40px;
  flex:none;
  display:flex;
  align-items:center;
  gap:9px;
  padding:6px;
  background:var(--color2);
  color:inherit;
  text-decoration:none;
  clip-path:polygon(0 0,calc(100% - var(--chaflan)) 0,100% var(--chaflan),100% 100%,0 100%)
}
body.ju-library-page .library-section a {
  background:var(--color3)
}
body.ju-library-page .library-nav a.activo,body.ju-library-page .library-section a.activo {
  width:calc(100% + var(--relleno)*2);
  position:relative;
  z-index:10
}
body.ju-library-page .library-stage {
  flex:1;
  min-width:0;
  padding:14px;
  overflow:auto;
  background:var(--color3)
}
body.ju-library-page .library-stage>.ju-card {
  max-width:1100px
}
/* =========================================================
   V5 · continuidad entre columnas sin scroll horizontal
   ========================================================= */
/*
  No usamos un contenedor scrollable alrededor de las fichas: cuando un
  elemento activo es más ancho que su columna, overflow:auto convierte el
  desbordamiento horizontal en una barra de scroll. En jocarsa-iu el
  destacado debe poder atravesar el límite de la columna y cubrir el
  separador visualmente.
*/
.jocarsa-iu nav .contenido-columna, .jocarsa-iu section .contenido-columna, body.ju-library-page .library-nav .contenido-columna, body.ju-library-page .library-section .contenido-columna {
  overflow:visible !important;
  width:100%;
  min-width:0;
  align-items:stretch;
}
/* Las fichas normales ocupan siempre todo el ancho útil de su columna. */
.jocarsa-iu nav .contenido-columna > a, .jocarsa-iu section .contenido-columna > article, body.ju-library-page .library-nav .contenido-columna > a, body.ju-library-page .library-section .contenido-columna > a {
  width:100%;
  max-width:none;
  margin:0;
  flex:0 0 40px;
}
/* Hover y selección continúan físicamente hacia la columna siguiente. */
.jocarsa-iu nav .contenido-columna > a:hover, .jocarsa-iu section .contenido-columna > article:hover, body.ju-library-page .library-nav .contenido-columna > a:hover, body.ju-library-page .library-section .contenido-columna > a:hover {
  width:calc(100% + (var(--relleno) * .9));
  position:relative;
  z-index:9;
}
.jocarsa-iu nav .contenido-columna > a.activo, .jocarsa-iu section .contenido-columna > article.activo, body.ju-library-page .library-nav .contenido-columna > a.activo, body.ju-library-page .library-section .contenido-columna > a.activo {
  width:calc(100% + (var(--relleno) * 2));
  position:relative;
  z-index:10;
}
/* El separador queda por debajo del destacado, como en 010. */
.jocarsa-iu main .separador, body.ju-library-page main .separador {
  z-index:4
}
.jocarsa-iu nav, body.ju-library-page .library-nav {
  z-index:6
}
.jocarsa-iu section, body.ju-library-page .library-section {
  z-index:500
}
/* La columna central de las demos conserva exactamente la misma geometría
   que la columna central de index.html. */
body.ju-library-page .library-section {
  padding:var(--relleno);
  padding-left:3px;
}
body.ju-library-page .library-section .contenido-columna > a {
  padding:calc(var(--relleno) / 2);
  height:40px;
  min-height:40px;
  display:flex;
  align-items:center;
  justify-content:flex-start;
  gap:calc(var(--relleno) / 2);
  background:var(--color3);
}
/* Contraído: conserva la misma continuidad visual hacia la columna siguiente. */
.jocarsa-iu nav.compacto .contenido-columna,
.jocarsa-iu section.compacto .contenido-columna {
  width:40px;
  align-items:center;
  overflow:visible !important;
}

/* Estado normal: la ficha permanece dentro de los 40px de la columna compacta. */
.jocarsa-iu nav.compacto .contenido-columna > a,
.jocarsa-iu section.compacto .contenido-columna > article {
  width:40px !important;
  min-width:40px;
  max-width:none;
  overflow:visible;
  position:relative;
}

/* Hover: sobresale ligeramente hacia la siguiente sección. */
.jocarsa-iu nav.compacto .contenido-columna > a:hover,
.jocarsa-iu section.compacto .contenido-columna > article:hover {
  width:calc(40px + (var(--relleno) * .9)) !important;
  z-index:9;
}

/* Activo: atraviesa el separador igual que en el estado desplegado. */
.jocarsa-iu nav.compacto .contenido-columna > a.activo,
.jocarsa-iu section.compacto .contenido-columna > article.activo {
  width:calc(50px + (var(--relleno) * 2)) !important;
  z-index:10;
}


/* =========================================================
   V6 · DRAWER DERECHO REDIMENSIONABLE + MODAL
   ========================================================= */
.ju-drawer-overlay{position:fixed;inset:var(--alto-header) 0 0 0;background:rgba(12,12,14,.28);z-index:70;opacity:0;pointer-events:none;transition:opacity .25s ease}
.ju-drawer-overlay.abierto{opacity:1;pointer-events:auto}
.ju-drawer{--drawer-width:440px;position:fixed;z-index:80;top:var(--alto-header);right:0;bottom:0;width:var(--drawer-width);max-width:50vw;background:white;box-shadow:-18px 0 45px rgba(0,0,0,.18);transform:translateX(calc(100% + 20px));transition:transform .3s ease;display:flex;flex-direction:column;color:#172033}
.ju-drawer.abierto{transform:translateX(0)}
.ju-drawer-resizer{position:absolute;left:-7px;top:0;bottom:0;width:7px;background:var(--color0);cursor:col-resize;z-index:3;transition:background .2s}
.ju-drawer-resizer:hover{background:var(--color)}
.ju-drawer-header{height:auto;min-height:76px;flex:none;background:var(--color);padding:14px 16px;color:white;display:flex;align-items:center;justify-content:space-between;gap:12px}
.ju-drawer-header small{display:block;opacity:.7;font-weight:700;letter-spacing:.12em;margin-bottom:3px}
.ju-drawer-header h2{margin:0;font-size:20px}
.ju-drawer-close,.ju-modal-close{border:0;background:var(--color2);color:inherit;width:36px;height:36px;font-size:24px;cursor:pointer;flex:none}
.ju-drawer-body{padding:18px;overflow:auto;flex:1;min-height:0;background:var(--color3)}
.ju-drawer-body .ju-card{min-height:100%}
.ju-drawer-body .ju-form-grid{grid-template-columns:1fr}
.ju-drawer-body .ju-form-full{grid-column:auto}
.ju-drawer.ju-drawer-dos-columnas .ju-drawer-body .ju-form-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.ju-drawer.ju-drawer-dos-columnas .ju-drawer-body .ju-form-full{grid-column:1/-1}
.ju-row-editable{cursor:pointer}
.ju-row-editable:hover{background:color-mix(in srgb,var(--color2) 35%,white)!important}
.ju-row-editable:after{content:""}
.ju-modal-layer{position:fixed;inset:0;z-index:120;display:grid;place-items:center;opacity:0;pointer-events:none;transition:opacity .22s ease;padding:24px}
.ju-modal-layer.abierto{opacity:1;pointer-events:auto}
.ju-modal-backdrop{position:absolute;inset:0;background:rgba(8,18,24,.62);backdrop-filter:blur(2px)}
.ju-modal-window{position:relative;z-index:1;width:min(650px,calc(100vw - 48px));max-height:calc(100vh - 48px);background:white;box-shadow:0 28px 80px rgba(0,0,0,.3);clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,0 100%);transform:translateY(16px) scale(.98);transition:transform .22s ease;overflow:hidden}
.ju-modal-layer.abierto .ju-modal-window{transform:none}
.ju-modal-header{height:auto;min-height:62px;background:var(--color);color:white;padding:12px 16px;display:flex;align-items:center;justify-content:space-between}
.ju-modal-header h2{margin:0;font-size:19px}
.ju-modal-body{padding:22px;max-height:calc(100vh - 120px);overflow:auto}
.ju-showcase-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:18px}
.ju-showcase-box{padding:18px;background:var(--color3);min-height:150px;clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%)}
.ju-showcase-box h3{margin-top:0}
body.redimensionando-drawer,body.redimensionando-drawer *{cursor:col-resize!important;user-select:none!important}
@media(max-width:700px){.ju-drawer{--drawer-width:50vw;max-width:50vw}.ju-showcase-grid{grid-template-columns:1fr}}


/* =========================================================
   V7 · compacto: fusionar visualmente con la sección derecha
   ========================================================= */
.jocarsa-iu nav.compacto .contenido-columna > a:hover,
.jocarsa-iu section.compacto .contenido-columna > article:hover,
.jocarsa-iu nav.compacto .contenido-columna > a.activo,
.jocarsa-iu section.compacto .contenido-columna > article.activo {
  transform:translateX(16px) !important;
}

/* =========================================================
   ssanitax · carbón, violeta y línea fina
   ========================================================= */
.marca-signo {
  width:28px;
  height:28px;
  flex:none;
  background:url("../favicon.svg?v=7") center / contain no-repeat;
  box-shadow:none
}
.marca-texto {
  display:flex;
  flex-direction:column;
  justify-content:center;
  min-width:0
}
.marca-texto h1,
.corporativo h1,
.ju-login-product-title,
.ju-drawer-header h2,
.ju-modal-header h2,
.ju-card h2,
.ju-demo-header h1,
caption {
  font-family:var(--fuente-marca);
  font-weight:700;
  letter-spacing:-.04em
}
.marca-texto h1,
.corporativo h1 {
  font-size:17px;
  font-weight:700;
  letter-spacing:-.04em;
  line-height:1;
  margin:0
}
.marca-texto p {
  margin:2px 0 0;
  font-size:10px;
  font-weight:500;
  letter-spacing:.18em;
  text-transform:uppercase;
  color:var(--lavanda);
  line-height:1;
  font-family:var(--fuente-ui)
}
header {
  background:var(--carbon);
  border-bottom:1px solid var(--carbon-3);
  height:var(--alto-header)
}
header input,
header button,
header #herramientas a {
  border:1px solid rgba(255,255,255,.1);
  background:var(--carbon-2);
  color:var(--texto-nav);
  text-decoration:none;
  font:inherit
}
header input {
  background:var(--color0)
}
header input:focus {
  border-color:var(--lavanda);
  box-shadow:0 0 0 3px rgba(109,74,223,.28)
}
header #nuevo {
  background:#fff;
  border-color:#fff;
  color:var(--carbon);
  font-weight:700
}
header #nuevo:hover {
  background:var(--columna);
  color:var(--carbon)
}
header #usuario .imagen {
  border-radius:0;
  background:var(--carbon-3);
  box-shadow:inset 0 0 0 1px rgba(221,214,254,.45)
}
header #usuario a {
  background:transparent;
  border:1px solid rgba(255,255,255,.12);
  color:var(--texto-nav);
  height:auto;
  padding:6px 8px
}
header #usuario a:hover {
  border-color:var(--lavanda);
  color:var(--lavanda)
}
.jocarsa-iu,
body.ju-library-page {
  background:var(--papel);
  color:var(--tinta)
}
nav,
body.ju-library-page .library-nav {
  background:var(--carbon);
  color:var(--texto-nav);
  border-right:1px solid var(--carbon-3)
}
section,
body.ju-library-page .library-section {
  background:var(--columna);
  color:var(--tinta);
  border-right:1px solid #d3d6de
}
.escenario,
body.ju-library-page .library-stage {
  background:var(--papel)
}
.titulo-columna {
  letter-spacing:.08em;
  text-transform:uppercase;
  font-size:11px;
  font-weight:500
}
.contenido-columna a,
.contenido-columna article,
.ju-card,
.ju-form-grid input,
.ju-form-grid select,
.ju-form-grid textarea,
.ju-btn,
.ju-login-side,
.ju-login-card,
.ju-toast,
.ju-demo-header a,
.ficha,
body.ju-library-page .library-nav a,
body.ju-library-page .library-section a,
.ju-modal-window,
.ju-showcase-box {
  clip-path:none !important;
  border-radius:0
}
.jocarsa-iu nav .contenido-columna > a,
body.ju-library-page .library-nav .contenido-columna > a {
  background:var(--carbon-2);
  color:var(--texto-nav);
  border:1px solid rgba(255,255,255,.06);
  width:100%;
  box-shadow:inset 2px 0 0 transparent
}
.jocarsa-iu section .contenido-columna > article,
body.ju-library-page .library-section .contenido-columna > a {
  background:var(--papel-2);
  color:var(--tinta);
  border:1px solid var(--linea);
  width:100%;
  box-shadow:inset 2px 0 0 transparent
}
.jocarsa-iu nav .contenido-columna > a:hover,
.jocarsa-iu section .contenido-columna > article:hover,
body.ju-library-page .library-nav .contenido-columna > a:hover,
body.ju-library-page .library-section .contenido-columna > a:hover,
.jocarsa-iu nav .contenido-columna > a.activo,
.jocarsa-iu section .contenido-columna > article.activo,
body.ju-library-page .library-nav .contenido-columna > a.activo,
body.ju-library-page .library-section .contenido-columna > a.activo {
  width:100%;
  transform:none
}
.jocarsa-iu nav .contenido-columna > a:hover,
body.ju-library-page .library-nav .contenido-columna > a:hover {
  background:var(--carbon-3);
  border-color:rgba(221,214,254,.35)
}
.jocarsa-iu nav .contenido-columna > a.activo,
body.ju-library-page .library-nav .contenido-columna > a.activo {
  background:var(--carbon-2);
  color:var(--lavanda);
  border-color:rgba(109,74,223,.4);
  box-shadow:inset 2px 0 0 var(--lavanda)
}
.jocarsa-iu section .contenido-columna > article:hover,
body.ju-library-page .library-section .contenido-columna > a:hover {
  background:#fff;
  border-color:#ddd6fe
}
.jocarsa-iu section .contenido-columna > article.activo,
body.ju-library-page .library-section .contenido-columna > a.activo {
  background:#f7f4ee;
  border-color:var(--lavanda);
  box-shadow:inset 2px 0 0 var(--acento)
}
.jocarsa-iu nav.compacto .contenido-columna > a,
.jocarsa-iu nav.compacto .contenido-columna > a:hover,
.jocarsa-iu nav.compacto .contenido-columna > a.activo,
.jocarsa-iu section.compacto .contenido-columna > article,
.jocarsa-iu section.compacto .contenido-columna > article:hover,
.jocarsa-iu section.compacto .contenido-columna > article.activo {
  width:40px !important;
  transform:none !important
}
.ficha {
  border-radius:0 !important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)
}
.separador,
nav + .separador,
section + .separador {
  background:transparent
}
.separador::after {
  content:"";
  position:absolute;
  top:0;
  bottom:0;
  left:3px;
  width:1px;
  background:var(--linea)
}
.separador:hover::after,
body.redimensionando .separador::after {
  width:2px;
  left:2px;
  background:var(--acento)
}
.minimizar {
  background:transparent;
  color:inherit;
  border:1px solid rgba(255,255,255,.12)
}
section .minimizar,
body.ju-library-page .library-section .minimizar {
  background:var(--papel-2);
  color:var(--tinta);
  border:1px solid var(--linea)
}
.minimizar:hover,
section .minimizar:hover {
  border-color:var(--acento);
  color:var(--acento);
  background:transparent
}
table {
  background:var(--papel-2);
  border:1px solid var(--linea)
}
caption {
  background:var(--papel-2);
  color:var(--tinta);
  border:1px solid var(--linea);
  border-bottom:0;
  letter-spacing:-.02em
}
thead {
  background:#f7f7f8;
  color:var(--muted)
}
th {
  font-size:11px;
  font-weight:500;
  letter-spacing:.06em;
  text-transform:uppercase
}
th,td {
  border-bottom:1px solid var(--linea)
}
tbody tr:hover,
.ju-row-editable:hover {
  background:#f7f4ee !important
}
.panel,
.ju-card {
  background:var(--papel-2);
  border:1px solid var(--linea);
  box-shadow:none
}
.campo input,
.campo textarea,
.campo select,
.ju-form-grid input,
.ju-form-grid select,
.ju-form-grid textarea {
  border:1px solid #d5d8df;
  background:#fafafa;
  color:var(--tinta);
  padding:10px 12px
}
.campo input:focus,
.campo textarea:focus,
.campo select:focus,
.ju-form-grid input:focus,
.ju-form-grid select:focus,
.ju-form-grid textarea:focus {
  border-color:var(--acento);
  box-shadow:0 0 0 3px rgba(109,74,223,.16);
  background:#fff;
  outline:none
}
.acciones button,
.ju-btn {
  background:#fff;
  color:var(--carbon);
  border:1px solid var(--carbon-3);
  font-weight:700;
  text-decoration:none;
  display:inline-flex;
  align-items:center
}
.acciones button:hover,
.ju-btn:hover {
  background:var(--columna);
  color:var(--carbon)
}
.ju-btn.secondary,
.ju-demo-header a {
  background:#fff;
  color:var(--carbon-3);
  border:1px solid var(--linea);
  font-weight:600
}
.ju-btn.secondary:hover {
  border-color:var(--carbon);
  color:var(--carbon);
  background:#fff
}
.ju-text-link {
  color:var(--violeta)
}
.ju-drawer-overlay {
  z-index:1100
}
.ju-drawer {
  z-index:1110;
  border-left:1px solid var(--linea);
  box-shadow:-12px 0 32px rgba(14,16,19,.12)
}
.ju-modal-layer {
  z-index:1200
}
.ju-toast-stack {
  z-index:1300
}
.ju-drawer-header,
.ju-modal-header,
.ju-demo-header {
  background:var(--carbon);
  color:var(--texto-nav);
  border-bottom:1px solid var(--carbon-3)
}
.ju-drawer-header small {
  color:var(--lavanda);
  letter-spacing:.16em
}
.ju-drawer-close,
.ju-modal-close {
  background:transparent;
  color:inherit;
  border:1px solid rgba(255,255,255,.14);
  width:32px;
  height:32px;
  font-size:20px;
  line-height:1
}
.ju-drawer-close:hover,
.ju-modal-close:hover {
  border-color:var(--lavanda);
  color:var(--lavanda)
}
.ju-drawer-body {
  background:var(--papel)
}
.ju-drawer-resizer {
  background:transparent
}
.ju-drawer-resizer:hover {
  background:var(--acento)
}
.ju-modal-backdrop {
  background:rgba(12,12,14,.62)
}
.ju-modal-window {
  border:1px solid rgba(255,255,255,.08);
  box-shadow:0 24px 64px rgba(12,12,14,.28)
}
.ju-showcase-box {
  background:var(--papel);
  border:1px solid var(--linea)
}
.ju-toast {
  border:1px solid var(--linea);
  box-shadow:0 12px 28px rgba(14,16,19,.08)
}
.ju-toast:before {
  width:2px;
  background:var(--acento)
}
.ju-toast-icon {
  background:var(--acento-suave);
  color:var(--violeta)
}
.ju-fieldset {
  border:1px solid var(--linea);
  background:#fafafa
}
body.ju-login-page {
  background:
    radial-gradient(980px 520px at 18% 0%,rgba(221,214,254,.55),transparent 62%),
    #5a6272 !important
}
.ju-login-side {
  background:var(--carbon-2);
  color:var(--texto-nav);
  border:1px solid rgba(255,255,255,.08)
}
.ju-login-card {
  background:var(--papel-2);
  color:var(--tinta);
  border:1px solid rgba(255,255,255,.14);
  box-shadow:0 24px 60px rgba(0,0,0,.28)
}
.ju-login-page .marca-signo,
.ju-login-brand .marca-signo {
  width:36px;
  height:36px
}
.ju-login-product-title {
  letter-spacing:-.03em;
  font-weight:800
}
.ju-login-brand .marca-texto p,
.ju-login-side .marca-sub {
  color:var(--lavanda);
  letter-spacing:.18em;
  text-transform:uppercase;
  font-size:11px;
  font-weight:500
}
.ju-demo-page {
  background:var(--papel);
  color:var(--tinta)
}
.drag-over {
  outline:1px dashed var(--acento)
}

/* =========================================================
   002 · acabado
   La paleta no se toca. El tiempo está en la lectura y en el uso.
   ========================================================= */
html,
body,
button,
input,
select,
textarea {
  line-height:1.4
}
.jocarsa-iu,
body.ju-library-page {
  font-weight:400
}
.marca-texto h1,
.corporativo h1,
.ju-login-product-title,
.ju-drawer-header h2,
.ju-modal-header h2,
.ju-card h2,
.ju-demo-header h1,
.ju-showcase-box h3,
caption,
.panel h2 {
  font-weight:700;
  line-height:1.15
}
.marca-signo {
  width:28px;
  height:28px
}
.marca-texto h1,
.corporativo h1 {
  font-size:17px
}
.marca-texto p,
.ju-login-side .marca-sub {
  margin-top:3px;
  font-size:11px;
  letter-spacing:.14em
}
header {
  gap:16px
}
header input,
header button,
header #usuario a,
header #herramientas a {
  height:36px;
  box-sizing:border-box
}
header input {
  padding:0 12px
}
header #nuevo,
header #herramientas a {
  padding:0 14px;
  display:inline-flex;
  align-items:center
}
header #usuario a {
  padding:0 10px;
  display:inline-flex;
  align-items:center
}
header input::placeholder {
  color:#b8b0a4
}
#navegacion .contenido-columna > a,
#entidades .contenido-columna > article,
body.ju-library-page .library-nav .contenido-columna > a,
body.ju-library-page .library-section .contenido-columna > a {
  height:44px;
  min-height:44px;
  line-height:1.2
}
.jocarsa-iu nav.compacto .contenido-columna > a,
.jocarsa-iu section.compacto .contenido-columna > article {
  height:40px;
  min-height:40px
}
.ficha {
  width:26px;
  height:26px;
  font-size:12px;
  line-height:1
}
.ficha svg {
  width:16px;
  height:16px;
  display:block;
  stroke-width:2
}
.titulo-columna {
  font-size:12px;
  letter-spacing:.06em
}
table {
  border-collapse:separate;
  border-spacing:0
}
#escenario th {
  letter-spacing:0
}
caption {
  padding:16px 16px 12px
}
th,
td {
  padding:12px 14px;
  line-height:1.35;
  vertical-align:middle
}
td {
  font-weight:400;
  font-variant-numeric:tabular-nums
}
th {
  font-size:11px;
  font-weight:500;
  letter-spacing:.02em;
  position:sticky;
  top:0;
  z-index:1
}
tfoot td {
  text-align:right
}
tfoot th {
  text-align:right;
  color:var(--muted);
  text-transform:none;
  letter-spacing:0;
  font-weight:500
}
tbody tr {
  transition:background .12s ease
}
.ju-fila-abierta,
.ju-row-editable.ju-fila-abierta:hover {
  background:color-mix(in srgb,var(--lavanda) 62%,white) !important;
  box-shadow:inset 3px 0 0 var(--acento)
}
.ju-vacio {
  padding:32px 16px !important;
  text-align:center;
  color:var(--muted);
  font-weight:400
}
.ju-form-grid label > span {
  color:var(--muted);
  font-size:12px;
  font-weight:500
}
.ju-form-grid input,
.ju-form-grid select,
.ju-form-grid textarea,
.campo input,
.campo textarea,
.campo select {
  line-height:1.35
}
.ju-form-grid input,
.ju-form-grid select,
.campo input,
.campo select {
  min-height:42px
}
.ju-drawer-body {
  display:flex;
  flex-direction:column
}
.ju-drawer-body .ju-card {
  flex:1;
  display:flex;
  flex-direction:column
}
.ju-drawer-body .ju-form-grid {
  flex:1;
  align-content:start
}
.ju-drawer-body .ju-button-row {
  position:sticky;
  bottom:-18px;
  z-index:2;
  margin:12px -18px -18px;
  padding:14px 18px;
  background:var(--papel-2);
  border-top:1px solid var(--linea)
}
.ju-login-actions {
  align-items:center;
  min-height:42px
}
.contenido-columna,
.escenario,
.ju-drawer-body,
.ju-modal-body {
  scrollbar-width:thin;
  scrollbar-color:var(--carbon-3) transparent
}
.contenido-columna::-webkit-scrollbar,
.escenario::-webkit-scrollbar,
.ju-drawer-body::-webkit-scrollbar,
.ju-modal-body::-webkit-scrollbar {
  width:8px;
  height:8px
}
.contenido-columna::-webkit-scrollbar-thumb,
.escenario::-webkit-scrollbar-thumb,
.ju-drawer-body::-webkit-scrollbar-thumb,
.ju-modal-body::-webkit-scrollbar-thumb {
  background:var(--carbon-3);
  border:2px solid transparent;
  background-clip:padding-box
}
.ju-eco {
  margin:14px 0 0;
  color:var(--muted);
  font-size:12px
}
.ju-evento-campo {
  display:flex;
  flex-direction:column;
  gap:8px;
  margin-top:8px
}
.ju-evento-campo input,
.ju-evento-campo select {
  width:100%;
  border:1px solid #d5d8df;
  background:#fafafa;
  color:var(--tinta);
  padding:10px 12px;
  font:inherit
}
.ju-evento-campo input:focus,
.ju-evento-campo select:focus {
  border-color:var(--acento);
  box-shadow:0 0 0 3px rgba(109,74,223,.16);
  background:#fff;
  outline:none
}
.ju-identidad-marca {
  display:flex;
  align-items:center;
  gap:14px;
  margin-top:18px;
  padding:18px;
  background:var(--carbon);
  color:#fff
}
.ju-identidad-marca .marca-signo {
  width:36px;
  height:36px
}
.ju-identidad-marca strong {
  display:block;
  font-family:var(--fuente-ui);
  font-size:22px;
  font-weight:700;
  letter-spacing:-.04em;
  line-height:1
}
.ju-identidad-marca span {
  display:block;
  margin-top:4px;
  font-size:10px;
  letter-spacing:.18em;
  text-transform:uppercase;
  color:var(--lavanda)
}
.ju-identidad-tipo {
  margin:14px 0 0;
  color:var(--muted);
  font-size:12px;
  letter-spacing:.04em
}
.ju-paleta {
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:10px;
  margin-top:16px
}
.ju-paleta span {
  display:flex;
  align-items:flex-end;
  min-height:78px;
  padding:8px;
  font-size:11px;
  border:1px solid var(--linea)
}
.tono-carbon { background:var(--carbon); color:#fff }
.tono-carbon-2 { background:var(--carbon-2); color:#fff }
.tono-columna { background:var(--columna); color:var(--tinta) }
.tono-papel { background:var(--papel); color:var(--tinta) }
.tono-violeta { background:var(--violeta); color:#fff }
.tono-lavanda { background:var(--lavanda); color:var(--tinta) }
.tono-acento { background:var(--acento); color:#fff }
.tono-tinta { background:var(--tinta); color:#fff }
@media (max-width:700px) {
  .ju-paleta { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
::selection {
  background:var(--lavanda);
  color:var(--tinta)
}
a:focus-visible,
button:focus-visible {
  outline:2px solid var(--acento);
  outline-offset:2px
}
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline:none
}

/* Acceso · ficha */
.escenario:has(.ju-login-frame) {
  display:flex;
  padding:0;
  overflow:hidden
}
.ju-login-frame {
  flex:1;
  width:100%;
  height:100%;
  border:0;
  background:var(--carbon)
}
body.ju-acceso-page {
  height:100%;
  overflow:hidden;
  background:var(--carbon);
  color:var(--tinta)
}
.acceso-ficha {
  height:100%;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:28px;
  overflow:auto;
  background:var(--carbon)
}
.acceso-ficha .hoja {
  width:min(420px,100%);
  background:var(--papel-2);
  border:1px solid rgba(255,255,255,.08);
  padding:28px 28px 32px
}
.acceso-ficha h1,
.acceso-ficha h2 {
  margin:0;
  font-weight:700;
  letter-spacing:-.04em;
  line-height:1.1
}
.acceso-ficha h2 {
  font-size:22px
}
.acceso-logo {
  display:flex;
  align-items:center;
  gap:12px;
  margin-bottom:28px
}
.acceso-logo h1 {
  font-size:22px
}
.acceso-logo p {
  margin:4px 0 0;
  font-size:10px;
  letter-spacing:.18em;
  text-transform:uppercase;
  color:var(--violeta)
}
.acceso-ayuda {
  margin:8px 0 0;
  color:var(--muted);
  font-size:13px
}
.acceso-ficha .ju-form-grid {
  grid-template-columns:1fr;
  margin-top:22px
}
.acceso-enviar {
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  gap:12px;
  margin-top:4px
}
.acceso-enviar .ju-btn {
  min-width:148px;
  justify-content:center
}

/* Gráficos: mismas tarjetas en día (gris/blanco) y en noche (oscuro) */
.sx-tablero {
  display:grid;
  grid-template-columns:minmax(0,1fr) minmax(0,1fr);
  gap:12px;
  padding:2px;
  background:transparent;
  color:var(--tinta-ui);
  border-radius:0
}
.sx-tablero > section {
  width:auto;
  max-width:none;
  flex:initial;
  position:static;
  padding:14px 16px 16px;
  background:var(--superficie);
  color:var(--tinta-ui);
  border:1px solid var(--linea-ui);
  border-radius:0;
  box-shadow:var(--sombra);
  align-items:stretch
}
.sx-tablero header {
  display:block;
  height:auto;
  min-height:0;
  padding:0;
  background:transparent;
  border:0;
  color:inherit
}
.sx-card header h2,
.sx-card h2 {
  margin:0;
  font-size:15px;
  line-height:1.2;
  color:var(--tinta-ui)
}
.sx-card header p {
  margin:3px 0 0;
  color:var(--muted-ui);
  font-size:12px;
  font-weight:500
}
.sx-kpis {
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  grid-template-rows:1fr 1fr;
  gap:10px;
  flex:1;
  margin-top:16px;
  min-height:0
}
.sx-kpis article {
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  background:var(--acento-suave);
  border-radius:0;
  padding:14px
}
.sx-kpi-icono {
  width:36px;
  height:36px;
  display:flex;
  align-items:center;
  justify-content:center;
  flex:none;
  border-radius:0;
  background:var(--superficie);
  color:var(--acento-ui)
}
.sx-kpi-icono svg {
  width:20px;
  height:20px;
  display:block
}
.sx-kpis strong {
  display:block;
  margin-top:10px;
  font-size:26px;
  line-height:1;
  letter-spacing:-.04em;
  color:var(--tinta-ui)
}
.sx-kpis strong + span,
.sx-kpis em {
  display:block;
  margin-top:4px;
  font-style:normal;
  font-size:12px;
  color:var(--muted-ui)
}
.sx-kpis em { color:var(--acento-ui) }
.sx-barras {
  display:flex;
  align-items:stretch;
  gap:4px;
  flex:1;
  min-height:180px;
  margin-top:16px
}
.sx-col {
  flex:1;
  min-width:0;
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:6px
}
.sx-hueco {
  flex:1;
  width:100%;
  display:flex;
  align-items:flex-end;
  justify-content:center;
  border-bottom:1px solid var(--linea-ui)
}
.sx-hueco i {
  display:block;
  width:8px;
  border-radius:0;
  background:var(--trazo)
}
.sx-col small {
  display:block;
  width:100%;
  margin-top:8px;
  font-family:Arial,Helvetica,sans-serif;
  font-size:9px;
  font-weight:600;
  line-height:1;
  color:var(--muted-ui);
  letter-spacing:0;
  text-align:center;
  white-space:nowrap
}
.sx-leyenda {
  display:flex;
  align-items:center;
  gap:6px;
  margin:12px 0 0;
  color:var(--muted-ui);
  font-size:12px
}
.sx-leyenda i {
  width:8px;
  height:8px;
  border-radius:0;
  background:var(--trazo)
}
.sx-rank { margin-top:8px }
.sx-fila {
  display:grid;
  grid-template-columns:32px minmax(0,1fr) 48px;
  gap:12px;
  align-items:start;
  margin-top:16px;
  font-size:13px
}
.sx-fila span,
.sx-fila em {
  color:var(--muted-ui);
  font-style:normal;
  font-size:12px;
  line-height:1.3;
  padding-top:1px
}
.sx-fila em { text-align:right }
.sx-fila strong {
  display:block;
  margin:0 0 8px;
  font-weight:600;
  line-height:1.3
}
.sx-pista {
  height:6px;
  border-radius:0;
  background:var(--pista);
  overflow:hidden
}
.sx-pista b {
  display:block;
  height:100%;
  border-radius:0
}
.sx-consultas { grid-column:1 / -1 }
.sx-cobertura {
  align-items:center;
  text-align:left
}
.sx-cobertura header,
.sx-consultas header { align-self:stretch }
.sx-cobertura svg {
  width:148px;
  height:148px;
  margin:18px auto 6px
}
.sx-consultas svg {
  width:100%;
  height:auto;
  display:block;
  margin-top:8px
}
.sx-cobertura text {
  fill:var(--tinta-ui);
  font-size:18px;
  font-weight:700;
  font-family:var(--fuente-ui)
}
.sx-consultas text {
  fill:var(--muted-ui);
  font-size:11px;
  font-family:Arial,Helvetica,sans-serif;
  font-weight:600
}
.sx-vacio { color:var(--muted-ui) }
@media(max-width:900px) {
  .sx-tablero { grid-template-columns:1fr }
  .sx-consultas { grid-column:auto }
}

/* Forma común: detalle morado, sin redondeo */
header #nuevo {
  background:var(--acento-ui);
  border-color:transparent;
  color:#fff;
  border-radius:0;
  font-weight:700
}
header #nuevo:hover {
  background:var(--violeta);
  color:#fff
}
header #tema {
  border-radius:0;
  background:transparent;
  border:1px solid rgba(221,214,254,.5);
  color:var(--lavanda);
  padding:0 12px;
  cursor:pointer
}
header #tema:hover {
  background:rgba(109,74,223,.28);
  color:#fff
}
.acceso-ficha #tema {
  margin:14px 0 0;
  height:34px;
  padding:0 12px;
  border-radius:0;
  border:1px solid #ddd6fe;
  background:var(--acento-suave);
  color:var(--violeta);
  font:inherit;
  cursor:pointer
}
.contenido-columna a,
.contenido-columna article,
.ju-card,
.ju-form-grid input,
.ju-form-grid select,
.ju-form-grid textarea,
.campo input,
.campo textarea,
.campo select,
.ju-btn,
.ju-toast,
.ju-showcase-box,
header input,
header button,
header #usuario a,
header #herramientas a {
  border-radius:0
}
.acceso-ficha .hoja,
.ju-modal-window,
table {
  border-radius:0
}
.ju-drawer {
  border-radius:0
}
.acciones button:not(.secondary),
.ju-btn:not(.secondary) {
  background:var(--acento-ui);
  color:#fff;
  border-color:transparent
}
.acciones button:not(.secondary):hover,
.ju-btn:not(.secondary):hover {
  background:var(--violeta);
  color:#fff
}

/* Noche: el tablero oscuro, en todo el proyecto */
html.modo-noche {
  color-scheme:dark;
  --carbon:#2a211c;
  --carbon-2:#3a2c24;
  --carbon-3:#5a463a;
  --columna:#2a211c;
  --papel:#241c18;
  --papel-2:#322820;
  --linea:rgba(243,215,196,.16);
  --tinta:#f8f1ea;
  --muted:#d7c4b4;
  --violeta:#c4622d;
  --lavanda:#f3d7c4;
  --texto-nav:#f8f1ea;
  --color0:#2a211c;
  --color4:#3a2c24;
  --fondo:#241c18;
  --superficie:#322820;
  --superficie-2:#3a2c24;
  --superficie-3:#2a211c;
  --tinta-ui:#f8f1ea;
  --muted-ui:#d7c4b4;
  --linea-ui:rgba(243,215,196,.16);
  --acento-ui:#e08a52;
  --acento-2:#f0b429;
  --acento-3:#f3d7c4;
  --acento-suave:rgba(196,98,45,.22);
  --lavanda-ui:#f3d7c4;
  --pista:#4a382e;
  --trazo:#f3d7c4;
  --trazo-suave:#e08a52;
  --sombra:0 12px 30px rgba(0,0,0,.28)
}
html.modo-noche body.ju-library-page .library-section {
  color:var(--tinta-ui);
  border-right-color:var(--linea-ui)
}
html.modo-noche body.ju-library-page .library-section a {
  background:var(--superficie);
  color:var(--tinta-ui);
  border-color:var(--linea-ui)
}
html.modo-noche .jocarsa-iu section .contenido-columna > article:hover,
html.modo-noche body.ju-library-page .library-section .contenido-columna > a:hover {
  background:#323a4a;
  border-color:rgba(221,214,254,.35);
  color:var(--tinta-ui)
}
html.modo-noche .jocarsa-iu section .contenido-columna > article.activo,
html.modo-noche body.ju-library-page .library-section .contenido-columna > a.activo {
  background:var(--acento-suave);
  border-color:rgba(221,214,254,.45);
  color:var(--lavanda-ui);
  box-shadow:inset 2px 0 0 var(--lavanda-ui)
}
html.modo-noche thead,
html.modo-noche #escenario th,
html.modo-noche th {
  background:var(--superficie-2);
  color:var(--muted-ui)
}
html.modo-noche table,
html.modo-noche caption {
  background:var(--superficie);
  color:var(--tinta-ui);
  border-color:var(--linea-ui)
}
html.modo-noche td {
  background:transparent;
  color:var(--tinta-ui);
  border-color:var(--linea-ui)
}
html.modo-noche tbody tr:hover,
html.modo-noche .ju-row-editable:hover {
  background:var(--acento-suave) !important
}
html.modo-noche .ju-fila-abierta,
html.modo-noche .ju-row-editable.ju-fila-abierta:hover {
  background:color-mix(in srgb,var(--violeta) 46%,var(--superficie)) !important;
  box-shadow:inset 3px 0 0 var(--lavanda-ui)
}
html.modo-noche .ju-drawer,
html.modo-noche .ju-drawer-body,
html.modo-noche .ju-drawer-body .ju-card,
html.modo-noche .ju-drawer-body .ju-button-row,
html.modo-noche .ju-modal-window,
html.modo-noche .ju-modal-body,
html.modo-noche .panel,
html.modo-noche .ju-card,
html.modo-noche .ju-showcase-box {
  background:var(--superficie);
  color:var(--tinta-ui);
  border-color:var(--linea-ui)
}
html.modo-noche .ju-toast {
  background:var(--superficie-2);
  color:var(--tinta-ui);
  border-color:var(--linea-ui)
}
html.modo-noche .campo input,
html.modo-noche .campo textarea,
html.modo-noche .campo select,
html.modo-noche .ju-form-grid input,
html.modo-noche .ju-form-grid select,
html.modo-noche .ju-form-grid textarea {
  background:var(--superficie-3);
  color:var(--tinta-ui);
  border-color:var(--linea-ui)
}
html.modo-noche .campo input:focus,
html.modo-noche .campo textarea:focus,
html.modo-noche .campo select:focus,
html.modo-noche .ju-form-grid input:focus,
html.modo-noche .ju-form-grid select:focus,
html.modo-noche .ju-form-grid textarea:focus {
  background:var(--superficie);
  border-color:var(--acento-2);
  box-shadow:0 0 0 3px rgba(139,108,240,.28)
}
html.modo-noche .ju-form-grid label,
html.modo-noche .ju-form-grid label > span,
html.modo-noche .campo {
  color:var(--muted-ui)
}
html.modo-noche .ju-btn.secondary,
html.modo-noche .ju-demo-header a {
  background:transparent;
  color:var(--lavanda-ui);
  border-color:var(--linea-ui)
}
html.modo-noche .ju-btn.secondary:hover {
  background:var(--acento-suave);
  color:#fff;
  border-color:var(--lavanda-ui)
}
html.modo-noche .acceso-ficha .hoja {
  border-color:var(--linea-ui);
  box-shadow:var(--sombra)
}
html.modo-noche .acceso-ficha #tema {
  color:var(--lavanda-ui);
  border-color:var(--linea-ui);
  background:transparent
}
html.modo-noche ::selection {
  background:var(--violeta);
  color:#fff
}
html.modo-noche .ju-fieldset {
  background:var(--superficie-2);
  color:var(--tinta-ui);
  border-color:var(--linea-ui)
}
html.modo-noche .ju-evento-campo input,
html.modo-noche .ju-evento-campo select {
  background:var(--superficie-3);
  color:var(--tinta-ui);
  border-color:var(--linea-ui)
}
html.modo-noche .sx-kpi-icono {
  background:var(--superficie-3);
  color:var(--lavanda-ui)
}
html.modo-noche .sx-kpis em { color:var(--lavanda-ui) }

/* Corte: esquinas en ángulo y más presencia violeta */
.jocarsa-iu > header,
body.ju-library-page > header {
  position:relative;
  overflow:hidden;
  border-bottom:4px solid var(--violeta);
  box-shadow:none
}
.jocarsa-iu > header::before,
body.ju-library-page > header::before {
  content:"";
  position:absolute;
  left:0;
  top:0;
  bottom:0;
  width:228px;
  background:var(--violeta);
  pointer-events:none
}
.jocarsa-iu > header > *,
body.ju-library-page > header > * {
  position:relative;
  z-index:1
}
.marca-signo {
  width:28px;
  height:28px;
  background:url("../favicon.svg?v=7") center / contain no-repeat;
  box-shadow:none;
  background-color:transparent
}
.jocarsa-iu > header .marca-texto p,
body.ju-library-page > header .marca-texto p {
  color:var(--lavanda)
}
.contenido-columna a,
.contenido-columna article,
.ju-card,
.ju-form-grid input,
.ju-form-grid select,
.ju-form-grid textarea,
.campo input,
.campo textarea,
.campo select,
.ju-btn,
.ju-toast,
.ju-showcase-box,
.ju-fieldset,
.acceso-ficha .hoja,
.ju-modal-window,
.sx-tablero > section,
.sx-kpis article,
.sx-kpi-icono,
header input,
header button,
header #usuario a,
header #herramientas a,
.minimizar,
table {
  border-radius:0 !important;
  clip-path:none !important
}
.jocarsa-iu nav .contenido-columna > a.activo,
body.ju-library-page .library-nav .contenido-columna > a.activo {
  background:var(--carbon-2);
  color:var(--lavanda);
  border-color:rgba(109,74,223,.4);
  box-shadow:inset 2px 0 0 var(--lavanda)
}
.jocarsa-iu section .contenido-columna > article.activo,
body.ju-library-page .library-section .contenido-columna > a.activo {
  background:var(--acento-suave);
  border-color:var(--linea);
  border-top:2px solid var(--violeta);
  color:var(--tinta);
  box-shadow:none
}
.sx-tablero > section,
.ju-card,
.acceso-ficha .hoja,
.ju-modal-window,
table {
  border-top-width:1px;
  filter:drop-shadow(0 10px 24px rgba(91,60,196,.12))
}
caption {
  background:var(--carbon);
  color:var(--lavanda);
  border-color:var(--carbon);
  letter-spacing:.04em
}
thead,
#escenario th {
  background:var(--acento-suave);
  color:var(--tinta)
}
.ju-drawer {
  border-radius:0 !important;
  border-left:2px solid var(--violeta);
  box-shadow:-18px 0 40px rgba(91,60,196,.18)
}
.ju-drawer-header,
.ju-modal-header {
  background:var(--carbon);
  border-bottom:1px solid rgba(109,74,223,.35);
  color:var(--texto-nav)
}
html.modo-noche .jocarsa-iu section .contenido-columna > article.activo,
html.modo-noche body.ju-library-page .library-section .contenido-columna > a.activo {
  background:var(--acento-suave);
  color:var(--lavanda-ui);
  border-color:var(--linea-ui);
  border-top:3px solid var(--lavanda-ui)
}
html.modo-noche .sx-tablero > section,
html.modo-noche .ju-card,
html.modo-noche .acceso-ficha .hoja,
html.modo-noche .ju-modal-window,
html.modo-noche table {
  filter:drop-shadow(0 12px 28px rgba(0,0,0,.35))
}
html.modo-noche caption {
  background:var(--violeta);
  color:#fff
}
html.modo-noche thead,
html.modo-noche #escenario th,
html.modo-noche th {
  background:#3a3358;
  color:var(--lavanda-ui)
}
html.modo-noche .ju-drawer {
  box-shadow:-16px 0 0 rgba(0,0,0,.35)
}

/* Columna estrecha: si el texto no cabe, queda solo el icono */
nav.solo-icono .etiqueta,
section.solo-icono .etiqueta,
nav.solo-icono .titulo-columna,
section.solo-icono .titulo-columna {
  display:none !important
}
nav.solo-icono .contenido-columna > a,
section.solo-icono .contenido-columna > article {
  justify-content:center;
  gap:0;
  overflow:hidden
}

/* =========================================================
   UD2 · chat del asistente, esquina inferior derecha
   ========================================================= */
.sx-chat {
  position:fixed;
  right:20px;
  bottom:20px;
  z-index:1600;
  width:min(380px, calc(100vw - 32px));
  height:min(560px, calc(100vh - 96px));
  display:flex;
  flex-direction:column;
  background:var(--acento-suave);
  color:var(--tinta);
  border:1px solid var(--linea);
  border-radius:18px;
  box-shadow:0 18px 50px rgba(58,32,22,.22);
  overflow:hidden
}
.sx-chat-cabeza {
  flex:none;
  display:flex;
  align-items:center;
  gap:10px;
  height:64px;
  padding:0 10px 0 14px;
  background:var(--violeta);
  color:#fff
}
.sx-chat-avatar {
  width:34px;
  height:34px;
  flex:none;
  display:grid;
  place-items:center;
  border-radius:0;
  background:url("../favicon.svg?v=7") center / contain no-repeat;
  color:transparent;
  font-size:0
}
.sx-chat-meta {
  min-width:0;
  display:flex;
  flex-direction:column;
  gap:2px
}
.sx-chat-meta strong {
  font-family:var(--fuente-marca);
  font-size:14px;
  font-weight:700;
  line-height:1.1;
  letter-spacing:-.02em
}
.sx-chat-meta small {
  font-size:11px;
  font-weight:500;
  color:var(--lavanda);
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis
}
.sx-chat-voz,
.sx-chat-cerrar {
  width:32px;
  height:32px;
  flex:none;
  border:0;
  border-radius:50%;
  background:rgba(255,255,255,.14);
  color:#fff;
  cursor:pointer;
  font:inherit;
  font-size:15px
}
.sx-chat-voz {
  margin-left:auto;
  opacity:.55
}
.sx-chat-voz.activo {
  opacity:1;
  background:rgba(255,255,255,.28)
}
.sx-chat-voz:hover,
.sx-chat-cerrar:hover {
  background:rgba(255,255,255,.34)
}
.sx-chat-hilo {
  flex:1;
  overflow:auto;
  display:flex;
  flex-direction:column;
  gap:10px;
  padding:16px 12px;
  background:
    radial-gradient(circle at 12px 12px, rgba(196,98,45,.12) 1.2px, transparent 1.3px) 0 0 / 22px 22px,
    var(--acento-suave)
}
.sx-msg {
  display:flex;
  max-width:86%
}
.sx-msg-bot {
  align-self:flex-start
}
.sx-msg-usuario {
  align-self:flex-end
}
.sx-msg-burbuja {
  padding:10px 12px;
  border-radius:16px;
  font-size:13px;
  font-weight:500;
  line-height:1.45;
  box-shadow:0 1px 1px rgba(23,16,43,.06)
}
.sx-msg-bot .sx-msg-burbuja {
  background:#fff;
  color:var(--tinta);
  border-bottom-left-radius:4px
}
.sx-msg-usuario .sx-msg-burbuja {
  background:var(--carbon);
  color:var(--texto-nav);
  border-bottom-right-radius:4px;
  border:1px solid rgba(196,98,45,.4)
}
.sx-msg-burbuja p,
.sx-msg-burbuja ul,
.sx-msg-burbuja ol,
.sx-msg-burbuja blockquote,
.sx-msg-burbuja pre {
  margin:0 0 8px
}
.sx-msg-burbuja p:last-child,
.sx-msg-burbuja ul:last-child,
.sx-msg-burbuja ol:last-child,
.sx-msg-burbuja pre:last-child {
  margin-bottom:0
}
.sx-msg-burbuja code {
  font-family:ui-monospace, monospace;
  font-size:12px
}
.sx-msg-burbuja pre,
.sx-msg-burbuja table {
  filter:none !important;
  box-shadow:none
}
.sx-msg-burbuja pre {
  padding:8px;
  overflow:auto;
  background:#f7f4ee;
  color:var(--tinta);
  border-radius:8px
}
.sx-ia-tabla {
  overflow:auto
}
.sx-msg-burbuja table {
  width:100%;
  border-collapse:collapse;
  font-size:12px;
  background:#fff;
  color:var(--tinta)
}
.sx-msg-burbuja th,
.sx-msg-burbuja td {
  border:1px solid var(--linea);
  padding:4px 6px;
  text-align:left
}
.sx-msg-escribiendo .sx-msg-burbuja {
  letter-spacing:3px;
  color:var(--muted)
}
.sx-chat-pie {
  flex:none;
  display:flex;
  align-items:flex-end;
  gap:8px;
  margin:0;
  padding:10px;
  background:#fff;
  border-top:1px solid rgba(91,60,196,.18)
}
.sx-chat-pie textarea {
  flex:1;
  min-height:40px;
  max-height:110px;
  resize:none;
  border:0;
  border-radius:20px;
  padding:10px 14px;
  background:#efeaff;
  color:var(--tinta);
  font:inherit;
  font-size:13px;
  line-height:1.4
}
.sx-chat-pie textarea:focus {
  outline:none;
  box-shadow:0 0 0 2px var(--acento-3)
}
.sx-chat-micro,
.sx-chat-enviar {
  width:40px;
  height:40px;
  flex:none;
  border:0;
  border-radius:50%;
  cursor:pointer;
  font-size:16px
}
.sx-chat-micro {
  background:#efeaff;
  color:var(--violeta)
}
.sx-chat-micro.escuchando {
  background:#c2410c;
  color:#fff
}
.sx-chat-enviar {
  background:var(--carbon);
  color:var(--lavanda);
  border:1px solid rgba(109,74,223,.45)
}
.sx-chat-micro:disabled,
.sx-chat-enviar:disabled,
.sx-chat-voz:disabled {
  opacity:.4;
  cursor:not-allowed
}
.sx-chat.ocupado .sx-chat-avatar {
  animation:sx-pulso 1s ease-in-out infinite
}
@keyframes sx-pulso {
  50% { transform:scale(.92) }
}
.sx-chat.minimizado {
  width:64px;
  height:64px;
  border-radius:50%;
  cursor:pointer
}
.sx-chat.minimizado .sx-chat-meta,
.sx-chat.minimizado .sx-chat-voz,
.sx-chat.minimizado .sx-chat-cerrar,
.sx-chat.minimizado .sx-chat-hilo,
.sx-chat.minimizado .sx-chat-pie {
  display:none
}
.sx-chat.minimizado .sx-chat-cabeza {
  width:64px;
  height:64px;
  padding:0;
  justify-content:center;
  border-radius:50%
}
html.modo-noche .sx-chat,
html.modo-noche .sx-chat-hilo {
  background:#1a1712
}
html.modo-noche .sx-msg-bot .sx-msg-burbuja,
html.modo-noche .sx-chat-pie {
  background:#323a4a;
  color:#f4f4f5
}
html.modo-noche .sx-chat-pie textarea,
html.modo-noche .sx-chat-micro {
  background:#2a3140;
  color:#f4f4f5
}
html.modo-noche .sx-msg-burbuja pre,
html.modo-noche .sx-msg-burbuja table {
  background:#2a3140;
  color:#f4f4f5
}
```

## aplicacion/data

**clientes.json**

```json
{
  "titulo": "Listado de clientes",
  "columnas": [
    { "campo": "id", "etiqueta": "ID" },
    { "campo": "nombre", "etiqueta": "Nombre" },
    { "campo": "apellidos", "etiqueta": "Apellidos" },
    { "campo": "empresa", "etiqueta": "Empresa" },
    { "campo": "ciudad", "etiqueta": "Ciudad" },
    { "campo": "telefono", "etiqueta": "Teléfono" },
    { "campo": "email", "etiqueta": "Email" }
  ],
  "registros": [
    {
      "id": 1,
      "nombre": "Laura",
      "apellidos": "Martínez García",
      "email": "laura.martinez@example.com",
      "telefono": "+34 612 345 678",
      "empresa": "Soluciones Levante",
      "ciudad": "Valencia",
      "fecha_nacimiento": "1987-04-12",
      "numero_empleados": 4,
      "facturacion": 42000,
      "web": "https://example.com/laura",
      "tipo_cliente": "Autónomo",
      "activo": true,
      "observaciones": "Cliente desde 2023. Prefiere que la llamen por la mañana."
    },
    {
      "id": 2,
      "nombre": "Carlos",
      "apellidos": "Navarro Pérez",
      "email": "carlos.navarro@example.com",
      "telefono": "+34 623 456 789",
      "empresa": "Innovación Digital",
      "ciudad": "Madrid",
      "fecha_nacimiento": "1979-11-03",
      "numero_empleados": 18,
      "facturacion": 380000,
      "web": "https://example.com/carlos",
      "tipo_cliente": "Empresa",
      "activo": true,
      "observaciones": "Pide presupuesto de portátiles para el equipo de desarrollo."
    },
    {
      "id": 3,
      "nombre": "Marta",
      "apellidos": "Ruiz Navarro",
      "email": "marta.ruiz@example.com",
      "telefono": "+34 634 567 890",
      "empresa": "Taller Ruiz",
      "ciudad": "Alicante",
      "fecha_nacimiento": "1992-07-21",
      "numero_empleados": 1,
      "facturacion": 31500,
      "web": "https://example.com/marta",
      "tipo_cliente": "Particular",
      "activo": false,
      "observaciones": "Sin proyectos activos desde marzo."
    },
    {
      "id": 4,
      "nombre": "Javier",
      "apellidos": "Torres Romero",
      "email": "javier.torres@example.com",
      "telefono": "+34 645 678 901",
      "empresa": "Torres Mantenimiento",
      "ciudad": "Murcia",
      "fecha_nacimiento": "1984-02-15",
      "numero_empleados": 42,
      "facturacion": 920000,
      "web": "https://example.com/javier",
      "tipo_cliente": "Empresa",
      "activo": true,
      "observaciones": "Contrato de mantenimiento. Factura a 30 días."
    },
    {
      "id": 5,
      "nombre": "Ana",
      "apellidos": "Gómez Pérez",
      "email": "ana.gomez@example.com",
      "telefono": "+34 656 789 012",
      "empresa": "Gómez Asesoría",
      "ciudad": "Valencia",
      "fecha_nacimiento": "1990-09-28",
      "numero_empleados": 6,
      "facturacion": 125000,
      "web": "https://example.com/ana",
      "tipo_cliente": "Autónomo",
      "activo": true,
      "observaciones": "Contacto preferente por correo."
    },
    {
      "id": 6,
      "nombre": "Pedro",
      "apellidos": "Salas Vidal",
      "email": "pedro.salas@example.com",
      "telefono": "+34 667 111 222",
      "empresa": "Clínica Salas",
      "ciudad": "Castellón",
      "fecha_nacimiento": "1975-06-02",
      "numero_empleados": 27,
      "facturacion": 210000,
      "web": "https://example.com/pedro",
      "tipo_cliente": "Empresa",
      "activo": true,
      "observaciones": "Quiere monitores para las tres consultas."
    },
    {
      "id": 7,
      "nombre": "Lucía",
      "apellidos": "Ferrer Soler",
      "email": "lucia.ferrer@example.com",
      "telefono": "+34 678 222 333",
      "empresa": "Estudio Ferrer",
      "ciudad": "Valencia",
      "fecha_nacimiento": "1994-01-19",
      "numero_empleados": 3,
      "facturacion": 54000,
      "web": "https://example.com/lucia",
      "tipo_cliente": "Autónomo",
      "activo": true,
      "observaciones": "Diseño gráfico. Compra almacenamiento externo."
    },
    {
      "id": 8,
      "nombre": "Hugo",
      "apellidos": "Beltrán Costa",
      "email": "hugo.beltran@example.com",
      "telefono": "+34 689 333 444",
      "empresa": "Beltrán Logística",
      "ciudad": "Alicante",
      "fecha_nacimiento": "1982-12-09",
      "numero_empleados": 60,
      "facturacion": 640000,
      "web": "https://example.com/hugo",
      "tipo_cliente": "Empresa",
      "activo": true,
      "observaciones": "Almacén en el puerto. Recoge los pedidos en tienda."
    },
    {
      "id": 9,
      "nombre": "Elena",
      "apellidos": "Pardo Núñez",
      "email": "elena.pardo@example.com",
      "telefono": "+34 690 444 555",
      "empresa": "Pardo y Hermanos",
      "ciudad": "Elche",
      "fecha_nacimiento": "1988-03-30",
      "numero_empleados": 15,
      "facturacion": 275000,
      "web": "https://example.com/elena",
      "tipo_cliente": "Empresa",
      "activo": true,
      "observaciones": "Renueva el parque de móviles cada dos años."
    },
    {
      "id": 10,
      "nombre": "Sergio",
      "apellidos": "Molina Ruiz",
      "email": "sergio.molina@example.com",
      "telefono": "+34 611 555 666",
      "empresa": "Molina Informática",
      "ciudad": "Gandía",
      "fecha_nacimiento": "1991-08-14",
      "numero_empleados": 2,
      "facturacion": 48000,
      "web": "https://example.com/sergio",
      "tipo_cliente": "Autónomo",
      "activo": true,
      "observaciones": "Repara equipos. Le interesa el stock de SSD."
    },
    {
      "id": 11,
      "nombre": "Nuria",
      "apellidos": "Campos León",
      "email": "nuria.campos@example.com",
      "telefono": "+34 622 666 777",
      "empresa": "Ayuntamiento de Dénia",
      "ciudad": "Dénia",
      "fecha_nacimiento": "1986-05-07",
      "numero_empleados": 120,
      "facturacion": 0,
      "web": "https://example.com/nuria",
      "tipo_cliente": "Administración",
      "activo": true,
      "observaciones": "Los pedidos pasan por contratación pública."
    },
    {
      "id": 12,
      "nombre": "Iván",
      "apellidos": "Romero Gil",
      "email": "ivan.romero@example.com",
      "telefono": "+34 633 777 888",
      "empresa": "Romero Studio",
      "ciudad": "Valencia",
      "fecha_nacimiento": "1996-10-11",
      "numero_empleados": 1,
      "facturacion": 18000,
      "web": "https://example.com/ivan",
      "tipo_cliente": "Particular",
      "activo": false,
      "observaciones": "Dejó de comprar al cambiar de estudio."
    }
  ]
}
```

**datos.json**

```json
{
  "campos": [
    {
      "nombre": "id",
      "etiqueta": "ID",
      "tipo": "number"
    },
    {
      "nombre": "nombre",
      "etiqueta": "Nombre",
      "tipo": "text"
    },
    {
      "nombre": "apellidos",
      "etiqueta": "Apellidos",
      "tipo": "text"
    },
    {
      "nombre": "email",
      "etiqueta": "Correo electrónico",
      "tipo": "email"
    },
    {
      "nombre": "telefono",
      "etiqueta": "Teléfono",
      "tipo": "tel"
    },
    {
      "nombre": "empresa",
      "etiqueta": "Empresa",
      "tipo": "text"
    },
    {
      "nombre": "ciudad",
      "etiqueta": "Ciudad",
      "tipo": "text"
    },
    {
      "nombre": "fecha_nacimiento",
      "etiqueta": "Fecha de nacimiento",
      "tipo": "date"
    },
    {
      "nombre": "numero_empleados",
      "etiqueta": "Número de empleados",
      "tipo": "number"
    },
    {
      "nombre": "facturacion",
      "etiqueta": "Facturación anual",
      "tipo": "number"
    },
    {
      "nombre": "web",
      "etiqueta": "Página web",
      "tipo": "url"
    },
    {
      "nombre": "tipo_cliente",
      "etiqueta": "Tipo de cliente",
      "tipo": "select",
      "opciones": [
        "Particular",
        "Autónomo",
        "Empresa",
        "Administración"
      ]
    },
    {
      "nombre": "activo",
      "etiqueta": "Cliente activo",
      "tipo": "checkbox"
    },
    {
      "nombre": "observaciones",
      "etiqueta": "Observaciones",
      "tipo": "textarea"
    }
  ],
  "datos": [
    {
      "id": 1,
      "nombre": "Laura",
      "apellidos": "Martínez García",
      "email": "laura.martinez@example.com",
      "telefono": "612345678",
      "fecha_nacimiento": "1987-04-12",
      "numero_empleados": 1,
      "facturacion": 42000,
      "web": "https://example.com/laura",
      "tipo_cliente": "Autónomo",
      "activo": true,
      "observaciones": "Cliente desde 2023."
    },
    {
      "id": 2,
      "nombre": "Carlos",
      "apellidos": "Sánchez López",
      "email": "carlos.sanchez@example.com",
      "telefono": "623456789",
      "fecha_nacimiento": "1979-11-03",
      "numero_empleados": 18,
      "facturacion": 380000,
      "web": "https://example.com/carlos",
      "tipo_cliente": "Empresa",
      "activo": true,
      "observaciones": "Interesado en servicios de desarrollo."
    },
    {
      "id": 3,
      "nombre": "Marta",
      "apellidos": "Ruiz Navarro",
      "email": "marta.ruiz@example.com",
      "telefono": "634567890",
      "fecha_nacimiento": "1992-07-21",
      "numero_empleados": 1,
      "facturacion": 31500,
      "web": "https://example.com/marta",
      "tipo_cliente": "Particular",
      "activo": false,
      "observaciones": "Actualmente sin proyectos activos."
    },
    {
      "id": 4,
      "nombre": "Javier",
      "apellidos": "Torres Romero",
      "email": "javier.torres@example.com",
      "telefono": "645678901",
      "fecha_nacimiento": "1984-02-15",
      "numero_empleados": 42,
      "facturacion": 920000,
      "web": "https://example.com/javier",
      "tipo_cliente": "Empresa",
      "activo": true,
      "observaciones": "Solicita mantenimiento periódico."
    },
    {
      "id": 5,
      "nombre": "Ana",
      "apellidos": "Gómez Pérez",
      "email": "ana.gomez@example.com",
      "telefono": "656789012",
      "fecha_nacimiento": "1990-09-28",
      "numero_empleados": 6,
      "facturacion": 125000,
      "web": "https://example.com/ana",
      "tipo_cliente": "Autónomo",
      "activo": true,
      "observaciones": "Contacto preferente por correo electrónico."
    }
  ]
}
```

**entidades.json**

```json
[
  {
    "texto": "Listado",
    "activo": true
  },
  {
    "texto": "Gráficos"
  },
  {
    "texto": "Formulario"
  },
  {
    "texto": "Controles"
  },
  {
    "texto": "Eventos"
  },
  {
    "texto": "Toast"
  },
  {
    "texto": "Modal y panel"
  },
  {
    "texto": "Login"
  },
  {
    "texto": "Identidad"
  }
]
```

**graficos.json**

```json
{
  "objetivo": 16,
  "meses": ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
  "altas": [6, 8, 5, 11, 9, 16, 14, 18, 12, 15, 10, 13],
  "consultas": [42, 38, 55, 48, 90, 160, 240, 210, 180, 150, 120, 170]
}
```

**menu.json**

```json
[
  {
    "emoji": "👥",
    "texto": "Clientes",
    "url": "#clientes",
    "activo": true
  },
  {
    "emoji": "📦",
    "texto": "Productos",
    "url": "#productos",
    "activo": false
  },
  {
    "emoji": "🧾",
    "texto": "Pedidos",
    "url": "#pedidos",
    "activo": false
  },
  {
    "emoji": "⚙️",
    "texto": "Configuración",
    "url": "#configuracion",
    "activo": false
  }
]
```

**pedidos.json**

```json
{
  "titulo": "Listado de pedidos",
  "columnas": [
    { "campo": "id", "etiqueta": "ID" },
    { "campo": "fecha", "etiqueta": "Fecha" },
    { "campo": "cliente", "etiqueta": "Cliente" },
    { "campo": "producto", "etiqueta": "Producto" },
    { "campo": "unidades", "etiqueta": "Unidades" },
    { "campo": "total", "etiqueta": "Total" },
    { "campo": "estado", "etiqueta": "Estado" }
  ],
  "registros": [
    { "id": 101, "fecha": "2026-02-12", "cliente": "Laura Martínez García", "producto": "SSD Portable 2 TB", "unidades": 2, "total": 299, "estado": "Entregado" },
    { "id": 102, "fecha": "2026-03-03", "cliente": "Carlos Navarro Pérez", "producto": "Portátil ProBook 15", "unidades": 4, "total": 2999.96, "estado": "Enviado" },
    { "id": 103, "fecha": "2026-03-18", "cliente": "Pedro Salas Vidal", "producto": "Monitor UltraView 27", "unidades": 3, "total": 689.7, "estado": "Entregado" },
    { "id": 104, "fecha": "2026-04-02", "cliente": "Lucía Ferrer Soler", "producto": "Disco NAS 4 TB", "unidades": 1, "total": 119, "estado": "Preparado" },
    { "id": 105, "fecha": "2026-04-15", "cliente": "Hugo Beltrán Costa", "producto": "Impresora Oficina Láser", "unidades": 2, "total": 378, "estado": "Enviado" },
    { "id": 106, "fecha": "2026-05-06", "cliente": "Elena Pardo Núñez", "producto": "Smartphone Nova X", "unidades": 6, "total": 2994, "estado": "Pendiente" },
    { "id": 107, "fecha": "2026-05-20", "cliente": "Ana Gómez Pérez", "producto": "Teclado Mecánico K500", "unidades": 2, "total": 159.9, "estado": "Entregado" },
    { "id": 108, "fecha": "2026-06-01", "cliente": "Sergio Molina Ruiz", "producto": "SSD Portable 2 TB", "unidades": 5, "total": 747.5, "estado": "Preparado" },
    { "id": 109, "fecha": "2026-06-11", "cliente": "Javier Torres Romero", "producto": "Portátil ProBook 15", "unidades": 8, "total": 5999.92, "estado": "Pendiente" },
    { "id": 110, "fecha": "2026-06-22", "cliente": "Nuria Campos León", "producto": "Monitor UltraView 27", "unidades": 10, "total": 2299, "estado": "Pendiente" }
  ]
}
```

**productos.json**

```json
{
  "titulo": "Listado de productos",
  "columnas": [
    { "campo": "id", "etiqueta": "ID" },
    { "campo": "nombre", "etiqueta": "Producto" },
    { "campo": "categoria", "etiqueta": "Categoría" },
    { "campo": "precio", "etiqueta": "Precio" },
    { "campo": "stock", "etiqueta": "Stock" },
    { "campo": "fabricante", "etiqueta": "Fabricante" },
    { "campo": "disponible", "etiqueta": "Disponible" }
  ],
  "registros": [
    { "id": 1, "nombre": "Portátil ProBook 15", "categoria": "Informática", "precio": 749.99, "stock": 12, "fabricante": "TechNova", "disponible": "Sí" },
    { "id": 2, "nombre": "Monitor UltraView 27", "categoria": "Informática", "precio": 229.9, "stock": 25, "fabricante": "UltraView", "disponible": "Sí" },
    { "id": 3, "nombre": "Teclado Mecánico K500", "categoria": "Periféricos", "precio": 79.95, "stock": 40, "fabricante": "KeyMaster", "disponible": "Sí" },
    { "id": 4, "nombre": "SSD Portable 2 TB", "categoria": "Almacenamiento", "precio": 149.5, "stock": 18, "fabricante": "DataFast", "disponible": "Sí" },
    { "id": 5, "nombre": "Smartphone Nova X", "categoria": "Telefonía", "precio": 499, "stock": 0, "fabricante": "NovaMobile", "disponible": "No" },
    { "id": 6, "nombre": "Ratón ErgoTrack", "categoria": "Periféricos", "precio": 34.5, "stock": 55, "fabricante": "KeyMaster", "disponible": "Sí" },
    { "id": 7, "nombre": "Impresora Oficina Láser", "categoria": "Oficina", "precio": 189, "stock": 7, "fabricante": "Printa", "disponible": "Sí" },
    { "id": 8, "nombre": "Disco NAS 4 TB", "categoria": "Almacenamiento", "precio": 119, "stock": 3, "fabricante": "DataFast", "disponible": "Sí" }
  ]
}
```

# aplicacion

**formularios.html**

```html
<!DOCTYPE html>
<html lang="es">
 <head>
  <meta charset="utf-8"/>
  <meta content="width=device-width,initial-scale=1" name="viewport"/>
  <title>
   ssanitax · formularios
  </title>
  <link href="favicon.svg" rel="shortcut icon" type="image/svg+xml"/>
  <script>
   try { if (localStorage.getItem("ssanitax-tema") === "noche") document.documentElement.classList.add("modo-noche"); } catch (e) {}
  </script>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,700&family=Outfit:wght@400;500;600&display=swap" rel="stylesheet"/>
  <link href="css/estilo.css?v=41" rel="stylesheet"/>
 </head>
 <body class="ju-library-page">
  <header>
   <div class="corporativo">
    <span aria-hidden="true" class="marca-signo"></span>
    <div class="marca-texto">
     <h1>
      ssanitax
     </h1>
     <p>
      panel
     </p>
    </div>
   </div>
   <div id="herramientas">
    <input placeholder="Buscar..." type="search"/>
    <a href="index.html">
     Aplicación
    </a>
   </div>
   <div id="usuario">
    <button id="tema" type="button">Noche</button>
    <a href="login.html">
     Cerrar sesión
    </a>
   </div>
  </header>
  <main>
   <nav class="library-nav">
    <div class="titulo-columna">
     Módulos
    </div>
    <div class="contenido-columna">
     <a class="" href="index.html">
      <span class="ficha" style="background:hsl(200,55%,45%)">
       C
      </span>
      <span class="etiqueta">
       Clientes
      </span>
     </a>
     <a class="" href="formularios.html">
      <span class="ficha" style="background:hsl(200,55%,45%)">
       F
      </span>
      <span class="etiqueta">
       Formularios
      </span>
     </a>
     <a class="" href="toasts.html">
      <span class="ficha" style="background:hsl(200,55%,45%)">
       T
      </span>
      <span class="etiqueta">
       Toasts
      </span>
     </a>
     <a class="" href="login.html">
      <span class="ficha" style="background:hsl(200,55%,45%)">
       L
      </span>
      <span class="etiqueta">
       Login
      </span>
     </a>
    </div>
   </nav>
   <div class="separador">
   </div>
   <section class="library-section">
    <div class="titulo-columna">
     Vistas
    </div>
    <div class="contenido-columna">
     <a class="activo" href="#">
      <span class="ficha" style="background:hsl(52,55%,45%)">
       F
      </span>
      <span class="etiqueta">
       Formulario completo
      </span>
     </a>
     <a class="" href="#controles">
      <span class="ficha" style="background:hsl(160,55%,45%)">
       C
      </span>
      <span class="etiqueta">
       Controles
      </span>
     </a>
     <a class="" href="#eventos">
      <span class="ficha" style="background:hsl(280,55%,45%)">
       E
      </span>
      <span class="etiqueta">
       Eventos
      </span>
     </a>
    </div>
   </section>
   <div class="separador">
   </div>
   <div class="library-stage">
    <article class="ju-card">
     <h2>
      Formulario completo
     </h2>
     <p>
      Ejemplo de controles reutilizables del panel ssanitax.
     </p>
     <form class="ju-form-grid" id="formDemo">
      <label>
       <span>
        Nombre
       </span>
       <input name="nombre" required=""/>
      </label>
      <label>
       <span>
        Email
       </span>
       <input name="email" required="" type="email"/>
      </label>
      <label>
       <span>
        Tipo
       </span>
       <select name="tipo">
        <option>
         Cliente
        </option>
        <option>
         Proveedor
        </option>
        <option>
         Alumno
        </option>
       </select>
      </label>
      <label>
       <span>
        Fecha
       </span>
       <input name="fecha" type="date"/>
      </label>
      <label>
       <span>
        Teléfono
       </span>
       <input name="telefono" type="tel"/>
      </label>
      <label>
       <span>
        Web
       </span>
       <input name="web" placeholder="https://" type="url"/>
      </label>
      <label class="ju-form-full">
       <span>
        Descripción
       </span>
       <textarea name="descripcion"></textarea>
      </label>
      <fieldset class="ju-fieldset ju-form-full">
       <strong>
        Preferencias
       </strong>
       <div class="ju-check-group">
        <label class="ju-check">
         <input name="activo" type="checkbox"/>
         <span>
          Activo
         </span>
        </label>
        <label class="ju-check">
         <input checked="" name="nivel" type="radio" value="normal"/>
         <span>
          Normal
         </span>
        </label>
        <label class="ju-check">
         <input name="nivel" type="radio" value="prioritario"/>
         <span>
          Prioritario
         </span>
        </label>
       </div>
      </fieldset>
      <div class="ju-form-full ju-button-row">
       <button class="ju-btn" type="submit">
        Guardar
       </button>
       <button class="ju-btn secondary" type="reset">
        Limpiar
       </button>
      </div>
     </form>
    </article>
   </div>
  </main>
  <div aria-live="polite" class="ju-toast-stack" id="toastStack">
  </div>
  <script src="js/tema.js"></script>
  <script src="js/iconos.js">
  </script>
  <script src="js/demo-ui.js">
  </script>
 </body>
</html>

```

**index.html**

```html
<!DOCTYPE html>
<html lang="es">
 <head>
  <meta charset="utf-8"/>
  <meta content="width=device-width,initial-scale=1" name="viewport"/>
  <title>
   ssanitax · panel
  </title>
  <link href="favicon.svg" rel="shortcut icon" type="image/svg+xml"/>
  <script>
   try { if (localStorage.getItem("ssanitax-tema") === "noche") document.documentElement.classList.add("modo-noche"); } catch (e) {}
  </script>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,700&family=Outfit:wght@400;500;600&display=swap" rel="stylesheet"/>
  <link href="css/estilo.css?v=41" rel="stylesheet"/>
 </head>
 <body class="jocarsa-iu">
  <header>
   <div class="corporativo">
    <span aria-hidden="true" class="marca-signo"></span>
    <div class="marca-texto">
     <h1>
      ssanitax
     </h1>
     <p>
      panel
     </p>
    </div>
   </div>
   <div id="herramientas">
    <input id="buscador" placeholder="Buscar en clientes…" type="search"/>
    <button id="nuevo" type="button">
     + Nuevo
    </button>
   </div>
   <div id="usuario">
    <button id="tema" type="button">Noche</button>
    <a href="login.html">
     Cerrar sesión
    </a>
   </div>
  </header>
  <main>
   <nav id="navegacion">
    <div class="contenido-columna">
    </div>
    <button class="minimizar" title="Minimizar">
     ◀
    </button>
   </nav>
   <div class="separador" data-left="navegacion">
   </div>
   <section id="entidades">
    <div class="contenido-columna">
    </div>
    <button class="minimizar" title="Minimizar">
     ◀
    </button>
   </section>
   <div class="separador" data-left="entidades">
   </div>
   <div class="escenario" id="escenario">
   </div>
  </main>
  <template id="tpl-nav">
   <a href="#">
    <span class="ficha">
    </span>
    <span class="etiqueta">
    </span>
   </a>
  </template>
  <template id="tpl-card">
   <article draggable="true">
    <span class="ficha">
    </span>
    <span class="etiqueta">
    </span>
   </article>
  </template>
  <template id="tpl-fila">
   <tr>
   </tr>
  </template>
  <!-- Componentes flotantes globales -->
  <div class="ju-drawer-overlay" id="juDrawerOverlay" aria-hidden="true"></div>
  <aside class="ju-drawer" id="juDrawer" aria-hidden="true" aria-label="Editor lateral">
   <div class="ju-drawer-resizer" id="juDrawerResizer" title="Arrastra para redimensionar"></div>
   <header class="ju-drawer-header">
    <div>
     <small id="juDrawerMode">CREAR</small>
     <h2 id="juDrawerTitle">Nuevo registro</h2>
    </div>
    <button class="ju-drawer-close" id="juDrawerClose" type="button" aria-label="Cerrar">×</button>
   </header>
   <div class="ju-drawer-body" id="juDrawerBody"></div>
  </aside>

  <div class="ju-modal-layer" id="juModal" aria-hidden="true">
   <div class="ju-modal-backdrop" data-modal-close></div>
   <section class="ju-modal-window" role="dialog" aria-modal="true" aria-labelledby="juModalTitle">
    <header class="ju-modal-header">
     <h2 id="juModalTitle">Ventana modal</h2>
     <button class="ju-modal-close" type="button" data-modal-close aria-label="Cerrar">×</button>
    </header>
    <div class="ju-modal-body" id="juModalBody"></div>
   </section>
  </div>

  <aside class="sx-chat" id="sxAsistente" aria-label="Chat del asistente">
   <div class="sx-chat-cabeza" id="sxAsistenteBarra">
    <span class="sx-chat-avatar" aria-hidden="true">✦</span>
    <div class="sx-chat-meta">
     <strong>Asistente</strong>
     <small id="sxAsistenteEstado">phi4-mini · en línea</small>
    </div>
    <button class="sx-chat-voz activo" id="sxAsistenteHablar" type="button" aria-pressed="true" title="Responde en voz alta">🔊</button>
    <button class="sx-chat-cerrar" id="sxAsistenteMinimizar" type="button" title="Cerrar chat" aria-label="Cerrar chat">×</button>
   </div>
   <div class="sx-chat-hilo" id="sxAsistenteChat">
    <div class="sx-msg sx-msg-bot">
     <div class="sx-msg-burbuja">
      <p>Hola. Puedo buscar en el panel y contarte los datos.</p>
      <p>Prueba con «ver a Laura», «teléfono de Carlos», «clientes de Valencia» o «pedidos de Laura». Si un campo tiene el foco, el micrófono dicta ahí.</p>
     </div>
    </div>
   </div>
   <form class="sx-chat-pie" id="sxAsistenteForm">
    <button class="sx-chat-micro" id="sxAsistenteMicro" type="button" title="Hablar" aria-label="Hablar">🎤</button>
    <textarea id="sxAsistenteEntrada" rows="1" placeholder="Escribe un mensaje…"></textarea>
    <button class="sx-chat-enviar" id="sxAsistenteEnviar" type="submit" title="Enviar" aria-label="Enviar">➤</button>
   </form>
  </aside>

  <script src="js/tema.js"></script>
  <script src="js/iconos.js">
  </script>
  <script src="js/componentes.js?v=39">
  </script>
 </body>
</html>

```

## aplicacion/js

**componentes.js**

```js
/**
 * jocarsa | iu
 * Control principal de la interfaz mediante programación orientada a objetos.
 *
 * Nota sobre el namespace:
 * JavaScript no admite "|" dentro de un identificador. Por ello el namespace
 * técnico equivalente es `jocarsa.iu`.
 */
window.jocarsa = window.jocarsa || {};
window.jocarsa.iu = window.jocarsa.iu || {};

(() => {
  "use strict";

  class DOM {
    static uno(selector, contexto = document) {
      return contexto.querySelector(selector);
    }

    static todos(selector, contexto = document) {
      return [...contexto.querySelectorAll(selector)];
    }
  }

  class Utilidades {
    static hashTexto(texto) {
      let hash = 0;

      for (const caracter of texto) {
        hash = caracter.charCodeAt(0) + ((hash << 5) - hash);
      }

      return Math.abs(hash);
    }

    static colorTexto(texto) {
      const mezcla = Utilidades.hashTexto(texto);
      const tono = 16 + (mezcla % 28);
      const luz = 34 + (mezcla % 12);
      return `hsl(${tono},46%,${luz}%)`;
    }
  }

  class OrigenDatos {
    static async cargarJSON(url) {
      const respuesta = await fetch(url);

      if (!respuesta.ok) {
        throw new Error(url);
      }

      return respuesta.json();
    }
  }

  class EstadoIU {
    constructor() {
      this.menu = [];
      this.entidades = [];
      this.clientes = null;
      this.formulario = null;
      this.graficos = null;
      this.seleccion = "Listado";
    }
  }

  class FichaIU {
    static completar(elemento, texto) {
      const ficha = DOM.uno(".ficha", elemento);
      const etiqueta = DOM.uno(".etiqueta", elemento);

      const icono = window.jocarsa.iu.iconoDe(texto);
      if (icono) ficha.innerHTML = icono;
      else ficha.textContent = texto.charAt(0).toUpperCase();
      ficha.style.background = Utilidades.colorTexto(texto);
      etiqueta.textContent = texto;
    }
  }

  class ToastIU {
    constructor(selectorPila = "#toastStack") {
      this.selectorPila = selectorPila;
      this.iconos = {
        success: "✓",
        info: "i",
        warning: "!",
        danger: "×"
      };
    }

    obtenerPila() {
      let pila = DOM.uno(this.selectorPila);

      if (!pila) {
        pila = document.createElement("div");
        pila.id = this.selectorPila.replace(/^#/, "");
        pila.className = "ju-toast-stack";
        document.body.appendChild(pila);
      }

      return pila;
    }

    mostrar(tipo = "info", titulo = "Información", texto = "Operación realizada") {
      const pila = this.obtenerPila();
      const toast = document.createElement("article");

      toast.className = `ju-toast is-${tipo}`;
      toast.innerHTML = `
        <div class="ju-toast-icon">${this.iconos[tipo] || "i"}</div>
        <div>
          <p class="ju-toast-title">${titulo}</p>
          <p class="ju-toast-text">${texto}</p>
        </div>
        <button class="ju-toast-close" type="button">×</button>
      `;

      const cerrar = () => {
        toast.classList.add("is-leaving");
        setTimeout(() => toast.remove(), 240);
      };

      DOM.uno("button", toast).addEventListener("click", cerrar);
      pila.appendChild(toast);
      setTimeout(cerrar, 5000);
    }
  }

  class ModalIU {
    constructor() {
      this.capa = DOM.uno("#juModal");
      this.titulo = DOM.uno("#juModalTitle");
      this.cuerpo = DOM.uno("#juModalBody");
      DOM.todos("[data-modal-close]", this.capa).forEach((nodo) => nodo.addEventListener("click", () => this.cerrar()));
    }
    abrir(titulo, contenido) {
      this.titulo.textContent = titulo;
      this.cuerpo.innerHTML = contenido;
      this.capa.classList.add("abierto");
      this.capa.setAttribute("aria-hidden", "false");
    }
    cerrar() {
      this.capa.classList.remove("abierto");
      this.capa.setAttribute("aria-hidden", "true");
    }
  }

  class DrawerIU {
    constructor(aplicacion) {
      this.aplicacion = aplicacion;
      this.panel = DOM.uno("#juDrawer");
      this.overlay = DOM.uno("#juDrawerOverlay");
      this.cuerpo = DOM.uno("#juDrawerBody");
      this.modo = DOM.uno("#juDrawerMode");
      this.titulo = DOM.uno("#juDrawerTitle");
      this.resizer = DOM.uno("#juDrawerResizer");
      this.anchoMinimo = 300;
      // El máximo real se calcula siempre como el 50% del viewport.
      this.anchoMaximo = () => Math.max(this.anchoMinimo, window.innerWidth * 0.5);
      DOM.uno("#juDrawerClose").addEventListener("click", () => this.cerrar());
      this.overlay.addEventListener("click", () => this.cerrar());
      this.resizer.addEventListener("pointerdown", (e) => this.iniciarRedimension(e));
      window.addEventListener("resize", () => this.ajustarAlViewport());
      this.actualizarColumnasFormulario();
    }
    abrirCrear() { this.renderFormulario("create", null); }
    abrirActualizar(registro) { this.renderFormulario("update", registro); }
    renderFormulario(modo, registro) {
      const esCrear = modo === "create";
      this.modo.textContent = esCrear ? "CREAR" : "ACTUALIZAR";
      this.titulo.textContent = esCrear ? "Nuevo cliente" : `Editar ${registro.nombre || "registro"}`;
      const campos = this.aplicacion.estado.formulario.campos;
      this.cuerpo.innerHTML = `<article class="ju-card"><form id="juDrawerForm" class="ju-form-grid">${campos.map(c => this.campoHTML(c, registro)).join("")}<div class="ju-form-full ju-button-row"><button class="ju-btn" type="submit">${esCrear ? "Crear" : "Guardar cambios"}</button><button class="ju-btn secondary" type="button" id="juDrawerCancel">Cancelar</button></div></form></article>`;
      DOM.uno("#juDrawerCancel").addEventListener("click", () => this.cerrar());
      DOM.uno("#juDrawerForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const nuevo = {};
        campos.forEach(c => {
          if (c.tipo === "checkbox") nuevo[c.nombre] = fd.has(c.nombre);
          else if (c.tipo === "number") nuevo[c.nombre] = fd.get(c.nombre) === "" ? "" : Number(fd.get(c.nombre));
          else nuevo[c.nombre] = fd.get(c.nombre) ?? "";
        });
        if (esCrear) {
          const ids = this.aplicacion.estado.clientes.registros.map(r => Number(r.id) || 0);
          if (!nuevo.id) nuevo.id = Math.max(0, ...ids) + 1;
          this.aplicacion.estado.clientes.registros.push(nuevo);
          this.aplicacion.toast.mostrar("success", "Cliente creado", "El nuevo registro se ha añadido a la tabla.");
        } else {
          Object.assign(registro, nuevo);
          this.aplicacion.toast.mostrar("success", "Cliente actualizado", "Los cambios se muestran inmediatamente en la tabla.");
        }
        this.aplicacion.mostrarTabla(DOM.uno("#buscador").value);
        this.cerrar();
      });
      this.ajustarAlViewport();
      this.actualizarColumnasFormulario();
      this.panel.classList.add("abierto"); this.overlay.classList.add("abierto");
      this.panel.setAttribute("aria-hidden", "false"); this.overlay.setAttribute("aria-hidden", "false");
      setTimeout(() => DOM.uno("input,select,textarea", this.cuerpo)?.focus(), 320);
    }
    campoHTML(c, registro) {
      const valor = registro?.[c.nombre] ?? "";
      const esc = (v) => String(v).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;");
      if (c.tipo === "textarea") return `<label class="ju-form-full"><span>${c.etiqueta}</span><textarea name="${c.nombre}">${esc(valor)}</textarea></label>`;
      if (c.tipo === "select") return `<label><span>${c.etiqueta}</span><select name="${c.nombre}">${(c.opciones||[]).map(o=>`<option${o===valor?' selected':''}>${o}</option>`).join("")}</select></label>`;
      if (c.tipo === "checkbox") return `<label class="ju-check ju-form-full"><input type="checkbox" name="${c.nombre}"${valor?' checked':''}><span>${c.etiqueta}</span></label>`;
      return `<label><span>${c.etiqueta}</span><input name="${c.nombre}" type="${c.tipo || 'text'}" value="${esc(valor)}"${c.nombre==='id'?' min="1"':''}></label>`;
    }
    cerrar() { this.panel.classList.remove("abierto"); this.overlay.classList.remove("abierto"); this.panel.setAttribute("aria-hidden","true"); this.overlay.setAttribute("aria-hidden","true"); }
    iniciarRedimension(e) {
      e.preventDefault(); const inicio=e.clientX, anchoInicial=this.panel.getBoundingClientRect().width;
      this.resizer.setPointerCapture(e.pointerId); document.body.classList.add("redimensionando-drawer"); this.panel.style.transition="none";
      const mover=(ev)=>{
        const ancho=Math.min(this.anchoMaximo(),Math.max(this.anchoMinimo,anchoInicial+(inicio-ev.clientX)));
        this.panel.style.setProperty("--drawer-width",`${ancho}px`);
        this.actualizarColumnasFormulario(ancho);
      };
      const fin=()=>{ this.resizer.removeEventListener("pointermove",mover); this.panel.style.transition=""; document.body.classList.remove("redimensionando-drawer"); };
      this.resizer.addEventListener("pointermove",mover); this.resizer.addEventListener("pointerup",fin,{once:true}); this.resizer.addEventListener("pointercancel",fin,{once:true});
    }
    actualizarColumnasFormulario(ancho = this.panel.getBoundingClientRect().width) {
      // <= 25% del navegador: una columna. > 25% y hasta 50%: dos columnas.
      this.panel.classList.toggle("ju-drawer-dos-columnas", ancho > window.innerWidth * 0.25);
    }
    ajustarAlViewport() {
      const actual = this.panel.getBoundingClientRect().width;
      const maximo = this.anchoMaximo();
      if (actual > maximo) {
        this.panel.style.setProperty("--drawer-width", `${maximo}px`);
        this.actualizarColumnasFormulario(maximo);
      } else {
        this.actualizarColumnasFormulario(actual);
      }
    }
  }

  class GestorColumnas {
    constructor() {
      this.anchoMinimo = 64;
      this.anchoMaximo = 600;
    }

    activar() {
      this.activarMinimizacion();
      this.activarSeparadores();
    }

    activarMinimizacion() {
      DOM.todos(".minimizar").forEach((boton) => {
        const columna = boton.closest("nav,section");
        columna.dataset.ancho = columna.getBoundingClientRect().width;
        this.prepararUmbral(columna);

        boton.addEventListener("click", () => {
          this.alternarColumna(columna, boton);
        });
      });
    }

    alternarColumna(columna, boton) {
      if (columna.classList.contains("compacto")) {
        const ancho = parseFloat(columna.dataset.ancho) || 250;

        columna.classList.remove("compacto");
        columna.style.flexBasis = `${ancho}px`;
        columna.style.width = `${ancho}px`;
        this.aplicarIcono(columna, ancho);
        boton.textContent = "◀";
        return;
      }

      columna.dataset.ancho = columna.getBoundingClientRect().width;
      columna.style.flexBasis = `${columna.dataset.ancho}px`;
      columna.style.width = `${columna.dataset.ancho}px`;

      void columna.offsetWidth;

      columna.classList.add("compacto");
      boton.textContent = "▶";
    }

    activarSeparadores() {
      DOM.todos(".separador").forEach((separador) => {
        separador.addEventListener("pointerdown", (evento) => {
          this.iniciarRedimension(separador, evento);
        });
      });
    }

    iniciarRedimension(separador, evento) {
      evento.preventDefault();

      const columna = separador.previousElementSibling;

      if (!columna || columna.classList.contains("compacto")) {
        return;
      }

      const inicio = evento.clientX;
      const anchoInicial = columna.getBoundingClientRect().width;

      this.prepararUmbral(columna);
      columna.style.transition = "none";
      document.body.classList.add("redimensionando");
      separador.setPointerCapture(evento.pointerId);

      const mover = (eventoMovimiento) => {
        const ancho = Math.min(
          this.anchoMaximo,
          Math.max(this.anchoMinimo, anchoInicial + eventoMovimiento.clientX - inicio)
        );

        columna.style.width = `${ancho}px`;
        columna.style.flexBasis = `${ancho}px`;
        columna.dataset.ancho = ancho;
        this.aplicarIcono(columna, ancho);
      };

      const terminar = () => {
        separador.removeEventListener("pointermove", mover);
        columna.style.transition = "";
        document.body.classList.remove("redimensionando");
      };

      separador.addEventListener("pointermove", mover);
      separador.addEventListener("pointerup", terminar, { once: true });
      separador.addEventListener("pointercancel", terminar, { once: true });
    }

    prepararUmbral(columna) {
      if (columna.classList.contains("solo-icono")) return;

      const item = columna.querySelector(".contenido-columna > a, .contenido-columna > article");
      if (!item) return;

      const estiloItem = getComputedStyle(item);
      const estiloColumna = getComputedStyle(columna);
      const texto = Math.max(...[...columna.querySelectorAll(".etiqueta")].map((nodo) => nodo.scrollWidth), 0);
      const icono = item.querySelector(".ficha")?.getBoundingClientRect().width || 0;
      const separacion = parseFloat(estiloItem.columnGap || estiloItem.gap) || 0;
      const rellenoItem = parseFloat(estiloItem.paddingLeft) + parseFloat(estiloItem.paddingRight);
      const rellenoColumna = parseFloat(estiloColumna.paddingLeft) + parseFloat(estiloColumna.paddingRight);
      const borde = parseFloat(estiloItem.borderLeftWidth) + parseFloat(estiloItem.borderRightWidth);

      columna.dataset.umbral = String(Math.ceil(texto + icono + separacion + rellenoItem + rellenoColumna + borde + 6));
    }

    aplicarIcono(columna, ancho) {
      const umbral = parseFloat(columna.dataset.umbral) || 180;
      columna.classList.toggle("solo-icono", ancho <= umbral);
    }
  }

  /**
   * UD2 · interfaces naturales dentro del panel.
   * Voz a texto y texto a voz (Web Speech API) más lenguaje natural
   * contra el modelo local phi4-mini, a través de ollama.php.
   */
  class MarkdownIU {
    static escapar(texto) {
      return String(texto)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
    }

    static inline(texto) {
      return MarkdownIU.escapar(texto)
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*]+)\*/g, "<em>$1</em>");
    }

    static normalizar(texto) {
      return String(texto || "")
        .replace(/\r/g, "")
        .replace(/[｜¦│]/g, "|")
        .replace(/[‐‑‒–—−]/g, "-")
        .replace(/\u00a0/g, " ");
    }

    static celdas(linea) {
      return linea.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((celda) => celda.trim());
    }

    static esFila(linea) {
      return linea.includes("|") && MarkdownIU.celdas(linea).length >= 2;
    }

    static esSeparador(linea) {
      return MarkdownIU.esFila(linea) && MarkdownIU.celdas(linea).every((celda) => /^:?-{2,}:?$/.test(celda.replace(/\s+/g, "")));
    }

    static convertir(markdown) {
      let md = MarkdownIU.normalizar(markdown).trim();
      md = md.replace(/```(?:markdown|md)\s*\n([\s\S]*?)```/gi, (_, cuerpo) => cuerpo.trim());
      md = md.replace(/```(?:text|txt)?\s*\n([\s\S]*?)```/gi, (todo, _idioma, cuerpo) => {
        const lineas = cuerpo.split("\n").filter((linea) => linea.trim());
        return lineas.length >= 2 && MarkdownIU.esFila(lineas[0]) && MarkdownIU.esSeparador(lineas[1]) ? cuerpo : todo;
      });

      const bloques = [];
      md = md.replace(/```[^\n]*\n([\s\S]*?)```/g, (_, cuerpo) => `@@CODIGO${bloques.push(cuerpo) - 1}@@`);

      const lineas = md.split("\n");
      const html = [];
      let i = 0;

      while (i < lineas.length) {
        const linea = lineas[i];
        let coincidencia;

        if (MarkdownIU.esFila(linea) && MarkdownIU.esSeparador(lineas[i + 1] || "")) {
          const cabecera = MarkdownIU.celdas(linea);
          const filas = [];
          i += 2;
          while (i < lineas.length && lineas[i].trim() && MarkdownIU.esFila(lineas[i])) {
            filas.push(MarkdownIU.celdas(lineas[i]));
            i += 1;
          }
          html.push(`<div class="sx-ia-tabla"><table><thead><tr>${cabecera.map((celda) => `<th>${MarkdownIU.inline(celda)}</th>`).join("")}</tr></thead><tbody>${filas.map((fila) => `<tr>${cabecera.map((_, indice) => `<td>${MarkdownIU.inline(fila[indice] || "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
          continue;
        }

        if (/^\s*[-*]\s+/.test(linea) || /^\s*\d+\.\s+/.test(linea)) {
          const ordenada = /^\s*\d+\.\s+/.test(linea);
          const patron = ordenada ? /^\s*\d+\.\s+/ : /^\s*[-*]\s+/;
          const elementos = [];
          while (i < lineas.length && patron.test(lineas[i])) {
            elementos.push(`<li>${MarkdownIU.inline(lineas[i].replace(patron, ""))}</li>`);
            i += 1;
          }
          html.push(ordenada ? `<ol>${elementos.join("")}</ol>` : `<ul>${elementos.join("")}</ul>`);
          continue;
        }

        if ((coincidencia = linea.match(/^(#{1,3})\s+(.+)/))) {
          const nivel = coincidencia[1].length + 1;
          html.push(`<h${nivel}>${MarkdownIU.inline(coincidencia[2])}</h${nivel}>`);
        } else if ((coincidencia = linea.match(/^>\s?(.*)/))) {
          html.push(`<blockquote>${MarkdownIU.inline(coincidencia[1])}</blockquote>`);
        } else if ((coincidencia = linea.trim().match(/^@@CODIGO(\d+)@@$/))) {
          html.push(`<pre><code>${MarkdownIU.escapar(bloques[coincidencia[1]])}</code></pre>`);
        } else if (linea.trim()) {
          html.push(`<p>${MarkdownIU.inline(linea)}</p>`);
        }
        i += 1;
      }

      return html.join("\n");
    }

    static aTextoPlano(markdown) {
      return String(markdown || "")
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/[#*_>`~|-]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }
  }

  class VozIU {
    constructor(idioma = "es-ES") {
      this.idioma = idioma;
      this.Reconocimiento = window.SpeechRecognition || window.webkitSpeechRecognition;
      this.reconocimiento = null;
      this.sesion = 0;
      if (this.puedeHablar) speechSynthesis.getVoices();
    }

    get puedeEscuchar() {
      return Boolean(this.Reconocimiento);
    }

    get puedeHablar() {
      return "speechSynthesis" in window;
    }

    detener() {
      this.sesion += 1;
      try {
        this.reconocimiento?.stop();
      } catch (error) {
        /* el reconocimiento ya estaba parado */
      }
    }

    escuchar({ continuo = false, alEmpezar, alResultado, alParcial, alError, alTerminar }) {
      if (!this.puedeEscuchar) {
        alError?.("not-supported");
        return;
      }

      this.detener();
      const sesion = this.sesion;
      const reconocimiento = new this.Reconocimiento();
      this.reconocimiento = reconocimiento;
      reconocimiento.lang = this.idioma;
      reconocimiento.continuous = continuo;
      reconocimiento.interimResults = Boolean(continuo);

      const arrancar = () => {
        if (sesion !== this.sesion) return;
        try {
          reconocimiento.start();
        } catch (error) {
          setTimeout(() => {
            if (sesion !== this.sesion) return;
            try {
              reconocimiento.start();
            } catch (reintento) {
              alError?.("aborted");
            }
          }, 300);
        }
      };

      let procesado = 0;
      reconocimiento.addEventListener("start", () => alEmpezar?.());
      reconocimiento.addEventListener("result", (evento) => {
        let parcial = "";
        for (let indice = 0; indice < evento.results.length; indice += 1) {
          const resultado = evento.results[indice];
          const texto = resultado[0].transcript;
          if (resultado.isFinal) {
            if (indice >= procesado) {
              procesado = indice + 1;
              if (texto.trim()) alResultado?.(texto.trim());
            }
          } else {
            parcial += texto;
          }
        }
        if (parcial.trim()) alParcial?.(parcial.trim());
      });
      reconocimiento.addEventListener("error", (evento) => {
        if (evento.error === "aborted" || evento.error === "no-speech") return;
        this.sesion += 1;
        alError?.(evento.error);
      });
      reconocimiento.addEventListener("end", () => {
        if (sesion !== this.sesion) return;
        if (continuo) {
          arrancar();
          return;
        }
        alTerminar?.();
      });

      arrancar();
    }

    hablar(texto) {
      if (!this.puedeHablar || !texto) return;
      const lanzar = () => {
        speechSynthesis.cancel();
        const mensaje = new SpeechSynthesisUtterance(String(texto).slice(0, 800));
        mensaje.lang = this.idioma;
        const voces = speechSynthesis.getVoices();
        const voz = voces.find((item) => item.lang === this.idioma)
          || voces.find((item) => item.lang?.toLowerCase().startsWith("es"));
        if (voz) mensaje.voice = voz;
        speechSynthesis.speak(mensaje);
      };
      if (speechSynthesis.getVoices().length) lanzar();
      else speechSynthesis.addEventListener("voiceschanged", lanzar, { once: true });
    }

    callar() {
      if (this.puedeHablar) speechSynthesis.cancel();
    }
  }

  /**
   * Comandos por voz y dictado. Si la frase encaja, actúa sobre el panel
   * y devuelve la confirmación para el chat. Si no, devuelve null y el
   * asistente se la pasa al modelo local.
   */
  class ComandosVozIU {
    constructor(aplicacion, voz) {
      this.app = aplicacion;
      this.voz = voz;
    }

    parar() {
      this.voz.detener();
    }

    insertar(campo, texto) {
      const inicio = campo.selectionStart ?? campo.value.length;
      const fin = campo.selectionEnd ?? campo.value.length;
      const antes = campo.value.slice(0, inicio);
      const despues = campo.value.slice(fin);
      const separador = antes && !/\s$/.test(antes) ? " " : "";
      const pieza = separador + texto;
      campo.value = antes + pieza + despues;
      const cursor = (antes + pieza).length;
      campo.setSelectionRange?.(cursor, cursor);
      campo.dispatchEvent(new Event("input", { bubbles: true }));
      campo.focus();
    }

    normalizar(texto) {
      return String(texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .replace(/[¿?¡!.,]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    interpretar(frase) {
      const texto = this.normalizar(frase);
      if (!texto) return null;

      const consulta = this.consultar(frase);
      if (consulta) return consulta;

      if (/^(ayuda|comandos|que puedo decir)$/.test(texto)) {
        return "Puedes preguntarme por un cliente, un producto o un pedido. Por ejemplo: «ver a Laura», «teléfono de Carlos», «clientes de Valencia», «pedidos de Laura» o «stock del portátil». También abro gráficos, el formulario, un cliente nuevo, el modo noche y la búsqueda.";
      }
      if (/^(modo noche|modo oscuro|pon la noche|activa la noche)$/.test(texto)) {
        this.app.ponerTema(true);
        return "Modo noche activado.";
      }
      if (/^(modo dia|modo claro|pon el dia|activa el dia)$/.test(texto)) {
        this.app.ponerTema(false);
        return "Modo día activado.";
      }
      if (/^(cambiar tema|alternar tema|cambia el tema)$/.test(texto)) {
        DOM.uno("#tema")?.click();
        return "He cambiado el tema.";
      }
      if (/^(cerrar|cierra|cerrar panel|cerrar modal|cierra el panel|cierra la ventana)$/.test(texto)) {
        this.app.drawer?.cerrar();
        this.app.modal?.cerrar();
        this.voz.callar();
        return "Cierro lo que estaba abierto.";
      }
      if (/^(nuevo|crear|nuevo cliente|crear cliente|anadir cliente|anadir)$/.test(texto)) {
        this.app.drawer.abrirCrear();
        return "Abro el formulario de un cliente nuevo.";
      }
      if (/^(limpiar busqueda|quitar filtro|borrar busqueda|limpia la busqueda)$/.test(texto)) {
        this.app.buscar("");
        return "He quitado el filtro.";
      }

      let coincidencia = texto.match(/^(?:buscar|busca|filtra|filtrar)(?: por| a)?\s+(.+)$/);
      if (coincidencia) {
        const cola = frase.trim().replace(/^(?:buscar|busca|filtra|filtrar)(?:\s+por|\s+a)?\s+/i, "");
        this.app.buscar(cola);
        return `Busco «${cola}».`;
      }

      const destino = texto.replace(/^(?:ir a|abre|abrir|muestra|mostrar|ver|ve a|cambia a)\s+/, "");
      const vistas = [
        ["listado", "Listado"],
        ["tabla", "Listado"],
        ["graficos", "Gráficos"],
        ["grafico", "Gráficos"],
        ["dashboard", "Gráficos"],
        ["tablero", "Gráficos"],
        ["formulario", "Formulario"],
        ["controles", "Controles"],
        ["eventos", "Eventos"],
        ["toast", "Toast"],
        ["avisos", "Toast"],
        ["notificaciones", "Toast"],
        ["modal y panel", "Modal y panel"],
        ["modal", "Modal y panel"],
        ["panel", "Modal y panel"],
        ["login", "Login"],
        ["acceso", "Login"],
        ["identidad", "Identidad"],
        ["marca", "Identidad"]
      ];
      const vista = vistas.find(([clave]) => destino === clave);
      if (vista) {
        this.app.irAVista(vista[1]);
        return `Abro ${vista[1]}.`;
      }

      const modulo = this.app.estado.menu.find((item) => this.normalizar(item.texto) === destino);
      if (modulo) {
        this.app.seleccionarModulo(modulo.texto);
        return `Estás en ${modulo.texto}.`;
      }

      return null;
    }

    consultar(frase) {
      const texto = this.normalizar(frase);
      if (!texto) return null;
      const reservado = /^(listado|tabla|graficos|grafico|formulario|controles|eventos|toast|avisos|modal|login|identidad|clientes|productos|pedidos|configuracion)$/;
      const clientes = this.app.estado.clientes?.registros || [];
      const productos = this.app.estado.productos?.registros || [];
      const pedidos = this.app.estado.pedidos?.registros || [];

      if (/cuantos clientes/.test(texto)) {
        const activos = clientes.filter((c) => c.activo !== false).length;
        return `Hay ${clientes.length} clientes. ${activos} figuran como activos.`;
      }
      if (/cuantos productos/.test(texto)) {
        const agotados = productos.filter((p) => Number(p.stock) === 0);
        return `Hay ${productos.length} productos. ${agotados.length ? `Sin stock: ${agotados.map((p) => p.nombre).join(", ")}.` : "Todos tienen stock."}`;
      }
      if (/pedidos pendientes/.test(texto)) {
        const lista = pedidos.filter((p) => this.normalizar(p.estado) === "pendiente");
        this.app.seleccionarModulo("Pedidos");
        this.app.buscar("Pendiente");
        return lista.length
          ? `Hay ${lista.length} pedidos pendientes: ${lista.map((p) => `${p.cliente} (${p.producto})`).join("; ")}.`
          : "No hay pedidos pendientes.";
      }
      if (/cuantos pedidos/.test(texto)) {
        return `Hay ${pedidos.length} pedidos.`;
      }
      if (/sin stock/.test(texto)) {
        const lista = productos.filter((p) => Number(p.stock) === 0);
        this.app.seleccionarModulo("Productos");
        this.app.buscar(lista[0]?.nombre || "");
        return lista.length ? `Sin stock: ${lista.map((p) => p.nombre).join(", ")}.` : "Todos los productos tienen stock.";
      }

      const pedidosDe = texto.match(/^pedidos de (.+)$/);
      if (pedidosDe) {
        const lista = this.coinciden(pedidos, pedidosDe[1], ["cliente", "producto"]);
        this.app.seleccionarModulo("Pedidos");
        this.app.buscar(pedidosDe[1]);
        if (!lista.length) return `No hay pedidos de «${pedidosDe[1]}».`;
        return lista.map((p) => `${p.fecha}: ${p.producto}, ${p.unidades} uds., ${p.total} €, ${p.estado}.`).join(" ");
      }

      const campo = texto.match(/^(?:el |la )?(telefono|email|correo|empresa|ciudad|facturacion) de (.+)$/);
      if (campo) {
        const gente = this.coinciden(clientes, campo[2], ["nombre", "apellidos", "empresa"]);
        if (!gente.length) return `No encuentro a «${campo[2]}» entre los clientes.`;
        if (gente.length > 1) return `Hay varios: ${gente.map((c) => this.nombre(c)).join(", ")}. Di el apellido.`;
        const c = gente[0];
        const valor = {
          telefono: c.telefono,
          email: c.email,
          correo: c.email,
          empresa: c.empresa,
          ciudad: c.ciudad,
          facturacion: `${Number(c.facturacion).toLocaleString("es-ES")} €`
        }[campo[1]];
        this.abrirCliente(c);
        return `${this.nombre(c)}: ${valor}. Te dejo la ficha abierta.`;
      }

      const grupo = texto.match(/^clientes de (.+)$/);
      if (grupo && !reservado.test(grupo[1])) {
        const gente = this.coinciden(clientes, grupo[1], ["ciudad", "empresa"]);
        this.app.seleccionarModulo("Clientes");
        this.app.buscar(grupo[1]);
        if (!gente.length) return `No hay clientes de «${grupo[1]}».`;
        return gente.map((c) => `${this.nombre(c)} (${c.empresa}, ${c.ciudad})`).join("; ") + ".";
      }

      const stock = texto.match(/^(?:stock|precio) (?:del |de la |de los |de )?(.+)$/);
      if (stock) {
        const cosas = this.coinciden(productos, stock[1], ["nombre", "categoria"]);
        if (!cosas.length) return `No encuentro «${stock[1]}» en productos.`;
        this.app.seleccionarModulo("Productos");
        this.app.buscar(cosas.length === 1 ? cosas[0].nombre : stock[1]);
        return cosas.map((p) => `${p.nombre}: ${p.precio} €, quedan ${p.stock} en stock.`).join(" ");
      }

      const directo = texto.match(/^(?:ver|abre|abrir|muestra|mostrar|ensename|quien es)\s+(?:a\s+|al\s+|el cliente\s+|la ficha de\s+|cliente\s+)?(.+)$/);
      const de = texto.match(/^(?:ficha|datos|informacion) de\s+(.+)$/);
      const resto = directo?.[1] || de?.[1] || "";
      if (!resto || reservado.test(resto)) return null;

      const gente = this.coinciden(clientes, resto, ["nombre", "apellidos", "empresa", "ciudad", "email"]);
      if (gente.length === 1) {
        this.abrirCliente(gente[0]);
        return this.resumen(gente[0]);
      }
      if (gente.length > 1) {
        this.app.seleccionarModulo("Clientes");
        this.app.buscar(resto);
        return `Hay ${gente.length}: ${gente.map((c) => this.nombre(c)).join(", ")}. He filtrado el listado. Di el apellido si quieres la ficha.`;
      }

      const cosas = this.coinciden(productos, ver[1], ["nombre", "categoria", "fabricante"]);
      if (cosas.length) {
        this.app.seleccionarModulo("Productos");
        this.app.buscar(cosas.length === 1 ? cosas[0].nombre : resto);
        return cosas.map((p) => `${p.nombre}, ${p.categoria}, ${p.precio} €, stock ${p.stock}, ${p.fabricante}.`).join(" ");
      }

      const encargos = this.coinciden(pedidos, resto, ["cliente", "producto", "estado"]);
      if (encargos.length && encargos.length < pedidos.length) {
        this.app.seleccionarModulo("Pedidos");
        this.app.buscar(resto);
        return encargos.map((p) => `${p.cliente} pidió ${p.producto} el ${p.fecha}: ${p.estado}, ${p.total} €.`).join(" ");
      }

      return null;
    }

    coinciden(lista, consulta, campos) {
      const palabras = this.normalizar(consulta).split(" ").filter((p) => p.length > 1);
      if (!palabras.length) return [];
      return lista.filter((item) => {
        const bolsa = this.normalizar(campos.map((campo) => item[campo] || "").join(" "));
        return palabras.every((palabra) => bolsa.includes(palabra));
      });
    }

    abrirCliente(cliente) {
      this.app.seleccionarModulo("Clientes");
      this.app.buscar(`${cliente.nombre} ${cliente.apellidos}`);
      this.app.drawer?.abrirActualizar(cliente);
    }

    nombre(cliente) {
      return `${cliente.nombre} ${cliente.apellidos}`.trim();
    }

    resumen(cliente) {
      const activo = cliente.activo === false ? "No está activo." : "Está activo.";
      const factura = Number(cliente.facturacion)
        ? `Facturación ${Number(cliente.facturacion).toLocaleString("es-ES")} €. `
        : "";
      return `${this.nombre(cliente)}, de ${cliente.empresa} en ${cliente.ciudad}. Teléfono ${cliente.telefono}, correo ${cliente.email}. ${factura}${activo} ${cliente.observaciones || ""} Te dejo la ficha abierta.`;
    }
  }

  class AsistenteIU {
    constructor(aplicacion, voz) {
      this.app = aplicacion;
      this.voz = voz;
      this.enviando = false;
      this.historial = [];
      this.ventana = DOM.uno("#sxAsistente");
      this.cabeza = DOM.uno("#sxAsistenteBarra");
      this.chat = DOM.uno("#sxAsistenteChat");
      this.formulario = DOM.uno("#sxAsistenteForm");
      this.entrada = DOM.uno("#sxAsistenteEntrada");
      this.microfono = DOM.uno("#sxAsistenteMicro");
      this.enviar = DOM.uno("#sxAsistenteEnviar");
      this.hablar = DOM.uno("#sxAsistenteHablar");
      this.estado = DOM.uno("#sxAsistenteEstado");
      this.minimizar = DOM.uno("#sxAsistenteMinimizar");
    }

    activar() {
      this.formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        this.preguntar();
      });
      this.entrada.addEventListener("input", () => this.ajustarAltura());
      this.entrada.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter" && !evento.shiftKey) {
          evento.preventDefault();
          this.preguntar();
        }
      });
      this.hablar.addEventListener("click", () => this.alternarVoz());
      this.minimizar.addEventListener("click", (evento) => {
        evento.stopPropagation();
        this.alternarMinimizado();
      });
      this.cabeza.addEventListener("click", () => {
        if (this.ventana.classList.contains("minimizado")) this.alternarMinimizado();
      });

      if (this.voz.puedeEscuchar) {
        this.microfono.addEventListener("click", () => this.dictar());
      } else {
        this.microfono.disabled = true;
        this.microfono.title = "Este navegador no reconoce voz. Usa Chrome o Edge.";
        this.avisar("Sin reconocimiento de voz");
      }
      if (!this.voz.puedeHablar) {
        this.hablar.disabled = true;
        this.hablar.classList.remove("activo");
        this.hablar.setAttribute("aria-pressed", "false");
      }
    }

    get vozActiva() {
      return this.hablar.classList.contains("activo");
    }

    alternarVoz() {
      const activa = this.hablar.classList.toggle("activo");
      this.hablar.setAttribute("aria-pressed", String(activa));
      this.hablar.title = activa ? "Responde en voz alta" : "Respuesta en silencio";
      if (!activa) this.voz.callar();
    }

    dictar() {
      if (this.enviando) return;
      this.voz.escuchar({
        continuo: false,
        alEmpezar: () => {
          this.microfono.classList.add("escuchando");
          this.avisar("Escuchando…");
          this.entrada.value = "";
        },
        alParcial: (texto) => {
          this.entrada.value = texto;
          this.ajustarAltura();
        },
        alResultado: (texto) => this.alOir(texto),
        alError: (error) => {
          this.avisar(error === "not-allowed" ? "Permiso de micrófono denegado" : "No se ha podido oír");
          this.app.toast.mostrar("warning", "Asistente", this.estado.textContent);
        },
        alTerminar: () => {
          this.microfono.classList.remove("escuchando");
          if (this.estado.textContent === "Escuchando…") this.avisar("phi4-mini · en línea");
        }
      });
    }

    alOir(texto) {
      const campo = this.campoAjeno();
      if (campo) {
        this.app.comandos.insertar(campo, texto);
        this.entrada.value = "";
        this.ajustarAltura();
        this.decir(texto, `He dictado «${texto}» en el campo activo.`);
        return;
      }
      const local = this.app.comandos.interpretar(texto);
      if (local) {
        this.entrada.value = "";
        this.ajustarAltura();
        this.decir(texto, local);
        return;
      }
      this.preguntar(texto);
    }

    campoAjeno() {
      const activo = document.activeElement;
      if (!activo || activo === this.entrada || activo.closest("#sxAsistente")) return null;
      const editable = activo.matches("input, textarea")
        && !activo.disabled
        && !activo.readOnly
        && !activo.matches("[type=checkbox], [type=radio], [type=button], [type=submit], [type=file], [type=range], [type=color]");
      return editable ? activo : null;
    }

    decir(usuario, respuesta) {
      this.pintarTurno(usuario, true);
      this.pintarTurno(`<p>${MarkdownIU.escapar(respuesta)}</p>`, false);
      this.historial.push({ role: "user", content: usuario }, { role: "assistant", content: respuesta });
      if (this.historial.length > 16) this.historial = this.historial.slice(-16);
      if (this.vozActiva) this.voz.hablar(respuesta);
    }

    async preguntar(textoForzado) {
      const texto = (textoForzado ?? this.entrada.value).trim();
      if (!texto || this.enviando) return;

      if (this.ventana.classList.contains("minimizado")) this.alternarMinimizado();
      this.entrada.value = "";
      this.ajustarAltura();

      const local = this.app.comandos.interpretar(texto);
      if (local) {
        this.decir(texto, local);
        return;
      }

      this.ocupado(true);
      this.pintarTurno(texto, true);
      const espera = this.pintarEspera();

      try {
        const respuesta = await fetch("ollama.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mensaje: texto,
            historial: this.historial,
            contexto: this.contexto(),
            usadas: this.historial.filter((t) => t.role === "assistant").map((t) => t.content).slice(-12)
          })
        });
        const datos = await respuesta.json().catch(() => ({}));
        if (!respuesta.ok) throw new Error(datos.respuesta || `HTTP ${respuesta.status}`);
        const contenido = datos.respuesta || "No he podido responder.";
        this.aplicarAcciones(datos.acciones || []);
        this.historial.push({ role: "user", content: texto }, { role: "assistant", content: contenido });
        if (this.historial.length > 16) this.historial = this.historial.slice(-16);
        espera.remove();
        this.pintarTurno(MarkdownIU.convertir(contenido), false);
        if (this.vozActiva) this.voz.hablar(MarkdownIU.aTextoPlano(contenido));
        this.avisar(`${datos.modelo || "phi4-mini"} · en línea`);
      } catch (error) {
        console.error(error);
        espera.remove();
        this.pintarTurno("<p>No llego a Ollama. Comprueba que el servicio está en marcha y que abres el panel con PHP.</p>", false);
        this.avisar("Sin conexión con Ollama");
      } finally {
        this.ocupado(false);
        this.entrada.focus();
      }
    }

    contexto() {
      const registros = this.app.estado.clientes?.registros || [];
      const modulo = DOM.uno("#navegacion a.activo .etiqueta")?.textContent || "Clientes";
      return {
        modulo,
        vista: this.app.estado.seleccion,
        tema: document.documentElement.classList.contains("modo-noche") ? "noche" : "dia",
        totalClientes: registros.length,
        fichas: registros.map((r) => `${r.nombre} ${r.apellidos}, ${r.empresa}, ${r.ciudad}, ${r.telefono}, ${r.email}`).join("; "),
        nombres: registros.map((r) => `${r.nombre || ""} ${r.apellidos || ""}`.trim()).filter(Boolean),
        empresas: [...new Set(registros.map((r) => r.empresa).filter(Boolean))],
        modulos: (this.app.estado.menu || []).map((m) => m.texto),
        vistas: (this.app.estado.entidades || []).map((e) => e.texto),
        columnas: (this.app.estado.clientes?.columnas || []).map((c) => c.etiqueta || c.campo),
        acciones: [
          "vista=Listado|Gráficos|Formulario|Controles|Eventos|Toast|Modal y panel|Login|Identidad",
          "modulo=Clientes|Productos|Pedidos|Configuración",
          "buscar=texto",
          "nuevo=1",
          "tema=noche|dia|alternar",
          "cerrar=1"
        ],
        comoUsar: "El usuario puede pedirte abrir vistas, buscar clientes, crear uno nuevo, cambiar tema o cerrar paneles. Tu respuesta puede ejecutar eso."
      };
    }

    aplicarAcciones(acciones) {
      if (!Array.isArray(acciones)) return;
      acciones.forEach((accion) => {
        const tipo = String(accion?.tipo || "").toLowerCase();
        const valor = accion?.valor ?? "";
        if (tipo === "vista") this.app.irAVista(String(valor));
        else if (tipo === "modulo") this.app.seleccionarModulo(String(valor));
        else if (tipo === "buscar") this.app.buscar(String(valor));
        else if (tipo === "nuevo") this.app.drawer?.abrirCrear();
        else if (tipo === "cerrar") {
          this.app.drawer?.cerrar();
          this.app.modal?.cerrar();
        } else if (tipo === "tema") {
          if (valor === "noche") this.app.ponerTema(true);
          else if (valor === "dia") this.app.ponerTema(false);
          else DOM.uno("#tema")?.click();
        }
      });
    }

    pintarTurno(contenido, esUsuario) {
      const fila = document.createElement("div");
      fila.className = `sx-msg ${esUsuario ? "sx-msg-usuario" : "sx-msg-bot"}`;
      fila.innerHTML = `<div class="sx-msg-burbuja">${esUsuario ? `<p>${MarkdownIU.escapar(contenido)}</p>` : contenido}</div>`;
      this.chat.appendChild(fila);
      this.chat.scrollTop = this.chat.scrollHeight;
      return fila;
    }

    pintarEspera() {
      const fila = this.pintarTurno("<p>…</p>", false);
      fila.classList.add("sx-msg-escribiendo");
      return fila;
    }

    ocupado(valor) {
      this.enviando = valor;
      this.enviar.disabled = valor;
      this.microfono.disabled = valor || !this.voz.puedeEscuchar;
      this.ventana.classList.toggle("ocupado", valor);
      if (valor) this.avisar("Escribiendo…");
    }

    avisar(texto) {
      this.estado.textContent = texto;
    }

    ajustarAltura() {
      this.entrada.style.height = "auto";
      this.entrada.style.height = `${Math.min(this.entrada.scrollHeight, 110)}px`;
    }

    alternarMinimizado() {
      const cerrada = this.ventana.classList.toggle("minimizado");
      this.minimizar.title = cerrada ? "Abrir chat" : "Cerrar chat";
      this.minimizar.setAttribute("aria-label", cerrada ? "Abrir chat" : "Cerrar chat");
      if (!cerrada) this.entrada.focus();
    }
  }

  class AplicacionIU {
    constructor() {
      this.estado = new EstadoIU();
      this.toast = new ToastIU();
      this.columnas = new GestorColumnas();
      this.modal = null;
      this.drawer = null;
    }

    async iniciar() {
      try {
        [
          this.estado.menu,
          this.estado.entidades,
          this.estado.clientes,
          this.estado.formulario,
          this.estado.graficos,
          this.estado.productos,
          this.estado.pedidos
        ] = await Promise.all([
          OrigenDatos.cargarJSON("data/menu.json"),
          OrigenDatos.cargarJSON("data/entidades.json"),
          OrigenDatos.cargarJSON("data/clientes.json"),
          OrigenDatos.cargarJSON("data/datos.json"),
          OrigenDatos.cargarJSON("data/graficos.json"),
          OrigenDatos.cargarJSON("data/productos.json"),
          OrigenDatos.cargarJSON("data/pedidos.json")
        ]);

        this.modal = new ModalIU();
        this.drawer = new DrawerIU(this);
        this.voz = new VozIU("es-ES");
        this.comandos = new ComandosVozIU(this, this.voz);
        this.asistente = new AsistenteIU(this, this.voz);
        this.renderMenu();
        this.renderEntidades();
        this.mostrarTabla();
        this.columnas.activar();
        this.activarEventos();
        this.asistente.activar();
      } catch (error) {
        DOM.uno("#escenario").innerHTML = `
          <div class="panel">
            <h2>No se pudieron cargar los orígenes de datos</h2>
            <p>Sirve esta carpeta mediante HTTP, por ejemplo: <code>python3 -m http.server 8000</code></p>
            <pre>${error}</pre>
          </div>
        `;
      }
    }

    renderMenu() {
      const contenedor = DOM.uno("#navegacion .contenido-columna");
      contenedor.innerHTML = "";

      this.estado.menu.forEach((elemento, indice) => {
        const nodo = DOM.uno("#tpl-nav").content.cloneNode(true);
        const enlace = DOM.uno("a", nodo);

        FichaIU.completar(enlace, elemento.texto);
        enlace.classList.toggle("activo", Boolean(elemento.activo));
        enlace.dataset.indice = indice;

        enlace.addEventListener("click", (evento) => {
          evento.preventDefault();
          DOM.todos("#navegacion a").forEach((item) => item.classList.remove("activo"));
          enlace.classList.add("activo");
          DOM.uno("#buscador").placeholder = `Buscar en ${elemento.texto.toLowerCase()}…`;
          this.mostrarTabla();
        });

        contenedor.appendChild(nodo);
      });
    }

    renderEntidades() {
      const contenedor = DOM.uno("#entidades .contenido-columna");
      contenedor.innerHTML = "";

      this.estado.entidades.forEach((elemento, indice) => {
        const nodo = DOM.uno("#tpl-card").content.cloneNode(true);
        const articulo = DOM.uno("article", nodo);

        FichaIU.completar(articulo, elemento.texto);
        articulo.classList.toggle("activo", elemento.texto === this.estado.seleccion);
        articulo.dataset.indice = indice;

        articulo.addEventListener("click", () => {
          this.estado.seleccion = elemento.texto;
          this.renderEntidades();
          this.mostrarVista(elemento.texto);
        });

        articulo.addEventListener("dragstart", (evento) => {
          evento.dataTransfer.setData("text/plain", elemento.texto);
        });

        contenedor.appendChild(nodo);
      });
    }

    mostrarVista(vista) {
      if (this.alTecla) {
        document.removeEventListener("keydown", this.alTecla);
        this.alTecla = null;
      }

      if (vista === "Formulario") {
        this.mostrarFormularioUI();
      } else if (vista === "Controles") {
        this.mostrarControles();
      } else if (vista === "Eventos") {
        this.mostrarEventos();
      } else if (vista === "Login") {
        this.mostrarLoginDemo();
      } else if (vista === "Toast") {
        this.mostrarToastsDemo();
      } else if (vista === "Modal y panel") {
        this.mostrarModalPanelesDemo();
      } else if (vista === "Identidad") {
        this.mostrarIdentidad();
      } else if (vista === "Gráficos") {
        this.mostrarGraficos();
      } else {
        this.mostrarTabla();
      }
    }

    mostrarGraficos() {
      const registros = this.estado.clientes.registros;
      const serie = this.estado.graficos;
      const escenario = DOM.uno("#escenario");
      const escapar = (valor) => String(valor)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
      const icono = (dibujo) => `<span class="sx-kpi-icono" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${dibujo}</svg></span>`;
      const empresas = new Map();

      registros.forEach((registro) => {
        const nombre = registro.empresa || "Sin empresa";
        empresas.set(nombre, (empresas.get(nombre) || 0) + 1);
      });

      const total = registros.length;
      const colores = ["#9a4b2b", "#c4622d", "#e08a52", "#f3c7a6"];
      const filas = [...empresas.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([nombre, cantidad], indice) => ({
          nombre,
          cantidad,
          porcentaje: total ? Math.round((cantidad / total) * 100) : 0,
          color: colores[indice % colores.length]
        }));
      const objetivo = Number(serie.objetivo) || 10;
      const cobertura = Math.max(0, Math.min(100, Math.round((total / objetivo) * 100)));
      const conTelefono = registros.filter((registro) => String(registro.telefono || "").trim()).length;
      const maxAltas = Math.max(...serie.altas, 1);
      const consultas = serie.consultas;
      const maxConsultas = Math.max(...consultas, 1);
      const ancho = 560;
      const alto = 180;
      const margen = 28;
      const paso = (ancho - margen * 2) / Math.max(1, consultas.length - 1);
      const puntos = consultas.map((valor, indice) => {
        const x = margen + indice * paso;
        const y = alto - (valor / maxConsultas) * (alto - 16) - 8;
        return [x, y];
      });
      const linea = puntos.map(([x, y]) => `${x},${y}`).join(" ");
      const area = `${margen},${alto} ${linea} ${ancho - margen},${alto}`;
      const pico = puntos.reduce((mejor, punto) => punto[1] < mejor[1] ? punto : mejor, puntos[0]);
      const giro = 2 * Math.PI * 46;
      const arco = (cobertura / 100) * giro;

      escenario.innerHTML = `
        <div class="sx-tablero">
          <section class="sx-card sx-resumen">
            <header>
              <h2>Clientes</h2>
              <p>Resumen del listado</p>
            </header>
            <div class="sx-kpis">
              <article>
                ${icono('<circle cx="9" cy="9" r="2.1"/><circle cx="15.2" cy="9.8" r="1.7"/><path d="M4.6 18.2c.5-2.4 2.2-3.6 4.4-3.6s3.9 1.2 4.4 3.6"/><path d="M13.4 15.2c1.1-.5 2.2-.4 3.2.6.6.8.9 1.6 1 2.4"/>')}
                <strong>${total}</strong>
                <span>En el listado</span>
                <em>Fichas cargadas</em>
              </article>
              <article>
                ${icono('<path d="M4.5 19.5h15"/><path d="M6.5 19.5V8h7v11.5"/><path d="M13.5 11.5h4.5V19.5"/><path d="M8.4 11h2.2M8.4 14h2.2M8.4 17h2.2"/>')}
                <strong>${empresas.size}</strong>
                <span>Empresas</span>
                <em>Distintas en la tabla</em>
              </article>
              <article>
                ${icono('<path d="M7.5 4.5h6.2l4.3 4.3V19.5h-10.5z"/><path d="M13.5 4.5v4.3H18"/><path d="M10 12.4h5.2M10 15.4h3.4"/>')}
                <strong>${conTelefono}</strong>
                <span>Con teléfono</span>
                <em>Listas para contacto</em>
              </article>
              <article>
                ${icono('<circle cx="12" cy="12" r="7"/><path d="M12 8.2V12l2.6 1.6"/>')}
                <strong>${cobertura}%</strong>
                <span>Del objetivo</span>
                <em>${total} de ${objetivo} fichas</em>
              </article>
            </div>
          </section>

          <section class="sx-card">
            <header>
              <h2>Altas</h2>
              <p>Fichas nuevas por mes</p>
            </header>
            <div class="sx-barras" aria-hidden="true">
              ${serie.altas.map((valor, indice) => `
                <div class="sx-col" title="${escapar(serie.meses[indice])}: ${valor}">
                  <span class="sx-hueco"><i style="height:${Math.max(8, Math.round((valor / maxAltas) * 100))}%"></i></span>
                  <small>${escapar(serie.meses[indice])}</small>
                </div>
              `).join("")}
            </div>
            <p class="sx-leyenda"><i></i> Altas</p>
          </section>

          <section class="sx-card">
            <header>
              <h2>Empresas</h2>
              <p>Peso dentro del listado</p>
            </header>
            <div class="sx-rank">
              ${filas.map((fila, indice) => `
                <div class="sx-fila">
                  <span>${String(indice + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>${escapar(fila.nombre)}</strong>
                    <div class="sx-pista"><b style="width:${fila.porcentaje}%;background:${fila.color}"></b></div>
                  </div>
                  <em>${fila.porcentaje}%</em>
                </div>
              `).join("") || `<p class="sx-vacio">Todavía no hay empresas.</p>`}
            </div>
          </section>

          <section class="sx-card sx-cobertura">
            <header>
              <h2>Cobertura</h2>
              <p>Sobre el objetivo de fichas</p>
            </header>
            <svg viewBox="0 0 120 120" role="img" aria-label="${cobertura} por ciento">
              <circle cx="60" cy="60" r="46" fill="none" stroke="var(--pista)" stroke-width="12"/>
              <circle cx="60" cy="60" r="46" fill="none" stroke="var(--trazo)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${arco} ${giro}" transform="rotate(-90 60 60)"/>
              <text x="60" y="66" text-anchor="middle">${cobertura}%</text>
            </svg>
          </section>

          <section class="sx-card sx-consultas">
            <header>
              <h2>Consultas</h2>
              <p>Visitas al listado durante el año</p>
            </header>
            <svg viewBox="0 0 ${ancho} ${alto + 28}" role="img" aria-label="Consultas por mes">
              <defs>
                <linearGradient id="sxArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="var(--trazo)" stop-opacity="0.45"/>
                  <stop offset="1" stop-color="var(--trazo)" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <polygon points="${area}" fill="url(#sxArea)"/>
              <polyline points="${linea}" fill="none" stroke="var(--trazo)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
              <line x1="${pico[0]}" y1="8" x2="${pico[0]}" y2="${alto}" stroke="var(--acento-2)" stroke-dasharray="3 4"/>
              <circle cx="${pico[0]}" cy="${pico[1]}" r="4" fill="var(--acento-2)"/>
              ${serie.meses.map((mes, indice) => `<text x="${margen + indice * paso}" y="${alto + 18}" text-anchor="middle">${escapar(mes)}</text>`).join("")}
            </svg>
          </section>
        </div>
      `;
    }

    fuenteTabla() {
      const nombre = DOM.uno("#navegacion a.activo .etiqueta")?.textContent || "Clientes";
      if (nombre === "Productos" && this.estado.productos) return this.estado.productos;
      if (nombre === "Pedidos" && this.estado.pedidos) return this.estado.pedidos;
      return this.estado.clientes;
    }

    mostrarTabla(filtro = "") {
      const datos = this.fuenteTabla();
      const esClientes = datos === this.estado.clientes;
      const registros = datos.registros.filter((registro) =>
        Object.values(registro)
          .join(" ")
          .toLowerCase()
          .includes(filtro.toLowerCase())
      );
      const escenario = DOM.uno("#escenario");
      const tabla = document.createElement("table");

      escenario.innerHTML = "";
      tabla.innerHTML = `
        <caption>${datos.titulo}</caption>
        <thead>
          <tr>${datos.columnas.map((columna) => `<th>${columna.etiqueta}</th>`).join("")}</tr>
        </thead>
        <tbody></tbody>
        <tfoot>
          <tr>
            <th colspan="${Math.max(1, datos.columnas.length - 1)}">Total</th>
            <td>${registros.length}</td>
          </tr>
        </tfoot>
      `;

      const cuerpo = DOM.uno("tbody", tabla);

      registros.forEach((registro) => {
        const fila = DOM.uno("#tpl-fila").content.cloneNode(true).querySelector("tr");

        datos.columnas.forEach((columna) => {
          const celda = document.createElement("td");
          celda.textContent = registro[columna.campo] ?? "";
          if (columna.campo === "id") celda.classList.add("ju-num");
          fila.appendChild(celda);
        });

        if (esClientes) {
          fila.classList.add("ju-row-editable");
          fila.title = "Clic para ver la ficha";
          fila.addEventListener("click", () => {
            DOM.todos(".ju-fila-abierta", escenario).forEach((abierta) => abierta.classList.remove("ju-fila-abierta"));
            fila.classList.add("ju-fila-abierta");
            this.drawer.abrirActualizar(registro);
          });
        }
        cuerpo.appendChild(fila);
      });

      if (!registros.length) {
        const fila = document.createElement("tr");
        const celda = document.createElement("td");
        celda.colSpan = datos.columnas.length;
        celda.className = "ju-vacio";
        celda.textContent = filtro
          ? "Nada coincide con la búsqueda."
          : "Todavía no hay registros.";
        fila.appendChild(celda);
        cuerpo.appendChild(fila);
      }

      escenario.appendChild(tabla);
    }

    mostrarFormularioUI() {
      const escenario = DOM.uno("#escenario");

      escenario.innerHTML = `
        <article class="ju-card">
          <h2>Formulario</h2>
          <p>Ficha completa, con los mismos campos y el mismo trazo del panel.</p>
          <form id="demoForm" class="ju-form-grid">
            <label>
              <span>Nombre</span>
              <input name="nombre" required>
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" required>
            </label>
            <label>
              <span>Tipo</span>
              <select name="tipo">
                <option>Cliente</option>
                <option>Proveedor</option>
                <option>Alumno</option>
              </select>
            </label>
            <label>
              <span>Fecha</span>
              <input name="fecha" type="date">
            </label>
            <label>
              <span>Teléfono</span>
              <input name="telefono" type="tel">
            </label>
            <label>
              <span>Web</span>
              <input name="web" type="url" placeholder="https://">
            </label>
            <label class="ju-form-full">
              <span>Descripción</span>
              <textarea name="descripcion"></textarea>
            </label>
            <fieldset class="ju-fieldset ju-form-full">
              <strong>Preferencias</strong>
              <div class="ju-check-group">
                <label class="ju-check">
                  <input type="checkbox" name="activo">
                  <span>Activo</span>
                </label>
                <label class="ju-check">
                  <input type="radio" name="nivel" value="normal" checked>
                  <span>Normal</span>
                </label>
                <label class="ju-check">
                  <input type="radio" name="nivel" value="prioritario">
                  <span>Prioritario</span>
                </label>
              </div>
            </fieldset>
            <div class="ju-form-full ju-button-row">
              <button class="ju-btn" type="submit">Guardar</button>
              <button class="ju-btn secondary" type="reset">Limpiar</button>
            </div>
          </form>
        </article>
      `;

      DOM.uno("#demoForm").addEventListener("submit", (evento) => {
        evento.preventDefault();
        this.toast.mostrar(
          "success",
          "Formulario guardado",
          "El evento submit se ha capturado correctamente."
        );
      });
    }

    mostrarLoginDemo() {
      const escenario = DOM.uno("#escenario");

      escenario.innerHTML = `
        <iframe class="ju-login-frame" src="login.html" title="Opciones de acceso"></iframe>
      `;
    }

    mostrarControles() {
      const escenario = DOM.uno("#escenario");

      escenario.innerHTML = `
        <article class="ju-card">
          <h2>Controles</h2>
          <p>Cada pieza del formulario, aislada, con el mismo borde y el mismo foco violeta.</p>
          <form id="controlesDemo" class="ju-form-grid">
            <label>
              <span>Texto</span>
              <input name="texto" placeholder="Nombre visible">
            </label>
            <label>
              <span>Correo</span>
              <input name="correo" type="email" placeholder="nombre@ejemplo.com">
            </label>
            <label>
              <span>Número</span>
              <input name="numero" type="number" min="0" value="1">
            </label>
            <label>
              <span>Fecha</span>
              <input name="fecha" type="date">
            </label>
            <label>
              <span>Lista</span>
              <select name="lista">
                <option>Cliente</option>
                <option>Proveedor</option>
                <option>Alumno</option>
              </select>
            </label>
            <label>
              <span>Teléfono</span>
              <input name="telefono" type="tel" placeholder="600 000 000">
            </label>
            <label class="ju-form-full">
              <span>Área de texto</span>
              <textarea name="nota" placeholder="Nota interna"></textarea>
            </label>
            <fieldset class="ju-fieldset ju-form-full">
              <strong>Elección</strong>
              <div class="ju-check-group">
                <label class="ju-check">
                  <input type="checkbox" name="avisos">
                  <span>Casilla</span>
                </label>
                <label class="ju-check">
                  <input type="radio" name="estado" value="abierto" checked>
                  <span>Abierto</span>
                </label>
                <label class="ju-check">
                  <input type="radio" name="estado" value="cerrado">
                  <span>Cerrado</span>
                </label>
              </div>
            </fieldset>
          </form>
        </article>
      `;
    }

    mostrarEventos() {
      const escenario = DOM.uno("#escenario");

      escenario.innerHTML = `
        <article class="ju-card">
          <h2>Eventos</h2>
          <p>El escenario responde a clic, escritura, cambio y teclado sin salir del panel.</p>
          <div class="ju-showcase-grid">
            <div class="ju-showcase-box">
              <h3>Clic</h3>
              <button class="ju-btn" id="evtClic" type="button">Pulsar</button>
              <p class="ju-eco" id="evtClicCuenta">0 pulsaciones</p>
            </div>
            <div class="ju-showcase-box">
              <h3>Escritura</h3>
              <label class="ju-evento-campo">
                <span>Texto en vivo</span>
                <input id="evtTexto" placeholder="Escribe aquí">
              </label>
              <p class="ju-eco" id="evtEco">Todavía vacío</p>
            </div>
            <div class="ju-showcase-box">
              <h3>Cambio</h3>
              <label class="ju-evento-campo">
                <span>Estado</span>
                <select id="evtSelect">
                  <option value="">Elige un estado</option>
                  <option>Pendiente</option>
                  <option>En curso</option>
                  <option>Cerrado</option>
                </select>
              </label>
              <p class="ju-eco" id="evtCambio">Sin cambio</p>
            </div>
            <div class="ju-showcase-box">
              <h3>Teclado</h3>
              <p>Pulsa una tecla con esta vista abierta.</p>
              <p class="ju-eco" id="evtTecla">Ninguna tecla</p>
            </div>
          </div>
        </article>
      `;

      let pulsaciones = 0;

      DOM.uno("#evtClic", escenario).addEventListener("click", () => {
        pulsaciones += 1;
        DOM.uno("#evtClicCuenta", escenario).textContent =
          pulsaciones === 1 ? "1 pulsación" : `${pulsaciones} pulsaciones`;
      });

      DOM.uno("#evtTexto", escenario).addEventListener("input", (evento) => {
        const valor = evento.target.value.trim();
        DOM.uno("#evtEco", escenario).textContent = valor || "Todavía vacío";
      });

      DOM.uno("#evtSelect", escenario).addEventListener("change", (evento) => {
        DOM.uno("#evtCambio", escenario).textContent = evento.target.value || "Sin cambio";
      });

      this.alTecla = (evento) => {
        if (!DOM.uno("#evtTecla")) {
          document.removeEventListener("keydown", this.alTecla);
          return;
        }

        if (evento.key === "Escape" || evento.target.matches("input, textarea, select")) {
          return;
        }

        DOM.uno("#evtTecla").textContent = evento.key === " " ? "Espacio" : evento.key;
      };

      document.addEventListener("keydown", this.alTecla);
    }

    mostrarIdentidad() {
      const escenario = DOM.uno("#escenario");

      escenario.innerHTML = `
        <article class="ju-card">
          <h2>Identidad</h2>
          <p>Marca, tipo y color que recorren el panel ssanitax.</p>
          <div class="ju-identidad-marca">
            <span class="marca-signo" aria-hidden="true"></span>
            <div>
              <strong>ssanitax</strong>
              <span>panel</span>
            </div>
          </div>
          <p class="ju-identidad-tipo">Unbounded · 500 y 700 · carbón, papel y violeta</p>
          <div class="ju-paleta">
            <span class="tono-carbon">Carbón</span>
            <span class="tono-carbon-2">Carbón 2</span>
            <span class="tono-columna">Columna</span>
            <span class="tono-papel">Papel</span>
            <span class="tono-violeta">Violeta</span>
            <span class="tono-lavanda">Lavanda</span>
            <span class="tono-acento">Acento</span>
            <span class="tono-tinta">Tinta</span>
          </div>
        </article>
      `;
    }

    mostrarToastsDemo() {
      const escenario = DOM.uno("#escenario");

      escenario.innerHTML = `
        <article class="ju-card">
          <h2>Toast</h2>
          <p>Mensajes emergentes con autocierre y cierre manual.</p>
          <div class="ju-button-row">
            <button class="ju-btn" data-t="success">Éxito</button>
            <button class="ju-btn secondary" data-t="info">Información</button>
            <button class="ju-btn secondary" data-t="warning">Aviso</button>
            <button class="ju-btn secondary" data-t="danger">Error</button>
          </div>
        </article>
      `;

      const titulos = {
        success: "Correcto",
        info: "Información",
        warning: "Revisar",
        danger: "Error"
      };

      DOM.todos("[data-t]", escenario).forEach((boton) => {
        boton.addEventListener("click", () => {
          this.toast.mostrar(
            boton.dataset.t,
            titulos[boton.dataset.t],
            "Ejemplo de mensaje emergente de la librería."
          );
        });
      });
    }

    mostrarModalPanelesDemo() {
      const escenario = DOM.uno("#escenario");
      escenario.innerHTML = `<article class="ju-card"><h2>Modal y panel</h2><p>Dos patrones para acciones que no sustituyen el contenido del escenario.</p><div class="ju-showcase-grid"><div class="ju-showcase-box"><h3>Ventana modal</h3><p>Bloquea temporalmente la interfaz para confirmaciones, avisos o contenido focal.</p><button class="ju-btn" id="demoModal">Abrir modal</button></div><div class="ju-showcase-box"><h3>Panel lateral</h3><p>Entra desde la derecha, mantiene visible el contexto y puede redimensionarse arrastrando su borde izquierdo.</p><button class="ju-btn" id="demoDrawer">Abrir panel de creación</button></div></div></article>`;
      DOM.uno("#demoModal").addEventListener("click", () => {
        this.modal.abrir("Ejemplo de ventana modal", `<p>Esta es la ventana modal reutilizable de <strong>ssanitax</strong>.</p><p>Se puede cerrar con el botón ×, haciendo clic fuera o pulsando Escape.</p><div class="ju-button-row"><button class="ju-btn" id="modalAceptar">Aceptar</button></div>`);
        DOM.uno("#modalAceptar").addEventListener("click", () => this.modal.cerrar());
      });
      DOM.uno("#demoDrawer").addEventListener("click", () => this.drawer.abrirCrear());
    }

    activarEventos() {
      DOM.uno("#buscador").addEventListener("input", (evento) => {
        if (this.estado.seleccion !== "Listado") {
          this.estado.seleccion = "Listado";
          this.renderEntidades();
        }

        this.mostrarTabla(evento.target.value);
      });

      DOM.uno("#nuevo").addEventListener("click", () => {
        this.drawer.abrirCrear();
      });

      const escenario = DOM.uno("#escenario");

      escenario.addEventListener("dragover", (evento) => {
        evento.preventDefault();
        escenario.classList.add("drag-over");
      });

      escenario.addEventListener("dragleave", () => {
        escenario.classList.remove("drag-over");
      });

      escenario.addEventListener("drop", (evento) => {
        evento.preventDefault();
        escenario.classList.remove("drag-over");

        const vista = evento.dataTransfer.getData("text/plain");
        this.estado.seleccion = vista;
        this.renderEntidades();
        this.mostrarVista(vista);
      });

      document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
          this.drawer?.cerrar();
          this.modal?.cerrar();
          this.voz?.detener();
          this.voz?.callar();
          this.asistente?.microfono.classList.remove("escuchando");
          if (this.asistente && !this.asistente.enviando) {
            this.asistente.avisar("phi4-mini · en línea");
          }
        }
      });
    }

    irAVista(vista) {
      const existe = this.estado.entidades.some((item) => item.texto === vista);
      if (!existe) return false;
      this.estado.seleccion = vista;
      this.renderEntidades();
      this.mostrarVista(vista);
      return true;
    }

    seleccionarModulo(texto) {
      const indice = this.estado.menu.findIndex((item) => item.texto === texto);
      if (indice < 0) return false;
      DOM.todos("#navegacion a").forEach((item) => {
        item.classList.toggle("activo", Number(item.dataset.indice) === indice);
      });
      DOM.uno("#buscador").placeholder = `Buscar en ${texto.toLowerCase()}…`;
      this.estado.seleccion = "Listado";
      this.renderEntidades();
      this.mostrarTabla(DOM.uno("#buscador").value);
      return true;
    }

    buscar(texto) {
      this.estado.seleccion = "Listado";
      this.renderEntidades();
      const buscador = DOM.uno("#buscador");
      buscador.value = texto;
      this.mostrarTabla(texto);
    }

    ponerTema(noche) {
      const actual = document.documentElement.classList.contains("modo-noche");
      if (actual !== noche) DOM.uno("#tema")?.click();
    }
  }

  window.jocarsa.iu.DOM = DOM;
  window.jocarsa.iu.Utilidades = Utilidades;
  window.jocarsa.iu.OrigenDatos = OrigenDatos;
  window.jocarsa.iu.EstadoIU = EstadoIU;
  window.jocarsa.iu.FichaIU = FichaIU;
  window.jocarsa.iu.ToastIU = ToastIU;
  window.jocarsa.iu.ModalIU = ModalIU;
  window.jocarsa.iu.DrawerIU = DrawerIU;
  window.jocarsa.iu.GestorColumnas = GestorColumnas;
  window.jocarsa.iu.MarkdownIU = MarkdownIU;
  window.jocarsa.iu.VozIU = VozIU;
  window.jocarsa.iu.ComandosVozIU = ComandosVozIU;
  window.jocarsa.iu.AsistenteIU = AsistenteIU;
  window.jocarsa.iu.AplicacionIU = AplicacionIU;

  document.addEventListener("DOMContentLoaded", () => {
    window.jocarsa.iu.aplicacion = new AplicacionIU();
    window.jocarsa.iu.aplicacion.iniciar();
  });
})();
```

**demo-ui.js**

```js
/**
 * jocarsa | iu · demostraciones
 * Namespace técnico: jocarsa.iu
 */
window.jocarsa = window.jocarsa || {};
window.jocarsa.iu = window.jocarsa.iu || {};

(() => {
  "use strict";

  class ToastDemo {
    constructor(selectorPila = "#toastStack") {
      this.pila = document.querySelector(selectorPila);
      this.iconos = {
        success: "✓",
        info: "i",
        warning: "!",
        danger: "×"
      };
    }

    mostrar(tipo = "info", titulo = "Información", texto = "Mensaje de ejemplo") {
      if (!this.pila) {
        return;
      }

      const toast = document.createElement("article");
      toast.className = `ju-toast is-${tipo}`;
      toast.innerHTML = `
        <div class="ju-toast-icon">${this.iconos[tipo] || "i"}</div>
        <div>
          <p class="ju-toast-title">${titulo}</p>
          <p class="ju-toast-text">${texto}</p>
        </div>
        <button class="ju-toast-close" type="button" aria-label="Cerrar">×</button>
      `;

      const cerrar = () => {
        toast.classList.add("is-leaving");
        setTimeout(() => toast.remove(), 240);
      };

      toast.querySelector(".ju-toast-close").addEventListener("click", cerrar);
      this.pila.appendChild(toast);
      setTimeout(cerrar, 5000);
    }
  }

  class DemoIU {
    constructor() {
      this.toast = new ToastDemo();
      this.textos = {
        success: ["Guardado correctamente", "La operación se ha completado."],
        info: ["Información", "Este es un mensaje informativo."],
        warning: ["Revisión necesaria", "Conviene revisar los datos antes de continuar."],
        danger: ["Operación fallida", "No se ha podido completar la operación."]
      };
    }

    iniciar() {
      document.querySelectorAll(".ficha").forEach((ficha) => {
        const etiqueta = ficha.parentElement?.querySelector(".etiqueta");
        const icono = etiqueta && window.jocarsa.iu.iconoDe(etiqueta.textContent);
        if (icono) ficha.innerHTML = icono;
      });

      document.addEventListener("click", (evento) => {
        const boton = evento.target.closest("[data-toast]");

        if (!boton) {
          return;
        }

        const tipo = boton.dataset.toast;
        this.toast.mostrar(tipo, ...this.textos[tipo]);
      });

      document.getElementById("formDemo")?.addEventListener("submit", (evento) => {
        evento.preventDefault();
        this.toast.mostrar(
          "success",
          "Formulario guardado",
          "El evento submit se ha capturado correctamente."
        );
      });
    }
  }

  window.jocarsa.iu.ToastDemo = ToastDemo;
  window.jocarsa.iu.DemoIU = DemoIU;

  document.addEventListener("DOMContentLoaded", () => {
    window.jocarsa.iu.demo = new DemoIU();
    window.jocarsa.iu.demo.iniciar();
  });
})();
```

**iconos.js**

```js
/**
 * Iconos de las casillas. Cada dibujo corresponde al texto de la etiqueta.
 */
window.jocarsa = window.jocarsa || {};
window.jocarsa.iu = window.jocarsa.iu || {};

(() => {
  "use strict";

  const trazo = (contenido) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${contenido}</svg>`;

  const iconos = {
    listado: trazo(`
      <path d="M8.4 6.2h11M8.4 12h11M8.4 17.8h11"/>
      <circle cx="4.8" cy="6.2" r="1.05" fill="currentColor" stroke="none"/>
      <circle cx="4.8" cy="12" r="1.05" fill="currentColor" stroke="none"/>
      <circle cx="4.8" cy="17.8" r="1.05" fill="currentColor" stroke="none"/>
    `),
    clientes: trazo(`
      <circle cx="9" cy="8" r="2.2"/>
      <circle cx="15.2" cy="9.1" r="1.7"/>
      <path d="M4.6 17.6c.5-2.5 2.3-3.8 4.4-3.8s3.9 1.3 4.4 3.8"/>
      <path d="M13.2 14.4c1.2-.6 2.5-.5 3.6.4.8 1 1.2 2.1 1.4 2.8"/>
    `),
    productos: trazo(`
      <path d="M3.8 8.2 12 4.4l8.2 3.8L12 12.2 3.8 8.2z"/>
      <path d="M3.8 8.2V15.6L12 19.6l8.2-4V8.2"/>
      <path d="M12 12.2v7.4"/>
    `),
    pedidos: trazo(`
      <path d="M7 3.6h10.2v16.2l-1.8-1.1-1.7 1.1-1.7-1.1-1.7 1.1-1.7-1.1-1.6 1.1V3.6z"/>
      <path d="M9.2 8h5.6M9.2 11.4h5.6M9.2 14.8h3.2"/>
    `),
    configuracion: trazo(`
      <circle cx="12" cy="12" r="2.4"/>
      <path d="M12 4.2v2.1M12 17.7v2.1M4.2 12h2.1M17.7 12h2.1M6.5 6.5l1.5 1.5M16 16l1.5 1.5M17.5 6.5 16 8M8 16l-1.5 1.5"/>
    `),
    empresas: trazo(`
      <path d="M4 20.2h16"/>
      <path d="M6.2 20.2V5.2h7.6v15"/>
      <path d="M13.8 9.4h4v10.8"/>
      <path d="M8.4 8.2h2.2M8.4 11.6h2.2M8.4 15h2.2"/>
    `),
    contactos: trazo(`
      <rect x="3.8" y="5.2" width="16.4" height="13.2" rx="1.4"/>
      <circle cx="8.8" cy="10.4" r="1.6"/>
      <path d="M6.6 14.8c.4-1.4 1.2-2.1 2.2-2.1s1.8.7 2.2 2.1"/>
      <path d="M13 9.6h4.2M13 12.6h3"/>
    `),
    seguimiento: trazo(`
      <path d="M9 6.2h10.2M9 12h10.2M9 17.8h10.2"/>
      <path d="M4.4 6.4 5.7 7.7 8 5.2M4.4 12.2 5.7 13.5 8 11M4.4 18l1.3 1.3L8 16.8"/>
    `),
    formulario: trazo(`
      <path d="M7 3.6h7.2L18.2 7.6V20.4H7z"/>
      <path d="M14.2 3.6v4.2H18.2"/>
      <path d="M10 12h5M10 15.4h5"/>
    `),
    formularios: trazo(`
      <path d="M8 6.2h7.2L19 10v10.4H8z"/>
      <path d="M15.2 6.2V10H19"/>
      <path d="M5 3.6h7.2v2.2"/>
      <path d="M5 3.6v13h3"/>
      <path d="M11 13.2h4.4M11 16h4.4"/>
    `),
    "formulario completo": trazo(`
      <path d="M7 3.6h7.2L18.2 7.6V20.4H7z"/>
      <path d="M14.2 3.6v4.2H18.2"/>
      <path d="M9.6 13.2 11.2 14.8 14.8 11"/>
      <path d="M10 17h5"/>
    `),
    controles: trazo(`
      <path d="M4 7.2h16"/>
      <circle cx="9" cy="7.2" r="2"/>
      <path d="M4 12h16"/>
      <circle cx="15" cy="12" r="2"/>
      <path d="M4 16.8h16"/>
      <circle cx="11" cy="16.8" r="2"/>
    `),
    eventos: trazo(`
      <rect x="4.8" y="5.4" width="14.4" height="14.2" rx="1.4"/>
      <path d="M4.8 9.6h14.4M8.4 3.8v3.2M15.6 3.8v3.2"/>
      <path d="M12 12.2v3.4M10.3 13.9h3.4"/>
    `),
    login: trazo(`
      <circle cx="8.6" cy="12" r="3"/>
      <path d="M11.4 12H19"/>
      <path d="M16.4 9.6 19 12l-2.6 2.4"/>
    `),
    toast: trazo(`
      <path d="M5 6.2h14v8.6H9.2L6 17.6v-2.8H5z"/>
      <path d="M8.4 9.6h7.2M8.4 12.2h4.2"/>
    `),
    toasts: trazo(`
      <path d="M5 6.2h14v8.6H9.2L6 17.6v-2.8H5z"/>
      <path d="M8.4 9.6h7.2M8.4 12.2h4.2"/>
    `),
    "mensajes toast": trazo(`
      <path d="M5 6.2h14v8.6H9.2L6 17.6v-2.8H5z"/>
      <path d="M8.4 9.6h7.2M8.4 12.2h4.2"/>
    `),
    exito: trazo(`
      <circle cx="12" cy="12" r="8"/>
      <path d="M8.2 12.2 10.8 14.8 15.8 9.4"/>
    `),
    informacion: trazo(`
      <circle cx="12" cy="12" r="8"/>
      <path d="M12 11v5"/>
      <circle cx="12" cy="8" r=".9" fill="currentColor" stroke="none"/>
    `),
    aviso: trazo(`
      <path d="M12 4.2 20.4 19.2H3.6z"/>
      <path d="M12 10v4"/>
      <circle cx="12" cy="16.3" r=".8" fill="currentColor" stroke="none"/>
    `),
    error: trazo(`
      <circle cx="12" cy="12" r="8"/>
      <path d="M9 9l6 6M15 9l-6 6"/>
    `),
    "modal / paneles": trazo(`
      <rect x="3.8" y="4.8" width="16.4" height="14.4" rx="1.2"/>
      <path d="M13.2 4.8v14.4M3.8 8.8h9.4"/>
    `),
    "modal y panel": trazo(`
      <rect x="3.8" y="4.8" width="16.4" height="14.4" rx="1.2"/>
      <path d="M13.2 4.8v14.4M3.8 8.8h9.4"/>
    `),
    graficos: trazo(`
      <path d="M4.2 19.2h15.6"/>
      <path d="M7.2 16.2V11"/>
      <path d="M12 16.2V7.4"/>
      <path d="M16.8 16.2V9.2"/>
    `),
    identidad: trazo(`
      <path d="M12 3.6 19.2 8v8L12 20.4 4.8 16V8z"/>
      <path d="M12 8.2v7.6M8.4 10.2 12 12l3.6-1.8"/>
    `)
  };

  window.jocarsa.iu.iconoDe = (texto) => {
    const clave = String(texto || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

    return iconos[clave] || "";
  };
})();
```

**tema.js**

```js
/**
 * Modo día / noche. La clase va en <html> para que pinte antes del primer render.
 */
(() => {
  "use strict";

  const clave = "ssanitax-tema";
  const raiz = document.documentElement;

  const pintar = (noche) => {
    raiz.classList.toggle("modo-noche", noche);
    const boton = document.getElementById("tema");
    if (!boton) return;
    boton.setAttribute("aria-pressed", String(noche));
    boton.textContent = noche ? "Día" : "Noche";
    boton.title = noche ? "Pasar a modo día" : "Pasar a modo noche";
  };

  pintar(raiz.classList.contains("modo-noche"));

  document.getElementById("tema")?.addEventListener("click", () => {
    const noche = !raiz.classList.contains("modo-noche");
    pintar(noche);
    try {
      localStorage.setItem(clave, noche ? "noche" : "dia");
    } catch (error) {
      /* sin almacenamiento, el modo dura solo esta visita */
    }
  });

  window.addEventListener("storage", (evento) => {
    if (evento.key === clave) pintar(evento.newValue === "noche");
  });
})();
```

# aplicacion

**login.html**

```html
<!DOCTYPE html>
<html lang="es">
 <head>
  <meta charset="utf-8"/>
  <meta content="width=device-width,initial-scale=1" name="viewport"/>
  <title>
   ssanitax · acceso
  </title>
  <link href="favicon.svg" rel="shortcut icon" type="image/svg+xml"/>
  <script>
   try { if (localStorage.getItem("ssanitax-tema") === "noche") document.documentElement.classList.add("modo-noche"); } catch (e) {}
  </script>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,700&family=Outfit:wght@400;500;600&display=swap" rel="stylesheet"/>
  <link href="css/estilo.css?v=41" rel="stylesheet"/>
 </head>
 <body class="ju-acceso-page">
  <main class="ju-acceso acceso-ficha">
   <article class="hoja">
    <div class="acceso-logo">
     <span aria-hidden="true" class="marca-signo"></span>
     <div>
      <h1>
       ssanitax
      </h1>
      <p>
       panel
      </p>
     </div>
    </div>
    <h2>
     Iniciar sesión
    </h2>
    <p class="acceso-ayuda">
     Introduce tus credenciales.
    </p>
    <button id="tema" type="button">Noche</button>
    <form action="index.html" class="ju-form-grid" target="_top">
     <label class="ju-form-full">
      <span>
       Email
      </span>
      <input autocomplete="username" placeholder="nombre@ejemplo.com" required="" type="email"/>
     </label>
     <label class="ju-form-full">
      <span>
       Contraseña
      </span>
      <input autocomplete="current-password" placeholder="••••••••" required="" type="password"/>
     </label>
     <label class="ju-check ju-form-full">
      <input type="checkbox"/>
      <span>
       Mantener la sesión
      </span>
     </label>
     <div class="ju-form-full acceso-enviar">
      <button class="ju-btn" type="submit">
       Entrar
      </button>
      <a class="ju-text-link" href="#">
       ¿Olvidaste la contraseña?
      </a>
     </div>
    </form>
   </article>
  </main>
  <script src="js/tema.js"></script>
 </body>
</html>
```

**ollama.php**

```php
<?php
/**
 * ssanitax · puente navegador ↔ Ollama y acciones de la interfaz.
 *
 * Entrada JSON:
 * {
 *   "mensaje": "...",
 *   "historial": [{ "role", "content" }],
 *   "contexto": { mapa completo de la app },
 *   "usadas": ["respuestas ya dichas"]
 * }
 *
 * Salida JSON:
 * { "respuesta": "...", "acciones": [{ "tipo", "valor" }], "modelo": "..." }
 */

header("Content-Type: application/json; charset=utf-8");

$modelo = "phi4-mini";

$entrada = json_decode(file_get_contents("php://input"), true);
if (!is_array($entrada)) {
    http_response_code(400);
    echo json_encode(["respuesta" => "La petición no es JSON válido.", "acciones" => []], JSON_UNESCAPED_UNICODE);
    exit;
}

$mensaje = trim((string) ($entrada["mensaje"] ?? ""));
if ($mensaje === "") {
    http_response_code(400);
    echo json_encode(["respuesta" => "El mensaje está vacío.", "acciones" => []], JSON_UNESCAPED_UNICODE);
    exit;
}

$recortar = static function (string $texto, int $maximo): string {
    if (function_exists("mb_substr")) {
        return mb_substr($texto, 0, $maximo);
    }
    return substr($texto, 0, $maximo);
};

$normalizar = static function (string $texto): string {
    $texto = mb_strtolower($texto, "UTF-8");
    $texto = strtr($texto, [
        "á" => "a", "é" => "e", "í" => "i", "ó" => "o", "ú" => "u", "ü" => "u", "ñ" => "n"
    ]);
    $texto = preg_replace("/[^\p{L}\p{N}\s]/u", " ", $texto) ?? $texto;
    return trim(preg_replace("/\s+/", " ", $texto) ?? $texto);
};

$elegir = static function (array $opciones, array $usadas): string {
    $libres = array_values(array_filter($opciones, static function ($frase) use ($usadas) {
        $f = mb_strtolower($frase, "UTF-8");
        foreach ($usadas as $u) {
            if ($f === mb_strtolower((string) $u, "UTF-8")) {
                return false;
            }
        }
        return true;
    }));
    if (!$libres) {
        $libres = $opciones;
    }
    return $libres[random_int(0, count($libres) - 1)];
};

$usadas = [];
foreach (is_array($entrada["usadas"] ?? null) ? $entrada["usadas"] : [] as $u) {
    $u = trim((string) $u);
    if ($u !== "") {
        $usadas[] = $u;
    }
}
foreach (array_slice(is_array($entrada["historial"] ?? null) ? $entrada["historial"] : [], -12) as $turno) {
    if (($turno["role"] ?? "") === "assistant" && !empty($turno["content"])) {
        $usadas[] = trim((string) $turno["content"]);
    }
}
$usadas = array_values(array_unique($usadas));

$ctx = is_array($entrada["contexto"] ?? null) ? $entrada["contexto"] : [];
$modulos = is_array($ctx["modulos"] ?? null) ? $ctx["modulos"] : ["Clientes", "Productos", "Pedidos", "Configuración"];
$vistas = is_array($ctx["vistas"] ?? null) ? $ctx["vistas"] : ["Listado", "Gráficos", "Formulario", "Controles", "Eventos", "Toast", "Modal y panel", "Login", "Identidad"];
$moduloActual = (string) ($ctx["modulo"] ?? "Clientes");
$vistaActual = (string) ($ctx["vista"] ?? "Listado");
$totalClientes = (int) ($ctx["totalClientes"] ?? 0);
$nombres = is_array($ctx["nombres"] ?? null) ? $ctx["nombres"] : [];
$tema = (string) ($ctx["tema"] ?? "dia");
$accionesDisponibles = is_array($ctx["acciones"] ?? null) ? $ctx["acciones"] : [];

/**
 * Detecta acciones de UI en lenguaje natural (además del modelo).
 */
$detectarAcciones = static function (string $mensaje) use ($normalizar, $vistas, $modulos): array {
    $n = $normalizar($mensaje);
    $acciones = [];

    if (preg_match("/\b(modo noche|modo oscuro)\b/", $n)) {
        $acciones[] = ["tipo" => "tema", "valor" => "noche"];
    } elseif (preg_match("/\b(modo dia|modo claro)\b/", $n)) {
        $acciones[] = ["tipo" => "tema", "valor" => "dia"];
    } elseif (preg_match("/\b(cambia(r)? tema|alterna(r)? tema)\b/", $n)) {
        $acciones[] = ["tipo" => "tema", "valor" => "alternar"];
    }

    if (preg_match("/\b(nuevo cliente|crear cliente|anadir cliente|alta de cliente)\b/", $n)
        || preg_match("/^(nuevo|crear|anadir)$/", $n)) {
        $acciones[] = ["tipo" => "nuevo", "valor" => "1"];
    }

    if (preg_match("/\b(cerrar|cierra)\b.*\b(panel|modal|ventana|drawer)\b/", $n)
        || preg_match("/^(cerrar|cierra)$/", $n)) {
        $acciones[] = ["tipo" => "cerrar", "valor" => "1"];
    }

    if (preg_match("/\b(limpia(r)?|quita(r)?|borra(r)?)\b.*\b(busqueda|filtro)\b/", $n)) {
        $acciones[] = ["tipo" => "buscar", "valor" => ""];
    }

    if (preg_match("/\b(?:buscar|busca|filtra|filtrar)(?:\s+por|\s+a)?\s+(.+)$/u", $n, $m)) {
        $acciones[] = ["tipo" => "buscar", "valor" => trim($m[1])];
    }

    $mapaVistas = [
        "listado" => "Listado", "tabla" => "Listado",
        "graficos" => "Gráficos", "grafico" => "Gráficos", "dashboard" => "Gráficos", "tablero" => "Gráficos",
        "formulario" => "Formulario",
        "controles" => "Controles",
        "eventos" => "Eventos",
        "toast" => "Toast", "avisos" => "Toast", "notificaciones" => "Toast",
        "modal y panel" => "Modal y panel", "modal" => "Modal y panel", "panel" => "Modal y panel",
        "login" => "Login", "acceso" => "Login",
        "identidad" => "Identidad", "marca" => "Identidad",
    ];
    foreach ($mapaVistas as $clave => $vista) {
        if (preg_match("/\b(?:abre|abrir|muestra|mostrar|ver|ve a|ir a|cambia a|pon|quiero|necesito)\b.*\b" . preg_quote($clave, "/") . "\b/", $n)
            || preg_match("/\b" . preg_quote($clave, "/") . "\b/", $n) && preg_match("/\b(abre|abrir|muestra|mostrar|ver|pon|ir|vamos)\b/", $n)) {
            if (in_array($vista, $vistas, true) || true) {
                $acciones[] = ["tipo" => "vista", "valor" => $vista];
                break;
            }
        }
    }

    foreach ($modulos as $mod) {
        $clave = $normalizar($mod);
        if ($clave !== "" && preg_match("/\b(?:ir a|abre|abrir|muestra|modulo|seccion)\b.*\b" . preg_quote($clave, "/") . "\b/", $n)) {
            $acciones[] = ["tipo" => "modulo", "valor" => $mod];
            break;
        }
    }

    // dedupe por tipo
    $vistos = [];
    $limpios = [];
    foreach ($acciones as $a) {
        $k = $a["tipo"] . ":" . $a["valor"];
        if (isset($vistos[$k])) {
            continue;
        }
        $vistos[$k] = true;
        $limpios[] = $a;
    }
    return $limpios;
};

$n = $normalizar($mensaje);
$acciones = $detectarAcciones($mensaje);
$fichas = $recortar((string) ($ctx["fichas"] ?? ""), 4000);

if ($acciones) {
    $frases = [];
    foreach ($acciones as $a) {
        if ($a["tipo"] === "vista") {
            $frases[] = "Abro {$a["valor"]}.";
        } elseif ($a["tipo"] === "modulo") {
            $frases[] = "Estás en {$a["valor"]}.";
        } elseif ($a["tipo"] === "buscar") {
            $q = $a["valor"] === "" ? "He quitado el filtro." : "Busco «{$a["valor"]}».";
            $frases[] = $q;
        } elseif ($a["tipo"] === "nuevo") {
            $frases[] = "Abro el formulario de un cliente nuevo.";
        } elseif ($a["tipo"] === "tema") {
            $frases[] = "Cambio el tema.";
        } elseif ($a["tipo"] === "cerrar") {
            $frases[] = "Cierro lo que estaba abierto.";
        }
    }
    echo json_encode([
        "respuesta" => $frases ? implode(" ", $frases) : "Hecho.",
        "acciones" => $acciones,
        "modelo" => "panel"
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$manual = "Eres el asistente del panel. Hablas en español, claro y breve, sin insultar ni hacer bromas subidas de tono. "
    . "Ayudas a consultar clientes, productos y pedidos, y a moverse por la interfaz. "
    . "No inventes teléfonos, empresas ni importes que no estén en los datos.\n\n"
    . "ESTADO:\n"
    . "- Módulo: {$moduloActual}\n"
    . "- Vista: {$vistaActual}\n"
    . "- Tema: {$tema}\n"
    . "- Clientes cargados: {$totalClientes}\n"
    . "- Fichas: {$fichas}\n\n"
    . "MÓDULOS: " . implode(", ", $modulos) . "\n"
    . "VISTAS: " . implode(", ", $vistas) . "\n\n"
    . "Si hay que tocar la interfaz, al FINAL escribe una línea exacta:\n"
    . "ACCIONES: tipo=valor\n"
    . "Tipos: vista, modulo, buscar, nuevo, tema, cerrar.\n"
    . "Ejemplos: ACCIONES: vista=Gráficos | ACCIONES: buscar=Laura | ACCIONES: modulo=Pedidos | ACCIONES: ninguna\n"
    . "La respuesta, antes de esa línea, es una o dos frases útiles.";

$historial = [];
foreach (array_slice(is_array($entrada["historial"] ?? null) ? $entrada["historial"] : [], -8) as $turno) {
    if (!is_array($turno)) {
        continue;
    }
    $rol = $turno["role"] ?? "";
    $contenido = trim((string) ($turno["content"] ?? ""));
    if (($rol === "user" || $rol === "assistant") && $contenido !== "") {
        $historial[] = ["role" => $rol, "content" => $recortar($contenido, 1500)];
    }
}

$mensajes = array_merge(
    [["role" => "system", "content" => $manual]],
    $historial,
    [["role" => "user", "content" => $recortar($mensaje, 4000)]]
);

$datos = [
    "model" => $modelo,
    "messages" => $mensajes,
    "stream" => false,
    "keep_alive" => "10m",
    "options" => [
        "temperature" => 0.2,
        "num_predict" => 220,
        "num_ctx" => 4096
    ]
];

$ch = curl_init("http://127.0.0.1:11434/api/chat");
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => ["Content-Type: application/json"],
    CURLOPT_POSTFIELDS => json_encode($datos, JSON_UNESCAPED_UNICODE),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 3,
    CURLOPT_TIMEOUT => 120
]);

$respuesta = curl_exec($ch);
$error = curl_error($ch);
$codigo = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($respuesta === false) {
    echo json_encode([
        "respuesta" => "No llego a Ollama. Puedo buscar en el panel si me dices un nombre, por ejemplo «ver a Laura».",
        "acciones" => [],
        "modelo" => "offline"
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$resultado = json_decode($respuesta, true);
$texto = trim((string) ($resultado["message"]["content"] ?? $resultado["response"] ?? ""));

if ($texto === "" || ($codigo >= 400 && isset($resultado["error"]))) {
    echo json_encode([
        "respuesta" => "No he podido consultar el modelo. Prueba con «ver a Laura» o «clientes de Valencia».",
        "acciones" => [],
        "modelo" => "fallback"
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$accionesModelo = [];
if (preg_match("/ACCIONES\s*:\s*(.+)$/mi", $texto, $mAcc)) {
    $linea = trim($mAcc[1]);
    $texto = trim(preg_replace("/ACCIONES\s*:.+$/mi", "", $texto));
    if (!preg_match("/^ninguna$/i", $linea)) {
        foreach (preg_split("/\s*;\s*/", $linea) as $par) {
            if (!str_contains($par, "=")) {
                continue;
            }
            [$tipo, $valor] = array_map("trim", explode("=", $par, 2));
            $tipo = $normalizar($tipo);
            $mapa = [
                "graficos" => "Gráficos", "grafico" => "Gráficos",
                "listado" => "Listado", "formulario" => "Formulario",
                "controles" => "Controles", "eventos" => "Eventos",
                "toast" => "Toast", "login" => "Login", "identidad" => "Identidad",
                "modal" => "Modal y panel", "modal y panel" => "Modal y panel",
            ];
            if ($tipo === "vista") {
                $clave = $normalizar($valor);
                $valor = $mapa[$clave] ?? $valor;
            }
            if (in_array($tipo, ["vista", "modulo", "buscar", "nuevo", "tema", "cerrar"], true)) {
                $accionesModelo[] = ["tipo" => $tipo, "valor" => $valor];
            }
        }
    }
}

if ($accionesModelo) {
    $acciones = $accionesModelo;
}

$texto = trim($texto);
if ($texto === "") {
    $texto = $acciones ? "Hecho." : "Dime el nombre de un cliente, un producto o un pedido.";
}

echo json_encode([
    "respuesta" => $texto,
    "acciones" => $acciones,
    "modelo" => $modelo
], JSON_UNESCAPED_UNICODE);
```

**README.md**

```markdown
# jocarsa · subunidad 007 integrada v3

Proyecto integrado de componentes, plantillas, orígenes de datos y eventos.

## Demostraciones

- `index.html`: aplicación integrada con menús, fichas, tabla, formulario dinámico, drag & drop, columnas minimizables y separadores redimensionables.
- `login.html`: pantalla de login jocarsa-iu. Busca `jocarsa.png` en la raíz del proyecto y la usa como fondo a pantalla completa.
- `formularios.html`: catálogo demostrativo de formularios y controles.
- `toasts.html`: demostración independiente de mensajes toast success/info/warning/danger.

## Fondo del login

Coloca la imagen con este nombre exacto:

`jocarsa.png`

en la raíz del proyecto, junto a `index.html` y `login.html`.

## Ejecución

El asistente local habla con Ollama a través de `ollama.php`, así que hay que servir la carpeta con PHP (un servidor estático no ejecuta ese archivo):

```bash
cd "004-ssanitax-ui-modal-drawer"
php -S localhost:8000
```

Abrir `http://localhost:8000/` en Chrome o Edge. El reconocimiento de voz no está en Firefox.

El modelo usado es **phi4-mini** con **Ollama** en local (`ollama serve`).

## Interfaces naturales (UD2)

El asistente es un **chat** fijo en la esquina inferior derecha:

- Escribes en la caja o pulsas el micrófono y hablas. Tu frase sale a la derecha y la respuesta, a la izquierda.
- El altavoz de la cabecera lee la respuesta en voz alta. La × cierra el chat y lo deja como botón redondo en la misma esquina.
- Si dices un comando («abrir gráficos», «nuevo cliente», «buscar Laura», «modo noche», «ayuda»), el chat lo ejecuta en el panel y lo confirma.
- Si un campo del formulario tiene el foco, el micrófono dicta en ese campo.

Los gestos, el detector facial y la realidad aumentada quedan fuera de esta entrega.


## Refactorización de código

Esta versión mantiene la estructura visual y funcional de la versión 5, pero presenta HTML, templates, CSS, JSON y JavaScript en formato legible y no minificado.

El JavaScript de control se ha reorganizado con programación orientada a objetos. El namespace conceptual solicitado es `jocarsa | iu`; como el carácter `|` es un operador de JavaScript y no puede formar parte de un identificador, el namespace técnico utilizado es:

```

## aplicacion/templates

**article.html**

```html
<article draggable="true">
 <span class="ficha">
 </span>
 <span class="etiqueta">
 </span>
</article>

```

**celda.html**

```html
<td>
</td>

```

**fila.html**

```html
<tr>
</tr>

```

**formulario-ui.html**

```html
<article class="ju-card">
 <h2>
  {{titulo}}
 </h2>
 <form class="ju-form-grid">
  {{campos}}
  <div class="ju-form-full ju-button-row">
   <button class="ju-btn" type="submit">
    Guardar
   </button>
   <button class="ju-btn secondary" type="reset">
    Limpiar
   </button>
  </div>
 </form>
</article>

```

**formulario.html**

```html
<form class="formulario-dinamico">
 <div class="campos">
 </div>
 <div class="acciones">
  <button type="submit">
   Guardar
  </button>
  <button type="reset">
   Limpiar
  </button>
 </div>
</form>

```

**nav.html**

```html
<a href="#">
 <span class="ficha">
 </span>
 <span class="etiqueta">
 </span>
</a>

```

**toast.html**

```html
<article class="ju-toast is-{{tipo}}" role="status">
 <div class="ju-toast-icon">
  {{icono}}
 </div>
 <div>
  <p class="ju-toast-title">
   {{titulo}}
  </p>
  <p class="ju-toast-text">
   {{texto}}
  </p>
 </div>
 <button aria-label="Cerrar" class="ju-toast-close" type="button">
  ×
 </button>
</article>

```

# aplicacion

**toasts.html**

```html
<!DOCTYPE html>
<html lang="es">
 <head>
  <meta charset="utf-8"/>
  <meta content="width=device-width,initial-scale=1" name="viewport"/>
  <title>
   ssanitax · avisos
  </title>
  <link href="favicon.svg" rel="shortcut icon" type="image/svg+xml"/>
  <script>
   try { if (localStorage.getItem("ssanitax-tema") === "noche") document.documentElement.classList.add("modo-noche"); } catch (e) {}
  </script>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,700&family=Outfit:wght@400;500;600&display=swap" rel="stylesheet"/>
  <link href="css/estilo.css?v=41" rel="stylesheet"/>
 </head>
 <body class="ju-library-page">
  <header>
   <div class="corporativo">
    <span aria-hidden="true" class="marca-signo"></span>
    <div class="marca-texto">
     <h1>
      ssanitax
     </h1>
     <p>
      panel
     </p>
    </div>
   </div>
   <div id="herramientas">
    <input placeholder="Buscar..." type="search"/>
    <a href="index.html">
     Aplicación
    </a>
   </div>
   <div id="usuario">
    <button id="tema" type="button">Noche</button>
    <a href="login.html">
     Cerrar sesión
    </a>
   </div>
  </header>
  <main>
   <nav class="library-nav">
    <div class="titulo-columna">
     Módulos
    </div>
    <div class="contenido-columna">
     <a class="" href="index.html">
      <span class="ficha" style="background:hsl(200,55%,45%)">
       C
      </span>
      <span class="etiqueta">
       Clientes
      </span>
     </a>
     <a class="" href="formularios.html">
      <span class="ficha" style="background:hsl(200,55%,45%)">
       F
      </span>
      <span class="etiqueta">
       Formularios
      </span>
     </a>
     <a class="" href="toasts.html">
      <span class="ficha" style="background:hsl(200,55%,45%)">
       T
      </span>
      <span class="etiqueta">
       Toasts
      </span>
     </a>
     <a class="" href="login.html">
      <span class="ficha" style="background:hsl(200,55%,45%)">
       L
      </span>
      <span class="etiqueta">
       Login
      </span>
     </a>
    </div>
   </nav>
   <div class="separador">
   </div>
   <section class="library-section">
    <div class="titulo-columna">
     Vistas
    </div>
    <div class="contenido-columna">
     <a class="activo" href="#">
      <span class="ficha" style="background:hsl(310,55%,45%)">
       T
      </span>
      <span class="etiqueta">
       Mensajes toast
      </span>
     </a>
     <a class="" href="#success">
      <span class="ficha" style="background:hsl(130,55%,45%)">
       E
      </span>
      <span class="etiqueta">
       Éxito
      </span>
     </a>
     <a class="" href="#info">
      <span class="ficha" style="background:hsl(200,55%,45%)">
       I
      </span>
      <span class="etiqueta">
       Información
      </span>
     </a>
     <a class="" href="#warning">
      <span class="ficha" style="background:hsl(40,55%,45%)">
       A
      </span>
      <span class="etiqueta">
       Aviso
      </span>
     </a>
     <a class="" href="#danger">
      <span class="ficha" style="background:hsl(355,55%,45%)">
       X
      </span>
      <span class="etiqueta">
       Error
      </span>
     </a>
    </div>
   </section>
   <div class="separador">
   </div>
   <div class="library-stage">
    <article class="ju-card">
     <h2>
      Mensajes emergentes Toast
     </h2>
     <p>
      El escenario conserva la misma estructura de la aplicación principal. Pulsa un estado para generar el mensaje.
     </p>
     <div class="ju-button-row">
      <button class="ju-btn" data-toast="success">
       Éxito
      </button>
      <button class="ju-btn secondary" data-toast="info">
       Información
      </button>
      <button class="ju-btn secondary" data-toast="warning">
       Aviso
      </button>
      <button class="ju-btn secondary" data-toast="danger">
       Error
      </button>
     </div>
     <div style="margin-top:24px">
      <h3>
       Comportamiento
      </h3>
      <p>
       Los mensajes se apilan abajo a la derecha, permiten cierre manual y desaparecen automáticamente.
      </p>
     </div>
    </article>
   </div>
  </main>
  <div aria-live="polite" class="ju-toast-stack" id="toastStack">
  </div>
  <script src="js/tema.js"></script>
  <script src="js/iconos.js">
  </script>
  <script src="js/demo-ui.js">
  </script>
 </body>
</html>

```

