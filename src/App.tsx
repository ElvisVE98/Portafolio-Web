import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';

/**
 * App.tsx
 * ============================================================================
 * Componente Raíz de la Aplicación React.
 * Define la estructura general: Barra de navegación superior, la página principal
 * y el pie de página.
 * ============================================================================
 */
export const App: React.FC = () => {
  return (
    // Envoltorio de todo el sitio. Los colores de fondo, texto y selección
    // ya vienen del <body> (index.css + index.html), así que aquí solo va el layout.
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

      {/* Contenido de la página */}
      <HomePage />

      {/* Pie de página */}
      <Footer />
    </div>
  );
};

export default App;
