import React from 'react';
import { ItemTecnologia } from '../../types/tecnologias.types';

/**
 * ============================================================================
 * ARCHIVO: src/components/ui/CintaTecnologias.tsx
 * PROPÓSITO: UNA cinta animada infinita con "pastillas" de tecnologías
 *            (ícono + nombre). TechMarqueeSection la usa 3 veces, una por fila.
 *
 * LO USA:        sections/TechMarqueeSection.tsx
 * RECIBE:        la lista de tecnologías (de data/tecnologias.data.ts) y la dirección
 * SE CONECTA CON: index.css → clases .animate-marquee-left / .animate-marquee-right
 *
 * CÓMO SE USA:
 *   <CintaTecnologias tecnologias={TECNOLOGIAS_FILA_1} direccion="izquierda" />
 * ============================================================================
 */

interface CintaTecnologiasProps {
  /** Las tecnologías de esta fila */
  tecnologias: ItemTecnologia[];

  /** Hacia dónde se mueve la cinta */
  direccion: 'izquierda' | 'derecha';
}

export const CintaTecnologias: React.FC<CintaTecnologiasProps> = ({ tecnologias, direccion }) => {
  // Repetimos la lista 4 veces para que la cinta parezca infinita.
  // ¿Por qué 4? Los keyframes de index.css mueven la cinta un -25% (= 1/4).
  // Así, al terminar cada vuelta, la copia 2 queda justo donde estaba la 1
  // y el reinicio no se nota. Si cambias uno, cambia el otro.
  const cintaRepetida = [...tecnologias, ...tecnologias, ...tecnologias, ...tecnologias];

  // Elegimos la clase de animación (definida en index.css) según la dirección
  const claseAnimacion = direccion === 'izquierda' ? 'animate-marquee-left' : 'animate-marquee-right';

  return (
    // LA CINTA: una fila horizontal de pastillas que se desplaza sin parar
    <div className={`${claseAnimacion} flex gap-3`}>
      {cintaRepetida.map((tecnologia, indice) => (
        // Pastilla de la tecnología.
        // key: nombre + posición. Ya no necesita el prefijo "fila1-" porque
        // cada cinta es un componente aparte: las keys solo deben ser únicas
        // entre hermanos (dentro de la misma cinta).
        <div
          key={`${tecnologia.nombre}-${indice}`}
          // Accesibilidad: las copias 2, 3 y 4 son solo para el efecto visual infinito.
          // aria-hidden las oculta del lector de pantalla, que así lee cada tecnología UNA vez
          aria-hidden={indice >= tecnologias.length ? true : undefined}
          // Colores con tokens: cajita superficie-alta, borde gris que se vuelve violeta al pasar el mouse
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-superficie-alta/90 border border-borde hover:border-acento/80 shadow-sm transition-all duration-200 cursor-default group whitespace-nowrap"
        >
          {/* Ícono de la tecnología; si no tiene, un puntito gris en su lugar.
              alt="" = decorativo: el nombre ya está escrito al lado (si no, se leería "React React") */}
          {tecnologia.rutaIcono ? (
            <img src={tecnologia.rutaIcono} alt="" className="w-4 h-4 object-contain" />
          ) : (
            <span className="w-1.5 h-1.5 rounded-full bg-texto-tenue group-hover:bg-acento-suave transition-colors" />
          )}

          {/* Nombre: gris suave; se pone LIMA al pasar el mouse por la pastilla
              ("group-hover" = cuando el mouse está sobre el padre que tiene la clase "group").
              Es uno de los pocos "detalles" donde usamos la lima (regla: menos del 5%) */}
          <span className="text-xs sm:text-sm font-mono font-medium text-texto-suave group-hover:text-lima transition-colors">
            {tecnologia.nombre}
          </span>
        </div>
      ))}
    </div>
  );
};
