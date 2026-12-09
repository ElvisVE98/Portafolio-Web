/**
 * ============================================================================
 * ARCHIVO: src/lib/funcionesMotion.ts   (Fase 3.1)
 * PROPÓSITO: Exporta las "funciones de animación" de Motion (domAnimation) en un
 *            archivo APARTE, para que se descarguen DESPUÉS de mostrar la página.
 *
 * ¿POR QUÉ UN ARCHIVO SOLO PARA ESTO?
 *   App.tsx lo carga con import() dinámico: Vite lo separa en su propio archivo .js
 *   y el navegador lo baja en segundo plano. Así la página se dibuja sin esperar
 *   a la librería de animaciones (mejor nota de rendimiento en Lighthouse).
 * ============================================================================
 */
import { domAnimation } from 'motion/react';

export default domAnimation;
