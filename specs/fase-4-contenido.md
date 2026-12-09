# Fase 4 — Contenido que convence

> **Estado:** implementado
> **Iniciada:** 2026-12-09 (rama `spec-fase-4-contenido`)
> **Terminada:** 2026-12-09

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
| `'cliente'` | **Proyecto para cliente** | Hecho para una empresa real, entregado pero todavía sin uso | `Badge` neutral |
| `'laboral'` | **Proyecto laboral · demo** | Hecho en tu trabajo, para una necesidad real de la empresa. El link es **tu versión demo** (el sistema real es interno) | `Badge` variante `acento` |
| `'academico'` | **Proyecto académico** | Hecho en la carrera (en equipo, con metodología) | `Badge` neutral |
| `'practica'` | **Proyecto de práctica** | Hecho por tu cuenta para aprender | `Badge` neutral |

**Clasificación confirmada (2026-12-09):**

| Proyecto | Tipo | Rol (`rol`) |
|---|---|---|
| V&L Group | `produccion` | Desarrollador full stack (proyecto completo) |
| InventaFlow | `laboral` | Desarrollador full stack (proyecto completo) |
| Resolva | `laboral` | Desarrollador full stack (proyecto completo) |
| EvenProd | `cliente` | Desarrollador full stack (proyecto completo) |
| Clickbot | `academico` | Backend y base de datos (equipo Scrum) |
| Tareo | `practica` | Desarrollador full stack (proyecto completo) |
| Mercado Local | `practica` | Desarrollador full stack (proyecto completo) |
| FinChile | `practica` | Desarrollador frontend (proyecto completo) |

> - Se agregó `'academico'`, que no estaba en el ROADMAP. Un proyecto de título en equipo con Scrum no es "práctica personal", y llamarlo así le quita mérito.
> - Se agregó `'cliente'` para EvenProd: es para una empresa real (no es práctica), pero todavía no está en uso, así que tampoco es "En producción". Así se dice tal cual es.
> - **"· demo" en los laborales:** InventaFlow y Resolva se hicieron para tu trabajo, pero el link lleva a tu copia demo. Decirlo en la etiqueta evita que alguien piense que está viendo el sistema real de la empresa.
> - FinChile es solo frontend (consume una API pública, no tiene backend propio), por eso el rol dice "frontend".

### 2.2 El mini caso de estudio: campo `casoEstudio` con 3 líneas

```ts
casoEstudio: {
  problema: string;   // 1 línea: qué necesidad o dolor existía
  solucion: string;   // 1 línea: qué construiste TÚ (y con qué decisión clave)
  resultado: string;  // 1 línea: qué cambió o qué se logró/aprendió
}
```

- **Los títulos de cada línea cambian según el tipo**, para no forzar un "resultado de negocio" donde no lo hay. El componente los elige con un diccionario (`TITULOS_CASO`), así los datos no repiten esos textos:

| Línea | Producción / cliente / laboral / académico | Práctica |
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
| ~~Botón GitHub~~ | ❌ **descartado** (decisión del dueño, 2026-12-09) | ❌ |

- **Sin botón de GitHub:** el campo `enlaceGithub` existía "reservado" para esto. Como no se va a usar, **se borra del tipo** (mismo criterio que la Fase 0: un campo que nadie usa es código muerto).

- `descripcion` **no se borra** de los datos. Se sigue usando en la card destacada y servirá para la página de detalle de la Fase 5.
- **Ojo con Clickbot:** hoy su `descripcion` termina con *"Mi rol: diseño de la arquitectura de base de datos…"*. Como el rol pasa al campo `rol` (y se muestra bajo el título), esa frase se quita de la descripción para no decirlo dos veces.
- **Cuando el filtro no está en "Todos"**, el proyecto estrella también aparece en la grilla como card normal: con este diseño mostrará su caso de estudio igual que los demás (no hay que hacer nada especial).
- **Diseño del caso en la card:** tres filas, cada una con su título en `font-mono text-[10px] uppercase text-acento-suave` y el texto en `text-xs sm:text-sm text-texto-suave`. Va separado de las etiquetas por el `border-t` que ya existe. Sin colores nuevos: solo tokens.

### 2.4 Escribir de más desde ya: campo opcional `historia`

```ts
historia?: string[];  // párrafos largos; NO se muestran todavía (los muestra la Fase 5)
```

