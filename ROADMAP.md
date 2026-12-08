# 🗺️ Roadmap del Portafolio — Camino de Aprendizaje Frontend

> Plan de mejoras para que el portafolio sea más profesional y tenga una identidad propia, **aprendiendo React y su ecosistema en el proceso**.
> Las tareas van de la más fácil a la más compleja. Cada una indica qué archivos toca y qué se aprende.
>
> Leyenda de dificultad: ⭐ fácil · ⭐⭐ media · ⭐⭐⭐ desafiante

---

## 🔁 Cómo trabajamos cada tarea

1. **Entender:** antes de escribir, revisar qué archivos intervienen y cómo se conectan.
2. **Hacer:** escribir el cambio con comentarios que expliquen qué es cada cosa.
3. **Verificar tipos:** `npm run typecheck` (no debe mostrar errores).
4. **Verlo funcionar:** `npm run dev` y revisar en el navegador, también en tamaño celular (F12 → ícono de celular).
5. **Guardar:** un commit por tarea, con un mensaje que diga qué se hizo.
6. **Cerrar:** marcar la tarea con `[x]` aquí y, si se aprendió un patrón nuevo, agregarlo a `ARQUITECTURA_FRONTEND_GUIA.md`.

---

## 🧹 Fase 0 — Ordenar la casa

*Objetivo: dejar el código limpio y sin repeticiones **antes** de cambiar el diseño. Así, cuando cambiemos los colores, se cambiarán en pocos lugares.*

- [x] **0.1 Actualizar la documentación** ⭐
  `CLAUDE.md`, `README.md`, `ARQUITECTURA_FRONTEND_GUIA.md` y este `ROADMAP.md`.

- [x] **0.2 Textos del Hero a `data/` y tipado de los datos personales** ⭐
  - **Hecho:** la biografía y las 3 mini-cards salieron del componente y pasaron a `personal.data.ts`. El cargo ("Software Developer") también. Se creó `types/personal.types.ts` (`DatosPersonales`, `FragmentoTexto`, `DatoRapido`). Las mini-cards ahora se dibujan con un `.map()` y un diccionario de íconos (`ICONOS_DATOS_RAPIDOS`). Se borraron `descripcion`, `gruposHabilidades` y dos interfaces que nadie usaba.
  - **Archivos:** `sections/HeroSection.tsx`, `data/personal.data.ts`, `types/personal.types.ts` (nuevo).
  - **Aprendes:** tipar un objeto (no una lista), dividir un texto en fragmentos para resaltar partes, y el patrón "diccionario" con `Record`.

- [x] **0.3 Componente `Badge` para las etiquetas** ⭐⭐
  - **Hecho:** `Badge` se reescribió con props en español (`variante`: neutral/acento, `tamano`: sm/md/lg) y reemplaza 7 tipos de etiquetas copiadas: habilidades, fechas (Experiencia y cursos), institución del título, insignia y etiquetas de Proyectos.
  - **Archivos:** `ui/Badge.tsx`, `sections/ExperienceSection.tsx`, `sections/CertificationsSection.tsx`, `sections/ProjectsSection.tsx`.
  - **Aprendes:** props, `children` y variantes de estilo con un objeto.

- [x] **0.4 Componente `CintaTecnologias` para la cinta** ⭐⭐
  - **Hecho:** el bloque copiado 3 veces ahora es un componente; la sección quedó con 3 líneas `<CintaTecnologias tecnologias={...} direccion="..." />`.
  - **Archivos:** `ui/CintaTecnologias.tsx` (nuevo), `sections/TechMarqueeSection.tsx`.
  - **Aprendes:** diseñar las props de un componente propio, y por qué las `key` solo deben ser únicas entre hermanos.

