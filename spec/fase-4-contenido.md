# Fase 4 — Contenido que convence

> **Estado:** 📝 Planificada (spec creado 2026-12-08). Tareas 4.1 ⬜ · 4.2 ⬜
> **Iniciada:** *(al comenzar la 4.1)*

---

## 1. Resumen

Las fases anteriores hicieron que el portafolio **se vea y funcione** como un sitio profesional. Esta fase trabaja **lo que dice**:
- que cada proyecto cuente **qué problema resolvía, qué hiciste y qué cambió** (4.1),
- y que un reclutador pueda **escribirte sin salir del sitio** (4.2).

Un reclutador mira un proyecto unos **10 segundos**. En ese tiempo tiene que entender **para qué sirve** y **qué hiciste tú**, no solo con qué tecnologías se hizo. La lista de tecnologías ya está en las etiquetas; lo que falta es la historia.

**Regla de la fase: honestidad.** No se inventan usuarios, cifras ni clientes. Un proyecto de práctica bien contado suma; uno "inflado" resta en cuanto alguien pregunta en la entrevista.

---

## 2. Decisiones

### 2.1 Cada proyecto dice qué tipo de proyecto es: campo `tipoProyecto`

| Valor | Etiqueta visible | Para qué proyectos | Estilo de la etiqueta |
|---|---|---|---|
| `'produccion'` | **En producción** | Sitio real de un cliente, en uso hoy | `Badge` neutral + **punto lima** (la lima ya significa "activo" en el Hero) |
| `'laboral'` | **Proyecto laboral** | Hecho en tu trabajo, para una necesidad real de la empresa | `Badge` variante `acento` |
| `'academico'` | **Proyecto académico** | Hecho en la carrera (en equipo, con metodología) | `Badge` neutral |
| `'practica'` | **Proyecto de práctica** | Hecho por tu cuenta para aprender | `Badge` neutral |

**Clasificación propuesta** (⚠️ **confirmar antes de empezar**):

| Proyecto | Tipo propuesto | Por qué |
|---|---|---|
| V&L Group | `produccion` | Sitio de una empresa real, publicado en su dominio |
| InventaFlow | `laboral` | Hecho en el trabajo, con una problemática real (dicho en el ROADMAP) |
| Resolva | `laboral` | Igual que InventaFlow |
| Clickbot | `academico` *(¿o `practica`?)* | Su descripción dice "en equipo bajo metodología Scrum": suena a proyecto de título |
| Tareo | `practica` | Proyecto propio de aprendizaje |
| Mercado Local | `practica` | Proyecto propio de aprendizaje |
| FinChile | `practica` | Proyecto propio de aprendizaje |
| EvenProd | `practica` | Proyecto propio de aprendizaje |

> Se agregó `'academico'`, que no estaba en el ROADMAP. Un proyecto de título en equipo con Scrum no es "práctica personal", y llamarlo así le quita mérito.

### 2.2 El mini caso de estudio: campo `casoEstudio` con 3 líneas

```ts
casoEstudio: {
  problema: string;   // 1 línea: qué necesidad o dolor existía
  solucion: string;   // 1 línea: qué construiste TÚ (y con qué decisión clave)
  resultado: string;  // 1 línea: qué cambió o qué se logró/aprendió
}
```

- **Los títulos de cada línea cambian según el tipo**, para no forzar un "resultado de negocio" donde no lo hay. El componente los elige con un diccionario (`TITULOS_CASO`), así los datos no repiten esos textos:

| Línea | Producción / laboral / académico | Práctica |
|---|---|---|
| 1 | **Problema** | **Desafío** |
| 2 | **Solución** | **Cómo lo resolví** |
| 3 | **Resultado** | **Qué aprendí** |

- **Largo máximo: ~110 caracteres por línea** (dos renglones en la card). Si no cabe, sobra detalle: ese detalle va en `historia` (2.4).
- **Resultado con números solo si son reales** ("redujo de 2 días a 2 horas el cierre de inventario"). Si no hay cifras, se escribe el cambio concreto ("el equipo dejó de usar 3 planillas Excel distintas").

