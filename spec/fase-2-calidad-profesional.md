# Fase 2 — Calidad profesional

> **Estado:** ✅ Terminada (2026-12-08). Tareas 2.1 – 2.4 ✅
> **Iniciada:** 2026-12-08

---

## 1. Resumen

Que el portafolio no solo se vea bien, sino que **funcione como un sitio profesional**:
- que cargue rápido (imágenes livianas),
- que se vea bien al compartir el link (LinkedIn, WhatsApp),
- que cualquier persona pueda usarlo (teclado, lectores de pantalla, contraste),
- y que todo esto se **mida** con Lighthouse en vez de suponerlo.

Un reclutador abre el link desde el celular, muchas veces con datos móviles. Si la página tarda, se va antes de ver los proyectos.

---

## 2. Decisiones

### 2.1 Formato de imagen: **WebP**
| Alternativa | Por qué no / por qué sí |
|---|---|
| Dejar PNG/JPG | Las capturas pesaban hasta 1 MB cada una. ❌ |
| AVIF | Pesa aún menos, pero la conversión es más lenta y la ganancia sobre WebP es poca a estos tamaños. |
| **WebP** ✅ | Entre 85% y 99% menos peso aquí, con calidad visualmente igual. Lo leen todos los navegadores actuales. |

### 2.2 Originales fuera de `public/`: carpeta **`recursos-originales/`**
- Todo lo que está en `public/` **se publica** (se copia a `dist/`). Si los PNG originales se quedaran ahí, se seguirían subiendo al servidor aunque nadie los use.
- Los originales se movieron (con `git mv`, que conserva el historial) a `recursos-originales/`, que **no se publica**. Se guardan para poder regenerar las versiones optimizadas con otro tamaño o calidad sin perder nitidez.
- **Flujo en un solo sentido:** `recursos-originales/` → `npm run optimizar-imagenes` → `public/` y `src/assets/`.

### 2.3 Herramienta: script propio con **sharp** (y no un plugin de Vite)
- Un plugin de Vite optimizaría en cada `build` (más lento y "mágico").
- Un **script que se corre a mano** es explícito: se ve qué entra, qué sale y cuánto pesa. Es mejor para aprender, y solo se necesita al agregar una imagen.
- `sharp` va en **`devDependencies`**: solo se usa en tu computador para preparar las imágenes; el sitio publicado no la necesita (la lección de la Fase 0).

### 2.4 Tamaños: "~2 veces lo que se ve en pantalla"
Las pantallas de celular y Mac tienen 2× o 3× de densidad. Una imagen al doble del tamaño en que se muestra se ve nítida en ellas sin ser pesada.

| Imagen | Se ve a | Se genera a | Calidad |
|---|---|---|---|
| Fondo del Hero | todo el ancho | 1920 px | 75 |
| Foto de perfil | 320 px | 640 px | 82 |
| Logo de la Navbar | 32 px | 96 px | 90 |
| Capturas de proyectos | ~400 px | 960 px | 80 |

---

## 3. Mapa de archivos

```
recursos-originales/            ← ORIGINALES (no se publican). Aquí se agregan las imágenes nuevas
  ├─ hero.jpg
  ├─ foto-retrato.jpeg           (antes src/assets/images/FOTO_RETRATO2.jpeg)
  ├─ foto-retrato-alternativa.jpeg (antes FOTO_RETRATO.jpeg; sin uso, candidata para og:image en la 2.2)
  ├─ logo.png
  ├─ LogoPortafolio.svg          (913 KB, sin uso en el sitio; se sacó de public/)
  └─ proyectos/*.png             (8 capturas)
        │
        ▼  npm run optimizar-imagenes   (scripts/optimizar-imagenes.mjs + sharp)
        │
public/hero.webp                    → HeroSection: style={{ backgroundImage: url('/hero.webp') }}
public/img/projects/*.webp          → data/proyectos.data.ts: rutaImagen: '/img/projects/xxx.webp'
src/assets/images/foto-retrato.webp → HeroSection: import profilePhoto from '...foto-retrato.webp'
src/assets/images/logo.webp         → Navbar: import logo from '...logo.webp'
```

**¿`public/` o `src/assets/`?** (regla que no cambia)
- `public/`: se referencia por **ruta** (`'/hero.webp'`) y se copia tal cual.
- `src/assets/`: se **importa** (`import logo from ...`). Vite le agrega un código al nombre (`foto-retrato-zbcoIjlf.webp`) para que el navegador no use una versión vieja guardada en caché. Si pesa menos de 4 KB, Vite la incrusta dentro del JS (pasa con el logo: 1 KB).

