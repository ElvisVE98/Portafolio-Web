/**
 * ============================================================================
 * ARCHIVO: src/types/tecnologias.types.ts
 * PROPÓSITO: Define la forma de cada tecnología de la cinta animada.
 *
 * LO USA:      src/data/tecnologias.data.ts (TECNOLOGIAS_FILA_1, 2 y 3)
 * LO MUESTRA:  src/components/ui/CintaTecnologias.tsx
 * ============================================================================
 */
export interface ItemTecnologia {
  /** Nombre de la tecnología o herramienta */
  nombre: string;

  /** Categoría del stack (sirve para ordenar las filas; hoy no cambia el diseño) */
  categoria: 'frontend' | 'backend' | 'database' | 'data-automation' | 'tools';

  /** Ruta al ícono SVG en public/ (ej: '/img/icons/react_dark.svg'). Si falta, se muestra un punto */
  rutaIcono?: string;
}
