# Fase 1 — Identidad visual propia

> **Estado:** ✅ Terminada (2026-12-08). Tareas 1.1 – 1.6 ✅ · Pendiente opcional: textura de fondo (pospuesta en la 1.5)
> **Iniciada:** 2026-12-08

---

## 1. Resumen

Dejar atrás el "look genérico de IA" (negro + degradado morado→fucsia + brillos en todo) y darle al portafolio una identidad propia: la **paleta B, violeta + lima**, con la fuente **Bricolage Grotesque** en los títulos.
La base técnica son los **tokens de diseño**: cada color se define **una sola vez** en `src/index.css` y los componentes lo llaman por su nombre (`bg-acento`), nunca por su valor (`bg-[#6D4AFF]`).

### ¿Qué es un token? (explicación corta)
Es un color (o una fuente) con **nombre propio**, definido en un solo lugar:

```css
/* src/index.css */
@theme {
  --color-acento: #6D4AFF;   /* se DEFINE una vez */
}
```
```tsx
<button className="bg-acento">   {/* se LLAMA por su nombre */}
```

Tailwind v4 lee todo lo que empieza con `--color-` dentro de `@theme` y **crea solo** las clases `bg-acento`, `text-acento`, `border-acento`, `ring-acento`, etc., incluso con opacidad (`bg-acento/10`). Para las fuentes, `--font-titulo` crea la clase `font-titulo`.
**Ventaja:** para cambiar el color de todo el sitio se edita **una línea**.

---

## 2. Decisiones

### 2.1 Paleta elegida: **B — Violeta + lima** (decidida el 2026-12-08)

| Alternativa | Por qué no |
|---|---|
| A) Violeta editorial | Elegante, pero más "revista" que tecnológica. |
| C) Lavanda + coral | Cálida y cercana; se aleja del tono técnico y profesional que se busca. |
| **B) Violeta + lima** ✅ | Tecnológica, con carácter y poco común. Mantiene el morado como sello. |

**Regla 60-30-10:** 60% fondo, 30% superficies y texto, 10% acento. La **lima ocupa menos del 5%**: solo el botón principal y algunos detalles. Si se usa más, el sitio se ve "gamer".

### 2.2 Ajuste: el violeta en **3 tonos** (por contraste)

La norma de accesibilidad WCAG AA pide un contraste de **4.5 : 1** para el texto normal. Mediciones:

| Combinación | Contraste | Resultado |
|---|---|---|
| `#6D4AFF` como texto sobre `#0E0C14` (fondo oscuro) | 3.8 : 1 | ❌ No sirve para texto |
| `#6D4AFF` como fondo de botón con texto blanco | 5.2 : 1 | ✅ |
| `#6D4AFF` como texto sobre `#EEEAFB` (fondo claro) | 4.3 : 1 | ⚠️ Al límite |
| `#9B85FF` como texto sobre `#0E0C14` | 6.7 : 1 | ✅ |
| `#8D879E` (texto tenue) sobre `#0E0C14` / `#1A1625` | 5.6 / 5.1 : 1 | ✅ |

Por eso:
- `acento` (`#6D4AFF`): **rellenos** (botones, fondos, puntos).
- `acento-suave` (`#9B85FF`): **texto e íconos violetas sobre fondo oscuro**.
- `acento-fuerte` (`#4F2FD9`): **texto violeta sobre fondo claro** (secciones claras de la 1.4).
- Sobre la `lima`, el texto va **siempre oscuro** (`text-tinta`), nunca blanco.

### 2.3 Grises con un toque violeta
Hoy el sitio usa los grises `zinc` de Tailwind, que son fríos y neutros. Se reemplazan por grises con un leve tinte violeta, para que todo combine con la paleta.

### 2.4 Tipografía: **Bricolage Grotesque** para los títulos
- **Syne** se descartó: es muy ancha y estilizada, y cuesta leerla en títulos largos ("Certificaciones y Formación").
- **Bricolage Grotesque:** tiene personalidad, se lee bien y ofrece varios grosores.
- **Outfit** se queda para el texto normal y **JetBrains Mono** para fechas, etiquetas y detalles "de código".

