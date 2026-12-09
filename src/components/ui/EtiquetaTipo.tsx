import React from 'react';
import { TipoProyecto } from '../../types/proyectos.types';
import { Badge } from './Badge';

/**
 * ============================================================================
 * ARCHIVO: src/components/ui/EtiquetaTipo.tsx
 * PROPÓSITO: Etiqueta que dice QUÉ TIPO de proyecto es ("En producción",
 *            "Proyecto de práctica"...). Por dentro es un <Badge>.
 *
 * MAPA VISUAL:
 *   [● En producción]        ← variante neutral + punto lima (solo "produccion")
 *   [Proyecto laboral · demo] ← variante acento (violeta)
 *   [Proyecto académico]     ← variante neutral
 *
 * ¿DÓNDE SE EDITA EL CONTENIDO?
 *   - Qué tipo tiene cada proyecto → src/data/proyectos.data.ts (tipoProyecto)
 *   - El texto y el color de cada tipo → aquí abajo, en ETIQUETAS_TIPO
 *
 * LO USAN (Fase 5: se sacó de ProjectsSection porque ahora se usa en 2 lugares):
 *   - sections/ProjectsSection.tsx → card estrella (md) y cards de la grilla (sm)
 *   - pages/ProyectoPage.tsx       → encabezado de la página de cada proyecto
 *
 * CÓMO SE USA:
 *   <EtiquetaTipo tipo={proyecto.tipoProyecto} tamano="sm" />
 * ============================================================================
 */

/**
 * Cómo se ve la etiqueta de cada tipo de proyecto.
 *   texto     = lo que dice la etiqueta
 *   variante  = color del <Badge> ('acento' = violeta, 'neutral' = gris)
 *   conPunto  = punto lima delante (la lima ya significa "activo" en el Hero)
 *
 * "Record<TipoProyecto, ...>" obliga a tener una entrada por CADA tipo:
 * si mañana se agrega un tipo nuevo, TypeScript avisa aquí.
 */
const ETIQUETAS_TIPO: Record<
  TipoProyecto,
  { texto: string; variante: 'neutral' | 'acento'; conPunto: boolean }
> = {
  produccion: { texto: 'En producción', variante: 'neutral', conPunto: true },
  cliente: { texto: 'Proyecto para cliente', variante: 'neutral', conPunto: false },
  laboral: { texto: 'Proyecto laboral · demo', variante: 'acento', conPunto: false },
  academico: { texto: 'Proyecto académico', variante: 'neutral', conPunto: false },
  practica: { texto: 'Proyecto de práctica', variante: 'neutral', conPunto: false },
};

interface EtiquetaTipoProps {
  /** El tipo del proyecto (proyecto.tipoProyecto) */
  tipo: TipoProyecto;

  /** Tamaño del Badge. 'md' por defecto */
  tamano?: 'sm' | 'md';
}

export const EtiquetaTipo: React.FC<EtiquetaTipoProps> = ({ tipo, tamano = 'md' }) => {
  const etiqueta = ETIQUETAS_TIPO[tipo];
  return (
    // La etiqueta: un Badge con el color y el texto de este tipo
    <Badge variante={etiqueta.variante} tamano={tamano}>
      {/* Punto lima solo en "En producción". aria-hidden: es decorativo, el texto ya lo dice */}
      {etiqueta.conPunto && <span className="w-1.5 h-1.5 rounded-full bg-lima" aria-hidden="true" />}
      {etiqueta.texto}
    </Badge>
  );
};
