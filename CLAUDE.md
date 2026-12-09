# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Portafolio personal (sitio de una sola página) de Elvis Velásquez, construido con React 19 + TypeScript + Tailwind CSS v4 + Vite 6. Todo el texto de la interfaz, los identificadores, los campos de datos y los comentarios del código están en **español**; el código nuevo debe mantener esa convención.

## Modo de trabajo

Este portafolio es un **camino de aprendizaje de frontend**. El dueño está aprendiendo React y sus complementos mientras lo mejora:
- Explicar paso a paso, en español y en lenguaje simple: qué archivo se toca, por qué y cómo se conecta con el resto.
- Cuando pida guía, explicar sin editar el código para que lo escriba él; cuando pida que lo hagas tú, hacerlo y explicar después qué cambió.
- Todo código nuevo va **bien comentado**: cada archivo de sección empieza con un bloque "MAPA VISUAL" y "¿DÓNDE SE EDITA EL CONTENIDO?"; cada bloque JSX lleva un comentario de qué es en pantalla. Mantener ese estilo.
- El plan de mejoras está en `ROADMAP.md`, se avanza en orden y se marca cada tarea al terminarla.
- **Una fase = un spec** en `specs/` (`specs/fase-N-nombre.md`, índice en `specs/README.md`). Antes de trabajar en una fase, leer su spec; al terminar cada tarea, actualizarlo (estado, archivos tocados, registro de cambios) en el mismo commit que el código. El spec de una fase nueva se crea al empezarla, con la misma estructura.

## Comandos

```bash
npm install
npm run dev        # servidor de desarrollo Vite en el puerto 3000 (abre el navegador)
npm run build      # compilación de producción en dist/
npm run preview    # sirve la compilación de producción
npm run typecheck  # verificación de tipos con tsc --noEmit (el build NO ejecuta tsc)
npm run optimizar-imagenes  # recursos-originales/ → .webp optimizados en public/ y src/assets/ (sharp)
npm run generar-imagen-compartir  # recursos-originales/imagen-compartir.html → public/og-image.jpg (playwright-core + Chrome instalado)
```

No hay linter ni pruebas. `tsconfig.json` es estricto e incluye `noUnusedLocals`/`noUnusedParameters`, así que conviene ejecutar la verificación de tipos después de cada cambio.

## Arquitectura

El contenido está separado de la presentación y sigue un flujo en un solo sentido (documentado en `ARQUITECTURA_FRONTEND_GUIA.md`):

1. `src/types/*.types.ts`: solo interfaces (p. ej. `Proyecto`, `ItemCertificacion`, `ItemTecnologia`, `DatosPersonales`).
2. `src/data/*.data.ts`: arreglos y objetos constantes tipados con todo el contenido real (`PROYECTOS`, `CERTIFICACIONES`, `EXPERIENCIAS`, `TECNOLOGIAS_FILA_1/2/3`, `DATOS_PERSONALES`). Ningún texto de contenido debe quedar escrito dentro de los componentes (solo textos de botones y títulos de sección).
3. `src/components/sections/*Section.tsx`: importan los datos directamente y los renderizan con `.map()`; no reciben props del componente padre.
4. `src/pages/HomePage.tsx` ensambla las secciones en orden; `App.tsx` lo envuelve con `Navbar`/`Footer` de `components/layout/`.

Otras carpetas:
- `components/ui/`: piezas visuales reutilizables; exportaciones con nombre tipadas como `React.FC`, con props en español y variantes definidas en un objeto (`ESTILOS_VARIANTE`). Antes de escribir una card o etiqueta a mano en una sección, usar estas:
  - `Card`: tarjeta base de todo el sitio. Props `variante` (`'base' | 'destacada' | 'acento'`), `conBrillo` (efecto de luz, `true` por defecto) y `className` (solo relleno/márgenes/layout, **no** colores ni redondeo). Incluye el hook `useCursorGlow` y la clase `.interactive-card`, así que las secciones no los importan.
  - `Badge`: etiquetas y pastillas. Props `variante` (`'neutral' | 'acento'`), `tamano` (`'sm' | 'md' | 'lg'`) y `className`.
  - `CintaTecnologias`: una cinta animada; recibe `tecnologias` y `direccion`.
  - `SectionTitle`: título de sección; props `numero` ("01", en lima), `textoNormal`, `textoResaltado` (en violeta), `subtitulo` y `centrado`. Numeración: 01 Trayectoria, 02 Proyectos, 03 Certificaciones (Contacto sin número).
  - `SocialIcons`.
  - `FormularioContacto` (Fase 4.2): formulario de Contacto con lógica propia (campos controlados, estados `'inactivo' | 'enviando' | 'enviado' | 'error'`). Envía con `fetch` a Formspree usando `DATOS_PERSONALES.idFormularioContacto`; el correo va con la clave `email` (Formspree lo usa como "responder a") y lleva el campo trampa `_gotcha`. La zona `aria-live` de los avisos existe siempre.
  - `Aparecer` (Fase 3.1): envoltorio que hace aparecer su contenido (sube 24 px + opacidad). Props `retraso` (segundos, para cascadas), `alCargar` (anima al cargar en vez de al hacer scroll; solo el Hero) y `className` (layout; en grillas, `h-full` en el envoltorio **y** en la `Card`). Ya va dentro de `SectionTitle`. Las secciones usan `Aparecer` y no importan Motion directamente.