### 2.5 Nombres de los tokens en **español**
Se renombran los tokens actuales (`--color-brand-accent`, `--color-bg-surface`...) para seguir la convención del proyecto y que sean más fáciles de entender.

---

## 3. Tokens definitivos (Paleta B)

Van en el bloque `@theme` de `src/index.css`.

| Token | Valor | Clase de ejemplo | Uso | Reemplaza a (hoy) |
|---|---|---|---|---|
| `--color-fondo` | `#0E0C14` | `bg-fondo` | Fondo general de la página | `#09090b`, `bg-bg-base`, `zinc-950`, `#0c0a12`, `#0e071a` |
| `--color-superficie` | `#1A1625` | `bg-superficie` | Cards | `#121215`, `#120a1f` |
| `--color-superficie-alta` | `#221D30` | `bg-superficie-alta` | Cajitas dentro de las cards, botones secundarios | `zinc-900` |
| `--color-borde` | `#2A2438` | `border-borde` | Bordes y líneas divisorias | `zinc-800`, `zinc-700`, `purple-950` |
| `--color-claro` | `#EEEAFB` | `bg-claro` | Sin uso: reservado para un futuro modo claro (ver tarea 1.4) | — (nuevo) |
| `--color-texto` | `#F4F2FA` | `text-texto` | Títulos y texto principal sobre oscuro | `white`, `#f4f4f5` |
| `--color-texto-suave` | `#C9C4D9` | `text-texto-suave` | Párrafos | `zinc-200`, `zinc-300` |
| `--color-texto-tenue` | `#8D879E` | `text-texto-tenue` | Fechas, textos secundarios, íconos apagados | `zinc-400`, `zinc-500`, `zinc-600` |
| `--color-tinta` | `#17141F` | `text-tinta` | Texto sobre fondo claro y sobre la lima | `zinc-950` (en texto) |
| `--color-acento` | `#6D4AFF` | `bg-acento` | Botones, rellenos, puntos | `purple-500`, `purple-600` |
| `--color-acento-suave` | `#9B85FF` | `text-acento-suave` | Texto e íconos violetas sobre oscuro | `purple-400`, `purple-300` |
| `--color-acento-fuerte` | `#4F2FD9` | `text-acento-fuerte` | Texto violeta sobre fondo claro (sin uso: modo claro futuro) | — (nuevo) |
| `--color-lima` | `#C8F560` | `bg-lima` | Botón principal y detalles (<5%) | `green-400`, `amber-400` |
| `--font-titulo` | `'Bricolage Grotesque', ...` | `font-titulo` | Títulos | — (nuevo, tarea 1.3) |

> Los valores de los grises (`superficie-alta`, `borde`, `texto-*`) son una **primera propuesta**. Si al verlos en pantalla no convencen, se ajustan en `@theme` y cambia todo el sitio a la vez: esa es la gracia de los tokens.

---

## 4. Mapa de archivos

### 4.1 Cómo viajan los colores

```
index.html ──────────── carga las fuentes (Google Fonts) y define la selección de texto (<body>)
     │
src/index.css
  ├─ 1. @theme  ◄─────── AQUÍ VIVE LA PALETA (única fuente de verdad)
  │       │ Tailwind genera: bg-fondo, text-acento-suave, border-borde, font-titulo...
  ├─ 2. body    ◄─────── fondo y color de texto de toda la página (usa var(--color-...))
  ├─ 4. scrollbar ◄───── colores de la barra (usa var(--color-...))
  └─ 5. .interactive-card ◄ color del brillo (usa var(--color-acento))
     │
     ▼ las clases generadas las usan:
components/ui/        Card, Badge, CintaTecnologias, SectionTitle   ← cambiar aquí afecta a TODO el sitio
components/layout/    Navbar, Footer
components/sections/  Hero, TechMarquee, Experience, Projects, Certifications, Contact
data/proyectos.data.ts  (claseColor de las columnas del proyecto destacado)
```