### 2.3 Qué se ve en la card y qué no

| Parte | Card de la grilla | Card destacada (Clickbot) |
|---|---|---|
| Captura + botón demo | ✅ (como hoy) | — |
| **Etiqueta de tipo** (2.1) | ✅ **nueva**, junto a la categoría | ✅ **nueva**, junto a "PROYECTO ESTRELLA" |
| Título | ✅ | ✅ |
| **Rol** (`rol`, ya existía) | ✅ **nuevo**, una línea en `text-texto-tenue` bajo el título: "Rol: Desarrollador full stack" | ✅ **nuevo** |
| `descripcion` | ❌ **se reemplaza** por el caso de estudio | ✅ se mantiene (hay espacio) |
| **Caso de estudio** (3 líneas) | ✅ **nuevo** | ✅ **nuevo**, en 3 columnas sobre las columnas técnicas |
| Etiquetas de tecnologías | ✅ | ✅ |
| **Botón GitHub** (`enlaceGithub`, ya existía) | ✅ **nuevo**, ícono junto al botón de demo (solo si el repo es público) | ✅ **nuevo**, junto a "Ver Proyecto en Vivo" |

- `descripcion` **no se borra** de los datos. Se sigue usando en la card destacada y servirá para la página de detalle de la Fase 5.1.
- **Diseño del caso en la card:** tres filas, cada una con su título en `font-mono text-[10px] uppercase text-acento-suave` y el texto en `text-xs sm:text-sm text-texto-suave`. Va separado de las etiquetas por el `border-t` que ya existe. Sin colores nuevos: solo tokens.

### 2.4 Escribir de más desde ya: campo opcional `historia`

```ts
historia?: string[];  // párrafos largos; NO se muestran todavía (Fase 5.1)
```

La Fase 5.1 hará una página por proyecto. Lo que no cabe en las 3 líneas (contexto, decisiones técnicas, dificultades, próximos pasos) se guarda aquí **mientras está fresco**, aunque todavía no se muestre. Igual que hoy pasa con `rol` y `enlaceGithub`, el tipo lo documenta como "reservado".

### 2.5 Formulario de contacto: **Formspree**

| Alternativa | Por qué no / por qué sí |
|---|---|
| Backend propio | Habría que programar y mantener un servidor solo para recibir correos. ❌ |
| EmailJS (el que usa V&L Group) | Funciona, pero la clave queda en el código del navegador y el plan gratis es justo. |
| Netlify Forms | Ya estás en Netlify, pero **solo funciona en el sitio publicado**: no se puede probar con `npm run dev`, y en React exige un formulario "fantasma" en `index.html`. |
| **Formspree** ✅ | Le envías los datos con `fetch` y te llegan al correo. **Funciona desde `npm run dev`**, el plan gratis (50 mensajes/mes) sobra para un portafolio y trae filtro de spam. |

- **Lo que necesitas hacer tú (una sola vez):** crear una cuenta gratis en formspree.io, crear un formulario con tu correo y copiar su **id** (algo como `xyzabcd`). El id no es secreto: siempre queda visible en el navegador.
- El id va en `src/data/personal.data.ts` como `idFormularioContacto` (contenido, no componente; regla del proyecto).

### 2.6 Cómo funciona el formulario

- **Formulario "controlado":** cada campo (`nombre`, `correo`, `mensaje`) guarda su valor en un `useState`. React es el "dueño" del valor, y por eso se puede validar y vaciar el formulario al enviar.
- **4 estados de envío** en un solo `useState`, con un tipo propio:
  ```ts
  type EstadoEnvio = 'inactivo' | 'enviando' | 'enviado' | 'error';
  ```