La Fase 5 hará una página por proyecto (`specs/fase-5-pagina-proyecto.md`). Lo que no cabe en las 3 líneas (contexto, decisiones técnicas, dificultades, próximos pasos) se guarda aquí **cuando lo tengas claro**. Es **opcional**: si un proyecto no tiene `historia`, su página muestra la `descripcion` y listo. No hace falta escribirla en esta fase.

### 2.5 Formulario de contacto: **Formspree**

| Alternativa | Por qué no / por qué sí |
|---|---|
| Backend propio | Habría que programar y mantener un servidor solo para recibir correos. ❌ |
| EmailJS (el que usa V&L Group) | Funciona, pero la clave queda en el código del navegador y el plan gratis es justo. |
| Netlify Forms | Ya estás en Netlify, pero **solo funciona en el sitio publicado**: no se puede probar con `npm run dev`, y en React exige un formulario "fantasma" en `index.html`. |
| **Formspree** ✅ | Le envías los datos con `fetch` y te llegan al correo. **Funciona desde `npm run dev`**, el plan gratis (50 mensajes/mes) sobra para un portafolio y trae filtro de spam. |

- ✅ **Hecho por el dueño (2026-12-09):** cuenta creada y formulario **"portafolioweb"**. Endpoint: `https://formspree.io/f/xyejkwoz` → **id `xyejkwoz`**. El id no es secreto: siempre queda visible en el navegador.
- El id va en `src/data/personal.data.ts` como `idFormularioContacto: 'xyejkwoz'` (contenido, no componente; regla del proyecto).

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
- **Anti-spam sin molestar a la persona:** un campo oculto `_gotcha` (*honeypot*, "tarro de miel"). Una persona no lo ve ni lo llena; los bots llenan todo, y Formspree descarta esos envíos. Para que de verdad nadie lo vea ni llegue a él con Tab: `className="hidden"`, `tabIndex={-1}`, `autoComplete="off"` y `aria-hidden="true"`.
- **Nombres de los datos que se envían a Formspree:** el correo de la persona se envía con la clave **`email`** (no `correo`). Formspree reconoce `email` y lo pone como "responder a" del aviso que te llega: así contestas con un clic. Los otros dos pueden ir en español (`nombre`, `mensaje`): Formspree los muestra tal cual. En el código, el estado de React se sigue llamando `correo`; solo cambia la clave del `JSON.stringify` (`{ nombre, email: correo, mensaje, _gotcha }`).
- **Accesibilidad:** cada campo con su `<label>` visible (no solo *placeholder*) unido por `htmlFor` / `id`, y `autoComplete` (`"name"`, `"email"`) para que el navegador ofrezca autocompletar. El mensaje de estado va dentro de una zona `aria-live="polite"` que **existe siempre** en la página (vacía en `inactivo`): si la zona se crea recién al cambiar el estado, el lector de pantalla no la anuncia.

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
- **Alineación:** hoy todo el contenedor de Contacto tiene `text-center`. La grilla de 2 columnas (y sobre todo el formulario) lleva `text-left`, porque las etiquetas y los campos centrados se leen mal. La pastilla, el título y el texto de arriba siguen centrados.
- El formulario va **dentro** del `<Aparecer>` de la card que ya existe: no necesita una animación propia.

### 2.8 Borradores del caso de estudio (para revisar)

Escritos por Claude a partir de la `descripcion` actual de cada proyecto (2026-12-09). **No inventan cifras.**
- Las líneas con ⚠️ **suponen algo** que la descripción no dice (el problema de origen o el efecto real). Revisa esas líneas antes de pasarlas a los datos.
- Si una línea ⚠️ no es cierta, se cambia o se deja más general.
- ✅ **Decisión del dueño (2026-12-09):** los borradores se usan **tal cual** como texto inicial (también las líneas ⚠️). El dueño los corregirá en `proyectos.data.ts` cuando tenga los datos reales; cambiarlos no toca el código.

