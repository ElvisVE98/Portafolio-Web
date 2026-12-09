# Fase 0 — Ordenar la casa

> **Estado:** ✅ Terminada (documentada después de hecha, a partir del `ROADMAP.md` y del historial de git).
> **Commits principales:** `543c389` y `8e05a32` ("Modificacion de codigo obsoleto").

---

## 1. Resumen

Dejar el código limpio y sin repeticiones **antes** de cambiar el diseño. La idea: cuando en la Fase 1 se cambien los colores, que haya que tocar pocos lugares. Para eso se crearon componentes reutilizables (`Card`, `Badge`, `CintaTecnologias`), se sacaron los textos de los componentes hacia `data/` y se borró el código muerto.

---

## 2. Decisiones

| Decisión | Por qué |
|---|---|
| Todo el contenido vive en `src/data/`, nunca dentro de los componentes | Para cambiar un texto basta con editar un archivo de datos, sin tocar el JSX. |
| Una sola card base (`Card`) con variantes en vez de varias cards copiadas | Un cambio de estilo se hace en un solo lugar. |
| El hook `useCursorGlow` vive **dentro** de `Card` | Las secciones no necesitan saber cómo funciona el brillo; solo usan `<Card>`. |
| Props y nombres en español | Es la convención del proyecto y ayuda a entender el código. |
| Variantes definidas en un objeto (`ESTILOS_VARIANTE`) | Se agrega una variante nueva sumando una línea, sin `if` anidados. |

---

## 3. Mapa de archivos (cómo quedó)

```
src/types/*.types.ts      → solo interfaces (la "forma" de los datos)
        ↓ las importan
src/data/*.data.ts        → el contenido real, tipado
        ↓ lo importan
src/components/sections/  → renderizan con .map(); usan las piezas de ui/
        ↓ usan
src/components/ui/        → Card, Badge, CintaTecnologias, SectionTitle, SocialIcons
        ↓ usa
src/hooks/useCursorGlow   → solo lo usa Card
src/index.css             → tokens @theme, cinta, scrollbar, efecto .interactive-card
```

---

## 4. Tareas

### 0.1 Actualizar la documentación ⭐
- **Archivos:** `CLAUDE.md`, `README.md`, `ARQUITECTURA_FRONTEND_GUIA.md`, `ROADMAP.md`.

### 0.2 Textos del Hero a `data/` y tipado de los datos personales ⭐
- **Qué:** la biografía, las 3 mini-cards y el cargo salieron de `HeroSection` y pasaron a `personal.data.ts`.
- **Cómo:**
  - Se creó `types/personal.types.ts` con `DatosPersonales`, `FragmentoTexto` y `DatoRapido`.
  - La biografía es una lista de `FragmentoTexto`; los fragmentos con `resaltado: true` se muestran en negrita.
  - Las mini-cards se dibujan con `.map()`; cada una guarda una *clave* de ícono que `HeroSection` traduce con el diccionario `ICONOS_DATOS_RAPIDOS` (`Record<clave, ícono de lucide>`).
  - Se borraron `descripcion`, `gruposHabilidades` y dos interfaces que nadie usaba.
- **Archivos:** `sections/HeroSection.tsx`, `data/personal.data.ts`, `types/personal.types.ts` (nuevo).

### 0.3 Componente `Badge` ⭐⭐
- **Qué:** reemplaza 7 tipos de etiquetas copiadas (habilidades, fechas, institución, insignia, etiquetas de proyectos).
- **API:** `variante` (`'neutral' | 'acento'`), `tamano` (`'sm' | 'md' | 'lg'`), `className`, `children`.
- **Archivos:** `ui/Badge.tsx`, `sections/ExperienceSection.tsx`, `sections/CertificationsSection.tsx`, `sections/ProjectsSection.tsx`.

### 0.4 Componente `CintaTecnologias` ⭐⭐
- **Qué:** el bloque de la cinta, que estaba copiado 3 veces, ahora es un componente.
- **API:** `tecnologias` (lista), `direccion` (`'izquierda' | 'derecha'`).
- **Ojo:** repite cada lista **4 veces** porque los keyframes de `index.css` desplazan `-25%`. Si cambia uno, hay que cambiar el otro.
- **Archivos:** `ui/CintaTecnologias.tsx` (nuevo), `sections/TechMarqueeSection.tsx`.

### 0.5 `GlassCard` → `Card` ⭐⭐⭐
- **Qué:** renombrada con `git mv` (conserva el historial). Trae adentro `useCursorGlow` y la clase `.interactive-card`.
- **API:** `variante` (`'base' | 'destacada' | 'acento'`), `conBrillo` (`true` por defecto), `className` (solo relleno, márgenes y layout; **no** colores ni redondeo).
- **Quién la usa:** Experiencia, Certificaciones, Proyectos (con `conBrillo={false}` para no teñir las capturas) y Contacto.
- **Archivos:** `ui/Card.tsx`, las 4 secciones.

### 0.6 Limpieza general ⭐
- `index.css`: se borraron `.glass-panel` y `.bg-dot-pattern`; los tokens de `@theme` tomaron los valores reales; se agregaron un índice y comentarios.
- Se borraron campos sin uso: `colorResaltado` (tecnologías), `colorInstitucion` y `esEnlaceExterno` (certificaciones).
- `bg-gradient-to-*` → `bg-linear-to-*` (nombre de Tailwind v4).
- `package.json`: herramientas movidas a `devDependencies`; nuevo comando `npm run typecheck`.
- `index.html` / `App.tsx`: se quitaron restos de temas viejos; la selección de texto pasó a ser morada; el favicon declara `image/png`.
- Encabezados "LO USA / LO MUESTRA" en todos los archivos de `types/`, `data/`, `ui/` y `hooks/`.

---

## 5. Registro de cambios

| Fecha | Tarea | Commit |
|---|---|---|
| antes del 2026-12-08 | 0.1 – 0.6 | `543c389`, `8e05a32` |

---

## 6. Pendientes que dejó esta fase

- [x] `claseColor: 'text-amber-400'` en `data/proyectos.data.ts` → resuelto en la Fase 1.2, paso 8 (`text-lima`).
- [x] `og:image` de `index.html` apuntaba a una imagen inexistente → resuelto en la Fase 2.2 (`/og-image.jpg`).
- [x] `SectionTitle` con props en inglés → resuelto en la Fase 1.3 (`textoNormal`, `textoResaltado`, `subtitulo`, `centrado`).