| Estado | Qué se ve |
|---|---|
| `inactivo` | Formulario normal, botón "Enviar mensaje" |
| `enviando` | Botón desactivado con "Enviando…" (evita enviar dos veces) |
| `enviado` | El formulario se vacía y aparece "¡Mensaje enviado! Te respondo pronto." con un check |
| `error` | Mensaje "No se pudo enviar. Escríbeme directo a *tu correo*." (el formulario **no** se vacía, para no perder lo escrito) |

- **Validación:** primero la del navegador (`required`, `type="email"`, `minLength={10}` en el mensaje) y después una comprobación propia antes del `fetch` (que nada esté vacío después de quitar los espacios).
- **Anti-spam sin molestar a la persona:** un campo oculto `_gotcha` (*honeypot*, "tarro de miel"). Una persona no lo ve ni lo llena; los bots llenan todo, y Formspree descarta esos envíos.
- **Accesibilidad:** cada campo con su `<label>` visible (no solo *placeholder*), y el mensaje de estado dentro de una zona `aria-live="polite"`, para que el lector de pantalla lo anuncie.

### 2.7 Dónde va el formulario en la sección Contacto

Hoy la card de Contacto tiene: pastilla → título → texto → botón de correo + copiar → redes. Queda así:

```
┌──────────────────── Card de contacto (variante 'acento') ────────────────────┐
│                  ¿Hablamos de un proyecto?  (pastilla)                         │
│              Vamos a crear soluciones que generan valor  (título)             │
│                       texto de disponibilidad                                │
│                                                                              │
│  ┌──── Columna izquierda (lg: 5/12) ────┐  ┌──── Columna derecha (lg: 7/12) ──┐ │
│  │ Botón correo (violeta)               │  │ Nombre   [___________________]   │ │
│  │ Botón copiar correo                  │  │ Correo   [___________________]   │ │
│  │ LinkedIn · GitHub                    │  │ Mensaje  [___________________]   │ │
│  │ "Respondo en menos de 48 h" (opcional)│  │          [ Enviar mensaje ]      │ │
│  └──────────────────────────────────────┘  └──────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────────┘
En celular: una columna (formulario primero, luego botones y redes).
```

- El botón principal del formulario es **violeta sólido** (`bg-acento`, como el botón de correo actual, que pasa a ser secundario). **No lima**: la lima sigue reservada para el botón del Hero.
- Los campos usan tokens: fondo `bg-superficie-alta`, borde `border-borde` que pasa a `border-acento/60` con el foco, texto `text-texto` y *placeholder* `placeholder:text-texto-tenue`. El foco visible global (bloque 6 de `index.css`) sigue funcionando: **nunca** `outline-none`.
- El texto "Respondo en menos de 48 h" es opcional: solo si es verdad.

---

## 3. Mapa de archivos (planificado)

```
src/
  types/
    proyectos.types.ts           ← + TipoProyecto, CasoEstudio, campos tipoProyecto / casoEstudio / historia (4.1)
    personal.types.ts            ← + idFormularioContacto (4.2)
  data/
    proyectos.data.ts            ← tipoProyecto + casoEstudio (+ historia, rol, enlaceGithub) en los 8 proyectos (4.1)
    personal.data.ts             ← + idFormularioContacto (4.2)
  components/
    ui/
      FormularioContacto.tsx     ← NUEVO: campos + estados + envío con fetch (4.2)
    sections/
      ProjectsSection.tsx        ← etiqueta de tipo, rol, caso de estudio, botón GitHub (4.1)
      ContactSection.tsx         ← layout de 2 columnas + <FormularioContacto /> (4.2)
```

**Cómo se conectan:**
- El flujo de siempre (`ARQUITECTURA_FRONTEND_GUIA.md`): **types → data → sections**. La 4.1 es sobre todo **contenido** en `data/`; el componente solo aprende a mostrar los campos nuevos.
- `TITULOS_CASO` y `ETIQUETAS_TIPO` (los textos "Problema / Desafío...", "En producción...") viven en `ProjectsSection.tsx`, como el diccionario `ICONOS_DATOS_RAPIDOS` del Hero: son textos de la interfaz, no contenido.
- `FormularioContacto` va en `ui/` (no en `sections/`) porque es una pieza con lógica propia que la sección solo coloca, igual que `CintaTecnologias`. Lee el id de `DATOS_PERSONALES`.
- `GithubIcon` ya existe en `ui/SocialIcons.tsx`: se reutiliza para el botón de GitHub de las cards.

