import React from 'react';
import { Award, FileText, ExternalLink, ShieldCheck } from 'lucide-react';
import { CERTIFICACIONES } from '../../data/certificaciones.data';
import { SectionTitle } from '../ui/SectionTitle';
import { useCursorGlow } from '../../hooks/useCursorGlow';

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
 * ============================================================================
 */
export const CertificationsSection: React.FC = () => {
  // Separamos el título profesional de los cursos:
  // .find   → devuelve UN solo elemento (el primero que cumpla la condición)
  // .filter → devuelve una LISTA con todos los que cumplan la condición
  const tituloUniversitario = CERTIFICACIONES.find((c) => c.id === 'duoc-degree');
  const cursosCertificaciones = CERTIFICACIONES.filter((c) => c.id !== 'duoc-degree');
  const {handleMouseMove} = useCursorGlow(); // Efecto de brillo en las cards/

  return (
    // id="certifications" es el ancla a la que salta el link "Certificaciones" del Navbar
    <section id="certifications" className="py-24 bg-gradient-to-b from-[#140d22] via-[#0f0b18] to-[#0b0813] relative">

      {/* Contenedor que centra el contenido y limita el ancho máximo (max-w-6xl) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título de la sección */}
        <SectionTitle
          regularText="Credenciales &"
          highlightText="Cursos"
          subtitle="Acreditaciones & Formación Continua"
        />

        {/* ==================================================================
            TÍTULO PROFESIONAL DESTACADO (DUOC UC)
           ================================================================== */}
        {/* "tituloUniversitario && (...)" = solo se dibuja si existe en los datos */}
        {tituloUniversitario && (
          // Envoltorio: solo agrega margen inferior (mb-10) para separarla de la grilla
          <div
          onMouseMove={handleMouseMove}
          className="mb-10">
            {/* LA CARD del título universitario.
                En celular los elementos van en columna; desde md: en fila (texto | botón) */}
            <div className=" interactive-card p-6 sm:p-8 rounded-2xl bg-[#121215] border border-purple-500/30 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

              {/* Lado izquierdo: ícono + textos */}
              <div className="flex items-start gap-4">
                {/* Ícono de escudo en caja oscura */}
                <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-purple-400 shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>

                <div>
                  {/* Etiqueta morada con la institución + fecha */}
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded border border-purple-500/30">
                      {tituloUniversitario.institucion}
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      • {tituloUniversitario.fecha}
                    </span>
                  </div>

                  {/* Nombre del título (texto grande) */}
                  <h3 className="text-2xl font-extrabold text-white mb-2">
                    {tituloUniversitario.nombre}
                  </h3>

                  {/* Descripción */}
                  <p className="text-sm text-zinc-300 max-w-2xl font-light">
                    {tituloUniversitario.descripcion}
                  </p>

                  {/* Etiquetas de habilidades: una cajita por cada habilidad */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {tituloUniversitario.habilidades.map((hab) => (
                      <span key={hab} className="text-xs font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                        {hab}
                      </span>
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
                    className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-zinc-800 hover:shadow-[0_0_20px_rgba(168,85,247,1.9)] hover:text-white text-zinc-950 font-bold text-xs sm:text-sm shadow-md transition-all font-mono"
                  >
                    <FileText className="w-4 h-4" />
                    <span>{tituloUniversitario.textoEnlace || 'Ver Certificado (PDF)'}</span>
                  </a>
                </div>
              )}

            </div>
          </div>
        )}

        {/* ==================================================================
            GRILLA DE CURSOS Y CERTIFICACIONES
           ================================================================== */}
        {/* Contenedor de la grilla: 1 columna en celular, 2 en tablet (md), 3 en PC (lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Recorre los cursos y dibuja una card por cada uno. "cert" es el curso actual */}
          {cursosCertificaciones.map((cert) => (

            // Cards de cada certificado y curso
            <div
              key={cert.id}
              onMouseMove={handleMouseMove}
              className=" interactive-card p-6 rounded-2xl bg-[#121215]/90 border border-zinc-800 hover:border-purple-500/40 shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Parte superior de la card (todo menos el enlace del pie) */}
              <div>
                {/* Cabecera de la tarjeta: ícono + nombre + institución a la izquierda, fecha a la derecha */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-purple-400">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-white leading-snug">
                        {cert.nombre}
                      </h3>
                      <p className="text-xs font-mono font-semibold text-zinc-400 mt-0.5">
                        {cert.institucion}
                      </p>
                    </div>
                  </div>

                  {/* Fecha (cajita en la esquina superior derecha) */}
                  <span className="text-[11px] font-mono text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 whitespace-nowrap">
                    {cert.fecha}
                  </span>
                </div>

                {/* Descripción */}
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4 font-light">
                  {cert.descripcion}
                </p>

                {/* Etiquetas de habilidades */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cert.habilidades.map((hab) => (
                    <span
                      key={hab}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800"
                    >
                      {hab}
                    </span>
                  ))}
                </div>

                {/* Código de verificación (solo si el curso tiene idCertificado) */}
                {cert.idCertificado && (
                  <p className="text-[11px] font-mono text-zinc-500 mb-3">
                    ID: <span className="text-zinc-300 font-semibold">{cert.idCertificado}</span>
                  </p>
                )}
              </div>

              {/* Pie de la card: enlace de validación (solo si tiene enlaceUrl).
                  "mt-auto" lo empuja al fondo para que quede alineado en todas las cards */}
              {cert.enlaceUrl && (
                <div className="pt-3 border-t border-zinc-800/80 mt-auto">
                  <a
                    href={cert.enlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    <span>{cert.textoEnlace || 'Validar Credencial'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
