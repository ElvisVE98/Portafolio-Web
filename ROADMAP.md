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
5. **Documentar:** actualizar el spec de la fase en `specs/` (estado de la tarea, archivos tocados y registro de cambios).
6. **Guardar:** un commit por tarea (código + spec juntos), con un mensaje que diga qué se hizo.
7. **Cerrar:** marcar la tarea con `[x]` aquí y, si se aprendió un patrón nuevo, agregarlo a `ARQUITECTURA_FRONTEND_GUIA.md`.

> 📂 Cada fase tiene su documento detallado en [`specs/`](specs/README.md): una fase = un spec.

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
> - ~~`og:image` apunta a una imagen que no existe~~ → resuelto en la 2.2.
> - ~~`SectionTitle` todavía tiene sus props en inglés~~ → hecho en la 1.3.

---

## 🎨 Fase 1 — Identidad visual propia

*Objetivo: dejar atrás el "look genérico de IA" (negro + degradado morado→fucsia + brillos en todo).*

> 📄 **Detalle completo de esta fase:** [`specs/fase-1-identidad-visual.md`](specs/fase-1-identidad-visual.md)

- [x] **1.1 Elegir la paleta** ⭐
  - **Hecho:** **paleta B (violeta + lima)** con el violeta en 3 tonos por contraste (`acento` para rellenos, `acento-suave` para texto sobre oscuro, `acento-fuerte` para texto sobre claro), tipografía **Bricolage Grotesque** para títulos y tokens con **nombres en español** (`bg-fondo`, `text-acento-suave`...). Tabla de tokens en el spec.
  - **Aprendes:** qué es un token de diseño, la regla 60-30-10 y cómo medir el contraste (WCAG 4.5 : 1).
- [x] **1.2 Definir los tokens en `@theme` y reemplazar los colores escritos a mano** ⭐⭐
  - **Qué:** reemplazar `bg-[#121215]`, `purple-500`, etc. por `bg-surface`, `text-accent`... Gracias a la Fase 0, serán pocos lugares.
  - **Aprendes:** cómo Tailwind v4 genera clases a partir de variables CSS.
- [x] **1.3 Tipografía con personalidad para los títulos** ⭐
  - **Hecho:** Bricolage Grotesque como token `--font-titulo` (clase `font-titulo`) en todos los h1/h2/h3 y el nombre de la Navbar; Outfit se queda para el texto. De paso, las props de `SectionTitle` pasaron a español.
- [x] **1.4 Ritmo entre secciones** ⭐⭐
  - **Hecho:** se probaron secciones claras (a lo ancho y en panel) y se descartaron porque rompían la atmósfera oscura del sitio. **Decisión final:** todo oscuro, alternando fondo base y franjas (`bg-superficie/40` + bordes): cinta → Trayectoria → **Proyectos (franja)** → Certificaciones → Contacto (se tiñe de violeta) → Footer.
  - **Aprendes:** las variables CSS se heredan (redefinir tokens en un contenedor cambia a todos sus hijos); validar el diseño mirándolo, no solo compilando; dar ritmo con tonos del mismo color.
- [x] **1.5 Detalles editoriales** ⭐
  - **Hecho:** secciones numeradas `01 ── TRAYECTORIA`... con la prop nueva `numero` de `SectionTitle` (número en lima). Contacto queda sin número.
  - **Pospuesto:** textura de fondo (ruido o puntos) → se decide después de ver el sitio con las franjas. Imágenes de fondo descartadas.
- [x] **1.6 Menos es más: revisar efectos** ⭐
  - **Hecho:** degradados de texto solo como "firma" en 2 lugares (apellido de la Navbar y texto de disponibilidad del Hero), con colores de la paleta; el título de Contacto pasó a violeta sólido. Los 6 brillos escritos a mano se reemplazaron por **un token** `--shadow-brillo` (`hover:shadow-brillo hover:-translate-y-0.5`), solo en los botones de acción.
  - **Aprendes:** las sombras también son tokens (`--shadow-*`); un efecto es premium cuando es escaso y consistente.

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

> ✅ **Decisión (2026-12-08): opción B**, con ajustes de contraste. Ver `specs/fase-1-identidad-visual.md`, secciones 2 y 3.

---

## ⚡ Fase 2 — Calidad profesional