---

## 4. Tareas

### ✅ 2.1 Optimizar imágenes ⭐
**Pasos realizados:**
1. `npm install --save-dev sharp`.
2. Originales movidos con `git mv` a `recursos-originales/` (ver mapa).
3. Script nuevo `scripts/optimizar-imagenes.mjs` (bien comentado) y comando `npm run optimizar-imagenes` en `package.json`.
4. Rutas actualizadas: `data/proyectos.data.ts` (8 × `.png` → `.webp`), `HeroSection.tsx` (fondo y foto), `Navbar.tsx` (logo). También se actualizaron sus comentarios "¿DÓNDE SE EDITA?".
5. `ProjectsSection.tsx`: `loading="lazy"` y `decoding="async"` en las capturas.

**Resultado medido (salida del script):**

| Imagen | Antes | Después |
|---|---|---|
| hero | 618 KB | 81 KB |
| foto de perfil | 35 KB | 15 KB |
| logo | 175 KB | 1 KB |
| 8 capturas de proyectos | 4 257 KB | 116 KB |
| **Total** | **5 085 KB** | **212 KB (−96%)** |

Además, `LogoPortafolio.svg` (913 KB) ya no se publica.

**Verificación:**
- `npm run typecheck` sin errores y `npm run build` correcto (`vite/client` ya trae los tipos para importar `.webp`; `vite-env.d.ts` no se tocó).
- Lazy loading comprobado en Chrome: al abrir la página solo se descargan `hero.webp`, `foto-retrato.webp` y el favicon; las 7 capturas llegan **al hacer scroll** hasta Proyectos.
- Calidad revisada con captura a densidad ×2: se ven nítidas.

**Cómo agregar una imagen nueva:** está explicado en el encabezado de `scripts/optimizar-imagenes.mjs`.

### ✅ 2.2 SEO y vista previa al compartir ⭐
**Dominio:** `https://elvisvelasquez.netlify.app/`

**1. Imagen para compartir (`public/og-image.jpg`, 1200 × 630, 62 KB)**
- **Diseño:** `recursos-originales/imagen-compartir.html`, una página HTML + CSS puro con los colores de los tokens copiados y las mismas fuentes del sitio. Muestra el punto lima con "Disponible para nuevos retos" (degradado de firma), el nombre con el apellido en violeta, el cargo, una frase, la foto con las esquinas del Hero y una franja inferior con el link y el stack. Para verla, se abre el archivo en el navegador.
- **Generación:** `npm run generar-imagen-compartir` → `scripts/generar-imagen-compartir.mjs`. Usa **`playwright-core`** (devDependency) para abrir el Chrome/Edge instalado en modo invisible a 1200 × 630, le saca una captura y **`sharp`** la guarda como JPG (calidad 88, mozjpeg).
- **¿Por qué HTML y no un editor de imágenes?** La imagen se edita como el resto del sitio (texto y CSS), usa las fuentes reales y se regenera con un comando si cambia el cargo o la foto.
- **¿Por qué JPG?** Algunas redes no muestran `og:image` en WebP.

**2. `index.html`: bloque SEO reescrito y comentado**

| Etiqueta | Valor / para qué |
|---|---|
| `<title>` | "Elvis Velásquez \| Software Developer Full Stack" (pestaña y resultado de Google) |
| `meta description` | 155 caracteres (el límite que muestra Google): quién, qué, dónde y stack |
| `link rel="canonical"` | URL oficial, para que Google no cuente la página dos veces |
| `meta theme-color` | `#0E0C14` (= token `fondo`): color de la barra del navegador en el celular |
| `og:type`, `og:site_name`, `og:locale` (`es_CL`), `og:url` | Datos básicos de Open Graph |
| `og:title`, `og:description` | Texto de la tarjeta al compartir |
| `og:image` + `:type`, `:width`, `:height`, `:alt` | **URL absoluta** a `og-image.jpg` (las redes no entienden rutas `/...`) |
| `twitter:card` (`summary_large_image`), `twitter:title`, `:description`, `:image` | Tarjeta con imagen grande en X; LinkedIn también las lee |

- Se **quitó** `meta keywords`: Google la ignora desde 2009.
- Se arregló el pendiente de la Fase 0: `og:image` ya no apunta a `/img/FOTO_RETRATO.jpeg`, que no existía.