### 4.2 Inventario de colores escritos a mano (medido el 2026-12-08)

Búsqueda de `purple-`, `fuchsia-`, `zinc-`, `amber-` y hexadecimales: **115 apariciones en 16 archivos**.

| Archivo | Apariciones | Qué tiene |
|---|---|---|
| `src/index.css` | 6 | `@theme`, `body`, scrollbar, rgba del brillo |
| `index.html` | 2 | `selection:bg-purple-500/30 selection:text-purple-200` |
| `ui/Card.tsx` | 3 | `bg-[#121215]`, `bg-[#120a1f]`, bordes morados |
| `ui/Badge.tsx` | 2 | variantes neutral / acento |
| `ui/CintaTecnologias.tsx` | 3 | píldora, punto, `hover:text-green-400` |
| `ui/SectionTitle.tsx` | 2 | `text-purple-400` |
| `ui/SocialIcons.tsx` | 1 | solo en un comentario de ejemplo |
| `layout/Navbar.tsx` | 8 | degradado del logo, enlaces, botón CV, menú móvil |
| `layout/Footer.tsx` | 8 | `bg-[#0e071a]`, botones sociales |
| `sections/HeroSection.tsx` | 17 | velo `#09090b`, degradado violeta→rojo→azul, mini-cards, botones, esquinas |
| `sections/TechMarqueeSection.tsx` | 4 | `bg-[#0c0a12]`, borde, ícono |
| `sections/ExperienceSection.tsx` | 11 | línea de tiempo, puntos, íconos, logros |
| `sections/ProjectsSection.tsx` | 21 | destacado, filtros, cards, placeholder |
| `sections/CertificationsSection.tsx` | 11 | título, cursos, enlaces |
| `sections/ContactSection.tsx` | 14 | halo, degradado del título, botones |
| `data/proyectos.data.ts` | 3 | `text-amber-400`, `text-zinc-200`, `text-zinc-300` |
| `types/proyectos.types.ts` | 1 | solo en un comentario de ejemplo |

> Para volver a medir: `grep -rn "purple-\|fuchsia-\|zinc-\|amber-\|#[0-9a-fA-F]\{6\}" src index.html`

---

## 5. Tareas

### ✅ 1.1 Elegir la paleta ⭐
- **Hecho (2026-12-08):** paleta B con 3 tonos de violeta, lima como acento secundario, Bricolage Grotesque para los títulos y tokens con nombres en español. Ver las secciones 2 y 3.
- **Archivos:** ninguno de código. Se documentó en este spec y en `ROADMAP.md`.

### ✅ 1.2 Definir los tokens y reemplazar los colores escritos a mano ⭐⭐
**Orden de trabajo:** de lo que afecta a más pantalla a lo que afecta a menos. Después de cada paso: `npm run typecheck` + revisar con `npm run dev`.

| Paso | Archivo(s) | Qué se hace | Por qué en este orden |
|---|---|---|---|
| 1 | `src/index.css` (bloque 1) | Reemplazar los tokens viejos por los 13 de la sección 3 | Sin tokens no existen las clases nuevas |
| 2 | `src/index.css` (bloques 2, 4, 5) | `body`, scrollbar y brillo pasan a `var(--color-...)` | Es CSS puro: se lee el token con `var()` |
| 3 | `src/components/layout/Navbar.tsx` | Clase vieja `bg-bg-base` → `bg-fondo`; resto de colores | `bg-bg-base` se rompe al renombrar el token en el paso 1 |
| 4 | `ui/Card.tsx`, `ui/Badge.tsx` | Variantes con tokens | Están en todas las secciones: mucho efecto con poco cambio |
| 5 | `ui/CintaTecnologias.tsx`, `ui/SectionTitle.tsx` | Píldoras y títulos; hover → `lima` | Igual que el anterior |
| 6 | `sections/HeroSection.tsx` | Velo, mini-cards, botones; **botón principal → `bg-lima text-tinta`** | Es lo primero que ve un reclutador |
| 7 | `TechMarqueeSection`, `ExperienceSection` | Fondos, línea de tiempo, íconos | — |
| 8 | `ProjectsSection.tsx` + `data/proyectos.data.ts` | Cards y filtros; `text-amber-400` → `text-lima` | Resuelve el pendiente de la Fase 0 |
| 9 | `CertificationsSection.tsx`, `ContactSection.tsx` | Resto de las secciones | — |
| 10 | `layout/Footer.tsx`, `index.html` | Footer y color de la selección de texto | Detalles finales |
| 11 | Todo | Repetir la búsqueda de la sección 4.2: solo deben quedar los **brillos** (`shadow-[...rgba...]`) y los **degradados** | Esos se tratan en la 1.6 |

