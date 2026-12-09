import { useEffect, useState } from 'react';

/**
 * ============================================================================
 * ARCHIVO: src/hooks/useSeccionActiva.ts   (Fase 3.2)
 * PROPÓSITO: Hook propio que responde "¿qué sección está viendo la persona AHORA?"
 *            mientras hace scroll. Devuelve el id de esa sección (p. ej. "projects").
 *
 * LO USA:         src/components/layout/Navbar.tsx (para resaltar el enlace activo)
 * SE CONECTA CON: los id de cada <section> (hero, experience, projects...),
 *                 que ya existen en los archivos de components/sections/
 *
 * ¿CÓMO FUNCIONA? Con IntersectionObserver, una herramienta que trae el NAVEGADOR
 * (no es de React ni de ninguna librería). Se le dice "vigila estos elementos" y
 * el navegador AVISA solo cuando uno entra o sale de una zona de la pantalla.
 * Es mucho más eficiente que escuchar el scroll y medir cada sección a mano.
 *
 *   ┌──────────────────────┐
 *   │                      │  ← 45% superior: se ignora
 *   │══════════════════════│  ← ZONA VIGILADA (franja del medio de la pantalla)
 *   │                      │  ← 50% inferior: se ignora
 *   └──────────────────────┘
 *   La sección que cruza esa franja es la "activa".
 *
 * SEGUNDO PARÁMETRO "ruta" (Fase 5): la página actual (ej: '/' o '/proyectos/tareo').
 * Al ir a la página de un proyecto, las secciones del inicio desaparecen; al
 * volver con "Atrás", React dibuja secciones NUEVAS. El observador seguiría
 * vigilando las viejas (que ya no existen), así que la ruta entra en las
 * dependencias del efecto: si cambia, el observador se apaga y se rehace.
 * ============================================================================
 */
export function useSeccionActiva(idsSecciones: string[], ruta: string): string {
  // Id de la sección activa. Empieza en la primera (el Hero), que es la que se ve al cargar
  const [seccionActiva, setSeccionActiva] = useState(idsSecciones[0] ?? '');

  // useEffect = código que se ejecuta DESPUÉS de dibujar el componente.
  // Aquí se necesita porque las <section> deben existir en la página para poder vigilarlas.
  useEffect(() => {
    // 1. Crear el observador. La función que recibe se ejecuta cada vez que
    //    alguna sección vigilada entra o sale de la zona vigilada.
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          // isIntersecting = true si la sección está cruzando la franja del medio
          if (entrada.isIntersecting) {
            setSeccionActiva(entrada.target.id);
          }
        });
      },
      {
        // rootMargin "achica" la pantalla para el observador: le quita el 45% de
        // arriba y el 50% de abajo, dejando solo una franja del medio (ver dibujo).
        // Así cambia de sección cuando esta llega a la mitad de la pantalla.
        rootMargin: '-45% 0px -50% 0px',
      }
    );

    // 2. Decirle qué vigilar: busca cada sección por su id y la observa
    idsSecciones.forEach((id) => {
      const seccion = document.getElementById(id);
      if (seccion) observador.observe(seccion);
    });

    // 3. LIMPIEZA: la función que devuelve useEffect se ejecuta cuando el componente
    //    desaparece (o antes de volver a ejecutar el efecto). disconnect() apaga el
    //    observador; sin esto seguiría vigilando aunque la Navbar ya no exista.
    return () => observador.disconnect();

    // [idsSecciones, ruta] = volver a ejecutar el efecto solo si cambia la lista de ids
    // (por eso la Navbar define la lista FUERA del componente: es siempre la misma)
    // o si cambia la página (Fase 5: al volver al inicio hay que vigilar las secciones nuevas).
    // En una página sin esas secciones (un proyecto), simplemente no encuentra nada que vigilar.
  }, [idsSecciones, ruta]);

  return seccionActiva;
}
