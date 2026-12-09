import React, { useEffect } from 'react';
import { LazyMotion, MotionConfig } from 'motion/react';
import { Routes, Route, Navigate } from 'react-router';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ProyectoPage } from './pages/ProyectoPage';
import { iniciarScrollSuave } from './lib/scrollSuave';

/**
 * App.tsx
 * ============================================================================
 * Componente Raíz de la Aplicación React.
 * Define la estructura general: Barra de navegación superior, la página principal
 * y el pie de página.
 *
 * ANIMACIONES (Fase 3.1): todo el sitio va dentro de dos "configuradores" de Motion:
 *   - LazyMotion: carga SOLO las funciones de animación que usa el sitio (domAnimation:
 *     aparecer, mover, opacidad) y además las baja DESPUÉS, en un archivo aparte
 *     (lib/funcionesMotion.ts). Por eso los componentes usan "m.div" (versión liviana)
 *     y no "motion.div"; "strict" avisa con un error si alguien usa motion.div por error.
 *   - MotionConfig reducedMotion="user": si la persona activó "reducir movimiento"
 *     en su sistema, Motion quita los desplazamientos y deja solo el cambio de opacidad.
 *
 * SCROLL SUAVE (Fase 3.3): el useEffect de abajo enciende Lenis una vez al cargar
 * (ver src/lib/scrollSuave.ts) y lo apaga si App desaparece.
 *
 * RUTAS (Fase 5): en vez de mostrar siempre <HomePage />, un <Routes> elige qué
 * página dibujar según la URL. La lista de rutas vive aquí, en un solo lugar.
 * (El <BrowserRouter> que hace funcionar esto está en main.tsx.)
 * ============================================================================
 */
// Carga DIFERIDA de las funciones de animación: import() pide el archivo
// lib/funcionesMotion.ts recién cuando hace falta, y Vite lo separa en su propio .js.
const cargarFuncionesMotion = () => import('./lib/funcionesMotion').then((modulo) => modulo.default);

export const App: React.FC = () => {
  // Enciende el scroll suave al cargar. iniciarScrollSuave() devuelve la función
  // de limpieza, y useEffect la ejecuta si App desaparece. [] = solo una vez
  useEffect(() => iniciarScrollSuave(), []);

  return (
    // Configuración de Motion para TODO lo que está adentro (ver explicación arriba)
    <LazyMotion features={cargarFuncionesMotion} strict>
    <MotionConfig reducedMotion="user">
    {/* Envoltorio de todo el sitio. Los colores de fondo, texto y selección
        ya vienen del <body> (index.css + index.html), así que aquí solo va el layout. */}
    <div className="min-h-screen flex flex-col justify-between">
      {/* ENLACE "SALTAR AL CONTENIDO" (accesibilidad, Fase 2.3).
          Es lo PRIMERO que encuentra quien navega con Tab: le permite saltarse el menú.
          sr-only = invisible en pantalla (pero el lector de pantalla lo lee).
          focus:not-sr-only = aparece arriba a la izquierda cuando recibe el foco con Tab */}
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-lima focus:text-tinta focus:font-mono focus:text-sm focus:font-bold"
      >
        Saltar al contenido
      </a>

      {/* Barra de navegación superior */}
      <Navbar />

      {/* CONTENIDO SEGÚN LA URL (Fase 5): <Routes> mira la dirección actual y
          dibuja SOLO el <Route> que coincide. Navbar y Footer quedan fuera, por
          eso se ven en todas las páginas. */}
      <Routes>
        {/* "/" = página de inicio con todas las secciones */}
        <Route path="/" element={<HomePage />} />

        {/* "/proyectos/:id" = página de un proyecto. ":id" es un comodín:
            /proyectos/tareo → ProyectoPage lee id = 'tareo' con useParams() */}
        <Route path="/proyectos/:id" element={<ProyectoPage />} />

        {/* "*" = cualquier otra dirección: vuelve al inicio.
            replace = no deja la dirección equivocada en el historial ("Atrás") */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Pie de página */}
      <Footer />
    </div>
    </MotionConfig>
    </LazyMotion>
  );
};

export default App;
