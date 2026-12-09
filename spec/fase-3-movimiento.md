# Fase 3 — Movimiento

> **Estado:** ✅ Terminada (2026-12-08). Tareas 3.1 ✅ · 3.2 ✅ · 3.3 ✅
> **Iniciada:** 2026-12-08

---

## 1. Resumen

Darle **vida al sitio sin que pierda la calidad** que se ganó en la Fase 2:
- que las secciones **aparezcan con una animación suave** al llegar a ellas (3.1),
- que la **Navbar indique en qué sección estás** mientras haces scroll (3.2),
- y, si se quiere, un **scroll más suave** (3.3, opcional).

**Regla de la fase:** el movimiento **acompaña, no distrae**. Las animaciones son cortas (0,4–0,6 s), ocurren **una sola vez** y se apagan si la persona pidió "reducir movimiento" en su sistema. Después de cada tarea se vuelve a medir con Lighthouse para no perder el 99/100 de la Fase 2.

### ¿Qué se anima y qué no?

| Parte | Tarea | ¿Usa Motion? | Qué pasa |
|---|---|---|---|
| **Hero** | 3.1 | ✅ | Al **cargar la página**, los elementos entran escalonados: insignia → título → texto → botones → foto |
| **Trayectoria, Proyectos, Certificaciones, Contacto** | 3.1 | ✅ | Al **llegar con el scroll**, el título y las cards suben y aparecen (una vez) |
| **Cinta de tecnologías** | — | ❌ | Ya tiene su animación CSS; no se toca |
| **Navbar (sección actual)** | 3.2 | ❌ (opcional para el indicador) | Usa `IntersectionObserver`, una **API del navegador**, no la librería. Solo el detalle opcional de "la rayita se desliza" usa Motion |
| **Scroll de la página** | 3.3 | ❌ | Usa otra librería (Lenis), opcional |

---

## 2. Decisiones

### 2.1 Librería: **Motion** (antes `framer-motion`)
| Alternativa | Por qué no / por qué sí |
|---|---|
| Solo CSS (`@keyframes` + clases) | Sirve para animaciones fijas (como la cinta), pero animar "al llegar con el scroll" obliga a escribir el `IntersectionObserver` a mano en cada sección. |
| GSAP | Muy potente, pero más imperativo (se le dan órdenes al DOM) y es más de lo que este sitio necesita. |
| **Motion** ✅ | Es **declarativa**: en el JSX se dice *cómo empieza* y *cómo termina* (`initial` → `animate` / `whileInView`) y la librería hace el resto. Es la más usada con React. |

- Se instala como **`dependencies`** (no `devDependencies`): **sí llega al sitio publicado**, porque el navegador la necesita para animar.

### 2.2 Cuidar el peso: `LazyMotion` + `m` + carga diferida
- Con **`LazyMotion`** y el componente corto **`m`**, solo se incluye lo que el sitio usa (`domAnimation`: aparecer, mover, opacidad).
- **Medido en la 3.1:** con `domAnimation` importado directo, el JS inicial pasó de **76 KB a 113 KB** comprimido (+37 KB). Se movió `domAnimation` a un archivo aparte (`src/lib/funcionesMotion.ts`), que `App.tsx` carga con **`import()` dinámico**. Vite lo separa en su propio `.js`, que se baja en segundo plano.

| | JS inicial (gzip) | JS diferido (gzip) |
|---|---|---|
| Antes de Motion | 76 KB | — |
| Motion directo | 113 KB | — |
| **Motion en diferido** ✅ | **91 KB** | 23,5 KB |

- `strict` en `LazyMotion` da un error si alguien usa `motion.div` por accidente (que volvería a cargar todo).

### 2.3 Un componente reutilizable: `ui/Aparecer.tsx`
- En vez de repetir `initial / whileInView / transition` en cada sección, se crea **un componente** que envuelve lo que debe aparecer:
  ```tsx
  <Aparecer>            {/* aparece al llegar con el scroll */}
    <SectionTitle ... />
  </Aparecer>
  <Aparecer retraso={0.1}>  {/* aparece un poco después */}
    <Card ... />
  </Aparecer>
  ```
- Sigue la misma idea que `Card` y `Badge`: **las secciones no conocen los detalles**; si mañana se cambia la animación, se toca un solo archivo.