| Proyecto | Problema / Desafío | Solución / Cómo lo resolví | Resultado / Qué aprendí |
|---|---|---|---|
| **Clickbot** (académico) | ⚠️ Los comercios pequeños llevaban ventas e inventario por separado y sin datos para decidir. | Diseñé la base de datos relacional y el backend en Django, e integré las APIs de IA. | Plataforma SaaS con BI y asistente con IA, entregada en equipo con Scrum. |
| **V&L Group** (producción) | ⚠️ La empresa necesitaba presencia web y una forma segura de entregar documentos a sus clientes. | Sitio en React con formulario conectado a su correo y un portal privado con login y descargas. | ⚠️ En uso en vylgroupspa.cl: sus clientes descargan sus documentos desde el portal. |
| **InventaFlow** (laboral) | Los equipos, celulares y licencias asignados a cada colaborador se controlaban en planillas Excel. | Plataforma con historial de asignaciones, panel de administración y dashboard de costos por sucursal. | ⚠️ Reemplazó las planillas: cada activo y su responsable quedan en un solo lugar. |
| **Resolva** (laboral) | ⚠️ Las solicitudes de soporte no tenían un registro ordenado ni un seguimiento de su estado. | Mesa de ayuda con 3 roles, historial de cada cambio de estado y adjuntos con enlaces seguros. | ⚠️ Cada ticket queda registrado con su responsable y su historial completo. |
| **EvenProd** (cliente) | ⚠️ Una productora de eventos necesitaba mostrar su trabajo y recibir pedidos de cotización. | Landing en React con galería tipo bento, visor de imágenes y formulario de cotización validado. | Sitio terminado y entregado; la empresa aún no lo pone en uso. |
| **Tareo** (práctica) | Construir una app full stack completa, desde la base de datos hasta el despliegue. | API en Express con Prisma y PostgreSQL, login con JWT y frontend en React con TypeScript. | Autenticación con JWT, validación con Zod, Docker y desplegar backend y frontend por separado. |
| **Mercado Local** (práctica) | Crear una tienda online completa: catálogo, carrito, cuentas de usuario y pedidos. | Carrito global con Context API, API en Express con PostgreSQL y login con JWT. | Manejar estado compartido en React y animar una página con GSAP. |
| **FinChile** (práctica) | Consumir una API pública en tiempo real y mostrar los datos de forma clara. | Conversor de divisas en TypeScript con datos de Mindicador.cl y gráficos de 30 días con Chart.js. | Consumir APIs REST, tipar sus respuestas con TypeScript y desplegar con CI/CD en Netlify. |

---

## 3. Mapa de archivos (planificado)

```
src/
  types/
    proyectos.types.ts           ← + TipoProyecto, CasoEstudio, campos tipoProyecto / casoEstudio / historia; − enlaceGithub (4.1)
    personal.types.ts            ← + idFormularioContacto (4.2)
  data/
    proyectos.data.ts            ← tipoProyecto + rol + casoEstudio en los 8 proyectos (4.1)
    personal.data.ts             ← + idFormularioContacto (4.2)
  components/
    ui/
      FormularioContacto.tsx     ← NUEVO: campos + estados + envío con fetch (4.2)
    sections/
      ProjectsSection.tsx        ← etiqueta de tipo, rol y caso de estudio (4.1)
      ContactSection.tsx         ← layout de 2 columnas + <FormularioContacto /> (4.2)
```

**Cómo se conectan:**
- El flujo de siempre (`ARQUITECTURA_FRONTEND_GUIA.md`): **types → data → sections**. La 4.1 es sobre todo **contenido** en `data/`; el componente solo aprende a mostrar los campos nuevos.
- `TITULOS_CASO` y `ETIQUETAS_TIPO` (los textos "Problema / Desafío...", "En producción...") viven en `ProjectsSection.tsx`, como el diccionario `ICONOS_DATOS_RAPIDOS` del Hero: son textos de la interfaz, no contenido.
- `FormularioContacto` va en `ui/` (no en `sections/`) porque es una pieza con lógica propia que la sección solo coloca, igual que `CintaTecnologias`. Lee el id de `DATOS_PERSONALES`.

---

## 4. Tareas

### ✅ 4.1 Proyectos como mini casos de estudio ⭐⭐

**Paso 0 — Reunir la información.** ✅ Tipos y roles confirmados (tabla 2.1). Repositorios: no se muestran (2.3). Borradores (2.8) aceptados como texto inicial; el dueño los ajusta después en `data/`.

