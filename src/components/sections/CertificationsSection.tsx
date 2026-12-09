import React from 'react';
import { Award, FileText, ExternalLink, ShieldCheck } from 'lucide-react';
import { CERTIFICACIONES } from '../../data/certificaciones.data';
import { SectionTitle } from '../ui/SectionTitle';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Aparecer } from '../ui/Aparecer';

/**
 * ============================================================================
 * ARCHIVO: src/components/sections/CertificationsSection.tsx
 * PROPÓSITO: Sección de Credenciales, Título Universitario y Certificaciones.
 *
 * MAPA VISUAL (de arriba hacia abajo en pantalla):
 *   1. Título "Credenciales & Cursos"  → <SectionTitle>
 *   2. CARD GRANDE del título universitario (una sola, no usa .map)
 *        - Ícono escudo, institución, fecha, nombre, descripción, habilidades
 *        - Botón blanco "Ver Certificado (PDF)" a la derecha
 *   3. GRILLA de cursos (1 / 2 / 3 columnas según el ancho de pantalla)
 *        - Una CARD por curso (se repite con .map): nombre, institución, fecha,
 *          descripción, habilidades, ID y enlace "Validar Credencial"
 *
 * ¿DÓNDE SE EDITA EL CONTENIDO? → src/data/certificaciones.data.ts
 * El título universitario es el elemento con id 'duoc-degree'; todos los demás
 * se muestran como cursos en la grilla.
 *
 * ARCHIVOS CONECTADOS:
 *   - data/certificaciones.data.ts → el título y los cursos
 *   - ui/Card.tsx                  → las tarjetas (con el efecto de luz incluido)
 *   - ui/Badge.tsx                 → institución, habilidades y fechas
 *   - public/docs/                 → PDF del certificado de título
 * ============================================================================
 */