- **Criterio de "terminado":** `npm run typecheck` sin errores; la búsqueda solo encuentra lo que la 1.6 va a resolver; el sitio se ve bien en escritorio y en celular.
- **Aprendes:** cómo Tailwind v4 genera clases a partir de variables CSS; diferencia entre usar el token en una clase (`bg-acento`) y en CSS puro (`var(--color-acento)`).

### ✅ 1.3 Tipografía con personalidad para los títulos ⭐
| Paso | Archivo | Qué se hace |
|---|---|---|
| 1 | `index.html` | Agregar `Bricolage+Grotesque` al `<link>` de Google Fonts (que ya carga Outfit y JetBrains Mono) |
| 2 | `src/index.css` (`@theme`) | Crear `--font-titulo: 'Bricolage Grotesque', ...` → genera la clase `font-titulo` |
| 3 | `ui/SectionTitle.tsx` | `font-titulo` en el `<h2>` (afecta a todas las secciones). **Extra:** renombrar las props `regularText`/`highlightText` a español |
| 4 | `HeroSection` (h1), `ContactSection` (h2), títulos de cards (h3) | Aplicar `font-titulo` |

### ✅ 1.4 Ritmo entre secciones ⭐⭐ — **decisión final: todo oscuro, con franjas**
- **Ritmo final:** Hero (imagen) → cinta [franja] → Trayectoria [fondo] → **Proyectos [franja]** → Certificaciones [fondo] → Contacto (se tiñe de violeta) → Footer [franja].
  - *Fondo* = `bg-fondo`. *Franja* = `bg-superficie/40` (o `/50`) + `border-y border-borde`.
  - Contacto: `bg-linear-to-b from-fondo to-acento/15`.
- **Cómo se llegó aquí (3 intentos, todos revisados en pantalla):**
  1. **Secciones claras a lo ancho** (lavanda `#EEEAFB`, cards blancas) en Trayectoria y Certificaciones. ❌ El salto oscuro → claro se veía brusco, como "otra página", y el blanco encandilaba.
  2. **Panel claro flotante** (margen + bordes redondeados + claro apagado `#E6E1F4`). ❌ Mejoró la transición, pero el bloque claro seguía viéndose ajeno al sitio.
  3. **Todo oscuro, alternando fondo y franja** ✅. El sitio mantiene una sola atmósfera (oscura y tecnológica) y el cambio de sección se nota sin cortes.
- **Lección de diseño:** alternar claro y oscuro funciona en sitios **claros de base** con algún bloque oscuro (estilo revista). En un sitio de identidad oscura, el bloque claro rompe la atmósfera. El ritmo se puede dar con **tonos del mismo color**.
- **Técnica aprendida (aunque se descartó el claro):** redefinir tokens dentro de un contenedor (`.seccion-clara { --color-texto: ... }`) hace que todos los hijos se adapten, porque las clases de Tailwind leen `var(--color-...)`. Es la base de un futuro **modo claro** (ver "Ideas para después" en el `ROADMAP.md`). El código se borró de `index.css` para no dejar código muerto; esta explicación y la guía de arquitectura lo conservan.
- **Tokens sin uso por ahora:** `claro` (`#EEEAFB`) y `acento-fuerte` (`#4F2FD9`) se quedan en `@theme`, reservados para un modo claro.
- **Archivos finales:** `ProjectsSection.tsx` (franja), `ExperienceSection.tsx` y `CertificationsSection.tsx` (fondo, comentario del ritmo), `ContactSection.tsx` (degradado hacia el acento); `index.css` sin bloque 6.

