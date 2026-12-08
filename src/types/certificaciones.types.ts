/**
 * ============================================================================
 * ARCHIVO: src/types/certificaciones.types.ts
 * PROPÓSITO: Define la forma de un título o curso certificado.
 *
 * LO USA:     src/data/certificaciones.data.ts (CERTIFICACIONES)
 * LO MUESTRA: src/components/sections/CertificationsSection.tsx
 * ============================================================================
 */

export interface ItemCertificacion {
  /** Identificador único */
  id: string;

  /** Nombre del título o curso */
  nombre: string;

  /** Institución educativa o plataforma */
  institucion: string;

  /** Fecha de emisión */
  fecha: string;

  /** Descripción del aprendizaje obtenido */
  descripcion: string;

  /** Lista de habilidades principales */
  habilidades: string[];

  /** Código de validación (opcional) */
  idCertificado?: string;

  /** Ruta al archivo PDF o enlace web de validación */
  enlaceUrl?: string;

  /** Texto del botón (ej: 'Ver Certificado (PDF)'). Todos los enlaces abren en pestaña nueva */
  textoEnlace?: string;
}
