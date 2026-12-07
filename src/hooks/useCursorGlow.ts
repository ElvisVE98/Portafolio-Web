import { useCallback, type MouseEvent } from 'react';

export function useCursorGlow() {
    const handleMouseMove = useCallback((event: MouseEvent<HTMLElement>) => { 
      const card = event.currentTarget;
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      card.style.setProperty('--glow-x', `${x}px`);
      card.style.setProperty('--glow-y', `${y}px`);
    },
    [],
  );
  return { handleMouseMove };
}

// useCallback le dice a React: "guarda esta función en memoria y no la vuelvas
// a crear desde cero cada vez que el componente se re-renderice".
// Los corchetes vacíos [] al final significan: "créala una sola vez y listo".
// (Dato: si quitaras useCallback y dejaras una función flecha normal, funcionaría
// igual; usarlo es solo buena práctica de rendimiento en hooks reutilizables).
// MouseEvent<HTMLElement> NO hace nada en tiempo de ejecución; es solo una
// etiqueta de TypeScript para avisarle: "el parámetro 'event' viene de un
// movimiento de mouse sobre un elemento HTML (div, article, section, etc.)".
// Gracias a eso TS sabe que existen event.currentTarget, event.clientX y event.clientY.
// currentTarget = la card EXACTA sobre la que tienes el mouse ahora mismo
// getBoundingClientRect() devuelve la posición y tamaño de esa card en la pantalla
// Restamos para pasar de coordenadas de toda la pantalla a coordenadas
// internas de ESTA card (0px, 0px = esquina superior izquierda de la card)
// Guardamos esos píxeles como variables CSS directamente en esa card