### ✅ 1.5 Detalles editoriales ⭐
- **Numeración de secciones:** `01 Trayectoria · 02 Proyectos · 03 Certificaciones`. (Contacto tuvo un `04` en su pastilla y **se quitó**: no se veía bien.) Se ve como `01 ── SUBTÍTULO` arriba del título.
  - `ui/SectionTitle.tsx`: nueva prop opcional `numero` (texto, ej. `"01"`). Línea superior en fila (`inline-flex gap-3`): número en **`text-lima`**, rayita `w-8 h-px bg-texto-tenue/50` (`aria-hidden`) y subtítulo `text-acento-suave/90`. Si no hay número, se ve igual que antes.
  - `ExperienceSection`, `ProjectsSection`, `CertificationsSection`: `numero="01"`, `"02"`, `"03"`.
  - `ContactSection`: sin número (se probó `04` en la pastilla y se descartó).
  - La lima en el número es uno de sus "detalles": son 3 números chicos, y se mantiene bajo el 5%.
  - Los números se escriben en el componente de la sección (son títulos de sección, no contenido; ver `CLAUDE.md`).
- **Textura de fondo: POSPUESTA** (decisión del usuario, 2026-12-08). Después de la 1.4 se quiere ver primero cómo queda el sitio con las franjas. Opciones a evaluar más adelante: dejarlo liso, ruido sutil o patrón de puntos. Imágenes de fondo: **descartadas**.
- Verificado con capturas en Chrome (Trayectoria y Contacto).

### ✅ 1.6 Menos es más: revisar efectos ⭐
**Degradados de texto → "degradado de firma"** (decisión del usuario): se mantienen como toque premium **solo en 2 lugares** y **solo con colores de la paleta**:

| Dónde | Antes | Ahora |
|---|---|---|
| Apellido en la Navbar | `from-purple-400 to-fuchsia-500` | `from-acento-suave to-acento` |
| "Disponible para nuevos retos" (Hero) | `from-violet-400 via-red-300 to-blue-400` | `from-lima to-acento-suave` (nace en lima, como el punto de al lado) |
| Título de Contacto | `from-purple-400 via-fuchsia-400 to-pink-400` | **sin degradado**: `text-acento-suave` sólido, como los otros títulos |

Regla: un degradado es premium **porque es escaso**. Si se agrega en más lugares, deja de ser especial.

**Brillos → un solo brillo, convertido en token:**
- Antes había 6 brillos escritos a mano, todos distintos y con el morado viejo (`rgba(168,85,247,…)`). Tres tenían una opacidad `1.9`, que es inválida (el máximo es 1).
- Ahora hay **un token** en `@theme`: `--shadow-brillo: 0 0 24px -6px color-mix(in srgb, var(--color-acento) 55%, transparent)`, que genera la clase `shadow-brillo`. **Las sombras también pueden ser tokens** (Tailwind usa el prefijo `--shadow-*`).
- Se usa así: `hover:shadow-brillo hover:-translate-y-0.5` (el botón sube 2px y brilla apenas). Va en: Descargar CV (Navbar), Ver Proyecto en Vivo, Ver Certificado, botón de correo de Contacto y botón de correo del Footer.
- **Se quitó** el brillo permanente del filtro activo de Proyectos (ya se distingue por ser el único botón claro) y el `hover:scale-[1.01]` + `shadow-acento/25` del botón de correo (se reemplazan por la subida + el brillo).
- **No se puso** en el botón lima del Hero: la lima ya es lo más llamativo.
- ~~Pendiente para la 2.3: respetar `prefers-reduced-motion` en la subida de los botones~~ → resuelto en la 2.3 (`motion-safe:hover:-translate-y-0.5`).