> 📄 **Detalle completo de esta fase:** [`specs/fase-2-calidad-profesional.md`](specs/fase-2-calidad-profesional.md)

- [x] **2.1 Optimizar imágenes** ⭐
  - **Hecho:** originales movidos a `recursos-originales/` (no se publican) y script `npm run optimizar-imagenes` (con `sharp`) que genera versiones `.webp` al tamaño justo: **5 MB → 212 KB (−96%)**. `loading="lazy"` en las capturas de proyectos.
  - **Aprendes:** formatos de imagen, `public/` vs `src/assets/` (y qué se publica), scripts de Node propios en `package.json`, carga diferida.
- [x] **2.2 SEO y vista previa al compartir** ⭐
  - **Hecho:** imagen de compartir 1200×630 diseñada en HTML (`recursos-originales/imagen-compartir.html`) y generada con `npm run generar-imagen-compartir`; etiquetas Open Graph y Twitter con URL absolutas, `canonical`, `theme-color`, `robots.txt` y `sitemap.xml`.
  - **Falta (tú, tras publicar):** revisar el link en el Post Inspector de LinkedIn.
- [x] **2.3 Accesibilidad** ⭐⭐
  - **Hecho:** auditoría con `axe-core` (0 problemas) + revisión manual: foco visible con teclado, "menos movimiento" respetado (`prefers-reduced-motion` y `motion-safe:`), cinta que el lector de pantalla lee una sola vez, menú ☰ con `aria-expanded`, filtros con `aria-pressed`, enlace "Saltar al contenido".
  - **Aprendes:** `alt=""` vs. `alt` descriptivo, atributos `aria-*`, `:focus-visible`, `sr-only`, `prefers-reduced-motion`, qué detecta una auditoría automática y qué no.
- [x] **2.4 Medir con Lighthouse** ⭐
  - **Hecho:** celular **99** / 100 / 100 / 100 y escritorio **100** / 100 / 100 / 100 (rendimiento / accesibilidad / buenas prácticas / SEO; mediana de 3 mediciones). Ajustes: fuentes de Google sin bloquear, `will-change` en la cinta y un `aria-label` corregido.

---

## 🎬 Fase 3 — Movimiento

> 📄 **Detalle completo de esta fase:** [`specs/fase-3-movimiento.md`](specs/fase-3-movimiento.md)

