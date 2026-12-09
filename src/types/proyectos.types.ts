/**
 * ============================================================================
 * ARCHIVO: src/types/proyectos.types.ts
 * PROPÓSITO: Define la forma de un proyecto y las categorías del filtro.
 *
 * LO USA:     src/data/proyectos.data.ts (PROYECTOS)
 * LO MUESTRA: src/components/sections/ProjectsSection.tsx
 * ============================================================================
 */

/**
 * Representa una columna de desglose técnico en el proyecto estrella.
 */
export interface ColumnaDetalleProyecto {
  /** Título de la columna (ej: 'Backend & BD', 'Frontend') */
  titulo: string;
  
  /** Clase de color de Tailwind con un token de la paleta (ej: 'text-lima', 'text-texto-suave'). Escribirla COMPLETA para que Tailwind la detecte */
  claseColor?: string;
  
  /** Lista de herramientas o tecnologías */
  elementos: string[];
}

/**
 * Categorías posibles para filtrar proyectos.
 */
export type CategoriaProyecto = 'todos' | 'fullstack' | 'frontend' | 'backend-datos';

/**
 * Qué tipo de proyecto es (Fase 4.1). Se muestra como una etiqueta en la card
 * para que quien la mire sepa de inmediato si es un sitio real o una práctica.
 *
 * - 'produccion': sitio real de un cliente, en uso hoy ("En producción").
 * - 'cliente':    hecho para una empresa real, entregado pero aún sin uso.
 * - 'laboral':    hecho en el trabajo; el link lleva a una versión demo.
 * - 'academico':  hecho en la carrera (en equipo, con metodología).
 * - 'practica':   hecho por cuenta propia para aprender.
 *
 * Los textos visibles de cada tipo están en ETIQUETAS_TIPO (components/ui/EtiquetaTipo.tsx).
 */
export type TipoProyecto = 'produccion' | 'cliente' | 'laboral' | 'academico' | 'practica';

/**
 * Mini caso de estudio de un proyecto (Fase 4.1): 3 líneas que cuentan
 * qué había, qué hiciste y qué cambió.
 *
 * Regla de honestidad: no se inventan usuarios, cifras ni clientes.
 * Los títulos de cada línea ("Problema", "Desafío"...) cambian según el tipo
 * y viven en TITULOS_CASO (components/ui/CasoEstudio.tsx), no aquí.
 */
export interface CasoEstudio {
  /** Qué necesidad o dolor existía (en prácticas: el desafío). Máximo ~110 caracteres */
  problema: string;

  /** Qué construiste TÚ y con qué decisión clave. Máximo ~110 caracteres */
  solucion: string;

  /** Qué cambió o qué se logró (en prácticas: qué aprendiste). Números solo si son reales. Máximo ~110 caracteres */
  resultado: string;
}

/**
 * Estructura de datos completa de un Proyecto.
 */
export interface Proyecto {
  /** Identificador único del proyecto */
  id: string;

  /** Título visible del proyecto */
  titulo: string;

  /** Descripción explicativa de la aplicación */
  descripcion: string;

  /** Categoría del proyecto */
  categoria: 'fullstack' | 'frontend' | 'backend-datos';

  /** Indica si es el proyecto principal destacado */
  esDestacado?: boolean;

  /** Texto de la insignia (ej: 'PROYECTO ESTRELLA') */
  insigniaDestacado?: string;

  /** Tipo de proyecto: decide la etiqueta y los títulos del caso de estudio (obligatorio) */
  tipoProyecto: TipoProyecto;

  /** Tu rol en el proyecto; se muestra bajo el título como "Rol: ..." (ej: 'Desarrollador full stack') */
  rol?: string;

  /** Mini caso de estudio de 3 líneas; en la grilla reemplaza a la descripción (obligatorio) */
  casoEstudio: CasoEstudio;

  /**
   * Historia completa, un string por párrafo (opcional). Solo se ve en la página del
   * proyecto (Fase 5), donde REEMPLAZA a la descripción. Guía: contexto → qué construiste
   * y por qué → lo difícil → resultado y aprendizaje. ~4 párrafos, sin cifras inventadas
   * ni datos internos de la empresa
   */
  historia?: string[];

  /** Columnas con el detalle de arquitectura (solo proyecto estrella) */
  columnasDetalle?: ColumnaDetalleProyecto[];

  /** Lista de etiquetas de tecnologías usadas */
  etiquetas: string[];

  /** Enlace al sitio web en vivo */
  enlaceDemo?: string;

  /** Ruta a la captura de pantalla en public/img/projects/ */
  rutaImagen?: string;
}
