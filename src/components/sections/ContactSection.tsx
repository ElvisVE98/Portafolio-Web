import React, { useState } from 'react';
import { Copy, Check, Send } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../ui/SocialIcons';
import { DATOS_PERSONALES } from '../../data/personal.data';
import { Card } from '../ui/Card';
import { Aparecer } from '../ui/Aparecer';
import { FormularioContacto } from '../ui/FormularioContacto';

/**
 * ============================================================================
 * ARCHIVO: src/components/sections/ContactSection.tsx
 * PROPÓSITO: Sección de Contacto: formulario real (Fase 4.2), correo y redes.
 *
 * MAPA VISUAL (de arriba hacia abajo en pantalla):
 *   - Resplandor morado difuso detrás de todo (decorativo)
 *   - UNA SOLA CARD grande y centrada que contiene:
 *       1. Etiqueta "¿Hablamos de un proyecto?"            (centrada)
 *       2. Título "Vamos a crear soluciones que generan valor" (centrado)
 *       3. Párrafo con ubicación y disponibilidad           (centrado)
 *       4. GRILLA de 2 columnas desde lg (alineada a la izquierda):
 *            ┌─ Izquierda (lg: 5/12) ────────┐ ┌─ Derecha (lg: 7/12) ─────────┐
 *            │ Botón con tu correo           │ │ <FormularioContacto />       │
 *            │ Botón "Copiar correo"         │ │ Nombre · Correo · Mensaje    │
 *            │ ── LinkedIn · GitHub          │ │ [ Enviar mensaje ] (violeta) │
 *            └───────────────────────────────┘ └──────────────────────────────┘
 *          En celular: una sola columna, con el FORMULARIO PRIMERO (order-*).
 *
 * ¿DÓNDE SE EDITA EL CONTENIDO? → src/data/personal.data.ts
 * (correo, ubicación, disponibilidad y links de redes vienen de DATOS_PERSONALES).
 * Los textos fijos (título, etiqueta) se editan directamente en este archivo.
 *
 * ARCHIVOS CONECTADOS:
 *   - data/personal.data.ts → correo, ubicación, disponibilidad, redes
 *   - ui/FormularioContacto.tsx → el formulario (campos, envío a Formspree y avisos)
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
          <p className="text-texto-suave text-sm sm:text-base max-w-xl mx-auto mb-10 leading-relaxed font-light">
            Actualmente resido en <strong className="text-texto font-semibold">{DATOS_PERSONALES.ubicacion}</strong> y estoy {DATOS_PERSONALES.disponibilidad}
          </p>

          {/* GRILLA de 2 columnas (Fase 4.2): una columna en celular; desde lg, 12 columnas
              repartidas 5 (correo y redes) + 7 (formulario).
              text-left: el contenedor de la sección centra todo, pero las etiquetas
              y los campos centrados se leen mal */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 text-left">

            {/* COLUMNA DERECHA en PC: el formulario.
                order-1 = en celular va PRIMERO; lg:order-2 = en PC pasa a la derecha */}
            {/* relative + isolate: crean una "capa" propia, para que las manchas (-z-10)
                queden detrás del formulario pero delante del fondo de la card */}
            <div className="order-1 lg:order-2 lg:col-span-7 relative isolate">

              {/* Manchas violetas DECORATIVAS detrás del formulario: son lo que el vidrio
                  desenfoca. Sin algo de color detrás, el efecto vidrio no se nota.
                  aria-hidden: no son contenido; pointer-events-none: no tapan los clics */}
              <div aria-hidden="true" className="pointer-events-none absolute -z-10 -top-6 -right-4 w-48 h-48 rounded-full bg-acento/40 blur-2xl" />
              <div aria-hidden="true" className="pointer-events-none absolute -z-10 -bottom-6 -left-6 w-40 h-40 rounded-full bg-acento-suave/25 blur-2xl" />

              <FormularioContacto />
            </div>

            {/* COLUMNA IZQUIERDA en PC: correo, copiar y redes.
                order-2 = en celular va DESPUÉS del formulario; lg:order-1 = en PC a la izquierda */}
            <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col gap-4">

              {/* Botón de correo: abre tu programa de correo.
                  Desde la Fase 4.2 es SECUNDARIO (gris): el violeta sólido es para "Enviar mensaje" */}
              <a
                href={`mailto:${DATOS_PERSONALES.correo}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-superficie-alta/90 border border-borde hover:border-acento/40 text-texto-suave hover:text-texto font-semibold text-xs sm:text-sm font-mono transition-all break-all"
              >
                <Send className="w-4 h-4 shrink-0 text-acento-suave" />
                <span>{DATOS_PERSONALES.correo}</span>
              </a>

              {/* Botón Secundario: Copiar correo al portapapeles.
                  "estaCopiado ? (A) : (B)" = si ya se copió muestra A (check), si no muestra B (copiar).
                  Los <> </> vacíos (Fragment) agrupan ícono + texto sin agregar un div extra */}
              <button
                onClick={copiarCorreo}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-superficie-alta/90 border border-borde hover:border-acento/40 text-texto-suave hover:text-texto font-semibold text-xs sm:text-sm font-mono transition-all"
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

              {/* Enlaces de Redes Sociales. La línea gris de arriba es su "border-t".
                  target="_blank" abre el link en una pestaña nueva */}
              <div className="mt-2 pt-6 border-t border-borde flex flex-wrap items-center justify-center lg:justify-start gap-3">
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
            </div>
          </div>

        </Card>
        </Aparecer>

      </div>
    </section>
  );
};
