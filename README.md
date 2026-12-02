# Sofía González — Portafolio

Portafolio profesional en **HTML + CSS + JavaScript puro**, publicado con
GitHub Pages en <https://sofygg10.github.io/>. Sin frameworks ni build:
cada push a `main` se publica tal cual.

Diseño basado en el manual de marca *Aura* (paleta Lino · Rosa Arcilla ·
Tinta · Lavanda · Moca; tipografías Hanken Grotesk, JetBrains Mono y
Cormorant Garamond para acentos).

## Estructura

```
├── index.html          ← contenido (ES por defecto)
├── css/styles.css      ← tokens, componentes y responsive
├── js/main.js          ← i18n ES/EN, menú móvil, reveal, CV, formulario
├── assets/
│   ├── img/            ← imágenes en WebP + og-image.jpg
│   └── docs/           ← PDFs públicos (certificados, hoja de vida)
├── robots.txt · sitemap.xml
└── .nojekyll
```

## Secciones

Hero (perfil + resumen rápido) · Experiencia (Orbidi destacado) ·
Habilidades · Proyectos (casos de estudio) · Automatización y desarrollo ·
Formación y certificaciones · Contacto.

Posicionamiento: **WordPress Developer & Web Implementation Specialist**.
En `index.html` hay una plantilla comentada para añadir proyectos demo de
WordPress / Elementor dentro de `#projects`.

## Cómo editar

**Textos (bilingüe):** cada texto visible tiene un atributo `data-i18n*`
cuya clave está en `js/main.js`, dentro de `I18N.es` **y** `I18N.en`.
Si agregas o cambias un texto, actualiza la clave en ambos idiomas.

**Proyecto nuevo:** duplica un `<article class="case">` en `#projects`.
Cada caso tiene estado (`status--plan`, `status--dev`, `status--proto`,
`status--live`), Problema, Mi participación, Solución, tecnologías,
capturas opcionales (`<details class="case__more">`) y enlaces.
Regla: no publicar métricas ni funcionalidades que no existan.

**Hoja de vida:** sube el PDF como
`assets/docs/hoja-de-vida-sofia-gonzalez.pdf`. Mientras no exista, los
botones de descarga llevan a LinkedIn automáticamente.

**Imágenes:** usa WebP (máx. ~1400 px de ancho) e incluye `width`,
`height`, `loading="lazy"` y un `alt` descriptivo.

**Privacidad:** antes de publicar un PDF, elimina cédula y teléfono.

## Accesibilidad y rendimiento

HTML semántico, enlace "saltar al contenido", foco visible, contraste AA
en textos pequeños, `prefers-reduced-motion`, imágenes WebP con
dimensiones declaradas y datos estructurados `Person` (JSON-LD).

© 2026 Sofía González García
