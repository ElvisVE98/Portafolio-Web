import React from 'react';
import { ArrowRight, MapPin, GraduationCap, Code2, Send, ChevronDown, type LucideIcon } from 'lucide-react';
import { DATOS_PERSONALES } from '../../data/personal.data';
import { DatoRapido } from '../../types/personal.types';
import { Aparecer } from '../ui/Aparecer';
import profilePhoto from '../../assets/images/foto-retrato.webp'; // generado por npm run optimizar-imagenes

// "Diccionario" que traduce la clave de cada mini-card (escrita en los datos)
// al ícono real de lucide-react. Record<A, B> = un objeto cuyas claves son A
// y sus valores son B. TypeScript avisa si falta alguna clave.
const ICONOS_DATOS_RAPIDOS: Record<DatoRapido['icono'], LucideIcon> = {
  ubicacion: MapPin,
  titulo: GraduationCap,
  enfoque: Code2,
};

/**
 * ============================================================================
 * ARCHIVO: src/components/sections/HeroSection.tsx
 * PROPÓSITO: Sección principal de bienvenida a pantalla completa.
 *
 * MAPA VISUAL (lo primero que se ve al abrir el sitio):
 *   - Fondo: imagen public/hero.webp + capa oscura encima para que se lea el texto
 *   - COLUMNA IZQUIERDA (en PC ocupa 7 de 12 columnas):
 *       1. Punto parpadeante + texto de disponibilidad
 *       2. Título grande (2 líneas, la segunda en morado)
 *       3. Párrafo "Hola, soy ..."
 *       4. Tres mini-cards: Ubicación / Título / Enfoque
 *       5. Botones "Ver Proyectos" (lima, el principal) y "Contáctame" (oscuro)
 *   - COLUMNA DERECHA (5 de 12 columnas): foto de perfil con marco,
 *     esquinas decorativas y etiqueta flotante con tu nombre
 *   - Abajo al centro: "Explorar" con flecha que rebota
 *   En celular las dos columnas quedan una debajo de la otra.
 *
 * ¿DÓNDE SE EDITA EL CONTENIDO?
 *   - Todos los textos (nombre, títulos, biografía, mini-cards...) → src/data/personal.data.ts
 *   - Foto de perfil → original en recursos-originales/foto-retrato.jpeg → npm run optimizar-imagenes
 *   - Imagen de fondo → original en recursos-originales/hero.jpg → npm run optimizar-imagenes
 *   Solo los textos de los botones ("Ver Proyectos", "Contáctame") están aquí.
 *
 * ANIMACIÓN DE ENTRADA (Fase 3.1): apenas carga la página, cada bloque entra en
 * cascada con <Aparecer alCargar retraso={...}>: disponibilidad (0) → título (0,1)
 * → biografía (0,2) → mini-cards (0,3) → botones (0,4); la foto en 0,25 y
 * "Explorar" al final (0,6). Para cambiar el orden, se cambian esos retrasos.
 *
 * ARCHIVOS CONECTADOS: data/personal.data.ts, types/personal.types.ts, ui/Aparecer.tsx
 * ============================================================================
 */
