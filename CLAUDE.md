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

## Comandos

```bash
npm install
npm run dev        # servidor de desarrollo Vite en el puerto 3000 (abre el navegador)
npm run build      # compilación de producción en dist/
npm run preview    # sirve la compilación de producción
npm run typecheck  # verificación de tipos con tsc --noEmit (el build NO ejecuta tsc)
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
  - `SectionTitle` y `SocialIcons`.
- `src/hooks/`: hooks propios. `useCursorGlow` devuelve `handleMouseMove`, que guarda la posición del cursor en las variables CSS `--glow-x`/`--glow-y`; solo lo usa `Card`.

**Agregar o editar contenido** (proyectos, empleos, certificaciones, stack tecnológico) normalmente solo requiere tocar `src/data/` (y `src/types/` si se necesita un campo nuevo), no los componentes de sección.

Convenciones de datos importantes:
- Proyectos: `categoria` debe ser un `CategoriaProyecto` (`'fullstack' | 'frontend' | 'backend-datos'`; `'todos'` es la opción "todos" del filtro). El único proyecto con `esDestacado: true` se muestra aparte como tarjeta destacada (con `columnasDetalle`) y se oculta de la grilla cuando el filtro está en `'todos'`.
- Certificaciones: el elemento con `id: 'duoc-degree'` se muestra como la card grande del título; el resto va en la grilla de cursos.
- Cinta de tecnologías: `CintaTecnologias` repite cada fila **4 veces** porque los keyframes de `index.css` desplazan un `-25%` (una copia exacta). Si cambia uno, hay que cambiar el otro.
- Datos personales: la biografía del Hero es una lista de `FragmentoTexto` (`resaltado: true` = negrita); las mini-cards (`datosRapidos`) guardan una clave de ícono que `HeroSection` traduce a un ícono de lucide con el diccionario `ICONOS_DATOS_RAPIDOS`.
- Las clases de color de Tailwind que se guardan como texto en los datos (`claseColor` de proyectos) deben escribirse completas para que Tailwind las detecte.
- `rol` y `enlaceGithub` de `Proyecto` existen en el tipo pero aún no se muestran (reservados para el roadmap).

## Recursos

- `public/`: se sirve tal cual y se referencia con rutas absolutas: `/hero.jpg` (fondo del Hero), `/img/projects/*.png` (capturas de proyectos), `/img/icons/*.svg` (íconos de la cinta de tecnologías), `/docs/*.pdf` (CV, certificado de título).
- `src/assets/`: archivos importados a través de Vite (foto de perfil, logo de la Navbar); las declaraciones de módulo para importar imágenes y PDF están en `src/vite-env.d.ts`.

## Estilos

Tailwind v4 mediante el plugin `@tailwindcss/vite` (sin `tailwind.config.js`). `src/index.css` tiene un índice al inicio y 5 bloques: tokens `@theme` (fuentes Outfit / JetBrains Mono y colores), estilos base, cinta infinita, scrollbar y el efecto `.interactive-card`. Usar los nombres de degradado de v4 (`bg-linear-to-*`, no `bg-gradient-to-*`).

**Estado de los colores:** el sitio es **carbón oscuro con acento morado**. Los tokens de `@theme` ya tienen esos valores (`--color-brand-accent` = purple-500, `--color-bg-surface` = `#121215`), pero los componentes todavía escriben los colores a mano (`bg-[#121215]`, `purple-500`...). Los colores de cards y etiquetas ya están concentrados en `ui/Card.tsx`, `ui/Badge.tsx` y `ui/CintaTecnologias.tsx`; los fondos de cada sección y los textos/íconos morados siguen en cada sección. Reemplazarlos por tokens con una paleta propia es la Fase 1 de `ROADMAP.md`. La selección de texto (morada) se define en el `<body>` de `index.html`.