- [x] **3.1 Instalar Motion y animar la entrada de las secciones al hacer scroll** ⭐⭐
  - Librería: [`motion`](https://motion.dev/) (antes llamada framer-motion). Respetando `prefers-reduced-motion`.
  - **Hecho:** componente `ui/Aparecer.tsx` (Hero al cargar, en cascada; el resto al hacer scroll). Motion cargado en diferido (+15 KB al inicio). Se anima con `transform` para no bloquear el celular.
  - **Aprendes:** instalar y usar una librería externa; animaciones declarativas en React.
- [x] **3.2 Navbar que marca la sección actual** ⭐⭐⭐
  - Hook propio `useSeccionActiva` con `IntersectionObserver`.
  - **Aprendes:** `useEffect` con limpieza y APIs del navegador.
  - **Hecho:** hook `hooks/useSeccionActiva.ts`; en PC, rayita violeta que crece bajo el enlace activo, y en celular, barrita a la izquierda.
- [x] **3.3 (Opcional) Scroll suave con Lenis** ⭐
  - **Hecho:** `lib/scrollSuave.ts`. La rueda del PC se desliza con inercia y los enlaces recorren la página en 1,1 s con una curva suave. Se apaga con "reducir movimiento".

---

## 💼 Fase 4 — Contenido que convence

> 📄 **Detalle completo de esta fase:** [`specs/fase-4-contenido.md`](specs/fase-4-contenido.md) (manda el spec si algo de aquí no coincide)

- [x] **4.1 Proyectos como mini casos de estudio** ⭐⭐
  - Estructura **Problema → Solución → Resultado** (con números si los hay). Nuevos campos en `types/proyectos.types.ts`: `casoEstudio` (`problema`, `solucion`, `resultado`), `tipoProyecto` e `historia` (reservado para la 5.1); y por fin se muestra `rol`.
  - **En la card va un mini detalle** (3 líneas cortas, se entiende en 10 segundos). La historia completa va en la página dedicada de la Fase 5 (campo opcional `historia`).
  - **Ser honesto con el tipo de proyecto** (eso suma credibilidad, no la resta). Dos formas de contarlo:
    - **Proyectos reales:** *V&L Group* (sitio de una empresa, en producción), *InventaFlow* y *Resolva* (hechos en el trabajo, con una problemática real; el link es una versión demo), *EvenProd* (para una empresa real, aún sin uso). Problema real → qué construiste → qué cambió (tiempo ahorrado, procesos que se ordenaron, cuántas personas lo usan).
    - **Proyectos de práctica:** Tareo, Mercado Local y FinChile. Clickbot es **académico** (proyecto en equipo con Scrum). Se cuentan como **desafío técnico**: "quería aprender X, así que me propuse resolver Y" → qué decisiones tomaste → qué aprendiste. Se les puede plantear una problemática creíble (p. ej. "organizar tareas de un equipo pequeño"), sin inventar usuarios ni cifras.
    - Una etiqueta visible en la card con el campo nuevo `tipoProyecto`: `En producción` / `Proyecto para cliente` / `Proyecto laboral · demo` / `Proyecto académico` / `Proyecto de práctica`.
    - Sin botón de GitHub (decisión 2026-12-09): `enlaceGithub` se borra del tipo.
  - **Hecho:** cada card muestra la etiqueta de tipo, el rol y el caso de estudio en 3 líneas (en lugar de la descripción); la card estrella lo muestra en 3 columnas. Textos de la interfaz en `ETIQUETAS_TIPO` y `TITULOS_CASO` (`ProjectsSection.tsx`).
- [x] **4.2 Formulario de contacto real** ⭐⭐
  - Con Formspree (sin backend propio). **Aprendes:** formularios controlados con `useState` y envío con `fetch`.
  - **Hecho:** `ui/FormularioContacto.tsx` (4 estados de envío, honeypot, zona `aria-live`) en un panel de vidrio; Contacto en 2 columnas desde `lg` con el formulario primero en celular.

---

## 🚀 Fase 5 — Avanzado

> 📄 **Detalle completo de esta fase:** [`specs/fase-5-pagina-proyecto.md`](specs/fase-5-pagina-proyecto.md)

- [x] **5.1 Página de detalle por proyecto** ⭐⭐⭐ — con `react-router` (`/proyectos/<id>`).
  - **Aprendes:** qué es una SPA, `Routes` / `Route` / `Link` / `useParams`, y por qué Netlify necesita `_redirects`.
  - **Hecho:** `pages/ProyectoPage.tsx` (captura, caso de estudio, descripción e historia, detalle técnico y tecnologías), rutas en `App.tsx`, `public/_redirects`, "Ver caso completo →" en cada card, `ui/EtiquetaTipo.tsx` y `ui/CasoEstudio.tsx` compartidos, y Navbar que funciona desde cualquier página. Falta comprobar los criterios de aceptación del spec (el último, después de publicar en Netlify).
- ~~**5.2 Versión en inglés**~~ — **fuera** (2026-12-09): duplica todo el contenido y cada cambio habría que hacerlo dos veces.
- ~~**5.3 shadcn/ui**~~ — **descartada** (2026-12-09): el sitio ya tiene sus propios componentes y no necesita modal ni pestañas.

---

## 💡 Ideas para después (sin orden ni prisa)

> Para **después** de las 5 fases. La regla: **una sección o idea a la vez, y que quede bien** antes de pasar a la siguiente. No es una lista para hacer completa; se elige una cuando haya tiempo y ganas.

### Orden y diseño
- [ ] **Reordenar las secciones:** Hero → Proyectos → Trayectoria → Stack → Credenciales → Contacto. Las pruebas (proyectos) van primero y la cinta de logos baja. Toca solo `pages/HomePage.tsx` y los enlaces de la `Navbar`. ⭐
- [ ] **Hero con una frase de valor** ("Construyo X para Y") y un botón "Ver proyectos" que baje directo a esa sección. ⭐
- [ ] **Stack con más información:** separar "lo uso a diario" de "lo estoy aprendiendo" (la cinta puede quedar como decoración). ⭐⭐
- [ ] **Íconos en las etiquetas de tecnologías de los proyectos** (idea surgida en la Fase 5, 2026-12-09): usar los `.svg` de `public/img/icons/` (los de la cinta, con su `rutaIcono` en `tecnologias.data.ts`). Antes hay que decidir: cómo se unen las `etiquetas` (texto libre, ej. `'Typescript'`) con los nombres de la cinta (ej. `'TypeScript'`); qué se muestra en las que no tienen ícono (Scrum, Gemini AI, REST API, Chart.js...); y si va solo en la página del proyecto o también en las cards. ⭐⭐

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

- **Fase 5.1:** SPA y react-router en modo declarativo (`BrowserRouter`, `Routes` / `Route`, `Navigate`, `Link` vs `<a>`, `useParams`, `useLocation`), la regla `_redirects` de Netlify, los hooks siempre antes de un `return` temprano, `document.title` con `useEffect` + limpieza, una ruta como dependencia de un efecto, y "si algo se usa en 2 lugares, se vuelve un componente".

- **Fase 3.3:** integrar una librería que controla el scroll (Lenis), estado compartido en un módulo (`lib/`) en vez de props, curvas de animación (*easing*) y por qué dos sistemas de scroll suave compiten entre sí.
- **Fase 3.2:** `IntersectionObserver` (API del navegador), un hook propio con `useState` + `useEffect`, la función de limpieza (`disconnect`), por qué las dependencias del efecto deben ser estables (constantes fuera del componente) y `aria-current`.
- **Fase 3.1:** instalar y usar una librería externa (`motion`), animaciones declarativas (`initial` → `animate` / `whileInView`), un componente envoltorio reutilizable, `import()` dinámico para dividir el JS, `useReducedMotion`, y medir antes y después para que el efecto no cueste rendimiento.
- **Fase 2.4:** medir con Lighthouse sobre el build de producción, métricas FCP / LCP / TBT / CLS, aislar una causa con experimentos y medir varias veces (mediana), `will-change`, cargar CSS externo sin bloquear (`preload` + `onload`).
- **Fase 2.3:** accesibilidad: `:focus-visible`, `prefers-reduced-motion` + variante `motion-safe:`, `aria-hidden` / `aria-expanded` / `aria-pressed` / `aria-label`, `alt=""` para imágenes decorativas, enlace "saltar al contenido" con `sr-only`; una auditoría automática no reemplaza la revisión manual.
- **Fase 2.2:** Open Graph (`og:*`) y Twitter cards, por qué las URL deben ser absolutas, `canonical`, `robots.txt` y `sitemap.xml`, generar una imagen desde HTML con un navegador invisible (`playwright-core`).
- **Fase 2.1:** WebP y tamaño "~2× lo que se ve", originales fuera de `public/` (todo lo de `public/` se publica), script propio con `sharp` + comando en `package.json`, `loading="lazy"`, Vite incrusta en el JS las imágenes de menos de 4 KB.
- **Fase 1.6:** sombras como tokens (`--shadow-brillo` → `shadow-brillo`), degradado de texto con `bg-clip-text text-transparent`, "menos es más": un efecto escaso y repetido igual en todos lados se ve premium.
- **Fase 1.5:** prop opcional que muestra u oculta partes del componente (`{numero && ...}`), elementos decorativos con `aria-hidden`.
- **Fase 1.4:** las variables CSS se heredan (redefinir tokens en un contenedor cambia a sus hijos: base de un modo claro); un diseño se valida mirándolo; en un sitio oscuro, el ritmo se da con franjas del mismo tono y no con bloques claros.
- **Fase 1.3:** fuentes como tokens (`--font-titulo` → `font-titulo`), cargar varias fuentes de Google en un solo `<link>`, fuentes de respaldo (fallback), renombrar props de un componente y actualizar a todos los que lo usan.
- **Fase 1.1–1.2:** tokens de diseño en `@theme` (definir una vez, llamar por nombre), elegir el token por su rol, un color de marca en 3 tonos por contraste (WCAG 4.5 : 1), `var()` y `color-mix()` en CSS puro, opacidad con `/N`, `group-hover`, Tailwind detecta clases completas también en `data/`.
- **Fase 0:** componentes reutilizables con props y variantes (`Card`, `Badge`, `CintaTecnologias`), hook encapsulado dentro de un componente, regla de los hooks, diccionario con `Record`, tipado de objetos, `dependencies` vs `devDependencies`.
- **Antes del roadmap:** filas de la cinta (`.map`, `key`, spread `...`), relación `types → data → sections`, hook propio `useCursorGlow` + variables CSS, clases propias vs. de Tailwind.
