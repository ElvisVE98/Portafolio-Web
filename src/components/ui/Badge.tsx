import React from 'react';

/**
 * ============================================================================
 * ARCHIVO: src/components/ui/Badge.tsx
 * PROPÓSITO: Etiqueta pequeña reutilizable ("pastilla") para habilidades,
 *            tecnologías, fechas e insignias.
 *
 * LO USAN:
 *   - ExperienceSection     → fecha de cada empleo (tamaño lg, con ícono)
 *   - ProjectsSection       → insignia del proyecto estrella (acento), etiquetas #tag (lg),
 *                             etiqueta de tipo de proyecto (sm / md; ver ETIQUETAS_TIPO)
 *                             y etiquetas al pie de cada proyecto (sm)
 *   - CertificationsSection → institución del título (acento), habilidades (md / sm)
 *                             y fecha de cada curso (sm)
 *
 * CÓMO SE USA:
 *   <Badge>React</Badge>                               → neutral, tamaño md
 *   <Badge variante="acento" tamano="lg">Nuevo</Badge> → morado, más grande
 *   <Badge className="uppercase">Duoc</Badge>          → clases extra (sin cambiar colores)
 *
 * Si cambias el diseño de las etiquetas aquí, cambia en TODO el sitio.
 * ============================================================================
 */

interface BadgeProps {
  /** Lo que va dentro de la etiqueta: texto, ícono + texto, etc. */
  children: React.ReactNode;

  /** Estilo de color. 'neutral' (gris) por defecto */
  variante?: 'neutral' | 'acento';

  /** Tamaño. 'md' por defecto */
  tamano?: 'sm' | 'md' | 'lg';

  /**
   * Clases extra de Tailwind (ej: 'uppercase', 'w-fit').
   * OJO: no pases aquí colores de fondo/texto/borde; para eso está "variante".
   * Si dos clases de color chocan, Tailwind no garantiza cuál gana.
   */
  className?: string;
}

// Colores de cada variante (fondo, texto y borde), con tokens del @theme (src/index.css)
const ESTILOS_VARIANTE = {
  // Etiqueta discreta: cajita un poco más clara que la card, texto apagado
  neutral: 'bg-superficie-alta text-texto-tenue border-borde',
  // Etiqueta violeta: fondo y borde con "acento" (relleno), pero el TEXTO con
  // "acento-suave", porque el acento normal sobre fondo oscuro se lee mal (3.8 : 1)
  acento: 'bg-acento/10 text-acento-suave border-acento/30',
};

// Tamaño de letra, relleno interno y redondeo de cada tamaño
const ESTILOS_TAMANO = {
  sm: 'text-[11px] px-2 py-0.5 rounded',
  md: 'text-xs px-2.5 py-0.5 rounded',
  lg: 'text-xs px-3 py-1 rounded-lg',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variante = 'neutral', // Valor por defecto si no se pasa la prop
  tamano = 'md',
  className = '',
}) => {
  return (
    // inline-flex + gap: permite poner un ícono al lado del texto
    <span
      className={`inline-flex items-center gap-1.5 font-mono border ${ESTILOS_VARIANTE[variante]} ${ESTILOS_TAMANO[tamano]} ${className}`}
    >
      {children}
    </span>
  );
};