- `src/lib/`: utilidades sin JSX. `funcionesMotion.ts` exporta `domAnimation`, que `App.tsx` carga en diferido. `scrollSuave.ts` (Fase 3.3) enciende Lenis desde `App.tsx` (no se enciende con "reducir movimiento") y exporta `irArriba()`. Por Lenis, `index.html` ya **no** lleva `scroll-smooth`: no volver a ponerlo, porque compiten.
- `src/hooks/`: hooks propios. `useCursorGlow` devuelve `handleMouseMove`, que guarda la posición del cursor en las variables CSS `--glow-x`/`--glow-y`; solo lo usa `Card`. `useSeccionActiva(ids)` (Fase 3.2) devuelve el id de la sección que cruza la franja central de la pantalla (IntersectionObserver); lo usa la `Navbar`, cuya lista `enlacesNavegacion` vive fuera del componente para que el efecto no se reinicie. Un enlace nuevo del menú necesita una `<section>` con ese id.

**Agregar o editar contenido** (proyectos, empleos, certificaciones, stack tecnológico) normalmente solo requiere tocar `src/data/` (y `src/types/` si se necesita un campo nuevo), no los componentes de sección.

Convenciones de datos importantes:
- Proyectos: `categoria` debe ser un `CategoriaProyecto` (`'fullstack' | 'frontend' | 'backend-datos'`; `'todos'` es la opción "todos" del filtro). El único proyecto con `esDestacado: true` se muestra aparte como tarjeta destacada (con `columnasDetalle`) y se oculta de la grilla cuando el filtro está en `'todos'`.
- Certificaciones: el elemento con `id: 'duoc-degree'` se muestra como la card grande del título; el resto va en la grilla de cursos.
- Cinta de tecnologías: `CintaTecnologias` repite cada fila **4 veces** porque los keyframes de `index.css` desplazan un `-25%` (una copia exacta). Si cambia uno, hay que cambiar el otro.
- Datos personales: la biografía del Hero es una lista de `FragmentoTexto` (`resaltado: true` = negrita); las mini-cards (`datosRapidos`) guardan una clave de ícono que `HeroSection` traduce a un ícono de lucide con el diccionario `ICONOS_DATOS_RAPIDOS`.
- Las clases de color de Tailwind que se guardan como texto en los datos (`claseColor` de proyectos) deben escribirse completas para que Tailwind las detecte.
- Proyectos (Fase 4.1): `tipoProyecto` (`TipoProyecto`: `'produccion' | 'cliente' | 'laboral' | 'academico' | 'practica'`) y `casoEstudio` (`problema`, `solucion`, `resultado`, ~110 caracteres cada uno, sin inventar cifras) son obligatorios; `rol` se muestra bajo el título. Los textos de cada tipo y los títulos del caso de estudio viven en `ETIQUETAS_TIPO` / `TITULOS_CASO` de `ProjectsSection.tsx`. En la grilla el caso de estudio reemplaza a `descripcion` (que la sigue usando la card estrella y la usará la Fase 5, junto con `historia?`). No hay `enlaceGithub`.

## Accesibilidad (Fase 2.3)

Reglas para todo código nuevo:
- **Foco:** nunca usar `outline-none` / `focus:outline-none`; el foco visible es global (`:focus-visible` en el bloque 6 de `index.css`).
- **Movimiento:** toda subida, zoom o desplazamiento al pasar el mouse va con `motion-safe:` (p. ej. `motion-safe:hover:-translate-y-0.5`). Las animaciones CSS ya se apagan solas con `prefers-reduced-motion` (bloque 6.2).
- **Imágenes:** `alt` descriptivo si aporta información; `alt=""` si es decorativa o repite un texto que está al lado.
- **Botones de solo ícono:** siempre `aria-label`. Botones que cambian de estado: `aria-expanded` (abre/cierra) o `aria-pressed` (activo/inactivo).
- **Contenido repetido solo por efecto visual** (copias de la cinta): `aria-hidden`.
- El primer elemento del sitio es el enlace "Saltar al contenido" (`App.tsx`) → `<main id="contenido">`.

## Animaciones (Fase 3)