export const CertificationsSection: React.FC = () => {
  // Separamos el título profesional de los cursos:
  // .find   → devuelve UN solo elemento (el primero que cumpla la condición)
  // .filter → devuelve una LISTA con todos los que cumplan la condición
  const tituloUniversitario = CERTIFICACIONES.find((c) => c.id === 'duoc-degree');
  const cursosCertificaciones = CERTIFICACIONES.filter((c) => c.id !== 'duoc-degree');

  return (
    // id="certifications" es el ancla a la que salta el link "Certificaciones" del Navbar
    // Fondo base (bg-fondo). Ritmo del sitio: las secciones alternan fondo base y franja
    // (bg-superficie/40). Ver specs/fase-1-identidad-visual.md, tarea 1.4
    <section id="certifications" className="py-24 bg-fondo relative">

      {/* Contenedor que centra el contenido y limita el ancho máximo (max-w-6xl) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título de la sección */}
        <SectionTitle
          numero="03"
          textoNormal="Credenciales &"
          textoResaltado="Cursos"
          subtitulo="Acreditaciones & Formación Continua"
        />

        {/* ==================================================================
            TÍTULO PROFESIONAL DESTACADO (DUOC UC)
           ================================================================== */}
        {/* "tituloUniversitario && (...)" = solo se dibuja si existe en los datos */}
        {tituloUniversitario && (
          // <Aparecer> (Fase 3.1): la card del título sube y aparece al llegar con el scroll.
          // mb-10 (en el envoltorio) la separa de la grilla
          <Aparecer className="mb-10">
          {/* LA CARD del título universitario (variante 'destacada' = borde morado).
              En celular los elementos van en columna; desde md: en fila (texto | botón) */}
          <Card
            variante="destacada"
            className="p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >

              {/* Lado izquierdo: ícono + textos */}
              <div className="flex items-start gap-4">
                {/* Ícono de escudo en caja oscura */}
                <div className="p-3.5 rounded-2xl bg-superficie-alta border border-borde text-acento-suave shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>

                <div>
                  {/* Etiqueta morada con la institución + fecha */}
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <Badge variante="acento" className="font-bold uppercase tracking-wider">
                      {tituloUniversitario.institucion}
                    </Badge>
                    <span className="text-xs font-mono text-texto-tenue">
                      • {tituloUniversitario.fecha}
                    </span>
                  </div>

                  {/* Nombre del título (texto grande) */}
                  <h3 className="font-titulo text-2xl font-extrabold text-texto mb-2">
                    {tituloUniversitario.nombre}
                  </h3>

                  {/* Descripción */}
                  <p className="text-sm text-texto-suave max-w-2xl font-light">
                    {tituloUniversitario.descripcion}
                  </p>

                  {/* Etiquetas de habilidades: una cajita por cada habilidad */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {tituloUniversitario.habilidades.map((hab) => (
                      <Badge key={hab}>{hab}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Lado derecho: botón para ver el PDF del título (solo si tiene enlaceUrl) */}
              {tituloUniversitario.enlaceUrl && (
                <div className="shrink-0 w-full md:w-auto">
                  <a
                    href={tituloUniversitario.enlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-texto hover:bg-superficie-alta hover:shadow-brillo motion-safe:hover:-translate-y-0.5 hover:text-texto text-tinta font-bold text-xs sm:text-sm shadow-md transition-all font-mono"
                  >
                    <FileText className="w-4 h-4" />
                    <span>{tituloUniversitario.textoEnlace || 'Ver Certificado (PDF)'}</span>
                  </a>
                </div>
              )}

          </Card>
          </Aparecer>
        )}

        {/* ==================================================================
            GRILLA DE CURSOS Y CERTIFICACIONES
           ================================================================== */}
        {/* Contenedor de la grilla: 1 columna en celular, 2 en tablet (md), 3 en PC (lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Recorre los cursos y dibuja una card por cada uno. "cert" es el curso actual.
              <Aparecer> (Fase 3.1): igual que en Proyectos, el retraso depende de la columna
              (indice % 3) y h-full mantiene todas las cards de una fila con la misma altura */}
          {cursosCertificaciones.map((cert, indice) => (
            <Aparecer key={cert.id} retraso={(indice % 3) * 0.1} className="h-full">
            {/* LA CARD de cada curso (variante 'base' por defecto, con efecto de luz).
                El "key" va en <Aparecer>, porque ahora es el elemento de afuera del .map() */}
            <Card className="h-full p-6 flex flex-col justify-between">
              {/* Parte superior de la card (todo menos el enlace del pie) */}
              <div>
                {/* Cabecera de la tarjeta: ícono + nombre + institución a la izquierda, fecha a la derecha */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-superficie-alta border border-borde text-acento-suave">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-titulo font-bold text-base text-texto leading-snug">
                        {cert.nombre}
                      </h3>
                      <p className="text-xs font-mono font-semibold text-texto-tenue mt-0.5">
                        {cert.institucion}
                      </p>
                    </div>
                  </div>

                  {/* Fecha (cajita en la esquina superior derecha) */}
                  <Badge tamano="sm" className="whitespace-nowrap">
                    {cert.fecha}
                  </Badge>
                </div>

                {/* Descripción */}
                <p className="text-xs sm:text-sm text-texto-tenue leading-relaxed mb-4 font-light">
                  {cert.descripcion}
                </p>

                {/* Etiquetas de habilidades */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cert.habilidades.map((hab) => (
                    <Badge key={hab} tamano="sm">{hab}</Badge>
                  ))}
                </div>

                {/* Código de verificación (solo si el curso tiene idCertificado) */}
                {cert.idCertificado && (
                  <p className="text-[11px] font-mono text-texto-tenue mb-3">
                    ID: <span className="text-texto-suave font-semibold">{cert.idCertificado}</span>
                  </p>
                )}
              </div>

              {/* Pie de la card: enlace de validación (solo si tiene enlaceUrl).
                  "mt-auto" lo empuja al fondo para que quede alineado en todas las cards */}
              {cert.enlaceUrl && (
                <div className="pt-3 border-t border-borde mt-auto">
                  <a
                    href={cert.enlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-acento-suave hover:text-texto transition-colors"
                  >
                    <span>{cert.textoEnlace || 'Validar Credencial'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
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