---

## 4. Tareas

### ⬜ 4.1 Proyectos como mini casos de estudio ⭐⭐

**Paso 0 — Reunir la información (lo haces tú, con ayuda).** Por cada proyecto, responde en una línea (sirve un mensaje en el chat; Claude lo ordena):

| Pregunta | Ejemplo (inventado, solo de formato) |
|---|---|
| ¿Qué tipo es? (tabla 2.1) | laboral |
| ¿Cuál fue tu rol exacto? | Desarrollador full stack (solo) |
| ¿Qué problema/desafío había? | El inventario de equipos se llevaba en planillas sueltas y nadie sabía qué tenía cada persona |
| ¿Qué construiste y qué decisión técnica destacas? | Una plataforma con roles y trazabilidad de cada activo, con React y Supabase |
| ¿Qué cambió / qué aprendiste? ¿Hay algún número real? | Se dejó de usar Excel; ~40 personas registradas |
| ¿El repositorio es público? ¿Cuál es el enlace? | Sí, github.com/... / No (código de la empresa) |

> Los proyectos laborales normalmente **no** tienen repositorio público (el código es de la empresa). En ese caso no se pone `enlaceGithub` y no aparece el botón: es normal.

**Paso 1 — Tipos** (`proyectos.types.ts`):
1. Agregar `export type TipoProyecto = 'produccion' | 'laboral' | 'academico' | 'practica';`
2. Agregar `export interface CasoEstudio { problema; solucion; resultado }`, con un comentario JSDoc por campo que explique el largo máximo y la regla de honestidad.
3. En `Proyecto`: `tipoProyecto: TipoProyecto` (**obligatorio**, así TypeScript avisa si a un proyecto le falta), `casoEstudio: CasoEstudio` (**obligatorio**) e `historia?: string[]`.
4. Actualizar los comentarios de `rol` y `enlaceGithub`: dejan de decir "aún no se muestra".

**Paso 2 — Datos** (`proyectos.data.ts`):
1. Con las respuestas del paso 0, completar `tipoProyecto`, `rol`, `casoEstudio` (y `historia` y `enlaceGithub` si hay) en los **8** proyectos.
2. Claude puede proponer un **borrador** a partir de la `descripcion` actual, marcando con `[COMPLETAR]` lo que no se puede saber (números, rol exacto). **Nada se publica con `[COMPLETAR]`**.
3. `npm run typecheck`: si a algún proyecto le falta `tipoProyecto` o `casoEstudio`, TypeScript lo marca.

**Paso 3 — Interfaz** (`ProjectsSection.tsx`):
1. Diccionarios `ETIQUETAS_TIPO` (texto de cada tipo) y `TITULOS_CASO` (títulos de las 3 líneas según el tipo), tipados con `Record<TipoProyecto, ...>`, para que TypeScript avise si falta un tipo.
2. **Card de la grilla:** etiqueta de tipo con `Badge` (fila de la categoría) → título → rol → caso de estudio (3 filas) en lugar de `descripcion` → etiquetas.
3. **Botón GitHub:** `GithubIcon` en la esquina de la captura, al lado del de demo, con `aria-label="Ver el código de {titulo} en GitHub (se abre en una pestaña nueva)"`. Solo si hay `enlaceGithub`.
4. **Card destacada:** etiqueta de tipo junto a "PROYECTO ESTRELLA", rol bajo el título, caso de estudio en 3 columnas (`md:grid-cols-3`) entre la descripción y las columnas técnicas, y botón GitHub junto a "Ver Proyecto en Vivo".
5. Comentarios estilo del proyecto: actualizar el MAPA VISUAL del archivo.

