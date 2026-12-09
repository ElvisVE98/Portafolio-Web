# 📂 specs/ — Especificaciones por fase

Esta carpeta es la **memoria técnica del proyecto**. Hay **un documento por cada fase** del [`ROADMAP.md`](../ROADMAP.md).
Sirve para retomar el portafolio después de semanas o meses (o para que otra persona, o Claude, lo retome) y entender:

- **Qué** se decidió y **por qué**.
- **Qué archivos** se tocaron y **cómo se conectan** entre sí.
- **En qué orden** se hizo cada cosa y **cómo se verificó**.
- **Qué quedó pendiente.**

## Índice

| Fase | Documento | Estado |
|---|---|---|
| 0 — Ordenar la casa | [fase-0-ordenar-la-casa.md](fase-0-ordenar-la-casa.md) | ✅ Terminada |
| 1 — Identidad visual propia | [fase-1-identidad-visual.md](fase-1-identidad-visual.md) | ✅ Terminada |
| 2 — Calidad profesional | [fase-2-calidad-profesional.md](fase-2-calidad-profesional.md) | ✅ Terminada |
| 3 — Movimiento | [fase-3-movimiento.md](fase-3-movimiento.md) | ✅ Terminada |
| 4 — Contenido que convence | [fase-4-contenido.md](fase-4-contenido.md) | 📝 Planificada (revisada 2026-12-09) |
| 5 — Página de detalle por proyecto | [fase-5-pagina-proyecto.md](fase-5-pagina-proyecto.md) | 📝 Borrador (formato del skill `spec`) |

## ¿Cómo se relaciona con los otros documentos?

| Documento | Responde a... | Nivel de detalle |
|---|---|---|
| `ROADMAP.md` | ¿Qué falta por hacer? | Lista corta con casillas `[ ]` |
| `specs/fase-N-*.md` | ¿Qué se hizo exactamente, dónde y por qué? | **Todo el detalle** |
| `ARQUITECTURA_FRONTEND_GUIA.md` | ¿Qué patrón aprendí y cómo se aplica en general? | Explicación teórica con ejemplos |
| `CLAUDE.md` | ¿Cómo está armado el proyecto hoy? | Foto actual de la arquitectura |

## Estructura de cada spec

Todos los specs siguen las mismas secciones, para encontrar todo rápido:

1. **Resumen**: objetivo de la fase en 2–3 líneas.
2. **Decisiones**: qué se eligió, qué alternativas había y por qué.
3. **Mapa de archivos**: cada archivo que se toca y con qué se comunica.
4. **Tareas**: por cada tarea, el qué, el cómo (paso a paso), los archivos y la verificación.
5. **Registro de cambios**: fecha, tarea y commit.
6. **Pendientes y notas para retomar.**

> **Formato:** las fases 0–4 usan la estructura de arriba. Desde la Fase 5 se usa la plantilla del skill `spec` (`.agents/skills/spec/template.md`): encabezado, alcance, modelo de datos, plan, criterios de aceptación, decisiones, riesgos y registro de cambios. La configuración de `/spec-impl` está en `.spec-config.yml`.

> **Regla:** al terminar cada tarea se actualiza su spec (estado + registro de cambios) **en el mismo commit** que el código.
