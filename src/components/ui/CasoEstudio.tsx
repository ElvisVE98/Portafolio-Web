import React from 'react';
// "as DatosCasoEstudio": el TIPO se llama igual que este componente (CasoEstudio),
// así que aquí adentro le cambiamos el nombre para que no choquen
import { CasoEstudio as DatosCasoEstudio, TipoProyecto } from '../../types/proyectos.types';

/**
 * ============================================================================
 * ARCHIVO: src/components/ui/CasoEstudio.tsx
 * PROPÓSITO: Las 3 líneas del caso de estudio de un proyecto, cada una con
 *            su título chico en violeta (Problema · Solución · Resultado).
 *
 * MAPA VISUAL:
 *   En filas (por defecto, card de la grilla):
 *     PROBLEMA
 *     texto...
 *     SOLUCIÓN
 *     texto...
 *     RESULTADO
 *     texto...
 *
 *   En columnas (enColumnas, card destacada y página del proyecto):
 *     PROBLEMA        SOLUCIÓN        RESULTADO
 *     texto...        texto...        texto...
 *   (en celular las 3 columnas quedan una debajo de otra)
 *
 *   Los títulos cambian según el tipo de proyecto:
 *     producción / cliente / laboral / académico → Problema · Solución · Resultado
 *     práctica                                   → Desafío · Cómo lo resolví · Qué aprendí
 *
 * ¿DÓNDE SE EDITA EL CONTENIDO?
 *   - Los 3 textos de cada proyecto → src/data/proyectos.data.ts (casoEstudio)
 *   - Los títulos de cada línea     → aquí abajo, en TITULOS_CASO
 *
 * LO USAN (Fase 5: se sacó de ProjectsSection porque ahora se usa en 2 lugares):
 *   - sections/ProjectsSection.tsx → card estrella (enColumnas) y cards de la grilla (filas)
 *   - pages/ProyectoPage.tsx       → página de cada proyecto (enColumnas)
 *
 * CÓMO SE USA:
 *   <CasoEstudio caso={proyecto.casoEstudio} tipo={proyecto.tipoProyecto} />
 *   <CasoEstudio caso={...} tipo={...} enColumnas className="mb-6" />
 * ============================================================================
 */

// Títulos de las 3 líneas del caso de estudio (uno por cada campo de CasoEstudio)
type TitulosCaso = Record<keyof DatosCasoEstudio, string>;

// Los proyectos reales usan "Problema / Solución / Resultado"; los de práctica no
// tienen un "resultado de negocio", así que cuentan el desafío y lo aprendido.
const TITULOS_REALES: TitulosCaso = { problema: 'Problema', solucion: 'Solución', resultado: 'Resultado' };

const TITULOS_CASO: Record<TipoProyecto, TitulosCaso> = {
  produccion: TITULOS_REALES,
  cliente: TITULOS_REALES,
  laboral: TITULOS_REALES,
  academico: TITULOS_REALES,
  practica: { problema: 'Desafío', solucion: 'Cómo lo resolví', resultado: 'Qué aprendí' },
};

// Orden en que se muestran las 3 líneas del caso de estudio
const LINEAS_CASO: (keyof DatosCasoEstudio)[] = ['problema', 'solucion', 'resultado'];

interface CasoEstudioProps {
  /** Los 3 textos del proyecto (proyecto.casoEstudio) */
  caso: DatosCasoEstudio;

  /** El tipo del proyecto: decide los títulos (proyecto.tipoProyecto) */
  tipo: TipoProyecto;

  /** true = 3 columnas en PC; false (por defecto) = 3 filas, una debajo de otra */
  enColumnas?: boolean;

  /** Clases extra SOLO de layout/márgenes (ej: 'mb-6'). Nada de colores */
  className?: string;
}

export const CasoEstudio: React.FC<CasoEstudioProps> = ({
  caso,
  tipo,
  enColumnas = false,
  className = '',
}) => {
  return (
    // <dl> = "lista de definiciones": cada <dt> es un título (Problema...) y su <dd>
    // el texto. Así el lector de pantalla los anuncia como pares.
    // enColumnas → grilla de 3 columnas en PC (md:grid-cols-3); si no → filas con espacio entre ellas
    <dl className={`${enColumnas ? 'grid grid-cols-1 md:grid-cols-3 gap-4' : 'space-y-3'} ${className}`}>
      {LINEAS_CASO.map((linea) => (
        // Una línea del caso de estudio: título chico violeta + texto
        <div key={linea}>
          <dt className={`font-mono text-[10px] uppercase tracking-wider text-acento-suave ${enColumnas ? 'mb-1' : 'mb-0.5'}`}>
            {TITULOS_CASO[tipo][linea]}
          </dt>
          <dd className="text-xs sm:text-sm text-texto-suave leading-relaxed">
            {caso[linea]}
          </dd>
        </div>
      ))}
    </dl>
  );
};
