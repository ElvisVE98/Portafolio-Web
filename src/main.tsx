import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';
import './index.css';

/**
 * main.tsx
 * ============================================================================
 * Punto de entrada principal de React en el navegador.
 * Busca el elemento '#root' en index.html y renderiza la aplicación con StrictMode.
 *
 * ¿POR QUÉ BrowserRouter? (Fase 5)
 * Es el "cerebro" de las rutas: vigila la dirección (URL) del navegador y se
 * la cuenta a todos los componentes de adentro. Sin él, `Routes`, `Link`,
 * `useParams` y `useLocation` no funcionan. Por eso envuelve a TODA la app,
 * aquí arriba, y las rutas en sí se eligen en App.tsx.
 * ============================================================================
 */
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    {/* Router: entrega la URL actual a toda la app */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