**3. `public/robots.txt` y `public/sitemap.xml`** (nuevos)
- `robots.txt`: permite a los buscadores revisar todo y les indica dónde está el sitemap.
- `sitemap.xml`: lista de páginas. Hoy hay una sola; se agregarán las páginas de proyecto en la Fase 5.1.

**Verificación:** build correcto; `og-image.jpg`, `robots.txt` y `sitemap.xml` llegan a `dist/`; la imagen se revisó visualmente.

**Pendiente del usuario (después de publicar en Netlify):**
1. Abrir el **Post Inspector de LinkedIn** (`linkedin.com/post-inspector`), pegar la URL y pulsar *Inspect*. Esto muestra la tarjeta y **refresca el caché** de LinkedIn.
2. Probar enviando el link por WhatsApp. WhatsApp guarda en caché la vista previa vieja por días; para probar se puede agregar `?v=2` al final del link.
3. (Opcional) Dar de alta el sitio en **Google Search Console** y enviar el `sitemap.xml`.

**Si cambia el dominio:** actualizar las URL del bloque SEO de `index.html`, `robots.txt`, `sitemap.xml` y el texto de la franja de `imagen-compartir.html` (y regenerar la imagen).

### ✅ 2.3 Accesibilidad ⭐⭐
**¿Qué es?** Que el sitio lo pueda usar **cualquier persona**: quien navega solo con teclado, quien usa un lector de pantalla (personas ciegas: NVDA, VoiceOver), quien tiene el sistema en "reducir movimiento" (mareos, migraña) o quien ve con poco contraste. Además, Google y Lighthouse lo miden, y un reclutador técnico lo nota.

**Cómo se revisó (antes de cambiar nada):**
- **Auditoría automática** con `axe-core`, el motor que usa Lighthouse por dentro, sobre el build de producción: **0 problemas, 33 reglas aprobadas**. La base de la Fase 1 (contraste por tokens, `alt` y `aria-label`) ya era buena.
- **Revisión manual** de lo que `axe` **no puede** detectar: si el foco se ve, el modo "menos movimiento", lo que escucha un lector de pantalla y el estado del menú. Ahí estaban los problemas reales.

**Problemas encontrados y solución:**

| # | Problema | Solución | Archivo |
|---|---|---|---|
| 1 | No había un estilo de foco propio; el botón ☰ lo **escondía** (`focus:outline-none`) | Regla global `:focus-visible` con contorno `acento-suave` de 2px (solo con teclado, no al hacer clic) y se quitó `focus:outline-none` | `index.css` (bloque 6.1), `Navbar.tsx` |
| 2 | No se respetaba "reducir movimiento": cinta, punto que late, flecha que rebota, scroll suave, subida de botones (1.6) y zoom de capturas | `@media (prefers-reduced-motion: reduce)` apaga animaciones, transiciones y scroll suave. Subidas y zooms con la variante **`motion-safe:`** (`motion-safe:hover:-translate-y-0.5`, `motion-safe:group-hover:scale-105`): solo se aplican si la persona no pidió menos movimiento | `index.css` (6.2), Navbar, Footer, Projects, Certifications, Contact |
| 3 | La cinta repite cada lista 4 veces: el lector de pantalla leía **96 pastillas** (24 tecnologías × 4), y además "React React" (`alt` del ícono + texto) | Copias 2–4 con `aria-hidden`; íconos con `alt=""` (decorativos). Ahora se leen **24**, cada una una vez | `ui/CintaTecnologias.tsx` |
| 4 | El botón ☰ decía siempre "Abrir menú" y no informaba su estado | `aria-expanded`, `aria-controls="menu-movil"` y `aria-label` que cambia (Abrir/Cerrar); el menú móvil pasa de `<div>` a `<nav id="menu-movil" aria-label="Menú móvil">` | `Navbar.tsx` |
| 5 | Logo con `alt="Logo Elvis Velasquez"` junto al texto "Elvis Velásquez": se leía el nombre dos veces | `alt=""` (decorativo); `<nav aria-label="Principal">` en el menú de escritorio | `Navbar.tsx` |
| 6 | Filtros de Proyectos: el activo solo se distinguía por el color | `aria-pressed` en cada botón de filtro | `ProjectsSection.tsx` |
| 7 | Botón de ícono "ver en vivo" de cada proyecto: solo tenía `title` | `aria-label` con el nombre del proyecto + "(se abre en una pestaña nueva)" | `ProjectsSection.tsx` |
| 8 | Quien usa teclado debía pasar por todo el menú para llegar al contenido | Enlace **"Saltar al contenido"**: invisible (`sr-only`), aparece en lima al recibir el primer Tab (`focus:not-sr-only`) y lleva a `<main id="contenido">` | `App.tsx`, `pages/HomePage.tsx` |