**Verificación:**
- [ ] `npm run typecheck` sin errores.
- [ ] Ningún `[COMPLETAR]` en los datos (`grep -rn "COMPLETAR" src/`).
- [ ] Revisión visual en PC y celular: las cards de una fila siguen con la misma altura, el texto no se corta y la etiqueta de tipo se lee.
- [ ] El filtro por categoría sigue funcionando y las animaciones de la Fase 3 siguen bien.
- [ ] Prueba de los 10 segundos: mirar una card 10 s y poder decir "qué es y qué hizo él".

### ⬜ 4.2 Formulario de contacto real ⭐⭐

**Paso 0 — Formspree (lo haces tú):** crear la cuenta, crear el formulario con tu correo y pasar el id.

**Paso 1 — Datos:**
1. `personal.types.ts`: `idFormularioContacto: string`, con un JSDoc que explique de dónde sale.
2. `personal.data.ts`: el id.

**Paso 2 — Componente `ui/FormularioContacto.tsx`:**
1. Bloque MAPA VISUAL + ¿DÓNDE SE EDITA?
2. `useState` para `nombre`, `correo`, `mensaje` y `estado: EstadoEnvio`.
3. `enviarFormulario(evento)`:
   - `evento.preventDefault()`, para que la página no se recargue (el comportamiento antiguo de los formularios).
   - Comprobación propia: si falta algo, no se envía.
   - `setEstado('enviando')`.
   - `fetch('https://formspree.io/f/' + id, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ nombre, correo, mensaje, _gotcha }) })`.
   - Con `respuesta.ok`: `'enviado'` y vaciar los campos. Si no, o si hay error de red (`try / catch`): `'error'`.
4. JSX: 3 campos con `<label>` + el campo oculto `_gotcha` + el botón (desactivado mientras se envía) + la zona `aria-live` con el mensaje del estado (íconos `Check` / `AlertCircle` de lucide).
5. Si el estado es `'enviado'` y la persona vuelve a escribir, el estado vuelve a `'inactivo'`.

**Paso 3 — Sección** (`ContactSection.tsx`):
1. Grilla de 2 columnas desde `lg` (2.7); el formulario va primero en celular (`order-*`).
2. El botón de correo pasa a estilo secundario; el violeta sólido queda para "Enviar mensaje".
3. Actualizar el MAPA VISUAL.

**Verificación:**
- [ ] `npm run typecheck` sin errores.
- [ ] Enviar un mensaje de prueba **desde `npm run dev`** y confirmar que llega al correo.
- [ ] Probar los 4 estados: inactivo, enviando (se ve un instante), enviado (se vacía) y error (cambiando el id por uno falso: el texto no se pierde).
- [ ] Enviar vacío o con un correo mal escrito: el navegador lo frena.
- [ ] Recorrer el formulario solo con el teclado (Tab): se ve el foco y se puede enviar con Enter.
- [ ] Revisión visual en PC y celular.
- [ ] Después de publicar en Netlify: un último envío desde el sitio real.

---

## 5. Registro de cambios

| Fecha | Tarea | Qué se hizo | Commit |
|---|---|---|---|
| 2026-12-08 | — | Spec creado con el plan de la fase | *(pendiente)* |

---

## 6. Pendientes y notas para retomar

- **Antes de la 4.1:** confirmar la clasificación de la tabla 2.1 (sobre todo Clickbot) y responder el cuestionario del paso 0.
- **Antes de la 4.2:** tener el id de Formspree.
- **Se conecta con la Fase 5.1** (página por proyecto): `historia` y `descripcion` serán el contenido de esa página. Por eso conviene escribirlos con calma ahora.
- **Se conecta con "Ideas para después" del ROADMAP:** reordenar las secciones (Proyectos antes que Trayectoria) tiene más sentido cuando los proyectos ya cuentan su historia.
- Siguiendo la preferencia del dueño, la verificación es **visual + typecheck** (sin Lighthouse ni auditorías automáticas).