**Paso 1 — Tipos** (`proyectos.types.ts`):
1. Agregar `export type TipoProyecto = 'produccion' | 'cliente' | 'laboral' | 'academico' | 'practica';`
2. Agregar `export interface CasoEstudio { problema; solucion; resultado }`, con un comentario JSDoc por campo que explique el largo máximo y la regla de honestidad.
3. En `Proyecto`: `tipoProyecto: TipoProyecto` (**obligatorio**, así TypeScript avisa si a un proyecto le falta), `casoEstudio: CasoEstudio` (**obligatorio**) e `historia?: string[]` (opcional; la usa la Fase 5).
4. Actualizar el comentario de `rol` (deja de decir "aún no se muestra") y **borrar** `enlaceGithub`.

**Paso 2 — Datos** (`proyectos.data.ts`):
1. Completar `tipoProyecto`, `rol` y `casoEstudio` en los **8** proyectos con las tablas 2.1 y 2.8, copiando los borradores tal cual (decisión 2.8).
2. Quitar "Mi rol: …" de la `descripcion` de Clickbot (2.3).
3. `npm run typecheck`: si a algún proyecto le falta `tipoProyecto` o `casoEstudio`, TypeScript lo marca.

**Paso 3 — Interfaz** (`ProjectsSection.tsx`):
1. Diccionarios `ETIQUETAS_TIPO` (texto de cada tipo) y `TITULOS_CASO` (títulos de las 3 líneas según el tipo), tipados con `Record<TipoProyecto, ...>`, para que TypeScript avise si falta un tipo.
2. **Card de la grilla:** etiqueta de tipo con `Badge` (fila de la categoría) → título → rol → caso de estudio (3 filas) en lugar de `descripcion` → etiquetas.
3. **Card destacada:** etiqueta de tipo junto a "PROYECTO ESTRELLA", rol bajo el título y caso de estudio en 3 columnas (`md:grid-cols-3`) entre la descripción y las columnas técnicas.
4. Comentarios estilo del proyecto: actualizar el MAPA VISUAL del archivo.

**Archivos tocados:** `types/proyectos.types.ts`, `data/proyectos.data.ts`, `sections/ProjectsSection.tsx`, `ui/Badge.tsx` (solo su comentario "LO USAN").

**Verificación:**
- [x] `npm run typecheck` sin errores (y `npm run build` también).
- [x] Los 8 proyectos tienen `tipoProyecto`, `rol` y `casoEstudio`.
- [x] Revisión visual en PC y celular: las cards de una fila siguen con la misma altura, el texto no se corta y la etiqueta de tipo se lee (dueño, 2026-12-09).
- [x] El filtro por categoría sigue funcionando y las animaciones de la Fase 3 siguen bien.
- [x] Prueba de los 10 segundos: mirar una card 10 s y poder decir "qué es y qué hizo él".

### ✅ 4.2 Formulario de contacto real ⭐⭐

**Paso 0 — Formspree:** ✅ hecho (id `xyejkwoz`, ver 2.5).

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
   - `fetch('https://formspree.io/f/' + id, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ nombre, email: correo, mensaje, _gotcha }) })` (clave `email`: ver 2.6).
   - Con `respuesta.ok`: `'enviado'` y vaciar los campos. Si no, o si hay error de red (`try / catch`): `'error'`.
4. JSX: 3 campos con `<label>` + el campo oculto `_gotcha` + el botón (desactivado mientras se envía) + la zona `aria-live` con el mensaje del estado (íconos `Check` / `AlertCircle` de lucide).
5. Si el estado es `'enviado'` y la persona vuelve a escribir, el estado vuelve a `'inactivo'`.

**Paso 3 — Sección** (`ContactSection.tsx`):
1. Grilla de 2 columnas desde `lg` (2.7); el formulario va primero en celular (`order-*`).
2. El botón de correo pasa a estilo secundario; el violeta sólido queda para "Enviar mensaje".
3. Actualizar el MAPA VISUAL.

**Archivos tocados:** `types/personal.types.ts`, `data/personal.data.ts`, `ui/FormularioContacto.tsx` (nuevo), `sections/ContactSection.tsx`.

**Verificación:**
- [x] `npm run typecheck` sin errores (y `npm run build` también).
- [x] Enviar un mensaje de prueba **desde `npm run dev`** y confirmar que llega al correo (dueño, 2026-12-09).
- [x] Probar los 4 estados: inactivo, enviando (se ve un instante), enviado (se vacía) y error (cambiando el id por uno falso: el texto no se pierde).
- [x] Enviar vacío o con un correo mal escrito: el navegador lo frena.
- [x] Recorrer el formulario solo con el teclado (Tab): se ve el foco y se puede enviar con Enter.
- [x] Revisión visual en PC y celular (incluido el ajuste del panel de vidrio).
- [ ] Después de publicar en Netlify: un último envío desde el sitio real.