### 2.4 Movimiento reducido: `MotionConfig reducedMotion="user"`
- Se coloca **una vez** en `App.tsx`. Si el sistema de la persona tiene "reducir movimiento" activado, Motion **quita los desplazamientos** y deja solo el cambio de opacidad.
- Complementa la regla CSS del bloque 6.2 de `index.css` (que apaga las animaciones CSS, pero no las de Motion, porque Motion anima con JavaScript).

### 2.5 La animación "estándar" del sitio
| Propiedad | Valor | Por qué |
|---|---|---|
| Desde | `opacity: 0`, `transform: 'translateY(24px)'` | Sube un poco: se nota, pero no "salta" |
| Duración | 0,5 s | Ni lenta ni brusca |
| Curva | `easeOut` | Empieza rápido y frena suave (se siente natural) |
| Cuándo | `whileInView`, `viewport={{ once: true, amount: 0.2 }}` | Cuando el 20 % del bloque es visible, **una sola vez** (no se repite al subir y bajar) |
| Escalonado | `retraso` de 0,08–0,1 s entre cards | Las cards entran en cascada |

**Solo se animan `opacity` y `transform`, y el `transform` se escribe como texto** (`'translateY(24px)'`), no con el atajo `y: 24` de Motion. **Lección de la 3.1, medida con Lighthouse:** con el atajo `y`, Motion calcula la posición con JavaScript en cada cuadro; con ~25 bloques animados, el celular sumó **~400 ms de bloqueo (TBT)**. Con `transform` como texto, Motion se lo entrega al navegador (Web Animations API), que lo anima en la tarjeta gráfica, y el costo desaparece.

> Efecto secundario: `MotionConfig reducedMotion` solo reconoce los atajos (`x`, `y`, `scale`...). Por eso `Aparecer` usa el hook **`useReducedMotion()`** y, si hay "reducir movimiento", empieza en `translateY(0px)` (solo cambia la opacidad).

### 2.6 Navbar: `IntersectionObserver` en un hook propio
| Alternativa | Por qué no / por qué sí |
|---|---|
| Escuchar el evento `scroll` y calcular posiciones | Se dispara decenas de veces por segundo; hay que medir cada sección a mano. Más lento y frágil. |
| **`IntersectionObserver`** ✅ | El navegador **avisa solo** cuando una sección entra o sale de la pantalla. Es eficiente y es exactamente lo que se necesita. |

- Va en un **hook propio** `src/hooks/useSeccionActiva.ts`, igual que `useCursorGlow`: la Navbar solo pregunta "¿qué sección está activa?" y no sabe cómo se calcula.
- El enlace activo lleva **`aria-current="true"`**: así un lector de pantalla también anuncia dónde estás (accesibilidad, Fase 2.3).

### 2.7 Lenis: **se decide al llegar a la 3.3**
- El sitio ya tiene scroll suave nativo (`scroll-smooth` en `index.html`), que se apaga con "reducir movimiento".
- Lenis da un scroll con "inercia" más fluido, pero agrega otra librería y puede chocar con el scroll nativo y la accesibilidad. Se prueba y se decide con la vista, no antes.

---

## 3. Mapa de archivos (planificado)

```
package.json                       ← + "motion" en dependencies (3.1)
src/
  App.tsx                          ← LazyMotion (diferido) + MotionConfig envuelven todo (3.1)
  lib/
    funcionesMotion.ts             ← NUEVO: exporta domAnimation para cargarlo en diferido (3.1)
  components/
    ui/
      Aparecer.tsx                 ← NUEVO: envoltorio "aparece al hacer scroll" (3.1)
      SectionTitle.tsx             ← su caja exterior ahora es <Aparecer>: todos los títulos animados (3.1)
    sections/
      HeroSection.tsx              ← entrada escalonada al cargar (3.1)
      ExperienceSection.tsx        ← título + cada empleo con <Aparecer> (3.1)
      ProjectsSection.tsx          ← título + destacado + cards con <Aparecer> (3.1)
      CertificationsSection.tsx    ← título + card del título + cursos con <Aparecer> (3.1)
      ContactSection.tsx           ← bloque central con <Aparecer> (3.1)
    layout/
      Navbar.tsx                   ← usa useSeccionActiva y marca el enlace activo (3.2)
  hooks/
    useSeccionActiva.ts            ← NUEVO: IntersectionObserver (3.2)
```

