/**
 * ============================================================================
 * ARCHIVO: src/types/personal.types.ts
 * PROPÓSITO: Define la forma ("el molde") de los datos personales del sitio.
 *
 * LO USA:      src/data/personal.data.ts  (DATOS_PERSONALES: DatosPersonales)
 * LO MUESTRAN: HeroSection, ContactSection, Navbar y Footer
 * ============================================================================
 */

/**
 * Un trozo de texto de la biografía.
 * Sirve para poder poner en negrita solo algunas palabras (ej: tu nombre)
 * sin escribir HTML dentro de los datos.
 */
export interface FragmentoTexto {
  /** El texto tal cual (ojo con los espacios al inicio y al final) */
  texto: string;

  /** Si es true, el Hero lo muestra en negrita y en blanco */
  resaltado?: boolean;
}

/**
 * Una de las mini-cards del Hero (Ubicación / Título / Enfoque).
 */
export interface DatoRapido {
  /**
   * Qué ícono mostrar. Es una "clave" (texto), no el ícono en sí:
   * HeroSection traduce esta clave al ícono real de lucide-react.
   * Así los datos no dependen de una librería visual.
   */
  icono: 'ubicacion' | 'titulo' | 'enfoque';

  /** Texto pequeño en mayúsculas (ej: 'Ubicación') */
  etiqueta: string;

  /** Texto principal (ej: 'Santiago, Chile') */
  valor: string;
}

/**
 * Todos los datos personales del portafolio.
 */
export interface DatosPersonales {
  /** Nombre completo visible en el sitio */
  nombre: string;

  /** Cargo que aparece en la etiqueta sobre la foto del Hero */
  cargo: string;

  /** Primera línea del título grande del Hero */
  titulo: string;

  /** Segunda línea del título del Hero (la que va en color) */
  tituloResaltado: string;

  /** Texto junto al punto parpadeante del Hero */
  textoDisponibilidad: string;

  /** Párrafo de presentación del Hero, dividido en fragmentos */
  biografia: FragmentoTexto[];

  /** Las mini-cards del Hero */
  datosRapidos: DatoRapido[];

  /** Ciudad y país */
  ubicacion: string;

  /** Frase de disponibilidad que aparece en la sección Contacto */
  disponibilidad: string;

  /** Correo de contacto */
  correo: string;

  /**
   * Id del formulario de Formspree (Fase 4.2): los mensajes del formulario de
   * Contacto se envían a https://formspree.io/f/<este id> y llegan a tu correo.
   * Sale del panel de formspree.io (formulario "portafolioweb").
   * No es secreto: siempre queda visible en el navegador.
   */
  idFormularioContacto: string;

  /** Ruta al CV en PDF dentro de public/ */
  rutaCv: string;

  /** Enlaces a redes sociales */
  redesSociales: {
    linkedin: string;
    github: string;
  };
}
