# Fase 5 — Página de detalle por proyecto

> **Estado:** aprobado
> **Depende de:** Fase 4 (`specs/fase-4-contenido.md`): usa los campos `tipoProyecto`, `rol`, `casoEstudio` e `historia`.
> **Fecha:** 2026-12-09
> **Objetivo:** Que cada proyecto tenga su propia página (`/proyectos/<id>`), hecha con react-router, donde se lea su historia completa.

---

## 1. Por qué existe este spec

La card de un proyecto muestra 3 líneas (Fase 4). Eso basta para los 10 segundos de un reclutador. Si alguien quiere saber más, hoy no tiene dónde leerlo.

Esta fase agrega **una página por proyecto** y, con ella, la herramienta más usada del ecosistema React: **react-router**. Es lo que se aprende aquí:

- Qué es una **SPA** (aplicación de una sola página): el navegador descarga un solo `index.html` y React cambia lo que se ve según la dirección (URL), sin recargar.
- `BrowserRouter`, `Routes`, `Route` y `Link`: cómo se elige qué componente se dibuja según la URL.
- `useParams`: leer un trozo de la URL (`/proyectos/tareo` → `id = 'tareo'`).
- Por qué un sitio con rutas necesita una regla en Netlify (`_redirects`).

**Regla de la fase: no sumar complejidad.** La página reutiliza los datos y los componentes que ya existen. No se agrega contenido nuevo obligatorio.

---

## 2. Alcance

**Entra:**

- Instalar `react-router` y envolver la app con `BrowserRouter`.
- Ruta `/` → la página de inicio de siempre (`HomePage`).
- Ruta `/proyectos/:id` → la página nueva `ProyectoPage`.
- Cualquier otra dirección → vuelve al inicio.
- Un enlace **"Ver caso completo →"** en cada card de proyecto (grilla y destacada).
- La regla de Netlify `public/_redirects`, para que recargar `/proyectos/tareo` no dé error 404.
- Que la Navbar funcione también desde la página de un proyecto.
- Mover a `ui/` las dos piezas que usarán la card y la página: la etiqueta de tipo y el caso de estudio.

**Fuera de alcance (decidido el 2026-12-09):**

- **5.2 Versión en inglés:** queda fuera. Duplicaría todo el contenido y cada cambio futuro habría que hacerlo en dos idiomas.
- **5.3 shadcn/ui:** descartada. El sitio ya tiene sus propios componentes (`Card`, `Badge`...) y no necesita un modal ni pestañas.
- Agregar las páginas nuevas al `sitemap.xml` (ver decisiones).
- Imagen de compartir (`og:image`) distinta para cada proyecto.
- Página 404 con diseño propio (está en "Ideas para después" del ROADMAP).
- Capturas nuevas o galerías de imágenes por proyecto.

---

## 3. Modelo de datos

**Esta fase no agrega datos nuevos.** Reutiliza el tipo `Proyecto` tal como queda al terminar la Fase 4.

Lo único nuevo es la **forma de la dirección** de cada página:

```
/proyectos/:id          ← ":id" es un comodín: lo que se escriba ahí llega a useParams()
/proyectos/tareo        → id = 'tareo'        → PROYECTOS.find(p => p.id === 'tareo')
/proyectos/vyl-group    → id = 'vyl-group'
```

Convenciones:

- El `id` de cada proyecto en `proyectos.data.ts` **pasa a ser parte de una URL**. Por eso va en minúsculas, sin espacios ni tildes, con guiones (como ya están todos).
- Cambiar el `id` de un proyecto rompe los links que alguien haya compartido. Si hay que cambiarlo, se avisa en el registro de cambios.
- La página muestra la `historia` **solo si existe**. Si no, muestra la `descripcion`, que ya tienen todos.

---

## 4. Plan de implementación

Cada paso deja el sitio funcionando y se puede revisar con `npm run typecheck` + `npm run dev`.

**1. Instalar react-router y envolver la app.**
- `npm install react-router` (la versión 7 trae todo en ese paquete).
- `src/main.tsx`: envolver `<App />` con `<BrowserRouter>`.
- Prueba: el sitio se ve exactamente igual.