- Librería `motion` (en `dependencies`). `App.tsx` envuelve todo en `LazyMotion` (funciones cargadas en diferido desde `src/lib/funcionesMotion.ts`, con `strict`) y `MotionConfig reducedMotion="user"`. Por eso se usa **`m.div`, nunca `motion.div`**.
- Animar **solo `opacity` y `transform` escrito como texto** (`transform: 'translateY(24px)'`), no los atajos `x`/`y`/`scale` de Motion: los atajos se calculan con JavaScript en cada cuadro y en celular sumaron ~400 ms de bloqueo en Lighthouse. Como `reducedMotion` no detecta `transform` escrito como texto, `Aparecer` usa `useReducedMotion()` para quitar el desplazamiento.
- Duración ~0,5 s, `easeOut`, una sola vez (`viewport.once`). Para desplazarse por código usar `irArriba()` o la instancia de Lenis, no `window.scrollTo` con `behavior: 'smooth'`. Cascadas en grillas: `retraso={(indice % 3) * 0.1}`.

## Recursos

- **Imágenes:** los originales viven en `recursos-originales/` (no se publica) y `npm run optimizar-imagenes` (`scripts/optimizar-imagenes.mjs`) genera las versiones `.webp` que usa el sitio. Una imagen nueva nunca va directo a `public/` ni a `src/assets/`: se agrega el original y se corre el script (tamaños y calidad en su lista `TRABAJOS`).
- `public/`: se sirve tal cual y se referencia con rutas absolutas: `/hero.webp` (fondo del Hero), `/img/projects/*.webp` (capturas de proyectos), `/img/icons/*.svg` (íconos de la cinta de tecnologías), `/docs/*.pdf` (CV, certificado de título), `/og-image.jpg` (imagen al compartir), `robots.txt` y `sitemap.xml`. El bloque SEO de `index.html` usa URL absolutas con el dominio `https://elvisvelasquez.netlify.app` (si cambia, actualizar ahí, en `robots.txt`, `sitemap.xml` y la imagen de compartir).
- `src/assets/`: archivos importados a través de Vite (`images/foto-retrato.webp`, `images/logo.webp`); las declaraciones de módulo para importar imágenes y PDF están en `src/vite-env.d.ts`.

## Estilos

Tailwind v4 mediante el plugin `@tailwindcss/vite` (sin `tailwind.config.js`). `src/index.css` tiene un índice al inicio y 5 bloques: tokens `@theme` (fuentes y colores), estilos base, cinta infinita, scrollbar, y el efecto `.interactive-card`. Usar los nombres de degradado de v4 (`bg-linear-to-*`, no `bg-gradient-to-*`).

**Fuentes** (cargadas en un solo `<link>` de Google Fonts en `index.html`): `font-titulo` = Bricolage Grotesque, **solo** en h1/h2/h3 y el nombre de la Navbar; `font-sans` = Outfit (texto, por defecto); `font-mono` = JetBrains Mono (fechas, etiquetas, botones).

**Colores: solo tokens.** Paleta B "violeta + lima" (detalle en `specs/fase-1-identidad-visual.md`). Los 13 tokens del `@theme` tienen nombres en español y se eligen **por rol**, nunca escribir colores a mano (`purple-500`, `zinc-800`, `bg-[#...]`):
- Fondos: `fondo` (página), `superficie` (cards), `superficie-alta` (cajitas dentro de cards, botones secundarios), `claro` (secciones claras). Bordes: `borde`.
- Texto: `texto` (títulos), `texto-suave` (párrafos), `texto-tenue` (fechas, secundarios), `tinta` (sobre fondo claro o sobre lima).
- Violeta en 3 tonos: `acento` = **rellenos**; `acento-suave` = **texto/íconos sobre oscuro** (el `acento` como texto no da contraste); `acento-fuerte` = texto sobre claro.
- `lima`: menos del 5% de la pantalla (botón principal del Hero, puntos de "disponible", hover de la cinta, una columna del proyecto destacado). Texto sobre lima siempre `text-tinta`.
- **Ritmo de secciones (todo oscuro):** se alternan *fondo* (`bg-fondo`) y *franja* (`bg-superficie/40` o `/50` + `border-y border-borde`): cinta [franja] → Trayectoria [fondo] → Proyectos [franja] → Certificaciones [fondo] → Contacto (degradado `from-fondo to-acento/15`) → Footer [franja]. Las secciones claras se probaron y se descartaron (ver spec Fase 1, tarea 1.4); `claro` y `acento-fuerte` quedan reservados para un futuro modo claro.
- En CSS puro se usa `var(--color-...)`; con transparencia, `color-mix(...)`. La selección de texto se define en el `<body>` de `index.html`.
- **Efectos:** el único brillo es el token `--shadow-brillo` (`hover:shadow-brillo hover:-translate-y-0.5`, solo en botones de acción; nunca en el botón lima ni como brillo permanente). Degradados de texto (`bg-linear-to-r ... bg-clip-text text-transparent`) **solo** en la "firma": apellido de la Navbar y texto de disponibilidad del Hero. No agregar más.
