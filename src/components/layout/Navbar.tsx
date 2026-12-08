import React, { useState, useEffect } from 'react';
import { Menu, X, FileDown } from 'lucide-react';
import { DATOS_PERSONALES } from '../../data/personal.data';
import logo from '../../assets/images/logo.webp'; // generado por npm run optimizar-imagenes

/**
 * ============================================================================
 * ARCHIVO: src/components/layout/Navbar.tsx
 * PROPÓSITO: Barra de navegación fija con enlaces y botón de descarga de CV.
 *
 * MAPA VISUAL (barra superior, siempre visible al hacer scroll):
 *   - Izquierda: logo + "Elvis Velásquez" (clic = volver al inicio)
 *   - Derecha en PC (md o más): links a cada sección + botón "Descargar CV"
 *   - Derecha en celular: botón hamburguesa (☰ / ✕) que abre un menú desplegable
 *   - Al bajar más de 20px, la barra se vuelve semitransparente con desenfoque
 *
 * ¿DÓNDE SE EDITA?
 *   - Links del menú → arreglo enlacesNavegacion (más abajo en este archivo).
 *     Cada "ruta" (#hero, #experience...) debe coincidir con el id de una <section>
 *   - Archivo del CV → DATOS_PERSONALES.rutaCv en src/data/personal.data.ts
 *   - Logo → original en recursos-originales/logo.png → npm run optimizar-imagenes
 *     (genera src/assets/images/logo.webp, que es el que se importa aquí)
 *   - Colores → tokens del @theme en src/index.css (bg-fondo, text-texto-suave,
 *     text-acento-suave...). Aquí NO se escriben colores a mano.
 *     El apellido usa un degradado de firma con tokens (acento-suave → acento).
 * ============================================================================
 */
export const Navbar: React.FC = () => {
  // Estado para abrir/cerrar el menú en celulares
  const [estaAbierto, setEstaAbierto] = useState(false);

  // Estado para saber si el usuario hizo scroll hacia abajo y activar el efecto glass
  const [conScroll, setConScroll] = useState(false);

  // useEffect con [] se ejecuta UNA vez al cargar el componente:
  // empieza a "escuchar" el scroll de la ventana y, cada vez que el usuario
  // hace scroll, revisa si bajó más de 20px.
  // El "return" deja de escuchar si el componente desaparece (limpieza).
  useEffect(() => {
    const manejarScroll = () => {
      setConScroll(window.scrollY > 20);
    };

    window.addEventListener('scroll', manejarScroll);
    return () => window.removeEventListener('scroll', manejarScroll);
  }, []);

  // Lista de enlaces de navegación.
  // Se usa dos veces: en el menú de PC y en el menú desplegable de celular
  const enlacesNavegacion = [
    { nombre: 'Inicio', ruta: '#hero' },
    { nombre: 'Trayectoria', ruta: '#experience' },
    { nombre: 'Proyectos', ruta: '#projects' },
    { nombre: 'Certificaciones', ruta: '#certifications' },
    { nombre: 'Contacto', ruta: '#contact' },
  ];

  return (
    // La barra completa. "fixed top-0" la deja pegada arriba siempre.
    // Si conScroll es true: fondo semitransparente + desenfoque; si no: transparente
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        conScroll
          ? 'bg-fondo/50 backdrop-blur-md border-b border-borde shadow-xl shadow-black/40 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo y Nombre (es un link: al hacer clic vuelve a #hero) */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 group text-texto font-bold text-base tracking-tight transition-colors">

          {/*LOGO*/}
          {/* alt="" = imagen DECORATIVA: el enlace ya dice "Elvis Velásquez" en texto,
              así el lector de pantalla no repite el nombre dos veces.
              motion-safe: = el zoom solo ocurre si la persona no pidió "menos movimiento" */}
          <img
          src={logo}
          alt=""
          className="w-8 h-8 object-contain rounded-lg transition-transform duration-300 motion-safe:group-hover:scale-105">
          </img>
           
          {/*NOMBRE*/}
          <span className="font-titulo text-2xl">
            Elvis{' '}
            {/* Apellido con DEGRADADO DE FIRMA (uno de los 2 únicos degradados de texto del sitio):
                violeta claro → violeta de marca. bg-clip-text recorta el degradado con la
                forma de las letras y text-transparent deja ver ese fondo a través del texto */}
            <span className="bg-linear-to-r from-acento-suave to-acento bg-clip-text text-transparent font-extrabold">
              Velásquez
            </span>
          </span>
        </a>


        {/* Enlaces para pantalla de computador.
            "hidden md:flex" = oculto en celular, visible desde md (tablet/PC) */}
        {/* aria-label: nombre del menú para lectores de pantalla ("navegación principal") */}
        <nav aria-label="Principal" className="hidden md:flex items-center gap-7">
          {enlacesNavegacion.map((enlace) => (
            <a
              key={enlace.nombre}
              href={enlace.ruta}
              className="text-xs font-mono text-texto-suave hover:text-acento-suave transition-colors py-1"
            >
              {enlace.nombre}
            </a>
          ))}


          {/* Botón Descargar CV */}
          <a
            href={DATOS_PERSONALES.rutaCv}
            target="_blank"
            rel="noopener noreferrer"
            download="CV - Evelasquez.pdf"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-bold rounded-lg bg-texto hover:bg-superficie-alta hover:shadow-brillo motion-safe:hover:-translate-y-0.5 hover:text-texto text-tinta shadow-sm transition-all"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Descargar CV</span>
          </a>
        </nav>

        {/* Botón hamburguesa para celulares ("md:hidden" = se oculta desde md).
            Al hacer clic invierte estaAbierto; muestra ✕ si está abierto y ☰ si está cerrado.
            Accesibilidad:
              - aria-expanded: le dice al lector de pantalla si el menú está abierto o cerrado
              - aria-controls: indica QUÉ elemento abre (el menú con id="menu-movil")
              - aria-label cambia según el estado ("Abrir" / "Cerrar")
              - Sin focus:outline-none: el foco se ve con el estilo común de index.css (bloque 6) */}
        <div className="md:hidden">
          <button
            onClick={() => setEstaAbierto(!estaAbierto)}
            className="p-2 rounded-lg bg-superficie-alta border border-borde text-texto-suave hover:text-texto"
            aria-label={estaAbierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={estaAbierto}
            aria-controls="menu-movil"
          >
            {estaAbierto ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú desplegable en celulares (solo existe mientras estaAbierto es true).
          Cada link cierra el menú al hacer clic (onClick → setEstaAbierto(false)) */}
      {estaAbierto && (
        <nav id="menu-movil" aria-label="Menú móvil" className="md:hidden bg-fondo/98 backdrop-blur-2xl border-b border-borde px-6 py-6 space-y-3 shadow-2xl">
          {enlacesNavegacion.map((enlace) => (
            <a
              key={enlace.nombre}
              href={enlace.ruta}
              onClick={() => setEstaAbierto(false)}
              className="block text-sm font-mono text-texto-suave hover:text-acento-suave transition-colors py-2 border-b border-borde"
            >
              {enlace.nombre}
            </a>
          ))}
          {/* Botón "Descargar CV" versión celular (ancho completo) */}
          <div className="pt-2">
            <a
              href={DATOS_PERSONALES.rutaCv}
              target="_blank"
              rel="noopener noreferrer"
              download="CV - Evelasquez.pdf"
              onClick={() => setEstaAbierto(false)}
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-xs font-mono font-bold rounded-lg bg-texto text-tinta shadow-md"
            >
              <FileDown className="w-4 h-4" />
              <span>Descargar CV</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
