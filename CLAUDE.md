# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Portafolio personal (sitio de una sola página) de Elvis Velásquez, construido con React 19 + TypeScript + Tailwind CSS v4 + Vite 6. Todo el texto de la interfaz, los identificadores, los campos de datos y los comentarios del código están en **español**; el código nuevo debe mantener esa convención.

## Comandos

```bash
npm install
npm run dev        # servidor de desarrollo Vite en el puerto 3000 (abre el navegador)
npm run build      # compilación de producción en dist/
npm run preview    # sirve la compilación de producción
npx tsc --noEmit   # verificación de tipos (el build NO ejecuta tsc)
```

No hay linter ni pruebas. `tsconfig.json` es estricto e incluye `noUnusedLocals`/`noUnusedParameters`, así que conviene ejecutar la verificación de tipos después de cada cambio.

## Arquitectura

El contenido está separado de la presentación y sigue un flujo en un solo sentido (documentado en `ARQUITECTURA_FRONTEND_GUIA.md`):

1. `src/types/*.types.ts`: solo interfaces (p. ej. `Proyecto`, `ItemCertificacion`, `ItemTecnologia`).
2. `src/data/*.data.ts`: arreglos y objetos constantes tipados con todo el contenido real (`PROYECTOS`, `CERTIFICACIONES`, `TECNOLOGIAS_FILA_1/2`, experiencia, datos personales).
3. `src/components/sections/*Section.tsx`: importan los datos directamente y los renderizan con `.map()`; no reciben props del componente padre.
4. `src/pages/HomePage.tsx` ensambla las secciones en orden; `App.tsx` lo envuelve con `Navbar`/`Footer` de `components/layout/`.

Las piezas visuales reutilizables están en `components/ui/` (`GlassCard`, `Badge`, `SectionTitle`, `SocialIcons`). Los componentes son exportaciones con nombre tipadas como `React.FC`.

**Agregar o editar contenido** (proyectos, empleos, certificaciones, stack tecnológico) normalmente solo requiere tocar `src/data/` (y `src/types/` si se necesita un campo nuevo), no los componentes de sección. Ojo: el README menciona nombres de archivo en inglés (`projects.data.ts`, etc.), pero los archivos reales están en español (`proyectos.data.ts`, `experiencia.data.ts`, `certificaciones.data.ts`, `tecnologias.data.ts`).

Convenciones de datos importantes:
- Proyectos: `categoria` debe ser un `CategoriaProyecto` (`'fullstack' | 'frontend' | 'backend-datos'`; `'todos'` es la opción "todos" del filtro). El único proyecto con `esDestacado: true` se muestra aparte como tarjeta destacada (con `columnasDetalle`) y se oculta de la grilla cuando el filtro está en `'todos'`.
- Las clases de color de Tailwind se guardan como texto en los datos (`claseColor`, `colorResaltado`, `colorInstitucion`): hay que escribir el nombre completo de la clase para que Tailwind la detecte.

## Recursos

- `public/`: se sirve tal cual y se referencia con rutas absolutas en los datos: `/img/projects/*.png` (capturas de proyectos), `/img/icons/*.svg` (íconos de la cinta de tecnologías), `/docs/*.pdf` (CV, certificado de título).
- `src/assets/`: archivos importados a través de Vite (foto de perfil, logo de la Navbar); las declaraciones de módulo para importar imágenes y PDF están en `src/vite-env.d.ts`.

## Estilos

Tailwind v4 mediante el plugin `@tailwindcss/vite` (sin `tailwind.config.js`). Los tokens de diseño (`--color-brand-accent`, `--color-bg-*`, fuentes Outfit / JetBrains Mono) se definen en el bloque `@theme` de `src/index.css`, junto con utilidades propias como `.glass-panel`, `.bg-dot-pattern` y los keyframes de la cinta animada. El tema es carbón oscuro con acento ámbar.
