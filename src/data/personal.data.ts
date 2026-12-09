/**
 * ============================================================================
 * ARCHIVO: src/data/personal.data.ts
 * PROPÓSITO: Información personal, datos de contacto, enlaces y biografía.
 *
 * MOLDE:       src/types/personal.types.ts (interface DatosPersonales)
 * LO MUESTRAN: HeroSection   → nombre, cargo, títulos, disponibilidad, biografía, mini-cards
 *              ContactSection → ubicación, disponibilidad, correo, redes
 *              FormularioContacto → id de Formspree y correo (mensaje de error)
 *              Navbar        → ruta del CV
 *              Footer        → nombre, correo, redes
 * ============================================================================
 */

import { DatosPersonales } from '../types/personal.types';

// Valores que se usan en más de un lugar de este archivo.
// Se escriben una sola vez aquí para no repetirlos (y no olvidar cambiar uno).
const NOMBRE = 'Elvis Velasquez';
const UBICACION = 'Santiago, Chile';

export const DATOS_PERSONALES: DatosPersonales = {
  // Tu nombre completo visible
  nombre: NOMBRE,

  // Cargo que aparece en la etiqueta flotante sobre tu foto
  cargo: 'Software Developer',

  // Título principal en el Hero (dos líneas: la segunda va en color)
  titulo: 'Desarrollo Web',
  tituloResaltado: 'Código que resuelve.',

  // Texto del indicador de disponibilidad (junto al punto parpadeante)
  textoDisponibilidad: 'Disponible para nuevos retos (Híbrido / Remoto)',

  // Biografía del Hero, dividida en fragmentos.
  // Los que tienen "resaltado: true" se muestran en negrita y blanco.
  // OJO: los espacios al inicio/final de cada texto son los que separan las palabras.
  biografia: [
    { texto: 'Hola, soy ' },
    { texto: NOMBRE, resaltado: true },
    { texto: '. Ingeniero en Informática egresado de ' },
    { texto: 'Duoc UC', resaltado: true },
    {
      texto:
        ', enfocado en desarrollo Full Stack y tecnologías web modernas. Construyo aplicaciones rápidas, escalables y orientadas a resolver problemas reales de negocio.'
    }
  ],

  // Mini-cards del Hero. "icono" es una clave que HeroSection convierte en ícono
  datosRapidos: [
    { icono: 'ubicacion', etiqueta: 'Ubicación', valor: UBICACION },
    { icono: 'titulo', etiqueta: 'Título', valor: 'Ing. en Informática' },
    { icono: 'enfoque', etiqueta: 'Enfoque', valor: 'Full Stack & Datos' }
  ],

  // Ubicación y disponibilidad laboral (se muestran en Contacto)
  ubicacion: UBICACION,
  disponibilidad: 'Disponible para proyectos de Desarrollo Full Stack, Inteligencia de Negocios, Automatización y Análisis de Datos (Remoto / Híbrido).',

  // Correo de contacto principal
  correo: 'evelasquez_98@hotmail.com',

  // Id del formulario de Formspree (formspree.io → formulario "portafolioweb").
  // El formulario de Contacto envía los mensajes a https://formspree.io/f/xyejkwoz
  idFormularioContacto: 'xyejkwoz',

  // Ruta a tu Curriculum Vitae en PDF (dentro de public/docs/)
  rutaCv: '/docs/CV - Evelasquez.pdf',

  // Redes sociales profesionales
  redesSociales: {
    linkedin: 'https://www.linkedin.com/in/elvisvelasquez-dev',
    github: 'https://github.com/ElvisVE98'
  }
};