**2. Rutas en `App.tsx`.**
- `Navbar` y `Footer` quedan **fuera** de las rutas: se ven en todas las páginas.
- En lugar de `<HomePage />` va un `<Routes>` con:
  - `<Route path="/" element={<HomePage />} />`
  - `<Route path="*" element={<Navigate to="/" replace />} />` (cualquier otra dirección vuelve al inicio).
- Prueba: `localhost:3000/cualquier-cosa` vuelve al inicio.

**3. Regla de Netlify: `public/_redirects`.**
- Una sola línea: `/*    /index.html    200`.
- Significa: "para cualquier dirección, entrega `index.html` y deja que React decida qué mostrar".
- Sin esto, Netlify busca un archivo `/proyectos/tareo` que no existe y responde 404 al recargar o al abrir un link compartido.
- En `npm run dev` y `npm run preview` no hace falta: Vite ya lo hace solo.

**4. Sacar a `ui/` las piezas compartidas (sin cambio visual).**
- `ui/EtiquetaTipo.tsx`: recibe `tipo` y dibuja el `Badge` con su texto. Se lleva el diccionario `ETIQUETAS_TIPO` de `ProjectsSection`.
- `ui/CasoEstudio.tsx`: recibe `caso` y `tipo`, y dibuja las 3 líneas con sus títulos. Se lleva el diccionario `TITULOS_CASO`. Una prop `enColumnas` elige entre filas (card de la grilla) y 3 columnas (card destacada y página).
- `ProjectsSection` pasa a usarlas.
- Prueba: las cards se ven igual que al terminar la Fase 4.
- Lo que se aprende: **cuando algo se usa en 2 lugares, se vuelve un componente**.

**5. Página `pages/ProyectoPage.tsx` (solo el esqueleto).**
- `const { id } = useParams();` y luego `PROYECTOS.find((p) => p.id === id)`.
- Si no lo encuentra: mensaje "No encontré ese proyecto" + enlace "Volver a proyectos".
- Si lo encuentra: por ahora solo el título.
- En `App.tsx`: `<Route path="/proyectos/:id" element={<ProyectoPage />} />`.
- Prueba: escribir a mano `localhost:3000/proyectos/tareo` y `localhost:3000/proyectos/no-existe`.

**6. Contenido de la página.** Envuelve todo en `<main id="contenido">` (el enlace "Saltar al contenido" sigue funcionando). MAPA VISUAL, de arriba hacia abajo:

```
← Volver a proyectos
[Etiqueta de tipo]  CATEGORÍA
Título del proyecto (h1)
Rol: Desarrollador full stack (proyecto completo)
┌──────────────── Captura grande (rutaImagen) ────────────────┐
└──────────────────────────────────────────────────────────────┘
[ Ver proyecto en vivo ↗ ]                     (si hay enlaceDemo)
┌ Problema ──────┐ ┌ Solución ──────┐ ┌ Resultado ─────┐   ← <CasoEstudio enColumnas />
Sobre el proyecto: párrafos de historia (si hay) o, si no, descripcion
Columnas técnicas (solo si tiene columnasDetalle, como Clickbot)
#etiquetas de tecnologías                                   ← <Badge>
← Volver a proyectos
```

- Todo con tokens y componentes que ya existen (`Card`, `Badge`, `Aparecer alCargar`). Sin colores nuevos.
- El título de la página es el único `h1`. Los subtítulos ("Sobre el proyecto"...) son `h2`.

**7. Al entrar a la página: subir arriba y cambiar el título de la pestaña.**
- Problema: al hacer clic en un `Link`, React cambia la página pero **el scroll queda donde estaba** (a mitad de la grilla).
- `lib/scrollSuave.ts`: nueva función `irArribaAlInstante()` (con Lenis: `scrollTo(0, { immediate: true })`; sin Lenis: `window.scrollTo(0, 0)`).
- Es una función aparte y no un parámetro de `irArriba`: el Footer usa `onClick={irArriba}`, y React le pasaría el evento del clic como primer parámetro.
- En `ProyectoPage`, un `useEffect` que depende de `[id]`:
  - llama a `irArribaAlInstante()`;
  - cambia `document.title` a `"<título del proyecto> — Elvis Velásquez"`;
  - en la limpieza, devuelve el título anterior.

