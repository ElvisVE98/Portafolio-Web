import React, { useState } from 'react';
import { Copy, Check, Send } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../ui/SocialIcons';
import { DATOS_PERSONALES } from '../../data/personal.data';
import { Card } from '../ui/Card';
import { Aparecer } from '../ui/Aparecer';

/**
 * ============================================================================
 * ARCHIVO: src/components/sections/ContactSection.tsx
 * PROPÓSITO: Sección de Contacto Directo con enlaces y copia de correo.
 *
 * MAPA VISUAL (de arriba hacia abajo en pantalla):
 *   - Resplandor morado difuso detrás de todo (decorativo)
 *   - UNA SOLA CARD grande y centrada que contiene:
 *       1. Etiqueta "¿Hablamos de un proyecto?"
 *       2. Título "Vamos a crear soluciones que generan valor"
 *       3. Párrafo con ubicación y disponibilidad
 *       4. Botón morado con tu correo  +  botón gris "Copiar correo"
 *       5. Línea separadora y botones de LinkedIn / GitHub
 *
 * ¿DÓNDE SE EDITA EL CONTENIDO? → src/data/personal.data.ts
 * (correo, ubicación, disponibilidad y links de redes vienen de DATOS_PERSONALES).
 * Los textos fijos (título, etiqueta) se editan directamente en este archivo.
 *
 * ARCHIVOS CONECTADOS:
 *   - data/personal.data.ts → correo, ubicación, disponibilidad, redes
 *   - ui/Card.tsx           → la card (variante 'acento', con efecto de luz)
 *   - ui/SocialIcons.tsx    → íconos de LinkedIn y GitHub
 * ============================================================================
 */
export const ContactSection: React.FC = () => {
  // Estado para mostrar el mensaje de "¡Copiado al portapapeles!"
  // estaCopiado = valor actual (true/false); setEstaCopiado = función para cambiarlo.
  // Cada vez que cambia, React vuelve a dibujar el componente con el texto nuevo.
  const [estaCopiado, setEstaCopiado] = useState(false);

  // Función para copiar la dirección de correo al portapapeles
  const copiarCorreo = () => {
    navigator.clipboard.writeText(DATOS_PERSONALES.correo); // Copia el correo
    setEstaCopiado(true);                                    // Muestra "¡Copiado!"
    setTimeout(() => setEstaCopiado(false), 2500);           // A los 2,5 s vuelve a "Copiar correo"
  };

  return (
    // id="contact" es el ancla a la que saltan el link "Contacto" del Navbar
    // y el botón "Contáctame" del Hero
    // Fondo: empieza en el fondo oscuro y se tiñe de violeta hacia abajo (acento al 15%).
    // Es el cierre del sitio, la sección "con el color de acento" del ritmo claro/oscuro
    <section
      id="contact"
      className="pt-24 pb-16 relative overflow-hidden bg-linear-to-b from-fondo to-acento/15"
    >
      
      {/* Resplandor ambiental púrpura suave de fondo.
          Es un círculo de 650px muy difuminado (blur-3xl) centrado detrás de la card.
          pointer-events-none = no recibe clics ni el mouse */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-acento/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Contenedor que centra la card y limita su ancho máximo (max-w-4xl).
          text-center centra todos los textos de adentro */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">

        {/* <Aparecer> (Fase 3.1): toda la card sube y aparece al llegar con el scroll */}
        <Aparecer>
        {/* LA CARD de contacto (variante 'acento': fondo morado oscuro y esquinas
            más redondeadas). Card ya trae el efecto de luz que sigue al cursor */}
        <Card variante="acento" className="py-14 px-6 sm:px-12">

          {/* Subtítulo monoespaciado (la "pastilla" morada de arriba) */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-acento/10 border border-acento/30 text-acento-suave text-xs font-mono font-bold mb-4">
            <span>¿Hablamos de un proyecto?</span>
          </div>

          {/* Título de impacto (segunda parte en violeta).
              {' '} agrega un espacio entre "Vamos a crear" y la parte de colores */}
          <h2 className="font-titulo text-3xl sm:text-4xl md:text-5xl font-extrabold text-texto tracking-tight mb-4">
            Vamos a crear{' '}
            {/* Violeta SÓLIDO, como la palabra resaltada de los otros títulos de sección.
                (Los degradados de texto se reservan para la "firma": Navbar y Hero) */}
            <span className="text-acento-suave">
              soluciones que generan valor
            </span>
          </h2>

          {/* Disponibilidad y ubicación */}
          <p className="text-texto-suave text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed font-light">
            Actualmente resido en <strong className="text-texto font-semibold">{DATOS_PERSONALES.ubicacion}</strong> y estoy {DATOS_PERSONALES.disponibilidad}
          </p>

          {/* Botones de acción directa: en celular uno debajo del otro, desde sm: lado a lado */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            
            {/* Botón Principal: Abre el cliente de correo */}
            <a
              href={`mailto:${DATOS_PERSONALES.correo}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-acento hover:brightness-110 text-texto font-bold text-xs sm:text-sm font-mono shadow-lg hover:shadow-brillo motion-safe:hover:-translate-y-0.5 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>{DATOS_PERSONALES.correo}</span>
            </a>

            {/* Botón Secundario: Copiar correo al portapapeles.
                "estaCopiado ? (A) : (B)" = si ya se copió muestra A (check), si no muestra B (copiar).
                Los <> </> vacíos (Fragment) agrupan ícono + texto sin agregar un div extra */}
            <button
              onClick={copiarCorreo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-superficie-alta/90 border border-borde hover:border-acento/40 text-texto-suave hover:text-texto font-semibold text-xs sm:text-sm font-mono transition-all"
              title="Copiar dirección de correo"
            >
              {estaCopiado ? (
                <>
                  <Check className="w-4 h-4 text-acento-suave" />
                  <span className="text-acento-suave">¡Copiado al portapapeles!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-texto-tenue" />
                  <span>Copiar correo</span>
                </>
              )}
            </button>
          </div>

          {/* Enlaces de Redes Sociales. La línea gris de arriba es su "border-t".
              target="_blank" abre el link en una pestaña nueva */}
          <div className="pt-6 border-t border-borde flex items-center justify-center gap-3">
            {/* Botón LinkedIn */}
            <a
              href={DATOS_PERSONALES.redesSociales.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-superficie-alta border border-borde text-texto-suave hover:text-acento-suave hover:border-acento/40 text-xs font-mono font-semibold transition-all shadow-sm"
            >
              <LinkedinIcon className="w-4 h-4 text-acento-suave" />
              <span>LinkedIn</span>
            </a>

            {/* Botón GitHub */}
            <a
              href={DATOS_PERSONALES.redesSociales.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-superficie-alta border border-borde text-texto-suave hover:text-acento-suave hover:border-acento/40 text-xs font-mono font-semibold transition-all shadow-sm"
            >
              <GithubIcon className="w-4 h-4 text-acento-suave" />
              <span>GitHub</span>
            </a>
          </div>

        </Card>
        </Aparecer>

      </div>
    </section>
  );
};
