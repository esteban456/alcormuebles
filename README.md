# Alcor Muebles S.A.S. — Sitio web

Sitio web estático (HTML + CSS + JavaScript puro, sin frameworks ni compilación) para **Alcor Muebles S.A.S.**, empresa de diseño, fabricación e instalación de muebles a la medida en Valledupar, Cesar, Colombia (matriculada el 7 de enero de 2016).

El sitio es un portafolio con captación de clientes por WhatsApp: **no tiene carrito de compras ni precios**.

## Estructura

```text
.
├── index.html              Página completa (secciones, sprite SVG, modal lightbox, JSON-LD)
├── styles.css              Estilos (diseño corporativo sobrio: líneas rectas, paleta tenue, responsive)
├── script.js               Interacciones: tema claro/oscuro, WhatsApp, filtros, lightbox, formulario, menú móvil
├── assets/
│   ├── favicon.svg
│   └── img/                Fotos optimizadas en WebP + og-alcor.jpg (vista previa social)
├── videos/
│   └── trabajo-1..4.mp4    Videos de la sección "Nuestros trabajos en acción"
└── README.md
```

## Ver el sitio localmente

Abre `index.html` directamente en el navegador o levanta un servidor local (recomendado para probar los videos):

```bash
python -m http.server 8123
# luego abre http://127.0.0.1:8123/index.html
```

## Configuración antes de publicar

### 1. Número de WhatsApp (obligatorio)

El número actual `573000000000` es un **marcador de posición**. Cámbialo por el número real de Alcor Muebles en formato internacional, sin `+`, espacios ni guiones (ej.: `573001234567`).

1. En `script.js`, edita la constante de la parte superior:

   ```js
   const WHATSAPP_NUMBER = "573001234567";
   ```

   Con eso se actualizan automáticamente todos los botones `[data-wa]`, el enlace del lightbox, el formulario y el teléfono visible (se formatea solo como `+57 300 123 4567`).

2. Para que los enlaces también funcionen sin JavaScript y en datos estructurados, reemplaza en `index.html` todas las apariciones de `573000000000` por el número real (aparece en los `href` de los botones de WhatsApp y en `"telephone"` del JSON-LD).

### 2. Fotos y videos (reemplazar los marcadores de posición)

Las imágenes actuales son fotos de stock (Unsplash) optimizadas en WebP, y los videos son clips cortos generados a partir de esas mismas fotos. Reemplázalos por material real de Alcor Muebles **conservando los nombres de archivo** para no tocar el HTML:

| Archivo | Uso | Proporción / tamaño sugerido |
| --- | --- | --- |
| `assets/img/hero-kitchen.webp` | Imagen principal del hero (columna derecha) | Horizontal 4:3, ~1600 × 1200 px |
| `assets/img/project-01..12-*.webp` | 12 tarjetas del portafolio | 4:3, ~1200 × 900 px |
| `assets/img/video-01..04-*.webp` | Póster de cada video | Vertical 4:5, ~900 × 1125 px |
| `assets/img/why-carpenter.webp` | Sección "Por qué elegirnos" | Vertical 4:5, ~1000 × 1250 px |
| `assets/img/og-alcor.jpg` | Vista previa en redes | 1200 × 630 px, JPG |
| `videos/trabajo-1.mp4` … `trabajo-4.mp4` | 4 videos | MP4 (H.264 + AAC), vertical 4:5 (1080 × 1350) o cuadrado, ~8–20 s, idealmente < 3 MB |

Consejos para los videos: expórtalos con `-movflags +faststart` para que empiecen a reproducirse antes, y si cambian las proporciones revisa `.video-card__frame` en `styles.css` (la proporción actual es `aspect-ratio: 4 / 5` y `object-fit: cover`).

### 3. Dominio y redes sociales

En `index.html` (bloque `<head>`):

- `og:image`: cámbialo por la URL absoluta, p. ej. `https://tudominio.com/assets/img/og-alcor.jpg`.
- Añade `og:url` y `twitter:image` con el dominio final si lo deseas.
- El JSON-LD no incluye `url` ni `image`; puedes agregarlos cuando tengas dominio.

### 4. Contenido editable

- **Proyectos del portafolio**: cada tarjeta es un `<article class="project-card">` dentro de `#projects-grid`. Usa `data-category` (`cocinas`, `closets`, `tv`, `banos`), `data-title`, `data-description`, la imagen y el enlace de WhatsApp con `data-wa-message` (el nombre del proyecto va entre comillas «»). Si agregas o quitas tarjetas, actualiza también los contadores de los botones de filtro (`<span class="filter__count">`) y, si creas una categoría nueva, añade su nombre en `CATEGORY_NAMES` dentro de `script.js`.
- **Videos**: cada uno es un `<article class="video-card">`; actualiza título (`id="video-N-title"`), texto, póster, `src` y `data-wa-message`.
- **Proceso, "Por qué elegirnos" y textos**: directamente en `index.html`.
- **Formulario**: las opciones de "Tipo de mueble" están en el `<select id="tipo">`. El campo de medidas es opcional; si se deja vacío, el mensaje indica que el cliente aún no tiene medidas exactas.
- **Tema claro/oscuro**: el botón de la cabecera alterna entre ambos temas y guarda la elección en `localStorage` (`alcor-theme`); si no hay una elección manual, sigue la preferencia del sistema (`prefers-color-scheme`). Los colores del tema claro están en `:root` y los del oscuro en `[data-theme="dark"]`, ambos en `styles.css`. El script del `<head>` aplica el tema antes del primer pintado para evitar parpadeos.

