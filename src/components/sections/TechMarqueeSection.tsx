import React from 'react';
import { TECNOLOGIAS_FILA_1, TECNOLOGIAS_FILA_2, TECNOLOGIAS_FILA_3 } from '../../data/tecnologias.data';
import { Cpu } from 'lucide-react';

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
 * ¿DÓNDE SE EDITA EL CONTENIDO? → src/data/tecnologias.data.ts (FILA_1, 2 y 3)
 * Íconos → public/img/icons/*.svg
 * Animación (velocidad, dirección, pausa) → src/index.css (sección "Infinite Marquee")
 * ============================================================================
 */
export const TechMarqueeSection: React.FC = () => {
  // Duplicamos las listas para crear el efecto de carrusel infinito sin cortes.
  // Se repite 4 veces porque la animación mueve la cinta un 25% (= 1 copia exacta);
  // así, al reiniciar, la copia 2 queda donde estaba la 1 y no se nota el salto.
  const fila1Duplicada = [...TECNOLOGIAS_FILA_1, ...TECNOLOGIAS_FILA_1, ...TECNOLOGIAS_FILA_1, ...TECNOLOGIAS_FILA_1];
  const fila2Duplicada = [...TECNOLOGIAS_FILA_2, ...TECNOLOGIAS_FILA_2, ...TECNOLOGIAS_FILA_2, ...TECNOLOGIAS_FILA_2];
  const fila3Duplicada = [...TECNOLOGIAS_FILA_3, ...TECNOLOGIAS_FILA_3, ...TECNOLOGIAS_FILA_3, ...TECNOLOGIAS_FILA_3];
  return (
    // id="tech-stack" es el ancla del indicador "Explorar" del Hero
    <section id="tech-stack" className="py-14 bg-[#0c0a12] border-y border-purple-950/40 relative overflow-hidden">

      {/* Encabezado de la sección (no usa SectionTitle; es más pequeño y discreto) */}
      <div className="max-w-6xl mx-auto px-4 mb-8 flex items-center justify-between">
        {/* Lado izquierdo: ícono de chip + título */}
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-purple-400">
            <Cpu className="w-4 h-4" />
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-300 font-bold">
            Stack Tecnológico & Herramientas
          </span>
        </div>
        {/* Lado derecho: texto decorativo. OJO: aquí "//" NO es un comentario,
            es texto que se ve en pantalla (dentro de JSX los comentarios van con llaves) */}
        <span className="text-[11px] font-mono text-zinc-500 hidden sm:inline-block">
          // En constante evolución
        </span>
      </div>

      {/* Contenedor con máscara de desvanecimiento lateral (los bordes se difuminan).
          marquee-container y marquee-mask son clases propias de index.css */}
      <div className="marquee-container marquee-mask space-y-3.5 overflow-hidden">
        
        {/* Fila 1: Movimiento hacia la izquierda.
            El div es LA CINTA; el .map dibuja una "pastilla" por cada tecnología.
            (Las filas 2 y 3 funcionan exactamente igual) */}
        <div className="animate-marquee-left flex gap-3">
          {fila1Duplicada.map((tecnologia, indice) => (
            // Pastilla de la tecnología. key = id único con forma "fila1-<nombre>-<posición>"
            <div
              key={`fila1-${tecnologia.nombre}-${indice}`}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800/90 hover:border-purple-500/80 shadow-sm transition-all duration-200 cursor-default group whitespace-nowrap"
            >
              {/* Si la tecnología tiene rutaIcono muestra la imagen;
                  si no, muestra un puntito gris en su lugar */}
              {tecnologia.rutaIcono ? (
                <img src={tecnologia.rutaIcono} alt={tecnologia.nombre} className="w-4 h-4 object-contain" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 group-hover:bg-purple-400 transition-colors" />
              )}
              <span className="text-xs sm:text-sm font-mono font-medium text-zinc-300 group-hover:text-green-400">
                {tecnologia.nombre}
              </span>
            </div>
          ))}
        </div>

        {/* Fila 2: Movimiento hacia la derecha */}
        <div className="animate-marquee-right flex gap-3">
          {fila2Duplicada.map((tecnologia, indice) => (
            <div
              key={`fila2-${tecnologia.nombre}-${indice}`}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800/90 hover:border-purple-500/80 shadow-sm transition-all duration-200 cursor-default group whitespace-nowrap"
            >
              {tecnologia.rutaIcono ? (
                <img src={tecnologia.rutaIcono} alt={tecnologia.nombre} className="w-4 h-4 object-contain" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 group-hover:bg-purple-400 transition-colors" />
              )}
              <span className="text-xs sm:text-sm font-mono font-medium text-zinc-300 group-hover:text-green-400">
                {tecnologia.nombre}
              </span>
            </div>
          ))}
        </div>


        {/* Fila 3: Movimiento hacia la izquierda */}
        <div className="animate-marquee-left flex gap-3 ">
          {fila3Duplicada.map((tecnologia, indice) => (
            <div
              key={`fila3-${tecnologia.nombre}-${indice}`}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800/90 hover:border-purple-500/80 shadow-sm transition-all duration-200 cursor-default group whitespace-nowrap"
            >
              {tecnologia.rutaIcono ? (
                <img src={tecnologia.rutaIcono} alt={tecnologia.nombre} className="w-4 h-4 object-contain" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 group-hover:bg-purple-400 transition-colors" />
              )}
              <span className="text-xs sm:text-sm font-mono font-medium text-zinc-300 group-hover:text-green-400">
                {tecnologia.nombre}
              </span>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
};