**8. Enlaces "Ver caso completo →" en las cards.**
- `<Link to={`/proyectos/${proyecto.id}`}>` (de react-router, **no** `<a>`: `Link` cambia de página sin recargar).
- Card de la grilla: al pie, sobre las etiquetas. Card destacada: junto a "Ver Proyecto en Vivo".
- Estilo: `font-mono text-xs text-acento-suave`, con `motion-safe:` si se mueve al pasar el mouse.

**9. La Navbar desde la página de un proyecto.**
- Hoy sus enlaces son `#projects`, `#contact`... Esas secciones solo existen en el inicio.
- Con `useLocation()` la Navbar sabe en qué página está:
  - en el inicio (`/`) los enlaces siguen como hoy (`#projects`, con el scroll suave de Lenis);
  - en otra página pasan a `/#projects`: el navegador carga el inicio y baja a esa sección. Lo mismo para el logo (`/#hero`).
- `useSeccionActiva(ids, ruta)`: recibe la ruta actual como segundo parámetro y la agrega a las dependencias de su `useEffect`. Así, al volver al inicio con el botón "Atrás" del navegador, vuelve a vigilar las secciones (las anteriores ya no existen).
- Los enlaces "Volver a proyectos" de la página usan el mismo `/#projects`.

**10. Documentación.**
- `CLAUDE.md` (Arquitectura): `pages/` con 2 páginas, rutas en `App.tsx`, `public/_redirects`, `EtiquetaTipo` y `CasoEstudio` en la lista de `ui/`.
- `ARQUITECTURA_FRONTEND_GUIA.md`: el patrón de rutas (`Routes` / `Route` / `Link` / `useParams`).
- `ROADMAP.md` y `specs/README.md`: marcar la fase.
- La sección "Registro de cambios" de este spec.

---

## 5. Criterios de aceptación

- [ ] `npm run typecheck` termina sin errores.
- [ ] La página de inicio se ve y funciona igual que antes de la fase (filtro, animaciones, Navbar que marca la sección).
- [ ] Cada card de proyecto (grilla y destacada) tiene un enlace "Ver caso completo →" que abre `/proyectos/<id>`.
- [ ] Al abrir un proyecto desde una card, la página empieza arriba (no a mitad de pantalla).
- [ ] La pestaña del navegador muestra el título del proyecto; al volver al inicio muestra el título de siempre.
- [ ] `/proyectos/no-existe` muestra "No encontré ese proyecto" y un enlace para volver.
- [ ] `/cualquier-cosa` lleva al inicio.
- [ ] Desde la página de un proyecto, cada enlace de la Navbar lleva a su sección del inicio.
- [ ] Desde la página de un proyecto, el botón "Atrás" del navegador vuelve al inicio, y la Navbar sigue marcando la sección al hacer scroll.
- [ ] Un proyecto sin `historia` muestra su `descripcion` y no deja espacios vacíos.
- [ ] La página se recorre solo con el teclado (Tab) y se ve el foco en cada enlace.
- [ ] Se ve bien en PC y en celular.
- [ ] **Después de publicar en Netlify:** abrir directamente `https://elvisvelasquez.netlify.app/proyectos/tareo` (y recargar) muestra la página, no un error 404.

---

## 6. Decisiones tomadas y descartadas

