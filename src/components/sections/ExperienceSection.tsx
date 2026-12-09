import React from 'react';
import { Briefcase, Calendar, Building2, CheckCircle2 } from 'lucide-react';
import { EXPERIENCIAS } from '../../data/experiencia.data';
import { SectionTitle } from '../ui/SectionTitle';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Aparecer } from '../ui/Aparecer';

/**
 * ============================================================================
 * ARCHIVO: src/components/sections/ExperienceSection.tsx
 * PROPÓSITO: Sección de Trayectoria Profesional y Roadmap laboral.
 *
 * MAPA VISUAL (de arriba hacia abajo en pantalla):
 *   1. Título "Trayectoria Profesional"     → <SectionTitle>
 *   2. Línea vertical de tiempo (izquierda) → contenedor con border-l
 *   3. Por cada empleo (se repite con .map):
 *        - Punto redondo sobre la línea (morado si es el empleo actual)
 *        - Card con: cargo, empresa, fecha, descripción y lista de logros
 *
 * ¿DÓNDE SE EDITA EL CONTENIDO? → src/data/experiencia.data.ts
 * Este archivo solo define CÓMO se ve; los textos vienen de EXPERIENCIAS.
 *
 * ARCHIVOS CONECTADOS:
 *   - data/experiencia.data.ts → los empleos
 *   - ui/Card.tsx              → la tarjeta (con el efecto de luz incluido)
 *   - ui/Badge.tsx             → la etiqueta de la fecha
 * ============================================================================
 */
export const ExperienceSection: React.FC = () => {
  return (
    // id="experience" es el ancla a la que salta el link "Trayectoria" del Navbar
    // Fondo base (bg-fondo). Ritmo del sitio: las secciones alternan fondo base y franja
    // (bg-superficie/40). Ver specs/fase-1-identidad-visual.md, tarea 1.4
    <section id="experience" className="py-24 bg-fondo relative">

      {/* Contenedor que centra el contenido y limita el ancho máximo (max-w-4xl) */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título de la sección */}
        <SectionTitle
          numero="01"
          textoNormal="Trayectoria"
          textoResaltado="Profesional"
          subtitulo="Experiencia Laboral & Formación"
        />

        {/* Contenedor del Roadmap / Línea de tiempo.
            La línea vertical gris de la izquierda es su "border-l" */}
        <div className="relative pl-6 sm:pl-8 border-l border-borde space-y-10 ml-2 sm:ml-4">

          {/* Recorre la lista EXPERIENCIAS y dibuja un bloque (punto + card) por cada empleo.
              "exp" es el empleo actual de la vuelta.
              <Aparecer> (Fase 3.1): cada empleo sube y aparece al llegar a él con el scroll */}
          {EXPERIENCIAS.map((exp) => (
            <Aparecer key={exp.id} className="relative group">
              
              {/* Punto indicador del Timeline (el circulito sobre la línea vertical).
                  Si exp.esActual es true se pinta morado; si no, gris */}
              <div
                className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                  exp.esActual
                    ? 'bg-acento border-acento-suave shadow-md shadow-acento/30 ring-4 ring-acento/15'
                    : 'bg-superficie-alta border-borde group-hover:border-acento/40'
                }`}
              />

              {/* Tarjeta de Experiencia (LA CARD).
                  - Card ya trae el efecto de luz que sigue al cursor
                  - Si es el empleo actual usa la variante 'destacada' (borde morado) */}
              <Card variante={exp.esActual ? 'destacada' : 'base'} className="p-6 sm:p-8">
                
                {/* Cabecera del puesto: cargo + empresa a la izquierda, fecha a la derecha.
                    La línea gris de abajo es su "border-b" */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-borde pb-4 mb-4">
                  <div>
                    {/* Cargo (título grande con ícono de maletín) */}
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="font-titulo text-xl font-bold text-texto flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-acento-suave" />
                        {exp.cargo}
                      </h3>
                      
                    </div>

                    {/* Empresa (con ícono de edificio) */}
                    <p className="text-sm font-semibold text-texto-suave flex items-center gap-1.5 mt-1">
                      <Building2 className="w-4 h-4 text-texto-tenue" />
                      {exp.empresa}
                    </p>
                  </div>
                  
                  {/* Fecha / Período (Badge grande con ícono de calendario).
                      w-fit = que no se estire a todo el ancho en celular */}
                  <Badge tamano="lg" className="w-fit">
                    <Calendar className="w-3.5 h-3.5 text-acento-suave" />
                    {exp.periodo}
                  </Badge>
                </div>

                {/* Resumen del rol */}
                <p className="text-sm sm:text-base text-texto-suave leading-relaxed mb-5 font-light">
                  {exp.descripcion}
                </p>

                {/* Lista de Logros y Responsabilidades.
                    "condición && (...)" = solo se dibuja si el empleo tiene al menos 1 logro */}
                {exp.logros.length > 0 && (
                  <div className="grid grid-cols-1 gap-2.5 pt-2">
                    {/* Segundo .map: recorre los logros de ESTE empleo y dibuja
                        una cajita con check ✓ por cada uno */}
                    {exp.logros.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-texto-suave p-2.5 rounded-xl bg-superficie-alta/60 border border-borde">
                        <CheckCircle2 className="w-4 h-4 text-acento-suave shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-texto font-medium">{item.categoria}:</strong>{' '}
                          {item.texto}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

              </Card>
            </Aparecer>
          ))}

        </div>
      </div>
    </section>
  );
};