export const HeroSection: React.FC = () => {
  return (
    // id="hero" es el ancla del link "Inicio" y del logo del Navbar.
    // min-h-screen = ocupa como mínimo toda la altura de la pantalla
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url('/hero.webp')` }}
    >
      {/* Capa Overlay: Oscurece la foto con degradado para legibilidad perfecta */}
      <div className="absolute inset-0 bg-linear-to-r from-fondo/95 via-fondo/80 to-fondo/40 z-0 pointer-events-none" />

      {/* Contenedor centrado. relative z-10 lo pone POR ENCIMA de la capa oscura */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto relative z-10">
        {/* Grilla de 2 columnas: 1 columna en celular, 12 columnas virtuales desde lg (PC) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* =================================================================
              COLUMNA IZQUIERDA: Presentación personal
             ================================================================= */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Texto de disponibilidad con degradado llamativo (entra primero: retraso 0) */}
            <Aparecer alCargar className="flex items-center gap-2.5">
              {/* Punto LIMA de "disponible" con onda de radar (animate-ping).
                  La lima reemplaza al verde: mismo significado ("activo"), pero de la paleta */}
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lima/60" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-lima" />
              </span>

              {/* DEGRADADO DE FIRMA: nace en LIMA (igual que el punto de al lado) y termina en
                  violeta. Une el punto "disponible" con el texto y usa solo colores de la paleta */}
              <span className="text-xs sm:text-sm font-mono font-bold tracking-wide bg-linear-to-r from-lima to-acento-suave bg-clip-text text-transparent">
                {DATOS_PERSONALES.textoDisponibilidad}
              </span>
            </Aparecer>

            {/* Título Principal (retraso 0,1). Es el elemento MÁS GRANDE de la primera pantalla
                (el "LCP" que mide Lighthouse), por eso entra casi de inmediato */}
            <Aparecer alCargar retraso={0.1}>
            <h1 className="font-titulo text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-texto leading-tight">
              {DATOS_PERSONALES.titulo} <br />
              {/* acento-suave (no acento): es TEXTO sobre fondo oscuro */}
              <span className="text-acento-suave">
                {DATOS_PERSONALES.tituloResaltado}
              </span>
            </h1>
            </Aparecer>

            {/* Párrafo de Biografía.
                Recorre los fragmentos de DATOS_PERSONALES.biografia:
                los que tienen "resaltado" van en <strong> (negrita blanca), el resto como texto normal.
                Entra en 0,2 s */}
            <Aparecer alCargar retraso={0.2}>
            <p className="text-base sm:text-lg text-texto-suave leading-relaxed font-light">
              {DATOS_PERSONALES.biografia.map((fragmento, indice) =>
                fragmento.resaltado ? (
                  <strong key={indice} className="font-semibold text-texto">{fragmento.texto}</strong>
                ) : (
                  <span key={indice}>{fragmento.texto}</span>
                )
              )}
            </p>
            </Aparecer>

            {/* Micro-tarjetas de datos rápidos (3 en fila desde sm:, una debajo de otra en celular).
                Antes eran 3 bloques copiados; ahora un .map dibuja una por cada elemento de datosRapidos.
                Entran juntas en 0,3 s */}
            <Aparecer alCargar retraso={0.3} className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {DATOS_PERSONALES.datosRapidos.map((dato) => {
                // Busca en el diccionario el ícono que corresponde a esta mini-card.
                // Va con mayúscula porque se usa como componente: <Icono />
                const Icono = ICONOS_DATOS_RAPIDOS[dato.icono];

                return (
                  // Mini-card: ícono morado a la izquierda, etiqueta + valor a la derecha
                  <div key={dato.icono} className="flex items-center gap-2.5 p-3 rounded-xl bg-superficie-alta/80 border border-borde">
                    <Icono className="w-4 h-4 text-acento-suave shrink-0" />
                    <div>
                      <p className="text-[10px] font-mono uppercase text-texto-tenue">{dato.etiqueta}</p>
                      <p className="text-xs font-semibold text-texto-suave">{dato.valor}</p>
                    </div>
                  </div>
                );
              })}
            </Aparecer>

            {/* Botones de Acción (entran en 0,4 s) */}
            <Aparecer alCargar retraso={0.4} className="flex flex-wrap items-center gap-4 pt-2">
              {/* Botón PRINCIPAL en LIMA: salta a la sección de Proyectos (#projects).
                  Es el punto más llamativo de la pantalla, a propósito: lleva la mirada
                  a los proyectos. Texto SIEMPRE text-tinta (oscuro) sobre la lima.
                  hover:brightness-110 = se aclara un poco al pasar el mouse */}
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-lima hover:brightness-110 text-tinta font-bold text-xs sm:text-sm font-mono shadow-lg transition-all"
              >
                <span>Ver Proyectos</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* Botón oscuro: salta a la sección de Contacto (#contact) */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-superficie-alta border border-borde hover:border-acento/40 text-texto-suave hover:text-texto font-semibold text-xs sm:text-sm font-mono transition-all"
              >
                <Send className="w-3.5 h-3.5 text-acento-suave" />
                <span>Contáctame</span>
              </a>
            </Aparecer>

          </div>

          {/* =================================================================
              COLUMNA DERECHA: Foto de perfil con marco carbón (entra en 0,25 s)
             ================================================================= */}
          <Aparecer alCargar retraso={0.25} className="lg:col-span-5 flex justify-center">
            <div className="relative">
              
              {/* Esquinas decorativas sutiles */}
              <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-acento-suave/80 z-20" />
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-acento-suave/80 z-20" />

              {/* Marco de la foto */}
              <div className="relative rounded-2xl overflow-hidden border border-borde bg-superficie-alta/90 p-2.5 shadow-2xl">
                <img
                  src={profilePhoto}
                  alt={`Foto de ${DATOS_PERSONALES.nombre}`}
                  className="w-72 h-80 sm:w-80 sm:h-96 object-cover rounded-xl"
                />

                {/* Etiqueta flotante inferior (sobre la foto): nombre + cargo + punto lima de "disponible" */}
                <div className="absolute bottom-5 left-5 right-5 p-3 rounded-xl bg-fondo/90 backdrop-blur-md border border-borde flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-texto leading-none">{DATOS_PERSONALES.nombre}</p>
                    <p className="text-[10px] font-mono text-texto-tenue mt-0.5">{DATOS_PERSONALES.cargo}</p>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-lima" />
                </div>
              </div>

            </div>
          </Aparecer>

        </div>
      </div>

      {/* Indicador de scroll inferior animado: "Explorar" + flecha que rebota (animate-bounce).
          Al hacer clic salta a la cinta de tecnologías (#tech-stack). Entra al final (0,6 s) */}
      <Aparecer alCargar retraso={0.6} className="w-full flex justify-center pt-8 relative z-10">
        <a
          href="#tech-stack"
          className="inline-flex flex-col items-center gap-1 text-[11px] font-mono text-texto-tenue hover:text-texto transition-colors"
        >
          {/* Sin aria-label: el texto visible "Explorar" ya es su nombre. (Lighthouse 2.4: si el
              aria-label no contiene el texto visible, quien usa control por voz dice "Explorar" y no funciona) */}
          <span>Explorar</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </Aparecer>

    </section>
  );
};
