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

// Fondo, borde, sombra y redondeo de cada variante.
// Los colores salen de los tokens del @theme (src/index.css):
//   bg-superficie → fondo de card · border-borde → contorno · acento → violeta de marca
//   El "/90", "/40"... del final es la opacidad (90%, 40%...).
const ESTILOS_VARIANTE = {
  // Card normal: borde gris que se vuelve violeta al pasar el mouse
  base: 'rounded-2xl bg-superficie/90 border-borde hover:border-acento/40 shadow-xl',
  // Card importante (proyecto estrella, título): borde violeta siempre visible
  destacada: 'rounded-2xl bg-superficie border-acento/30 shadow-xl',
  // Card protagonista (Contacto): más redondeada, sombra violeta suave y vidrio esmerilado
  acento: 'rounded-3xl bg-superficie/85 border-acento/20 shadow-2xl shadow-acento/10 backdrop-blur-2xl',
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