**Conceptos:**
- **`alt=""` vs `alt="texto"`:** si la imagen aporta información (tu foto, una captura), lleva una descripción; si es decorativa o repite un texto que ya está al lado, lleva `alt=""` para que el lector la salte.
- **`aria-*`:** atributos que le explican al lector de pantalla lo que la vista ya muestra (estado abierto/cerrado, botón activo, nombre de un botón de ícono). Los íconos de `lucide-react` ya traen `aria-hidden` por defecto.
- **`:focus-visible` vs `:focus`:** `:focus` se activa también al hacer clic; `:focus-visible` solo cuando el navegador detecta teclado.
- **Contraste:** `axe` no pudo calcular algunos casos (texto sobre degradados o imagen), pero los valores se calcularon en la Fase 1 (sección 2.2 de su spec): todos ≥ 4.5 : 1.

**Verificación (Chrome + playwright, build de producción):**
- `axe`: **0 problemas, 35 reglas aprobadas** (2 más que antes).
- Teclado: el 1.er Tab muestra "Saltar al contenido" en lima; el contorno violeta se ve en los enlaces de la Navbar (captura revisada).
- Menos movimiento (emulado): la cinta queda en `0.00001s`; el botón de correo **no** sube (`translate: none`). En modo normal sube 2px.
- Celular (390px): ☰ cerrado → `aria-expanded="false"` + "Abrir…"; abierto → `"true"` + "Cerrar…"; el menú existe.
- Cinta: 24 de 96 pastillas visibles para el lector.

**Para probar tú:** (1) presiona `Tab` varias veces al abrir el sitio; (2) en Windows: Configuración → Accesibilidad → Efectos visuales → desactiva "Efectos de animación" y recarga: la cinta queda quieta.

### ✅ 2.4 Medir con Lighthouse ⭐
**Cómo se midió:** Lighthouse por línea de comandos con el Chrome instalado, sobre el **build de producción** (`npm run build` + `vite preview`), en modo **celular** (simula un teléfono de gama media con red 4G lenta y CPU 4× más lenta) y **escritorio**. Lighthouse se instaló en una carpeta temporal, **no en el proyecto**.

**Primera medición (celular, después de las tareas 2.1–2.3):**

| Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|---|---|---|
| 74 | 100 | 100 | 100 |

Problemas detectados:
1. **Tiempo de bloqueo alto (TBT 1,4 s)**, con 2,6 s de "Style & Layout" en el hilo principal.
2. **Fuentes de Google bloqueando el primer pintado** (~780 ms en celular).
3. `label-content-name-mismatch`: el enlace "Explorar" del Hero tenía `aria-label="Ir a la siguiente sección"`, que no contiene el texto visible (problema para quien usa **control por voz**).

**Investigación del punto 1 (experimentos):** se hicieron copias temporales del build con un cambio cada una y se midieron varias veces:

| Variante | Rendimiento celular (rondas) |
|---|---|
| Sin cambios | 74 · 82 · 74 · 100 · 97 · 100 · 91 · 100 |
| Sin `backdrop-blur` | 100 · 76 · 100 |
| Sin animación de la cinta | 100 · 100 · 100 |
| Cinta con `will-change: transform` | 100 · 99 · 99 · 100 |

- **Conclusión:** la medición en el computador local tiene bastante **ruido**. Las primeras rondas coincidieron con otros servidores de prueba abiertos. Aun así, la **cinta animada** era el factor más consistente. `will-change: transform` la mantiene y estabiliza el resultado.
- **Lección:** no se decide con una sola medición. Se mide varias veces y se usa la **mediana** (el valor del medio).

**Cambios aplicados:**

| Cambio | Archivo |
|---|---|
| `will-change: transform` en `.animate-marquee-left/right` (la cinta se mueve en su propia capa de la tarjeta gráfica) | `index.css` (bloque 3) |
| Fuentes de Google sin bloquear: `rel="preload" as="style"` + `onload` → `stylesheet`, con `<noscript>` de respaldo | `index.html` |
| Se quitó el `aria-label` del enlace "Explorar" (el texto visible ya es su nombre) | `HeroSection.tsx` |

**Medición final (mediana de 3 rondas):**