**Resultado:** fuera de `@theme` y del comentario histórico del brillo de las cards, **no queda ningún color escrito a mano** en `src/` ni en `index.html`. Verificado con búsqueda, build y captura (hover del botón de correo).

### Colores a mano que quedaban tras el paso 11 → ✅ todos resueltos en la 1.6

| Archivo | Línea aprox. | Qué es |
|---|---|---|
| `layout/Navbar.tsx` | 84 | Degradado `purple-400 → fuchsia-500` del apellido |
| `layout/Navbar.tsx` | 111 | Brillo `hover:shadow-[0_0_20px_rgba(168,85,247,1.9)]` del botón CV |
| `layout/Footer.tsx` | 79 | Brillo `hover:shadow-[0_0_15px_rgba(...)]` del botón de correo |
| `sections/HeroSection.tsx` | 74 | Degradado `violet-400 → red-300 → blue-400` del texto de disponibilidad |
| `sections/ProjectsSection.tsx` | 100, 170 | Brillos del botón del destacado y del filtro activo |
| `sections/CertificationsSection.tsx` | 112 | Brillo del botón del título |
| `sections/ContactSection.tsx` | 75, 91 | Degradado `purple → fuchsia → pink` del título y brillo del botón de correo |

---

## 6. Registro de cambios