- [x] **0.5 `GlassCard` → `Card`, la card base del sitio (con el brillo incluido)** ⭐⭐⭐
  - **Hecho:** se renombró a `Card` (con `git mv`, conserva el historial). Tiene `variante` (base/destacada/acento), `conBrillo` y trae adentro `useCursorGlow` + `interactive-card`. La usan Experiencia, Certificaciones, Proyectos (sin brillo, para no teñir las capturas) y Contacto. Ninguna sección importa el hook.
  - **Archivos:** `ui/GlassCard.tsx` → `ui/Card.tsx`, las 4 secciones.
  - **Aprendes:** composición de componentes, `className` vs. variantes, y la regla de los hooks (nunca dentro de un `if`).

- [x] **0.6 Limpieza general** ⭐
  - **Hecho:**
    - `index.css`: se borraron `.glass-panel` y `.bg-dot-pattern`; los tokens del `@theme` ahora tienen los colores reales (morado, no ámbar); se agregó un índice y comentarios por bloque.
    - Se borraron `colorResaltado` (24 tecnologías), `colorInstitucion` y `esEnlaceExterno` (certificaciones) de tipos y datos: ningún componente los usaba.
    - `bg-gradient-to-*` → `bg-linear-to-*` en las 4 secciones que lo usaban.
    - `package.json`: herramientas de desarrollo movidas a `devDependencies`; `build` sin el `npx` sobrante; nuevo comando `npm run typecheck`.
    - `index.html` y `App.tsx`: se quitaron restos de temas viejos (selección de texto ámbar y cyan, fondo azulado oculto). La selección ahora es morada. El favicon declara el tipo correcto (`image/png`).
    - Encabezados corregidos (`.tipos.ts` → `.types.ts`) y mini-mapa "LO USA / LO MUESTRA" en todos los archivos de `types/`, `data/`, `ui/` y `hooks/`.
  - **Aprendes:** qué es código muerto y por qué conviene eliminarlo; diferencia entre `dependencies` (lo que necesita el sitio) y `devDependencies` (lo que necesitas tú para programar y compilar).

> **Pendientes detectados en la Fase 0** (no se tocaron porque son diseño o contenido):
> - La primera columna del proyecto estrella usa `claseColor: 'text-amber-400'` en `proyectos.data.ts` → revisar en la Fase 1.
> - `og:image` en `index.html` apunta a `/img/FOTO_RETRATO.jpeg`, que no existe en `public/` → se arregla en la tarea 2.2.
> - `SectionTitle` todavía tiene sus props en inglés (`regularText`, `highlightText`) → renombrarlas es un buen ejercicio corto.

---

## 🎨 Fase 1 — Identidad visual propia

*Objetivo: dejar atrás el "look genérico de IA" (negro + degradado morado→fucsia + brillos en todo).*

- [ ] **1.1 Elegir la paleta** (decisión, ver propuestas abajo) ⭐
- [ ] **1.2 Definir los tokens en `@theme` y reemplazar los colores escritos a mano** ⭐⭐
  - **Qué:** reemplazar `bg-[#121215]`, `purple-500`, etc. por `bg-surface`, `text-accent`... Gracias a la Fase 0, serán pocos lugares.
  - **Aprendes:** cómo Tailwind v4 genera clases a partir de variables CSS.
- [ ] **1.3 Tipografía con personalidad para los títulos** ⭐
  - Una fuente distintiva solo para títulos; Outfit se queda para el texto.
- [ ] **1.4 Ritmo entre secciones: alternar fondos claros y oscuros** ⭐⭐
  - Ejemplo: Hero oscuro → cinta → **Trayectoria clara** → Proyectos oscuro → **Certificaciones clara** → Contacto con el color de acento.
  - **Aprendes:** adaptar componentes a fondos distintos (contraste de texto y bordes).
- [ ] **1.5 Detalles editoriales** ⭐
  - Numerar secciones ("01 — Trayectoria"), textura sutil de ruido en los fondos.
- [ ] **1.6 Menos es más: revisar efectos** ⭐
  - Reducir brillos (`shadow-[0_0_20px_...]`), degradados de texto y bordes morados. Usar el acento solo donde importa.

### 🎨 Propuestas de paleta (manteniendo el morado)

