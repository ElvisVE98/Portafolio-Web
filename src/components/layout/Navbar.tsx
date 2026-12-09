import React, { useState, useEffect } from 'react';
import { Menu, X, FileDown } from 'lucide-react';
import { DATOS_PERSONALES } from '../../data/personal.data';
import { useLocation } from 'react-router';
import { useSeccionActiva } from '../../hooks/useSeccionActiva';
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
 *   - El enlace de la sección que se está viendo queda resaltado (Fase 3.2):
 *     texto claro + rayita violeta debajo (PC) o barrita a la izquierda (celular)
 *   - En la página de un proyecto (Fase 5) se ve igual, pero sus enlaces llevan
 *     al inicio ('/#projects' en vez de '#projects') y ninguno queda marcado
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
// Lista de enlaces de navegación.
// Se usa dos veces: en el menú de PC y en el menú desplegable de celular.
// Está FUERA del componente (Fase 3.2) para que sea siempre el MISMO arreglo: si estuviera
// adentro, React crearía uno nuevo en cada redibujo y useSeccionActiva reiniciaría su
// observador cada vez (su useEffect depende de la lista)
const enlacesNavegacion = [
  { nombre: 'Inicio', ruta: '#hero' },
  { nombre: 'Trayectoria', ruta: '#experience' },
  { nombre: 'Proyectos', ruta: '#projects' },
  { nombre: 'Certificaciones', ruta: '#certifications' },
  { nombre: 'Contacto', ruta: '#contact' },
];

// Los ids de las secciones que vigila useSeccionActiva: la ruta sin el "#" ('#hero' → 'hero')
const IDS_SECCIONES = enlacesNavegacion.map((enlace) => enlace.ruta.slice(1));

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

  // ¿En qué página estamos? (Fase 5). useLocation() de react-router devuelve la
  // dirección actual; pathname es la parte de la ruta: '/' o '/proyectos/tareo'
  const { pathname } = useLocation();
  const enInicio = pathname === '/';

  // Las secciones (#projects, #contact...) solo existen en el inicio:
  //   - en el inicio: '#projects' → Lenis baja suave hasta la sección (como siempre)
  //   - en otra página: '/#projects' → el navegador carga el inicio y baja a esa sección
  const prefijoEnlace = enInicio ? '' : '/';

  // ¿Qué sección se está viendo ahora? (Fase 3.2). Devuelve su id, p. ej. "projects".
  // Toda la lógica (IntersectionObserver) vive en el hook; aquí solo se usa el resultado.
  // pathname (Fase 5): si cambia la página, el hook vuelve a buscar las secciones
  const seccionActiva = useSeccionActiva(IDS_SECCIONES, pathname);

  // ¿Este enlace es el de la sección que se está viendo? Se compara su ruta
  // ('#projects') con el id activo ('projects') agregándole el "#".
  // Fuera del inicio no hay secciones a la vista, así que ninguno queda marcado
  const esEnlaceActivo = (ruta: string) => enInicio && ruta === `#${seccionActiva}`;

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
        
        {/* Logo y Nombre (es un link: al hacer clic vuelve a #hero;
            desde la página de un proyecto, a /#hero) */}
        <a
          href={`${prefijoEnlace}#hero`}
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
          {/* Un enlace por sección. href: '#projects' en el inicio, '/#projects' en otra página */}
          {enlacesNavegacion.map((enlace) => {
            const esActivo = esEnlaceActivo(enlace.ruta);

            return (
              <a
                key={enlace.nombre}
                href={`${prefijoEnlace}${enlace.ruta}`}
                // aria-current: el lector de pantalla anuncia "actual" en el enlace activo.
                // undefined = el atributo no se escribe en los demás
                aria-current={esActivo ? 'true' : undefined}
                // relative: para ubicar la rayita (absolute) justo debajo del texto
                className={`relative text-xs font-mono transition-colors py-1 ${
                  esActivo ? 'text-texto' : 'text-texto-suave hover:text-acento-suave'
                }`}
              >
                {enlace.nombre}
                {/* RAYITA VIOLETA bajo el enlace activo. Siempre existe, pero en los inactivos
                    está "aplastada" a ancho 0 (scale-x-0). Al activarse crece a su ancho
                    completo (scale-x-100) desde la izquierda (origin-left) con una transición.
                    aria-hidden: es solo decorativa */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 -bottom-0.5 h-0.5 w-full rounded-full bg-acento-suave origin-left transition-transform duration-300 ${
                    esActivo ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}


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
          {/* Igual que en PC: el enlace activo va en texto claro, con una barrita
              violeta a la izquierda (border-l) en vez de la rayita de abajo */}
          {enlacesNavegacion.map((enlace) => {
            const esActivo = esEnlaceActivo(enlace.ruta);

            return (
              <a
                key={enlace.nombre}
                href={`${prefijoEnlace}${enlace.ruta}`}
                onClick={() => setEstaAbierto(false)}
                aria-current={esActivo ? 'true' : undefined}
                className={`block text-sm font-mono transition-colors py-2 pl-3 border-b border-l-2 border-b-borde ${
                  esActivo
                    ? 'text-texto border-l-acento-suave'
                    : 'text-texto-suave hover:text-acento-suave border-l-transparent'
                }`}
              >
                {enlace.nombre}
              </a>
            );
          })}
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