## Publicar en Render (sitio estático)

1. Sube el proyecto a un repositorio de GitHub/GitLab (o conecta el repo existente).
2. En Render: **New → Static Site** y selecciona el repositorio.
3. Configuración:
   - **Branch**: la rama principal (`main`).
   - **Build Command**: déjalo vacío (no hay compilación).
   - **Publish Directory**: `.` (la raíz del repositorio).
4. **Create Static Site**. Render publicará el sitio y renovará el certificado HTTPS automáticamente.
5. Si usas dominio propio, agrégalo en **Settings → Custom Domains** y actualiza `og:image` con la URL final.

El sitio también funciona sin cambios en Netlify, Vercel, Cloudflare Pages, GitHub Pages o cualquier hosting estático.

> Nota: la página carga la tipografía Archivo desde Google Fonts, por lo que necesita conexión a internet para mostrarla; hay fuentes de respaldo definidas en `styles.css`.

## Funcionalidades implementadas

- **Diseño**: estética empresarial de líneas rectas (sin bordes redondeados ni sombras marcadas), paleta tenue de grises claros, carbón y azul pizarra, con verde sobrio reservado para WhatsApp; tipografía Archivo, retículas con hairlines y numeración de secciones.
- **Header** fijo con scrollspy, sombra al hacer scroll y menú lateral en móvil (con foco atrapado y cierre con `Escape`).
- **Tema claro y oscuro**: botón en la cabecera en escritorio y móvil, persistencia entre visitas, seguimiento de la preferencia del sistema si no hay elección manual, sincronización entre pestañas y `meta theme-color` actualizado. El tema oscuro conserva la misma estética corporativa de líneas rectas y colores tenues.
- **Hero** en dos columnas: texto, botones de acción e imagen principal; debajo, una franja con cifras (experiencia, diseño a la medida, líneas de mobiliario, cobertura).
- **¿Cómo trabajamos?**: 4 tarjetas (Asesoría y medidas, Diseño personalizado, Fabricación, Instalación en casa).
- **Portafolio**: 12 proyectos con filtros por categoría (Todos, Cocinas Integrales, Clósets y Vestiers, Centros de TV, Baños y Estudios), botón "Cotizar similar" con el nombre del proyecto precargado en WhatsApp y **lightbox** con navegación por botones, flechas del teclado, gesto táctil, contador y `Escape`.
- **Videos**: 4 reproductores HTML5 nativos (`controls`, `preload="metadata"`, `poster`, 4:5, `object-fit: cover`) con su botón "Cotizar similar".
- **Por qué elegirnos**: +10 años de experiencia (desde 2016), materiales de alta calidad, instalación profesional incluida y cumplimiento en entregas.
- **Cotizador rápido**: validación en vivo de Nombre, Tipo de mueble y Barrio/Ciudad; medidas opcionales; arma un mensaje estructurado y abre WhatsApp (con enlace de respaldo si el navegador bloquea la ventana emergente).
- **Footer** con datos de contacto, enlaces, año actualizado automáticamente y enlace "volver arriba".
- **Botón flotante de WhatsApp**: aparece al pasar el hero para no tapar su contenido en móvil y permanece visible durante el resto de la navegación.
- **Extras**: animaciones sutiles de aparición con `IntersectionObserver`, respeto a `prefers-reduced-motion`, enlace "Saltar al contenido", `alt` descriptivos, metadatos Open Graph y datos estructurados `FurnitureStore`.

## Pruebas realizadas

- Navegador: Microsoft Edge (Chromium) automatizado con Playwright en 1440 × 900, 1024 × 768, 768 × 1024 y 390 × 844, además de comprobación de desbordamiento horizontal entre 320 px y 1920 px.
- Se verificaron filtros, lightbox (apertura, siguiente/anterior, bucle, cierre con `Escape` y clic en fondo, foco), reproducción de video, validación del formulario, mensaje generado de WhatsApp y todos los enlaces `wa.me`.
- Se verificó el tema claro/oscuro: cambio con clic y teclado, etiquetas accesibles, persistencia tras recargar, preferencia del sistema (`prefers-color-scheme`), `theme-color`, contraste de la paleta oscura, cabecera sin solapamientos entre 320 px y 1920 px y revisión visual en ambos temas (escritorio, tablet y móvil).

## Créditos

- Iconos: conjunto [Lucide](https://lucide.dev/) (licencia ISC) e icono de marca de WhatsApp, incrustados como sprite SVG en `index.html` (sin dependencias externas).
- Tipografías: [Google Fonts](https://fonts.google.com/) — Archivo (400 a 800).
- Fotos y videos actuales: material de marcador de posición; sustitúyelos por contenido propio antes de publicar.
