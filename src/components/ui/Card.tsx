import React from 'react';
import { useCursorGlow } from '../../hooks/useCursorGlow';

/**
 * ============================================================================
 * ARCHIVO: src/components/ui/Card.tsx   (antes se llamaba GlassCard.tsx)
 * PROPÓSITO: La tarjeta base de todo el sitio. Define el fondo, el borde,
 *            la sombra y el efecto de luz que sigue al cursor.
 *
 * LA USAN:
 *   - ExperienceSection     → card de cada empleo ('destacada' si es el actual)
 *   - CertificationsSection → card del título ('destacada') y de cada curso ('base')
 *   - ProjectsSection       → proyecto estrella y cards de la grilla (sin brillo)
 *   - ContactSection        → la card grande de contacto ('acento')
 *
 * SE CONECTA CON:
 *   - hooks/useCursorGlow.ts   → calcula dónde está el cursor
 *   - index.css (.interactive-card) → dibuja la luz en esa posición
 *   Antes cada sección importaba el hook por su cuenta; ahora lo hace solo Card.
 *
 * CÓMO SE USA:
 *   <Card className="p-6">...</Card>                       → card normal con brillo
 *   <Card variante="destacada" className="p-8">...</Card>  → borde morado
 *   <Card conBrillo={false}>...</Card>                     → sin efecto de luz
 *
 * La card NO define relleno (padding) ni distribución (flex/grid): eso cambia
 * en cada sección, así que se pasa por "className".
 * ============================================================================
 */

interface CardProps {
  /** Contenido de la card */
  children: React.ReactNode;

  /**
   * Estilo de la card:
   *  - 'base'      → fondo oscuro y borde gris (se vuelve morado al pasar el mouse)
   *  - 'destacada' → borde morado fijo, para lo más importante (empleo actual, título)
   *  - 'acento'    → fondo morado oscuro y esquinas más redondeadas (card de Contacto)
   */
  variante?: 'base' | 'destacada' | 'acento';

  /** Activa el efecto de luz que sigue al cursor. true por defecto */
  conBrillo?: boolean;

  /**
   * Clases extra: relleno, márgenes, flex, etc.
   * OJO: no pases aquí colores de fondo/borde ni redondeo; para eso está "variante".
   */
  className?: string;
}

// Fondo, borde, sombra y redondeo de cada variante
const ESTILOS_VARIANTE = {
  base: 'rounded-2xl bg-[#121215]/90 border-zinc-800 hover:border-purple-500/40 shadow-xl',
  destacada: 'rounded-2xl bg-[#121215] border-purple-500/30 shadow-xl',
  acento: 'rounded-3xl bg-[#120a1f]/85 border-purple-500/20 shadow-2xl shadow-purple-950/40 backdrop-blur-2xl',
};

export const Card: React.FC<CardProps> = ({
  children,
  variante = 'base',
  conBrillo = true,
  className = '',
}) => {
  // Regla de los hooks: se llaman SIEMPRE, al inicio y nunca dentro de un "if".
  // Por eso se llama aunque conBrillo sea false; simplemente no se conecta abajo.
  const { handleMouseMove } = useCursorGlow();

  return (
    <div
      // Si conBrillo es false, no escuchamos el mouse (undefined = sin evento)
      onMouseMove={conBrillo ? handleMouseMove : undefined}
      className={`border transition-all duration-300 ${ESTILOS_VARIANTE[variante]} ${conBrillo ? 'interactive-card' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
