/**
 * ============================================================================
 * ARCHIVO: src/types/tecnologias.tipos.ts
 * PROPÓSITO: Define las interfaces para las tecnologías del stack en español.
 * ============================================================================
 */
export interface ItemTecnologia {
  
  nombre: string; /** Nombre de la tecnología o herramienta */
  categoria: 'frontend' | 'backend' | 'database' | 'data-automation' | 'tools';  /** Categoría del stack */
  colorResaltado?: string;  /** Color decorativo de texto */
  rutaIcono?: string;  /** Ruta al icono SVG en public/ (ej: '/img/icons/react_dark.svg') */
}