- **Sí:** página propia con react-router (decisión del dueño). Cada proyecto tiene un link que se puede compartir, y es lo que se usa en React profesional.
- **No:** ventana (modal) sin rutas. Era más simple, pero no se puede compartir el link de un proyecto y no enseña rutas.
- **Sí:** react-router en **modo declarativo** (`BrowserRouter` + `Routes` + `Route`). Tiene menos conceptos que el modo de datos (`createBrowserRouter`, *loaders*), que este sitio no necesita: los datos ya están en `data/`.
- **No:** `HashRouter` (direcciones como `/#/proyectos/tareo`). Choca con los enlaces `#seccion` que ya usa el sitio y las direcciones se ven raras.
- **Sí:** desde otra página, los enlaces de la Navbar usan `/#seccion` y **recargan** el inicio. Es lo más simple: el navegador baja solo a la sección.
- **No:** `Link` + código propio para bajar a la sección sin recargar. Ahorra una recarga, pero suma lógica para un caso poco frecuente.
- **Sí:** `document.title` con `useEffect` y limpieza. Es explícito y repite un patrón que ya se aprendió (Fase 3.2).
- **No:** la etiqueta `<title>` de React 19 dentro del componente. Es una línea, pero `index.html` ya tiene un `<title>` y habría que comprobar cuál gana. No vale la pena el riesgo para esta fase.
- **No se toca `sitemap.xml`.** Es una lista de páginas que Google lee para encontrarlas. Con un solo sitio y links visibles desde el inicio, Google llega a las páginas de proyectos igual. Agregar 8 líneas que hay que mantener al día no aporta lo suficiente.
- **No:** imagen de compartir distinta por página. LinkedIn y WhatsApp no ejecutan JavaScript, así que solo verían la del `index.html`. Lograrlo exigiría generar HTML por página (más herramientas), fuera de la regla de la fase.
- **No:** cargar la página en diferido (`React.lazy`). Es una página chica. Se puede reconsiderar si el JS inicial crece mucho.
- **Fuera:** 5.2 (inglés) y 5.3 (shadcn/ui), decisión del dueño (2026-12-09).

---

## 7. Riesgos identificados

| Riesgo | Mitigación |
|---|---|
| Sin `_redirects`, recargar `/proyectos/tareo` en Netlify da 404 | Paso 3. Se comprueba después de publicar (último criterio de aceptación). |
| Lenis solo suaviza enlaces que empiezan con `#`; `/#projects` no pasa por Lenis | Es lo esperado: desde otra página se recarga el inicio. En el inicio los enlaces siguen siendo `#seccion`. |
| Al recargar el inicio con `/#projects`, el navegador baja antes de que carguen fuentes o imágenes y queda un poco corrido | Las capturas tienen proporción fija (`aspect-video`) y `Aparecer` no cambia el tamaño de nada. Si aun así pasa, se agrega en `HomePage` un efecto que baje a la sección al montar. |
| Al volver con "Atrás", el observador de `useSeccionActiva` sigue vigilando secciones que ya no existen | Paso 9: la ruta entra en las dependencias del efecto y el observador se rehace. |
| Al volver con "Atrás", el inicio no queda exactamente donde estaba | Aceptado: no rompe nada. Restaurar la posición exacta sumaría código que esta fase no quiere. |

---

## Registro de cambios