El morado puede seguir siendo tu sello. Lo que lo hace ver genérico no es el color, sino **usarlo en todas partes, con degradados a fucsia y sobre gris frío**. Las tres propuestas siguen la regla **60-30-10**: 60% fondo, 30% superficies y texto, 10% acento.

**A) Violeta editorial** — elegante y sobria
| Rol | Color | Uso |
|---|---|---|
| Fondo oscuro | `#100E17` | Tinta violeta casi negra (más cálida que el gris zinc) |
| Superficie | `#1A1724` | Cards sobre fondo oscuro |
| Fondo claro | `#F3EFE7` | Papel crema para las secciones claras |
| Texto sobre claro | `#17141F` | Tinta |
| Acento | `#7C5CFF` | Violeta eléctrico, **sólido, sin degradados** |
*Tipografía sugerida para títulos: **Fraunces** o **Instrument Serif** (serif).*

**B) Violeta + lima** — con carácter y tecnológica
| Rol | Color | Uso |
|---|---|---|
| Fondo oscuro | `#0E0C14` | Casi negro |
| Superficie | `#1A1625` | Cards |
| Fondo claro | `#EEEAFB` | Lavanda muy suave |
| Acento principal | `#6D4AFF` | Violeta intenso |
| Acento secundario | `#C8F560` | Lima ácida, **solo** en botones principales y detalles (menos del 5%) |
*Tipografía sugerida para títulos: **Bricolage Grotesque** o **Syne**.*

**C) Lavanda + coral** — cálida y cercana
| Rol | Color | Uso |
|---|---|---|
| Fondo oscuro | `#141211` | Carbón cálido |
| Superficie | `#1E1B19` | Cards |
| Fondo claro | `#F6F1EC` | Arena |
| Acento principal | `#B9A4FF` | Lavanda suave |
| Acento secundario | `#FF7A5C` | Coral, para llamadas a la acción |
*Tipografía sugerida para títulos: **Bricolage Grotesque** o **Fraunces**.*

> **Decisión pendiente:** elegir A, B o C (o una mezcla) al empezar la tarea 1.1.

---

## ⚡ Fase 2 — Calidad profesional

- [ ] **2.1 Optimizar imágenes** ⭐
  - Convertir `hero.jpg` y las capturas a `.webp`; `loading="lazy"` en las capturas de proyectos.
- [ ] **2.2 SEO y vista previa al compartir** ⭐
  - Título, descripción e imagen Open Graph en `index.html` (cómo se ve tu link en LinkedIn o WhatsApp).
- [ ] **2.3 Accesibilidad** ⭐⭐
  - Contraste de colores, foco visible al navegar con teclado, textos `alt` y `aria-label` revisados.
- [ ] **2.4 Medir con Lighthouse** ⭐
  - F12 → Lighthouse. Anotar el puntaje antes y después.

---

## 🎬 Fase 3 — Movimiento

