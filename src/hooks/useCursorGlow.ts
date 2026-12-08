import { useCallback, type MouseEvent } from 'react';

/**
 * ============================================================================
 * ARCHIVO: src/hooks/useCursorGlow.ts
 * PROPÓSITO: Hook propio que calcula dónde está el mouse DENTRO de una card
 *            y se lo pasa al CSS, para dibujar una luz que sigue al cursor.
 *
 * LO USA:         src/components/ui/Card.tsx (y Card lo usan todas las secciones)
 * SE CONECTA CON: src/index.css → .interactive-card::before lee --glow-x / --glow-y
 *
 * FLUJO:
 *   mouse se mueve → handleMouseMove calcula x/y → guarda --glow-x/--glow-y
 *   en la card → el CSS dibuja el círculo de luz en esa posición
 *
 * Un "hook" es una función que empieza con "use" y puede usar otros hooks
 * de React (aquí useCallback). Sirve para reutilizar lógica entre componentes.
 * ============================================================================
 */
export function useCursorGlow() {
  // useCallback le dice a React: "guarda esta función en memoria y no la vuelvas
  // a crear cada vez que el componente se redibuje". Los corchetes vacíos [] del
  // final significan "créala una sola vez". (Sin useCallback funcionaría igual;
  // es una buena práctica de rendimiento en hooks reutilizables.)
  const handleMouseMove = useCallback((event: MouseEvent<HTMLElement>) => {
    // MouseEvent<HTMLElement> es solo una etiqueta de TypeScript: avisa que
    // "event" viene del mouse sobre un elemento HTML. Gracias a eso TS sabe que
    // existen event.currentTarget, event.clientX y event.clientY.

    // currentTarget = la card EXACTA que tiene el onMouseMove
    const card = event.currentTarget;

    // Posición y tamaño de esa card en la pantalla
    const rect = card.getBoundingClientRect();

    // clientX/clientY son coordenadas de TODA la pantalla. Al restar la esquina
    // de la card, pasan a ser coordenadas internas (0,0 = esquina superior izquierda)
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Guardamos esos píxeles como variables CSS en esa card; index.css las lee
    card.style.setProperty('--glow-x', `${x}px`);
    card.style.setProperty('--glow-y', `${y}px`);
  }, []);

  // Devolvemos un objeto para poder usarlo así: const { handleMouseMove } = useCursorGlow();
  return { handleMouseMove };
}
