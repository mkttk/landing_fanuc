# Landing FANUC (ALTTEK)

Landing estática de prospección: refacciones FANUC originales, distribución autorizada en México y mensaje de ahorro frente al fabricante.

## Estilos (Tailwind CSS compilado — recomendado para producción)

No se usa el CDN del navegador. El CSS se **genera en build**: solo entran en `css/styles.css` las utilidades que realmente aparecen en `index.html` y `js/`, **minificado** para producción.

### Requisitos

- **Node.js 20 o superior** (Tailwind v4).
- **npm**.

### Instalación y comandos

```bash
npm install
npm run build:css    # genera css/styles.css (minify)
npm run dev:css      # watch mientras editas HTML/JS/CSS de entrada
```

Tras cambiar clases en el HTML o en `js/`, ejecuta `build:css` o deja corriendo `dev:css`.

El script **`prepare`** ejecuta `build:css` automáticamente después de `npm install` (útil en CI y equipos nuevos).

### PowerShell: «`npm` no se reconoce»

Node no está en el PATH. Instala [Node.js LTS](https://nodejs.org/) (opción “Add to PATH”) y reinicia la terminal, o usa la ruta completa:

```powershell
& "C:\Program Files\nodejs\npm.cmd" install
& "C:\Program Files\nodejs\npm.cmd" run build:css
```

### Archivos clave

| Ruta | Rol |
|------|-----|
| `src/input.css` | `@import "tailwindcss"`, `@source`, `@theme` (tokens), `@keyframes` |
| `css/styles.css` | Salida compilada (versionarla o regenerarla en CI antes del deploy) |
| `index.html` | Enlaza `css/styles.css` (sin CDN) |

### Despliegue

Publica `index.html`, `css/styles.css` y `js/main.js`. En CI: `npm ci` y `npm run build:css` antes de subir artefactos.

## Cómo ver la página en local

Tras `npm run build:css`, abre `index.html` o usa un servidor estático:

```bash
npx serve .
```

## Personalización

- Tokens de color, fuente y animación: `src/input.css` (`@theme` y `@keyframes`).
- Formulario demo: `js/main.js`.
- Embed de cotización: bloque `#embed-cotizacion` en `index.html`.

## Licencia

Uso interno / proyecto del cliente; ajusta según tu política.