| Fecha | Tarea | Qué se hizo | Commit |
|---|---|---|---|
| 2026-12-08 | 1.1 | Paleta B, tipografía y nombres de tokens decididos; se crea `specs/` | *(pendiente)* |
| 2026-12-08 | 1.2 · paso 1 | `index.css` bloque 1: los tokens viejos (`brand-accent`, `bg-base`, `bg-surface`...) se reemplazan por los 13 de la paleta B. **Efecto esperado:** `bg-bg-base` de la Navbar deja de existir hasta el paso 3 | *(pendiente)* |
| 2026-12-08 | 1.2 · paso 2 | `index.css` bloques 2, 4 y 5 con `var(--color-...)`: `body` (fondo + texto), scrollbar (riel = fondo, barra = acento, hover = acento-suave; antes el hover se apagaba a gris) y brillo de las cards con `color-mix(in srgb, var(--color-acento) 25%, transparent)`. **`index.css` ya no tiene colores escritos a mano** fuera de `@theme` | *(pendiente)* |
| 2026-12-08 | 1.2 · paso 3 | `layout/Navbar.tsx`: 8 líneas a tokens (`bg-bg-base`→`bg-fondo`, `zinc-800/900`→`borde`, `white`→`texto`, `zinc-300`→`texto-suave`, `purple-300/400`→`acento-suave`, `zinc-900`→`superficie-alta`, `zinc-950`→`tinta`, `#09090b`→`fondo`). Se arregla el fondo de la barra al hacer scroll. **Quedan para la 1.6:** degradado `purple-400→fuchsia-500` del apellido y `hover:shadow-[...rgba...]` del botón CV. Nota "Colores →" agregada al encabezado | *(pendiente)* |
| 2026-12-08 | 1.2 · paso 4 | `ui/Card.tsx`: las 3 variantes a tokens (`bg-[#121215]`/`#120a1f` → `bg-superficie`, `zinc-800` → `borde`, `purple-500/N` → `acento/N`, `shadow-purple-950/40` → `shadow-acento/10`). `ui/Badge.tsx`: neutral → `superficie-alta`/`texto-tenue`/`borde`; acento → `acento/10` + `text-acento-suave` + `acento/30`. Comentarios por variante. **Efecto:** cambian las cards y etiquetas de las 4 secciones; los textos de adentro siguen en `zinc` hasta los pasos 6–9 | *(pendiente)* |
| 2026-12-08 | 1.2 · paso 5 | `ui/CintaTecnologias.tsx`: píldora (`zinc-900`→`superficie-alta`, `zinc-800`→`borde`, `purple-500/80`→`acento/80`), punto sin ícono (`zinc-500`→`texto-tenue`, hover `acento-suave`), nombre (`zinc-300`→`texto-suave`, **hover `green-400`→`lima`**: primer uso de la lima; se suma `transition-colors`). `ui/SectionTitle.tsx`: subtítulo y palabra resaltada `purple-400`→`acento-suave`, título `white`→`texto`. Comentarios por bloque | *(pendiente)* |
| 2026-12-08 | 1.2 · paso 6 | `sections/HeroSection.tsx` (~20 clases): velo sobre la foto `#09090b`→`fondo`; h1 resaltado `purple-500`→`acento-suave`; biografía y mini-cards a `texto`/`texto-suave`/`texto-tenue`/`superficie-alta`/`borde`; esquinas de la foto `acento-suave`. **Lima:** botón principal "Ver Proyectos" `bg-lima text-tinta hover:brightness-110` (antes blanco con brillo morado; el brillo se quitó aquí porque se rehízo el botón) y los 2 puntos de "disponible" (`emerald-500`→`lima`, onda `purple-600`→`lima/60`). **Queda para la 1.6:** degradado violeta→rojo→azul del texto de disponibilidad | *(pendiente)* |
| 2026-12-08 | 1.2 · paso 7 | `TechMarqueeSection.tsx`: fondo `#0c0a12` → `bg-superficie/50` (franja apenas más clara que separa la cinta), borde `purple-950/40` → `borde`, ícono y textos a tokens. `ExperienceSection.tsx`: **fondo con degradado de 3 morados → `bg-fondo` liso** (en la 1.4 pasa a `bg-claro`); línea de tiempo `borde`; punto del empleo actual `acento` + `acento-suave` + `ring-acento/15`, puntos pasados `superficie-alta`; títulos, empresa, fechas, logros e íconos a tokens. Sin colores a mano en ninguno de los dos | *(pendiente)* |
| 2026-12-08 | 1.2 · paso 8 | `ProjectsSection.tsx` (~24 clases): fondo con degradado de 3 morados → `bg-fondo`; botón del destacado y filtro activo `bg-white text-zinc-950` → `bg-texto text-tinta`; filtros inactivos, cards, placeholder de imagen y botón de enlace a tokens. `data/proyectos.data.ts`: columnas del destacado `amber-400`/`zinc-200`/`zinc-300` → **`text-lima`** / `text-texto` / `text-texto-suave` (resuelve el pendiente de la Fase 0). Comentario de ejemplo en `types/proyectos.types.ts` actualizado. **Quedan para la 1.6:** `shadow-[...rgba(168,85,247)...]` del botón del destacado y del filtro activo | *(pendiente)* |
| 2026-12-08 | 1.2 · paso 9 | `CertificationsSection.tsx`: fondo con degradado → `bg-fondo` (en la 1.4 pasa a `bg-claro`); cajitas de íconos, textos, ID, enlaces (`purple-400` → `acento-suave`, hover → `texto`) y botón del título (`bg-texto text-tinta`). `ContactSection.tsx`: fondo con degradado → `bg-fondo`; halo `bg-acento/10`; pastilla superior `acento/10` + `acento-suave`; **botón principal "correo" `bg-purple-500 text-white` → `bg-acento text-texto hover:brightness-110`** (se queda violeta, no lima: la lima sigue reservada al botón del Hero); botón copiar y botones LinkedIn/GitHub a tokens. **Quedan para la 1.6:** degradado `purple→fuchsia→pink` del título de Contacto y brillos `shadow-[...rgba...]` del botón del título y del botón de correo | *(pendiente)* |
| 2026-12-08 | 1.2 · paso 10 | `layout/Footer.tsx`: fondo `#0e071a` → `bg-superficie/50` (misma franja que la cinta), borde `purple-950/60` → `borde`, textos y 4 botones sociales a tokens (el de correo: `acento/10` + `acento-suave`). `index.html`: selección de texto `purple-500/30`/`purple-200` → `selection:bg-acento/30 selection:text-texto`. `ui/SocialIcons.tsx`: ejemplo del comentario actualizado | *(pendiente)* |
| 2026-12-08 | 1.2 · paso 11 | Búsqueda final + `npm run build`: las clases de tokens se generan en el CSS final (`bg-lima`, `text-acento-suave`, `selection:bg-acento/30`...). Solo quedan las excepciones de la 1.6 (ver la lista de abajo). Se actualizaron `CLAUDE.md` (sección Estilos) y `ARQUITECTURA_FRONTEND_GUIA.md` (patrón de tokens: 4 formas de usarlos, elegir por rol, 3 tonos, clases en `data/`). **Tarea 1.2 terminada** | *(pendiente)* |
| 2026-12-08 | 1.3 | `index.html`: `Bricolage+Grotesque:wght@500;600;700;800` agregado al mismo `<link>` de Google Fonts (una sola petición para las 3 fuentes). `index.css` `@theme`: `--font-titulo: 'Bricolage Grotesque', 'Outfit', system-ui, sans-serif` → clase `font-titulo`. Aplicada en: `SectionTitle` (h2 de 3 secciones), h1 del Hero, h2 de Contacto, h3 de Trayectoria, Proyectos (destacado + cards) y Certificaciones (título + cursos), y nombre de la Navbar. **Extra:** props de `SectionTitle` a español (`regularText`→`textoNormal`, `highlightText`→`textoResaltado`, `subtitle`→`subtitulo`, `centered`→`centrado`) con JSDoc por prop; actualizadas en las 3 secciones que lo usan | *(pendiente)* |
| 2026-12-08 | 1.4 | Clase `.seccion-clara` (bloque 6 de `index.css`) que redefine 9 tokens; aplicada a Trayectoria y Certificaciones. Contacto con fondo `from-fondo to-acento/15`. Ningún componente de `ui/` se modificó. Detalle en la tarea 1.4 | *(pendiente)* |
| 2026-12-08 | 1.4 · ajuste | Las secciones claras pasan a **panel flotante** (margen + `border-radius: 2rem` + `max-width: 80rem`, en la misma clase `.seccion-clara`) y el claro se apaga (`#E6E1F4` / cards `#F7F5FC`). `py-24` → `py-20` en las 2 secciones. Motivo: el salto a lo ancho se veía brusco | *(pendiente)* |
| 2026-12-08 | 1.4 · decisión final | Se quitan las secciones claras (bloque 6 de `index.css` borrado). Ritmo con franjas oscuras: Proyectos pasa a `bg-superficie/40 border-y border-borde`; Trayectoria y Certificaciones vuelven a `bg-fondo` (`py-24`). Verificado con captura de página completa | *(pendiente)* |
| 2026-12-08 | 1.5 | Prop `numero` en `SectionTitle` (número lima + rayita + subtítulo) y números 01–03 en las secciones; `04` en la pastilla de Contacto. Textura de fondo pospuesta por decisión del usuario | *(pendiente)* |
| 2026-12-08 | 1.5 · ajuste | Se quita el `04` de la pastilla de Contacto (no se veía bien). La numeración queda 01–03 | *(pendiente)* |
| 2026-12-08 | 1.6 · parte 1 | Degradados de firma con tokens: apellido de la Navbar `from-acento-suave to-acento`; texto de disponibilidad del Hero `from-lima to-acento-suave`. Verificado con captura | *(pendiente)* |
| 2026-12-08 | 1.6 · parte 2 | Título de Contacto sin degradado (`text-acento-suave`). Token `--shadow-brillo` en `@theme`; los 6 brillos a mano → `hover:shadow-brillo hover:-translate-y-0.5` en 5 botones, y el del filtro activo se quitó. **Fase 1 terminada** | *(pendiente)* |

---

## 7. Notas para retomar

- La lista de colores de la sección 4.2 es la "foto" del inicio; vuelve a medirla con el comando indicado.
- La paleta definitiva está en la **sección 3**. Si algún gris se ajusta en pantalla, **actualizar esta tabla también**.
- Al terminar la fase, mover lo aprendido a `ARQUITECTURA_FRONTEND_GUIA.md` (sección de tokens) y actualizar la sección "Estilos" de `CLAUDE.md` (hoy dice que los componentes escriben los colores a mano).