**Cómo se conectan:**
- `App.tsx` configura Motion **una vez** → todos los `<Aparecer>` y el Hero lo heredan.
- Las secciones importan `<Aparecer>` desde `ui/` (no importan Motion directamente, salvo el Hero).
- `useSeccionActiva` recibe la lista de ids (`hero`, `experience`, `projects`, `certifications`, `contact`), que ya existen en las secciones, y la Navbar compara cada `enlace.ruta` con la sección activa.

---

## 4. Tareas

### ✅ 3.1 Instalar Motion y animar las secciones ⭐⭐
**Qué:** el Hero entra animado al cargar; el resto de las secciones aparece al llegar con el scroll.

**Cómo quedó:**

| Archivo | Cambio |
|---|---|
| `package.json` | `motion` ^15 en `dependencies` |
| `src/lib/funcionesMotion.ts` | **Nuevo.** Exporta `domAnimation` (decisión 2.2) |
| `src/App.tsx` | `LazyMotion features={cargarFuncionesMotion} strict` + `MotionConfig reducedMotion="user"` |
| `src/components/ui/Aparecer.tsx` | **Nuevo.** `m.div` con `initial` → `animate` (`alCargar`) o `whileInView` (`once`, `amount: 0.2`), props `retraso`, `alCargar`, `className`, y `useReducedMotion` |
| `ui/SectionTitle.tsx` | La caja exterior pasó de `<div>` a `<Aparecer>` → **los 3 títulos de sección** se animan sin tocar las secciones |
| `HeroSection.tsx` | 7 bloques con `<Aparecer alCargar retraso>`: disponibilidad 0 → título 0,1 → biografía 0,2 → foto 0,25 → mini-cards 0,3 → botones 0,4 → "Explorar" 0,6 |
| `ExperienceSection.tsx` | Cada empleo (punto + card) es un `<Aparecer>` |
| `ProjectsSection.tsx` | Card estrella en `<Aparecer className="mb-14">`; cada card de la grilla en `<Aparecer retraso={(indice % 3) * 0.1} className="h-full">` (y la `Card` con `h-full`) |
| `CertificationsSection.tsx` | Igual que Proyectos: card del título + cursos |
| `ContactSection.tsx` | Toda la card en un `<Aparecer>` |

**Detalles que importan:**
- **Error corregido:** al envolver las cards con `<Aparecer>`, los comentarios `//` que estaban justo antes de la `Card` quedaron **dentro** de una etiqueta JSX, y ahí React los dibuja como texto. Dentro de JSX los comentarios siempre van como `{/* ... */}`.
- **`retraso` por columna (`indice % 3`)** y no por índice: con el índice, la card n.º 9 esperaría 0,9 s aunque esté sola en pantalla. Así, cada fila entra de izquierda a derecha en 0 / 0,1 / 0,2 s.
- **`h-full` en el envoltorio y en la `Card`:** el `<Aparecer>` pasa a ser el elemento de la grilla; sin `h-full`, las cards de una fila quedaban de distinta altura.
- Los márgenes externos (`mb-14`, `mb-10`) se movieron de la `Card` al `<Aparecer>`, que ahora es la caja de afuera.
- **Filtro de proyectos:** al cambiar de filtro, las cards nuevas se montan de nuevo y también aparecen animadas (no hizo falta `AnimatePresence`).

**Rendimiento (Lighthouse celular, mismo momento y mismas condiciones, intercalando versiones):**

| Versión | Rondas (rendimiento · TBT) | Mediana |
|---|---|---|
| Sin animaciones | 81 · 820 ms / 88 · 470 ms / 89 · 440 ms | 88 |
| Con animaciones usando `y: 24` | 84 · 620 ms / 79 · 910 ms / 76 · 1180 ms | 79 ❌ |
| **Con animaciones usando `transform`** ✅ | 82 · 730 ms / 96 · 210 ms / 88 · 480 ms | **88** |

- La versión final **cuesta lo mismo que no tener animaciones**. LCP 0,8 s y CLS ≈ 0 en todas.
- Los números absolutos son más bajos que en la Fase 2.4 (99) porque **el computador estaba más cargado ese día** (la versión sin animaciones también bajó a 88). Por eso se comparó intercalando versiones en el mismo momento: lo que vale es la **diferencia**, no el número suelto. Volver a medir el sitio publicado en pagespeed.web.dev.

