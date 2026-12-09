import React from 'react';
import { m, useReducedMotion } from 'motion/react';

/**
 * ============================================================================
 * ARCHIVO: src/components/ui/Aparecer.tsx   (Fase 3.1)
 * PROPÓSITO: Envoltorio que hace APARECER su contenido con una animación suave:
 *            empieza invisible y 24px más abajo, y sube hasta su lugar.
 *
 * MAPA VISUAL: no dibuja nada propio. Es una "caja invisible" (un <div>)
 * alrededor de lo que se quiere animar: un título, una card, un botón...
 *
 * CÓMO SE USA:
 *   <Aparecer>...</Aparecer>                 → aparece al LLEGAR con el scroll (una sola vez)
 *   <Aparecer retraso={0.1}>...</Aparecer>   → igual, pero espera 0,1 s (efecto cascada)
 *   <Aparecer alCargar>...</Aparecer>        → aparece apenas CARGA la página (lo usa el Hero)
 *
 * ¿DÓNDE SE EDITA LA ANIMACIÓN?
 *   Aquí mismo, en ESTADO_INICIAL / ESTADO_FINAL / TRANSICION. Como todas las
 *   secciones usan este componente, un cambio aquí cambia TODO el sitio.
 *
 * LO USAN: SectionTitle (todos los títulos), HeroSection, ExperienceSection,
 *          ProjectsSection, CertificationsSection, ContactSection.
 * DEPENDE DE: la librería "motion". Se configura una sola vez en App.tsx
 *             (LazyMotion + MotionConfig), por eso aquí se usa "m" y no "motion".
 * ============================================================================
 */

interface AparecerProps {
  /** Lo que se va a animar */
  children: React.ReactNode;
  /** Segundos de espera antes de empezar (para que varias cosas entren en cascada). Por defecto 0 */
  retraso?: number;
  /** true = anima al cargar la página (sin esperar el scroll). Solo para lo que se ve de entrada: el Hero */
  alCargar?: boolean;
  /** Clases del envoltorio. Útil para layout: p. ej. "h-full" dentro de una grilla */
  className?: string;
}

// Cómo EMPIEZA: invisible (opacity 0) y 24px más abajo (translateY(24px)).
// ¿Por qué "transform: 'translateY(...)'" y no el atajo "y: 24" de Motion?
//   Con el atajo "y", Motion calcula la posición con JavaScript en CADA cuadro, y con
//   muchas animaciones a la vez el celular se "traba" (Lighthouse lo midió: +400 ms
//   de bloqueo). Con "transform" + "opacity" escritos así, Motion se los entrega al
//   NAVEGADOR, que los anima solo en la tarjeta gráfica (misma idea que el will-change
//   de la Fase 2.4) y el JavaScript queda libre.
const ESTADO_INICIAL = { opacity: 0, transform: 'translateY(24px)' };

// Versión para "reducir movimiento": solo aparece (cambia la opacidad), sin desplazarse
const ESTADO_INICIAL_SIN_MOVIMIENTO = { opacity: 0, transform: 'translateY(0px)' };

// Cómo TERMINA: visible y en su lugar
const ESTADO_FINAL = { opacity: 1, transform: 'translateY(0px)' };

// Cuánto dura y con qué "curva": easeOut = empieza rápido y frena suave (se siente natural)
const TRANSICION = { duration: 0.5, ease: 'easeOut' } as const;

export const Aparecer: React.FC<AparecerProps> = ({
  children,
  retraso = 0,
  alCargar = false,
  className = '',
}) => {
  // useReducedMotion (hook de Motion) = true si la persona activó "reducir movimiento"
  // en su sistema. En ese caso el bloque no se desplaza: solo aparece.
  // (MotionConfig de App.tsx hace lo mismo con "y", pero no con "transform" escrito como texto)
  const reducirMovimiento = useReducedMotion();

  return (
    // m.div = un <div> normal que Motion sabe animar.
    // - initial: cómo empieza
    // - animate (alCargar): anima apenas se monta el componente
    // - whileInView (scroll): anima cuando entra a la pantalla.
    //     viewport.once = solo la primera vez (no se repite al subir y bajar)
    //     viewport.amount = 0.2 → cuando se ve el 20% del bloque
    <m.div
      className={className}
      initial={reducirMovimiento ? ESTADO_INICIAL_SIN_MOVIMIENTO : ESTADO_INICIAL}
      {...(alCargar
        ? { animate: ESTADO_FINAL }
        : { whileInView: ESTADO_FINAL, viewport: { once: true, amount: 0.2 } })}
      transition={{ ...TRANSICION, delay: retraso }}
    >
      {children}
    </m.div>
  );
};
