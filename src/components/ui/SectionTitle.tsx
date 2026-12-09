import React from 'react';
import { Aparecer } from './Aparecer';

/**
 * ============================================================================
 * ARCHIVO: src/components/ui/SectionTitle.tsx
 * PROPÓSITO: Título reutilizable de cada sección: subtítulo pequeño en violeta
 *            arriba + título grande con la segunda parte en violeta.
 *
 * LO USAN: ExperienceSection, ProjectsSection, CertificationsSection
 *
 * CÓMO SE USA:
 *   <SectionTitle numero="02" textoNormal="Proyectos" textoResaltado="Destacados" subtitulo="Portfolio" />
 *   → "02 ── PORTFOLIO" (pequeño) / "Proyectos Destacados" (con "Destacados" en violeta)
 *
 * ESTILO:
 *   - Fuente del título → font-titulo (Bricolage Grotesque, token --font-titulo en index.css)
 *   - Colores → tokens texto / acento-suave; el número en lima (uno de sus "detalles")
 *   - Números de sección: 01 Trayectoria · 02 Proyectos · 03 Certificaciones
 *     (Contacto no lleva número: se probó un "04" en su pastilla y no se veía bien)
 * ============================================================================
 */
interface SectionTitleProps {
  /** Número de la sección, con dos dígitos (ej: "01"). Opcional: sin él no se muestra */
  numero?: string;

  /** Primera parte del título, en color de texto normal (ej: "Proyectos") */
  textoNormal: string;

  /** Segunda parte del título, en violeta (ej: "Destacados") */
  textoResaltado: string;

  /** Línea pequeña en mayúsculas arriba del título (opcional) */
  subtitulo?: string;

  /** true = centra el bloque. false por defecto (alineado a la izquierda) */
  centrado?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  numero,
  textoNormal,
  textoResaltado,
  subtitulo,
  centrado = false
}) => {
  return (
    // <Aparecer> (Fase 3.1): el título sube y aparece al llegar con el scroll.
    // Como está AQUÍ, todos los títulos de sección quedan animados sin tocar las secciones.
    <Aparecer className={`mb-12 ${centrado ? 'text-center' : ''}`}>
      {/* Línea superior (estilo editorial): "01 ── SUBTÍTULO".
          Solo se dibuja si hay número o subtítulo.
          inline-flex + gap-3 = número, rayita y subtítulo en fila, con espacio entre ellos */}
      {(numero || subtitulo) && (
        <div className="inline-flex items-center gap-3 mb-3 font-mono text-xs uppercase tracking-widest font-semibold">
          {/* Número de sección en LIMA (un detalle pequeño: respeta la regla del <5%) */}
          {numero && <span className="text-lima">{numero}</span>}

          {/* Rayita separadora de 2rem (w-8). aria-hidden = los lectores de pantalla la ignoran */}
          {numero && subtitulo && <span className="w-8 h-px bg-texto-tenue/50" aria-hidden="true" />}

          {/* Subtítulo en violeta */}
          {subtitulo && <span className="text-acento-suave/90">{subtitulo}</span>}
        </div>
      )}
      {/* Título grande con la fuente de títulos (font-titulo).
          Primera parte en color texto, segunda parte en violeta
          (acento-suave porque es TEXTO sobre fondo OSCURO) */}
      <h2 className="font-titulo text-3xl md:text-4xl font-extrabold tracking-tight text-texto">
        {textoNormal}{' '}
        <span className="text-acento-suave">
          {textoResaltado}
        </span>
      </h2>
    </Aparecer>
  );
};
