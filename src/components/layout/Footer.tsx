import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../ui/SocialIcons';
import { DATOS_PERSONALES } from '../../data/personal.data';
// irArriba: sube suavemente al inicio (con Lenis si está activo). Ver src/lib/scrollSuave.ts
import { irArriba } from '../../lib/scrollSuave';

/**
 * ============================================================================
 * ARCHIVO: src/components/layout/Footer.tsx
 * PROPÓSITO: Pie de página que se fusiona con la sección de contacto en púrpura.
 *
 * MAPA VISUAL (última franja de la página):
 *   - Izquierda: "Diseñado & Desarrollado por ..." + tecnologías y año
 *   - Derecha: íconos de LinkedIn, GitHub, correo y botón ↑ "Volver arriba"
 *   En celular todo queda centrado y en columna.
 *
 * ¿DÓNDE SE EDITA? Nombre, correo y links → src/data/personal.data.ts
 * ============================================================================
 */
export const Footer: React.FC = () => {
  // Año actual calculado automáticamente (no hay que cambiarlo cada año)
  const anioActual = new Date().getFullYear();

  return (
    // Fondo bg-superficie/50: la misma franja apenas más clara que la cinta de tecnologías
    <footer className="border-t border-borde bg-superficie/50 py-12 text-texto-tenue">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Créditos y autor */}
        <div className="text-center md:text-left">
          <p className="text-sm font-medium text-texto-suave">
            Diseñado & Desarrollado por <span className="text-acento-suave font-semibold">{DATOS_PERSONALES.nombre}</span>
          </p>
          <p className="text-xs text-texto-tenue mt-1 font-mono">
            React 19 • TypeScript • Tailwind CSS • © {anioActual}
          </p>
        </div>

        {/* Enlaces a redes sociales y botón para volver arriba */}
        <div className="flex items-center gap-3">
          {/* Ícono LinkedIn */}
          <a
            href={DATOS_PERSONALES.redesSociales.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-superficie-alta/80 border border-borde text-texto-tenue hover:text-acento-suave hover:border-acento/40 transition-all"
            aria-label="LinkedIn de Elvis Velásquez"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          {/* Ícono GitHub */}
          <a
            href={DATOS_PERSONALES.redesSociales.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-superficie-alta/80 border border-borde text-texto-tenue hover:text-acento-suave hover:border-acento/40 transition-all"
            aria-label="GitHub de Elvis Velásquez"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          {/* Ícono de correo (mailto: abre el programa de correo del visitante) */}
          <a
            href={`mailto:${DATOS_PERSONALES.correo}`}
            className="p-2.5 rounded-xl bg-superficie-alta/80 border border-borde text-texto-tenue hover:text-acento-suave hover:border-acento/40 transition-all"
            aria-label="Enviar correo"
          >
            <Mail className="w-4 h-4" />
          </a>

          {/* Botón morado ↑ "Volver arriba" (ejecuta la función irArriba) */}
          <button
            onClick={irArriba}
            className="p-2.5 rounded-xl bg-acento/10 border border-acento/30 text-acento-suave hover:bg-acento/20 hover:border-acento-suave hover:shadow-brillo motion-safe:hover:-translate-y-0.5 transition-all ml-2"
            aria-label="Volver arriba"
            title="Volver arriba"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