**Verificación:**
- [x] `npm run typecheck` sin errores.
- [x] Recorrido automático (celular 390 px y escritorio 1440 px): antes de llegar, las cards tienen opacidad 0; después de recorrer todo, **todas** quedan en 1. Sin errores en consola.
- [x] Con "reducir movimiento" emulado: todo aparece (solo cambia la opacidad).
- [x] Filtro de proyectos: las cards de cada categoría quedan visibles.
- [x] Lighthouse celular: sin diferencia frente a la versión sin animaciones; CLS ≈ 0.

**Probarlo tú:** `npm run dev` → recarga la página (el Hero entra en cascada) → baja despacio (los títulos y las cards suben). Para "reducir movimiento" en Windows: Configuración → Accesibilidad → Efectos visuales → Efectos de animación: desactivado.

### ✅ 3.2 Navbar que marca la sección actual ⭐⭐⭐
**Qué:** mientras haces scroll, el enlace de la sección visible queda resaltado en la Navbar (escritorio y menú móvil).

**Cómo quedó:**

| Archivo | Cambio |
|---|---|
| `src/hooks/useSeccionActiva.ts` | **Nuevo.** Recibe los ids, crea **un** `IntersectionObserver` dentro de un `useEffect` y devuelve el id de la sección activa (`useState`). La limpieza es `observador.disconnect()` |
| `src/components/layout/Navbar.tsx` | `enlacesNavegacion` salió **fuera** del componente; nueva constante `IDS_SECCIONES` (la ruta sin `#`); `useSeccionActiva(IDS_SECCIONES)`; cada enlace calcula `esActivo` y lleva `aria-current` |

**Cómo se ve el enlace activo (solo tokens):**
- **PC:** texto `text-texto` (los demás `text-texto-suave`) + **rayita violeta** `bg-acento-suave` debajo. La rayita existe en todos los enlaces, pero en los inactivos está a ancho 0 (`scale-x-0`). Al activarse **crece desde la izquierda** (`origin-left`, `transition-transform`).
- **Celular (menú desplegable):** texto claro + **barrita violeta a la izquierda** (`border-l-2 border-l-acento-suave`).

**Detalles que importan:**
- **`rootMargin: '-45% 0px -50% 0px'`:** el observador solo mira una **franja del medio de la pantalla**. La sección que cruza esa franja es la activa. Así cambia cuando la sección llega a la mitad, que es cuando realmente la estás leyendo.
- **La lista de enlaces se sacó del componente:** si estuviera adentro, React crearía un arreglo nuevo en cada redibujo, y como el `useEffect` del hook depende de esa lista, **reiniciaría el observador cada vez**.
- **Cinta de tecnologías** (`#tech-stack`, sin enlace propio): mientras pasa por el medio no cambia nada y sigue marcado el último enlace activo, porque el hook solo vigila las secciones que tienen enlace.
- **No se usó Motion:** la rayita se anima con una transición CSS, que es suficiente. El `layoutId` de Motion (la rayita "viajando" de un enlace a otro) obligaría a cargar funciones extra de Motion (`domMax`) solo para este detalle.
- **Navbar fija:** no hizo falta `scroll-padding-top`, porque las secciones tienen `py-24` y el título no queda tapado.

**Verificación:**
- [x] `npm run typecheck` sin errores.
- [x] Recorrido automático en escritorio (1440 px) y celular (390 px): Inicio → Trayectoria → Proyectos → Certificaciones → Contacto se marcan en su sección; al llegar al final queda "Contacto" y al volver arriba, "Inicio".

### ✅ 3.3 Scroll suave con Lenis ⭐
**Qué:** la rueda del mouse en PC se desliza con inercia en vez de avanzar a saltos, y los enlaces internos recorren la página con una curva suave.

**Cómo quedó:**

| Archivo | Cambio |
|---|---|
| `package.json` | `lenis` ^1.3 en `dependencies` (sí llega al sitio publicado) |
| `src/lib/scrollSuave.ts` | **Nuevo.** `iniciarScrollSuave()` crea Lenis (`lerp: 0.1`, `anchors`, `autoRaf`) y devuelve la limpieza (`destroy`); `irArriba()` sube con Lenis. Guarda la instancia en una variable del módulo, para que el Footer la use sin props |
| `src/App.tsx` | `useEffect(() => iniciarScrollSuave(), [])`: enciende al cargar y la función devuelta es la limpieza |
| `src/components/layout/Footer.tsx` | El botón ↑ usa `irArriba()` de `lib/scrollSuave` (antes `window.scrollTo` propio) |
| `index.html` | Se quitó `class="scroll-smooth"` |
| `src/index.css` | Comentario del bloque 6.2 actualizado |