| Modo | Rendimiento | Accesibilidad | Buenas prácticas | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| **Celular** | **99** (93 · 100 · 99) | **100** | **100** | **100** | 0,8 s | 0,8 s | 116 ms | 0,000 |
| **Escritorio** | **100** (100 · 100 · 100) | **100** | **100** | **100** | 0,2 s | 0,5 s | 0 ms | 0,004 |

En celular, el primer pintado (FCP) bajó de **1,4 s a 0,8 s** al cargar las fuentes sin bloquear.

**Glosario de métricas:**
- **FCP** (First Contentful Paint): cuándo aparece lo primero en pantalla.
- **LCP** (Largest Contentful Paint): cuándo aparece lo más grande (aquí, el título del Hero). Bueno: < 2,5 s.
- **TBT** (Total Blocking Time): cuánto tiempo la página "no responde" mientras carga. Bueno: < 200 ms.
- **CLS** (Cumulative Layout Shift): cuánto "salta" el contenido mientras carga. Bueno: < 0,1.

**Sugerencias que quedan (menores, no se aplicaron):**
- *Reduce unused JavaScript* (~30 KB): código de React/librerías que no se usa al inicio. Se podría dividir el JS cuando existan rutas (Fase 5.1).
- *Improve image delivery* (6–43 KB): el fondo del Hero es de 1920 px también en celular. Se podría generar una versión chica para celular; la ganancia es poca.
- *Render-blocking* (~120 ms): el CSS propio del sitio, que es normal y necesario.

**Cómo repetir la medición tú mismo:** `npm run build` → `npm run preview` → abrir la URL en Chrome → F12 → pestaña **Lighthouse** → modo *Mobile* → *Analyze page load*. Conviene cerrar otras pestañas y programas, medir 2 o 3 veces y fijarse en el valor del medio. También se puede medir el sitio publicado en **pagespeed.web.dev**.

---

## 5. Registro de cambios

| Fecha | Tarea | Qué se hizo | Commit |
|---|---|---|---|
| 2026-12-08 | — | Se crea este spec con el plan de la fase | *(pendiente)* |
| 2026-12-08 | 2.4 | Lighthouse celular y escritorio (build de producción). Experimentos para aislar el TBT. `will-change: transform` en la cinta, fuentes de Google sin bloquear, `aria-label` de "Explorar" quitado. Final: celular 99/100/100/100, escritorio 100/100/100/100. **Fase 2 terminada** | *(pendiente)* |
| 2026-12-08 | 2.3 | Auditoría `axe` (0 problemas antes y después; 33 → 35 reglas aprobadas). Foco visible global, `prefers-reduced-motion` + `motion-safe:`, cinta sin repeticiones para el lector, `aria-expanded`/`aria-controls` en ☰, `aria-pressed` en filtros, `aria-label` en botones de ícono, `alt=""` en decorativas, enlace "Saltar al contenido" | *(pendiente)* |
| 2026-12-08 | 2.2 | `og-image.jpg` (1200×630) generada desde `recursos-originales/imagen-compartir.html` con `scripts/generar-imagen-compartir.mjs` (`playwright-core` + `sharp`); bloque SEO/Open Graph/Twitter de `index.html` reescrito con URL absolutas, canonical y theme-color; `robots.txt` y `sitemap.xml` nuevos; `meta keywords` eliminada | *(pendiente)* |
| 2026-12-08 | 2.1 | `sharp` (dev), `recursos-originales/`, `scripts/optimizar-imagenes.mjs`, `npm run optimizar-imagenes`; imágenes a `.webp` (5 085 KB → 212 KB); `loading="lazy"` + `decoding="async"` en las capturas; `LogoPortafolio.svg` fuera de `public/` | *(pendiente)* |

---

## 6. Notas para retomar

- **Nunca** pongas imágenes nuevas directo en `public/img/projects/`: van a `recursos-originales/proyectos/` y se corre `npm run optimizar-imagenes`.
- Si una imagen se ve borrosa, sube `anchoMaximo` o `calidad` en la lista `TRABAJOS` del script y vuelve a correrlo (por eso se guardan los originales).
- `foto-retrato-alternativa.jpeg` y `LogoPortafolio.svg` no se usan (la imagen de compartir usa `foto-retrato.jpeg`). Se pueden borrar cuando quieras; no se publican.
- Para cambiar la imagen de compartir: editar `recursos-originales/imagen-compartir.html` → `npm run generar-imagen-compartir`.