- [ ] **3.1 Instalar Motion y animar la entrada de las secciones al hacer scroll** ⭐⭐
  - Librería: [`motion`](https://motion.dev/) (antes llamada framer-motion). Respetando `prefers-reduced-motion`.
  - **Aprendes:** instalar y usar una librería externa; animaciones declarativas en React.
- [ ] **3.2 Navbar que marca la sección actual** ⭐⭐⭐
  - Hook propio `useSeccionActiva` con `IntersectionObserver`.
  - **Aprendes:** `useEffect` con limpieza y APIs del navegador.
- [ ] **3.3 (Opcional) Scroll suave con Lenis** ⭐

---

## 💼 Fase 4 — Contenido que convence

- [ ] **4.1 Proyectos como mini casos de estudio** ⭐⭐
  - Estructura **Problema → Solución → Resultado** (con números si los hay). Nuevos campos en `types/proyectos.types.ts` (`problema`, `solucion`, `resultado`) y por fin se muestran `rol` y `enlaceGithub`.
  - **En la card va un mini detalle** (3 líneas cortas, se entiende en 10 segundos). La historia completa va en la página dedicada de la Fase 5.1, así que conviene escribir desde ya un poco más de lo que se muestra.
  - **Ser honesto con el tipo de proyecto** (eso suma credibilidad, no la resta). Dos formas de contarlo:
    - **Proyectos reales:** *V&L Group* (sitio de una empresa, en producción), *InventaFlow* y *Resolva* (hechos en el trabajo, con una problemática real). Problema real → qué construiste → qué cambió (tiempo ahorrado, procesos que se ordenaron, cuántas personas lo usan).
    - **Proyectos de práctica:** el resto (Tareo, Mercado Local, FinChile, EvenProd...). Se cuentan como **desafío técnico**: "quería aprender X, así que me propuse resolver Y" → qué decisiones tomaste → qué aprendiste. Se les puede plantear una problemática creíble (p. ej. "organizar tareas de un equipo pequeño"), sin inventar usuarios ni cifras.
    - Idea: una etiqueta visible en la card, `En producción` / `Proyecto laboral` / `Proyecto de práctica`, como un campo nuevo `tipoProyecto`.
- [ ] **4.2 Formulario de contacto real** ⭐⭐
  - Con Formspree (sin backend propio). **Aprendes:** formularios controlados con `useState` y envío con `fetch`.

---

## 🚀 Fase 5 — Avanzado

- [ ] **5.1 Página de detalle por proyecto** ⭐⭐⭐ — con `react-router`.
- [ ] **5.2 Versión en inglés** ⭐⭐⭐ — los archivos de `data/` en dos idiomas.
- [ ] **5.3 (Si hace falta) shadcn/ui** ⭐⭐ — solo si se necesita un modal, pestañas o un menú accesible.

---

## 💡 Ideas para después (sin orden ni prisa)

> Para **después** de las 5 fases. La regla: **una sección o idea a la vez, y que quede bien** antes de pasar a la siguiente. No es una lista para hacer completa; se elige una cuando haya tiempo y ganas.

### Orden y diseño
- [ ] **Reordenar las secciones:** Hero → Proyectos → Trayectoria → Stack → Credenciales → Contacto. Las pruebas (proyectos) van primero y la cinta de logos baja. Toca solo `pages/HomePage.tsx` y los enlaces de la `Navbar`. ⭐
- [ ] **Hero con una frase de valor** ("Construyo X para Y") y un botón "Ver proyectos" que baje directo a esa sección. ⭐
- [ ] **Stack con más información:** separar "lo uso a diario" de "lo estoy aprendiendo" (la cinta puede quedar como decoración). ⭐⭐

### Secciones nuevas
- [ ] **Sección "Ahora" (Now):** qué estoy aprendiendo y construyendo este mes (este ROADMAP sirve como contenido). ⭐
- [ ] **Recomendaciones:** 2–3 frases de compañeros o jefes (sacadas de LinkedIn). ⭐⭐
- [ ] **Bitácora / notas técnicas:** posts cortos tipo "cómo hice el efecto de luz del cursor". Necesita la Fase 5.1 (rutas). ⭐⭐⭐
- [ ] **Página 404 con personalidad** (cuando existan rutas). ⭐

### Detalles con "powers"
- [ ] **Paleta de comandos `Ctrl + K`** para navegar el sitio. ⭐⭐⭐
- [ ] **Modo claro / oscuro** (se apoya en los tokens de la Fase 1). ⭐⭐
- [ ] **Estadísticas de visitas** con Umami o Vercel Analytics: saber qué miran los reclutadores. ⭐
- [ ] **"Última actualización: …"** en el footer, para mostrar que el sitio se mantiene. ⭐

---

## 📒 Bitácora de aprendizaje

*Anotar aquí, en una línea, lo aprendido en cada tarea terminada.*

- **Fase 0:** componentes reutilizables con props y variantes (`Card`, `Badge`, `CintaTecnologias`), hook encapsulado dentro de un componente, regla de los hooks, diccionario con `Record`, tipado de objetos, `dependencies` vs `devDependencies`.
- **Antes del roadmap:** filas de la cinta (`.map`, `key`, spread `...`), relación `types → data → sections`, hook propio `useCursorGlow` + variables CSS, clases propias vs. de Tailwind.