**Detalles que importan:**
- **Dos scroll suaves compiten:** con `scroll-smooth` (del navegador) y Lenis a la vez, el clic en un enlace daba un **tirón** (avanzaba, se detenía y saltaba). Por eso se quitó el nativo.
- **Rueda vs. enlaces:**
  - La **rueda** usa `lerp` (persigue el destino: rápido al principio y frena suave), que se siente natural en tramos cortos.
  - Los **enlaces** y "volver arriba" usan **duración fija de 1,1 s + curva `easeInOutCubic`**. Con `lerp`, un trayecto largo (Inicio → Contacto) saltaba cientos de píxeles en el primer cuadro y tardaba mucho en terminar.
- **Celular:** Lenis no toca el scroll táctil (por defecto `syncTouch: false`): el teléfono ya tiene su propia inercia y forzarla se siente mal.
- **"Reducir movimiento":** Lenis **no se enciende** y los enlaces saltan directo (comportamiento normal del navegador).
- **Compatibilidad con lo anterior:**
  - Lenis mueve el scroll real de la ventana, así que `useSeccionActiva` (3.2) y las animaciones de `Aparecer` (3.1) siguen funcionando igual.
  - El enlace "Saltar al contenido" mantiene su comportamiento nativo (mueve el foco), y Lenis además lo desplaza suave.
- **Peso:** JS inicial de 91 → 98 KB gzip.

**Verificación:**
- [x] `npm run typecheck` sin errores.
- [x] Prueba automática: clic en Trayectoria / Proyectos / Contacto llega exacto al inicio de cada sección con un recorrido continuo; la rueda se desliza; "volver arriba" llega a 0; la Navbar marca la sección correcta.
- [x] Con "reducir movimiento" emulado: no se activa Lenis, los enlaces y la rueda son instantáneos y no hay errores.

**Si en el futuro no convence:** quitar el `useEffect` de `App.tsx`, devolver `class="scroll-smooth"` a `index.html` y en el Footer usar otra vez `window.scrollTo({ top: 0, behavior: 'smooth' })`.

---

## 5. Registro de cambios

| Fecha | Tarea | Qué se hizo | Commit |
|---|---|---|---|
| 2026-12-08 | — | Spec creado con el plan de la fase | *(pendiente)* |
| 2026-12-08 | 3.1 | `motion` instalado; `ui/Aparecer.tsx` + `lib/funcionesMotion.ts` nuevos; Hero en cascada al cargar; títulos, empleos, proyectos, certificaciones y contacto al hacer scroll. Motion en diferido (JS inicial 76 → 91 KB gzip). Animación con `transform` como texto (con `y` sumaba ~400 ms de TBT) | *(pendiente)* |
| 2026-12-08 | 3.1 (arreglo) | Comentarios con `//` dentro de `<Aparecer>` se mostraban como texto en las cards de Proyectos y Certificaciones (y las estiraban). Pasados a `{/* */}` | *(pendiente)* |
| 2026-12-08 | 3.2 | Hook `useSeccionActiva` (IntersectionObserver con franja central y limpieza). La Navbar marca el enlace activo: rayita violeta que crece (PC), barrita izquierda (celular) y `aria-current` | *(pendiente)* |
| 2026-12-08 | 3.3 | Lenis: `lib/scrollSuave.ts` nuevo (rueda con lerp, enlaces y "volver arriba" con 1,1 s + easeInOutCubic; apagado con "reducir movimiento"); se quitó `scroll-smooth` de `index.html`. **Fase 3 terminada** | *(pendiente)* |

---

## 6. Pendientes y notas para retomar

- Antes de empezar, anotar la nota de Lighthouse actual (celular 99 / 100 / 100 / 100) para comparar al final.
- Si alguna animación baja el rendimiento, se prefiere **quitar la animación** antes que perder la nota: la velocidad pesa más que el efecto.
- Idea de "Ideas para después" del ROADMAP que se conecta: fondo con textura (puntos o ruido), pendiente desde la Fase 1.4.
