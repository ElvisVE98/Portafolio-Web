import React from 'react';

/**
 * ============================================================================
 * ARCHIVO: src/components/ui/SectionTitle.tsx
 * PROPÓSITO: Título reutilizable de cada sección: subtítulo pequeño en morado
 *            arriba + título grande con la segunda parte en morado.
 *
 * LO USAN: ExperienceSection, ProjectsSection, CertificationsSection
 *
 * CÓMO SE USA:
 *   <SectionTitle regularText="Proyectos" highlightText="Destacados" subtitle="Portfolio" />
 *   → "PORTFOLIO" (pequeño) / "Proyectos Destacados" (con "Destacados" en morado)
 * ============================================================================
 */
interface SectionTitleProps {
  regularText: string;
  highlightText: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  regularText,
  highlightText,
  subtitle,
  centered = false
}) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      {subtitle && (
        <span className="font-mono text-xs uppercase tracking-widest text-purple-400/90 font-semibold mb-2 block">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
        {regularText}{' '}
        <span className="text-purple-400">
          {highlightText}
        </span>
      </h2>
    </div>
  );
};