---

## 5. Registro de cambios

| Fecha | Tarea | Qué se hizo | Commit |
|---|---|---|---|
| 2026-12-08 | — | Spec creado con el plan de la fase | `8aa2563` |
| 2026-12-09 | — | Revisión antes de iniciar: carpeta `spec/` → `specs/` (referencias actualizadas en docs y comentarios); Clickbot sin "Mi rol" duplicado; proyecto estrella en la grilla al filtrar; Formspree con clave `email` (responder con un clic); honeypot, `autoComplete` y zona `aria-live` siempre presente; `text-left` en el formulario. ROADMAP 4.1 alineado con el spec (`casoEstudio`, tipo `academico`) | *(pendiente)* |
| 2026-12-09 | — | Respuestas del dueño: tipos confirmados (+ `cliente` para EvenProd, "· demo" en los laborales), roles, botón GitHub descartado (`enlaceGithub` se borra), `historia` opcional, id de Formspree `xyejkwoz`, borradores del caso de estudio (2.8) | *(pendiente)* |
| 2026-12-09 | 4.1 | Tipos `TipoProyecto` y `CasoEstudio` (+ `historia?`, − `enlaceGithub`); los 8 proyectos con tipo, rol y caso de estudio (borradores 2.8 tal cual); Clickbot sin "Mi rol" en la descripción; `ProjectsSection` con `ETIQUETAS_TIPO`, `TITULOS_CASO` y el componente local `EtiquetaTipo`, caso de estudio como `<dl>` (3 filas en la grilla, 3 columnas en la estrella). Revisión visual aprobada por el dueño | *(pendiente)* |
| 2026-12-09 | 4.2 | `idFormularioContacto` en tipo y datos; nuevo `ui/FormularioContacto.tsx` (campos controlados, `EstadoEnvio`, `fetch` a Formspree con clave `email`, honeypot `_gotcha`, zona `aria-live` fija); `ContactSection` en grilla 5/7 desde `lg` (formulario primero en celular, `text-left`) y botón de correo pasa a secundario. Sin el texto opcional "Respondo en menos de 48 h" | *(pendiente)* |
| 2026-12-09 | 4.2 | Ajuste visual pedido por el dueño: el formulario va en un panel de vidrio y los campos son semitransparentes (`bg-superficie-alta/60`, se vuelven sólidos al escribir; borde violeta suave al pasar el mouse). El primer vidrio (oscuro, copiado de la Navbar) no se notaba porque detrás no había nada que desenfocar → vidrio con tinte claro (`from-texto/8 to-texto/2`), `backdrop-blur-xl`, borde `acento/30` y 2 manchas violetas decorativas detrás (`aria-hidden`, en `ContactSection`). Además: Nombre y Correo lado a lado desde `sm`, botón a todo el ancho y etiquetas en mono/mayúsculas | *(pendiente)* |
| 2026-12-09 | — | Fase cerrada: 4.1 y 4.2 verificadas por el dueño; estado del spec → implementado | *(pendiente)* |
| 2026-12-09 | 4.1 | Roles acortados (decisión del dueño): se quita "(proyecto completo)" por ser muy largo en la card; Clickbot mantiene "(equipo Scrum)" | *(pendiente)* |

---

## 6. Pendientes y notas para retomar

- **4.1 terminada.** Pendiente para después (no bloquea): el dueño reemplazará los textos ⚠️ de los casos de estudio por los datos reales, directo en `proyectos.data.ts`.
- **4.2 terminada.** Queda solo un envío de prueba desde el sitio publicado en Netlify, después del merge. El texto opcional "Respondo en menos de 48 h" no se puso: agregarlo solo si es verdad (columna izquierda de `ContactSection`).
- **Se conecta con la Fase 5** (`specs/fase-5-pagina-proyecto.md`, página por proyecto): `descripcion`, `casoEstudio` y la `historia` opcional son el contenido de esa página.
- **Se conecta con "Ideas para después" del ROADMAP:** reordenar las secciones (Proyectos antes que Trayectoria) tiene más sentido cuando los proyectos ya cuentan su historia.
- Siguiendo la preferencia del dueño, la verificación es **visual + typecheck** (sin Lighthouse ni auditorías automáticas).