| Fecha | Paso | Qué se hizo | Commit |
|---|---|---|---|
| 2026-12-09 | — | Spec creado (borrador) con el formato del skill `spec` | *(pendiente)* |
| 2026-12-09 | 1 | `npm install react-router` (instaló la **v8.5.3**, no la 7: la API declarativa es la misma). `src/main.tsx`: `<App />` envuelto en `<BrowserRouter>`. Archivos: `package.json`, `package-lock.json`, `src/main.tsx` | *(pendiente)* |
| 2026-12-09 | 2 | `src/App.tsx`: `<HomePage />` reemplazado por `<Routes>` con `/` → `HomePage` y `*` → `<Navigate to="/" replace />`. Navbar y Footer quedan fuera de las rutas | *(pendiente)* |
| 2026-12-09 | 3 | `public/_redirects` creado con la regla `/*    /index.html    200` (más comentarios `#`, que Netlify ignora). Comprobado que `npm run build` lo copia a `dist/` | *(pendiente)* |
| 2026-12-09 | 4 | Nuevos `ui/EtiquetaTipo.tsx` (con `ETIQUETAS_TIPO`; props `tipo` y `tamano`) y `ui/CasoEstudio.tsx` (con `TITULOS_CASO`; props `caso`, `tipo`, `enColumnas` y `className` solo para márgenes, como el resto de `ui/`). `ProjectsSection` los usa; mismas clases, sin cambio visual. Comentarios corregidos en `Badge.tsx` y `proyectos.types.ts` | *(pendiente)* |
| 2026-12-09 | 5 | Nuevo `pages/ProyectoPage.tsx` (esqueleto): `useParams` + `PROYECTOS.find`; si no existe, "No encontré ese proyecto" + enlace `/#projects`; si existe, solo el `h1`. Ya va dentro de `<main id="contenido">` con `pt-32` (la Navbar es fija). `App.tsx`: ruta `/proyectos/:id` | *(pendiente)* |
| 2026-12-09 | 6 | `ProyectoPage.tsx` completa según el MAPA VISUAL: volver, tipo + categoría, `h1`, rol, captura en `Card` (o placeholder "Vista previa"), botón al demo, `<CasoEstudio enColumnas>` en `Card`, "Sobre el proyecto" (`descripcion` + `historia?`), "Detalle técnico" (si hay `columnasDetalle`), "Tecnologías" y volver. Subtítulos `h2` (columnas técnicas en `h3`). Encabezado y captura con `Aparecer alCargar`; el resto con `Aparecer` al hacer scroll. Diccionario local `NOMBRE_CATEGORIA` | *(pendiente)* |
| 2026-12-09 | 7 | `lib/scrollSuave.ts`: nueva `irArribaAlInstante()` (Lenis `scrollTo(0, { immediate: true })` o `window.scrollTo(0, 0)`). `ProyectoPage`: `useEffect` con `[id]`, antes del `return` temprano, que sube arriba, cambia `document.title` a `"<título> — Elvis Velásquez"` y lo devuelve en la limpieza. Si el id no existe, solo sube (la pestaña conserva su título) | *(pendiente)* |
| 2026-12-09 | 8 | `ProjectsSection.tsx`: componente interno `EnlaceCasoCompleto` (`<Link to="/proyectos/<id>">`, `font-mono text-xs text-acento-suave`, flecha que se corre con `motion-safe:`, nombre del proyecto en `sr-only` para que cada enlace sea distinto al lector de pantalla). Card estrella: a la izquierda de "Ver Proyecto en Vivo". Cards de la grilla: al pie, sobre las etiquetas | *(pendiente)* |
| 2026-12-09 | — | Idea surgida en la revisión del Paso 8: íconos `.svg` en las etiquetas de tecnologías. **Fuera de alcance**; anotada en "Ideas para después" de `ROADMAP.md` | *(pendiente)* |
| 2026-12-09 | 9 | `Navbar.tsx`: `useLocation()`; fuera de `/` los enlaces y el logo usan `/#seccion` y ningún enlace queda marcado como activo (no hay secciones a la vista). `hooks/useSeccionActiva.ts`: segundo parámetro `ruta`, agregado a las dependencias del efecto. Comprobado en el código de Lenis que solo intercepta enlaces de la misma ruta, así que `/#projects` desde un proyecto lo maneja el navegador. El Footer no necesita cambios (solo tiene "Volver arriba") | *(pendiente)* |
| 2026-12-09 | 10 | Documentación: `CLAUDE.md` (2 páginas, bloque "Rutas", `_redirects`, `EtiquetaTipo` y `CasoEstudio` en `ui/`, `irArribaAlInstante`, `useSeccionActiva(ids, ruta)` y Navbar con `useLocation`); `ARQUITECTURA_FRONTEND_GUIA.md` (patrón de rutas, mapa de carpetas y glosario); `ROADMAP.md` (5.1 marcada + bitácora); `specs/README.md` (estado). Falta verificar los criterios de aceptación | *(pendiente)* |
| 2026-12-09 | 6 (ajuste) | Decisión del dueño: "Sobre el proyecto" muestra **solo la `historia`** si existe y, si no, la `descripcion` (como dice la sección 3; el MAPA del Paso 6 decía "las dos"). Primera `historia` escrita: `inventaflow` (4 párrafos) y su `casoEstudio.resultado` suavizado ("Centraliza…", porque aún no está en uso). Comentarios de `proyectos.types.ts` y `CLAUDE.md` actualizados | *(pendiente)* |

---

## Lo que **no** entra en este spec

- Versión en inglés (5.2).
- shadcn/ui (5.3).
- Cambios en `sitemap.xml`.
- Imagen de compartir por proyecto.
- Página 404 con diseño propio.
- Galerías o capturas nuevas.

Si alguna se retoma, va en su propio spec.
