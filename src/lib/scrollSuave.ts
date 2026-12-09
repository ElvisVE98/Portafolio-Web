import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/**
 * ============================================================================
 * ARCHIVO: src/lib/scrollSuave.ts   (Fase 3.3)
 * PROPÓSITO: Activa el SCROLL SUAVE con la librería Lenis: la rueda del mouse
 *            ya no "salta" de a tirones, sino que se desliza con un poco de inercia.
 *
 * LO USAN:
 *   - App.tsx    → llama a iniciarScrollSuave() una vez al cargar (y lo apaga al salir)
 *   - Footer.tsx → llama a irArriba() en el botón "volver arriba"
 *   - pages/ProyectoPage.tsx → llama a irArribaAlInstante() al abrirse (Fase 5)
 *
 * ¿POR QUÉ EN lib/ Y NO EN UN COMPONENTE? No dibuja nada: es configuración.
 * Además guarda la instancia de Lenis en UNA variable compartida, para que el
 * Footer pueda usarla sin pasarla por props entre componentes.
 *
 * QUÉ CUBRE:
 *   - Rueda del mouse / touchpad en PC: suave (en celular se deja el scroll
 *     nativo del teléfono, que ya es suave; así lo trae Lenis por defecto).
 *   - Enlaces internos (#projects, #contact...): la opción "anchors" hace que Lenis
 *     también los recorra suavemente (Navbar, botones del Hero, "Explorar").
 *     Por eso se quitó class="scroll-smooth" de index.html: el scroll suave del
 *     navegador y Lenis competían y el recorrido daba un tirón.
 *   - "Reducir movimiento": si está activado en el sistema, NO se inicia Lenis
 *     y el sitio usa el scroll normal del navegador.
 * ============================================================================
 */

// Cómo se recorre el camino al hacer clic en un enlace "#seccion" o en "volver arriba":
//   - duration: 1.1 s, sin importar la distancia (cerca o lejos tarda lo mismo)
//   - easing: curva "easeInOutCubic" → arranca despacio, acelera y frena suave.
//     t va de 0 (inicio) a 1 (fin) y la función dice qué parte del camino se recorrió.
// (Sin esto, Lenis usaría lerp también aquí: en trayectos largos el primer cuadro
//  daba un salto de cientos de píxeles y el final se hacía eterno.)
const OPCIONES_DESPLAZAMIENTO = {
  duration: 1.1,
  easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
};

// La instancia activa de Lenis (null si no está iniciada o si hay "reducir movimiento")
let lenis: Lenis | null = null;

/**
 * Inicia el scroll suave. Devuelve una función de LIMPIEZA que lo apaga
 * (App.tsx la devuelve desde su useEffect, igual que useSeccionActiva).
 */
export function iniciarScrollSuave(): () => void {
  // matchMedia pregunta al navegador por una preferencia del sistema.
  // Si la persona pidió "reducir movimiento", no se activa nada.
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducirMovimiento) return () => {};

  lenis = new Lenis({
    // lerp = cuánto "persigue" el scroll a su destino en cada cuadro (0 a 1).
    // Más bajo = más suave y lento; más alto = más directo. 0.1 es el valor recomendado
    lerp: 0.1,
    // Los clics en enlaces "#seccion" también se desplazan con Lenis, con la curva de arriba
    anchors: OPCIONES_DESPLAZAMIENTO,
    // autoRaf = Lenis maneja solo su ciclo de animación (requestAnimationFrame);
    // así no hay que escribir ese bucle a mano
    autoRaf: true,
  });

  return () => {
    lenis?.destroy(); // quita los escuchadores y devuelve el scroll normal
    lenis = null;
  };
}

/** Sube suavemente al inicio de la página (botón del Footer). */
export function irArriba(): void {
  if (lenis) {
    lenis.scrollTo(0, OPCIONES_DESPLAZAMIENTO);
  } else {
    // Sin Lenis = la persona pidió "reducir movimiento": salto directo, sin animación
    window.scrollTo({ top: 0 });
  }
}

/**
 * Sube al inicio de la página AL INSTANTE, sin animación (Fase 5).
 * La usa ProyectoPage al abrirse: al hacer clic en un <Link>, React cambia la
 * página pero el scroll quedaría donde estaba (a mitad de la grilla).
 *
 * Es una función aparte (y no un parámetro de irArriba) porque el Footer usa
 * onClick={irArriba}: React le pasaría el evento del clic como primer parámetro.
 */
export function irArribaAlInstante(): void {
  if (lenis) {
    // immediate: true = salta directo, sin recorrido suave.
    // Se usa Lenis (y no window.scrollTo) para que Lenis sepa dónde quedó el scroll
    lenis.scrollTo(0, { immediate: true });
  } else {
    // Sin Lenis: salto directo del navegador
    window.scrollTo(0, 0);
  }
}
