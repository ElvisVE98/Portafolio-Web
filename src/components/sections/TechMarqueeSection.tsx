import React from 'react';
import { Cpu } from 'lucide-react';
import { TECNOLOGIAS_FILA_1, TECNOLOGIAS_FILA_2, TECNOLOGIAS_FILA_3 } from '../../data/tecnologias.data';
import { CintaTecnologias } from '../ui/CintaTecnologias';

/**
 * ============================================================================
 * ARCHIVO: src/components/sections/TechMarqueeSection.tsx
 * PROPÓSITO: Carrusel continuo de tecnologías y herramientas dominadas.
 *
 * MAPA VISUAL (de arriba hacia abajo en pantalla):
 *   1. Encabezado: ícono de chip + "Stack Tecnológico & Herramientas"
 *      y a la derecha "// En constante evolución" (solo en pantallas sm o más)
 *   2. Tres cintas animadas en zigzag (← → ←), cada una con "pastillas"
 *      de ícono + nombre. Se pausan al pasar el mouse.
 *
 * ¿DÓNDE SE EDITA?
 *   - Qué tecnologías aparecen → src/data/tecnologias.data.ts (FILA_1, 2 y 3)
 *   - Íconos → public/img/icons/*.svg
 *   - Cómo se ve cada pastilla → src/components/ui/CintaTecnologias.tsx
 *   - Velocidad, dirección y pausa → src/index.css (sección "Infinite Marquee")
 *
 * ARCHIVOS CONECTADOS: data/tecnologias.data.ts, ui/CintaTecnologias.tsx, index.css
 * ============================================================================
 */
export const TechMarqueeSection: React.FC = () => {
  return (
    // id="tech-stack" es el ancla del indicador "Explorar" del Hero
    // bg-superficie/50 = franja apenas más clara que el fondo, para separar la cinta del Hero y de Trayectoria
    <section id="tech-stack" className="py-14 bg-superficie/50 border-y border-borde relative overflow-hidden">

      {/* Encabezado de la sección (no usa SectionTitle; es más pequeño y discreto) */}
      <div className="max-w-6xl mx-auto px-4 mb-8 flex items-center justify-between">
        {/* Lado izquierdo: ícono de chip + título */}
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-superficie-alta border border-borde text-acento-suave">
            <Cpu className="w-4 h-4" />
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-texto-suave font-bold">
            Stack Tecnológico & Herramientas
          </span>
        </div>
        {/* Lado derecho: texto decorativo. OJO: aquí "//" NO es un comentario,
            es texto que se ve en pantalla (dentro de JSX los comentarios van con llaves) */}
        <span className="text-[11px] font-mono text-texto-tenue hidden sm:inline-block">
          // En constante evolución
        </span>
      </div>

      {/* Contenedor con máscara de desvanecimiento lateral (los bordes se difuminan).
          marquee-container y marquee-mask son clases propias de index.css */}
      <div className="marquee-container marquee-mask space-y-3.5 overflow-hidden">
        {/* Las 3 cintas en zigzag. Toda la lógica (repetir la lista, dibujar
            cada pastilla, animar) vive en el componente CintaTecnologias.
            Para agregar una 4ª fila: crea TECNOLOGIAS_FILA_4 en los datos,
            impórtala arriba y agrega una línea más aquí. */}
        <CintaTecnologias tecnologias={TECNOLOGIAS_FILA_1} direccion="izquierda" />
        <CintaTecnologias tecnologias={TECNOLOGIAS_FILA_2} direccion="derecha" />
        <CintaTecnologias tecnologias={TECNOLOGIAS_FILA_3} direccion="izquierda" />
      </div>

    </section>
  );
};
