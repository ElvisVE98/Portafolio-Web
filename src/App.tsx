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
