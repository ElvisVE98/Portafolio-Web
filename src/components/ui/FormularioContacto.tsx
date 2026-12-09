import React, { useState } from 'react';
import { Send, Check, AlertCircle } from 'lucide-react';
import { DATOS_PERSONALES } from '../../data/personal.data';

/**
 * ============================================================================
 * ARCHIVO: src/components/ui/FormularioContacto.tsx
 * PROPÓSITO: Formulario de contacto real (Fase 4.2). Envía el mensaje a
 *            Formspree con fetch, y Formspree lo reenvía a tu correo.
 *
 * MAPA VISUAL (de arriba hacia abajo en pantalla):
 *   Todo va dentro de un PANEL DE VIDRIO (tinte claro translúcido + desenfoque + borde violeta)
 *   1. Campos "Nombre" y "Correo" (lado a lado desde tablet)
 *   2. Campo "Mensaje" (área de texto)
 *   (campo trampa "_gotcha": invisible, solo lo llenan los bots)
 *   3. Botón violeta a todo el ancho "Enviar mensaje" ("Enviando…" mientras se envía)
 *   4. Zona de aviso: "¡Mensaje enviado!" (check) o el error (alerta)
 *
 * ¿DÓNDE SE EDITA EL CONTENIDO? → src/data/personal.data.ts
 *   - idFormularioContacto → a qué formulario de Formspree se envía
 *   - correo               → el que se muestra si el envío falla
 *   Los textos fijos (etiquetas de los campos, botón, avisos) están en este archivo.
 *
 * CÓMO FUNCIONA (los 4 estados de envío):
 *   'inactivo' → formulario normal
 *   'enviando' → botón desactivado con "Enviando…" (evita enviar dos veces)
 *   'enviado'  → el formulario se vacía y aparece el aviso con check
 *   'error'    → aviso de error; el texto NO se borra, para no perder lo escrito
 *
 * ARCHIVOS CONECTADOS:
 *   - data/personal.data.ts           → id de Formspree y correo
 *   - sections/ContactSection.tsx     → coloca este formulario en la card de Contacto
 * ============================================================================
 */

/** Los 4 momentos posibles del envío (ver tabla de arriba) */
type EstadoEnvio = 'inactivo' | 'enviando' | 'enviado' | 'error';

// Panel de VIDRIO ESMERILADO que envuelve el formulario. Un vidrio se nota por 3 cosas:
//   1. Un tinte CLARO y translúcido (no oscuro): degradado del color "texto" al 8% → 2%,
//      como el reflejo de la luz en un vidrio (más brillante arriba a la izquierda).
//   2. backdrop-blur-xl: desenfoca lo que hay detrás. Para que se vea, detrás hay manchas
//      violetas decorativas (las pone ContactSection en la columna del formulario).
//   3. Un borde violeta fino (acento/30) + una línea interior clara (ring-inset) que marca el canto.
const CLASES_PANEL =
  'rounded-2xl bg-linear-to-br from-texto/8 to-texto/2 backdrop-blur-xl border border-acento/30 ring-1 ring-inset ring-texto/5 shadow-xl shadow-black/40 p-5 sm:p-6';

// Clases compartidas por los 3 campos (solo tokens de color).
// Fondo semitransparente (/60) para que se note el vidrio del panel; al escribir se vuelve
// sólido y el borde se tiñe de violeta (focus:border-acento/60). hover: insinúa el violeta.
// Sin outline-none: el anillo de foco global (bloque 6 de index.css) sigue funcionando.
const CLASES_CAMPO =
  'w-full px-4 py-3 rounded-xl bg-superficie-alta/60 border border-borde hover:border-acento/30 focus:border-acento/60 focus:bg-superficie-alta text-texto text-sm placeholder:text-texto-tenue transition-colors';

// Clases de las etiquetas (<label>) que van sobre cada campo.
// Mismo estilo que las fechas y los títulos chicos del sitio (mono, mayúsculas, espaciado)
const CLASES_ETIQUETA = 'block mb-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-texto-tenue';

export const FormularioContacto: React.FC = () => {
  // FORMULARIO "CONTROLADO": cada campo guarda su valor en un useState.
  // React es el "dueño" del valor: así se puede validar y vaciar el formulario.
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');

  // Campo trampa (honeypot): una persona nunca lo ve ni lo llena; un bot sí.
  // Formspree descarta los envíos que lo traen lleno.
  const [trampa, setTrampa] = useState('');

  // En qué momento del envío estamos (empieza en 'inactivo')
  const [estado, setEstado] = useState<EstadoEnvio>('inactivo');

  // Si el mensaje ya se envió y la persona vuelve a escribir, el aviso de
  // "¡Mensaje enviado!" se quita (vuelve a 'inactivo').
  // Recibe la función "set" del campo que cambió y le pasa el nuevo valor.
  const alEscribir = (cambiarValor: (valor: string) => void) =>
    (evento: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      cambiarValor(evento.target.value);
      if (estado === 'enviado') setEstado('inactivo');
    };

  // Se ejecuta al apretar "Enviar mensaje" (o Enter en un campo)
  const enviarFormulario = async (evento: React.FormEvent<HTMLFormElement>) => {
    // Sin esto, el navegador recargaría la página (el comportamiento antiguo de los formularios)
    evento.preventDefault();

    // Comprobación propia: el navegador ya frena los campos vacíos (required),
    // pero un campo con solo espacios pasaría. .trim() quita los espacios de los bordes.
    if (!nombre.trim() || !correo.trim() || !mensaje.trim()) return;

    setEstado('enviando');

    try {
      const respuesta = await fetch(`https://formspree.io/f/${DATOS_PERSONALES.idFormularioContacto}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',          // queremos la respuesta en JSON (no una página)
          'Content-Type': 'application/json',  // le enviamos los datos en JSON
        },
        // La clave "email" (no "correo") hace que Formspree use ese correo como
        // "responder a": contestas el aviso con un clic.
        body: JSON.stringify({ nombre, email: correo, mensaje, _gotcha: trampa }),
      });

      if (respuesta.ok) {
        // Todo bien: aviso de éxito y formulario vacío
        setEstado('enviado');
        setNombre('');
        setCorreo('');
        setMensaje('');
      } else {
        // Formspree respondió, pero con un error (ej: id equivocado)
        setEstado('error');
      }
    } catch {
      // No hubo respuesta (sin internet, servidor caído...)
      setEstado('error');
    }
  };

  const estaEnviando = estado === 'enviando';

  return (
    // noValidate NO se usa: queremos que el navegador valide primero (required, type="email", minLength)
    // El <form> ES el panel de vidrio (CLASES_PANEL)
    <form onSubmit={enviarFormulario} className={`${CLASES_PANEL} space-y-4 text-left`}>

      {/* Fila con Nombre y Correo: uno debajo del otro en celular; lado a lado desde sm */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

      {/* Campo Nombre. htmlFor (label) = id (input): al hacer clic en la etiqueta se enfoca el campo,
          y el lector de pantalla lee "Nombre" al llegar al campo */}
      <div>
        <label htmlFor="contacto-nombre" className={CLASES_ETIQUETA}>Nombre</label>
        <input
          id="contacto-nombre"
          name="nombre"
          type="text"
          required
          autoComplete="name"
          placeholder="Tu nombre"
          value={nombre}
          onChange={alEscribir(setNombre)}
          className={CLASES_CAMPO}
        />
      </div>

      {/* Campo Correo. type="email": el navegador revisa que tenga forma de correo */}
      <div>
        <label htmlFor="contacto-correo" className={CLASES_ETIQUETA}>Correo</label>
        <input
          id="contacto-correo"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="tu@correo.com"
          value={correo}
          onChange={alEscribir(setCorreo)}
          className={CLASES_CAMPO}
        />
      </div>

      </div>

      {/* Campo Mensaje. minLength={10}: el navegador pide al menos 10 caracteres */}
      <div>
        <label htmlFor="contacto-mensaje" className={CLASES_ETIQUETA}>Mensaje</label>
        <textarea
          id="contacto-mensaje"
          name="mensaje"
          required
          minLength={10}
          rows={5}
          placeholder="Cuéntame sobre tu proyecto o la oportunidad"
          value={mensaje}
          onChange={alEscribir(setMensaje)}
          className={`${CLASES_CAMPO} resize-y`}
        />
      </div>

      {/* Campo trampa (honeypot). Escondido para todos: hidden (no se ve), tabIndex={-1}
          (Tab no llega), aria-hidden (el lector de pantalla no lo anuncia) y autoComplete="off"
          (el navegador no lo rellena solo). Solo un bot lo llenaría */}
      <input
        type="text"
        name="_gotcha"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={trampa}
        onChange={(evento) => setTrampa(evento.target.value)}
      />

      {/* Botón de envío: violeta sólido y a todo el ancho del panel (el botón principal
          de la card; NO lima, que es del Hero).
          disabled mientras se envía: no se puede mandar dos veces */}
      <button
        type="submit"
        disabled={estaEnviando}
        className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-acento hover:brightness-110 text-texto font-bold text-xs sm:text-sm font-mono shadow-lg hover:shadow-brillo motion-safe:hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-wait disabled:hover:shadow-none disabled:hover:translate-y-0"
      >
        <Send className="w-4 h-4" />
        <span>{estaEnviando ? 'Enviando…' : 'Enviar mensaje'}</span>
      </button>

      {/* Zona de avisos. aria-live="polite": el lector de pantalla lee lo que aparezca aquí.
          Existe SIEMPRE (vacía en 'inactivo' y 'enviando'): si se creara recién al cambiar
          el estado, el lector de pantalla no la anunciaría */}
      <div aria-live="polite" className="min-h-5">
        {estado === 'enviado' && (
          <p className="flex items-center gap-2 text-sm text-acento-suave">
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>¡Mensaje enviado! Te respondo pronto.</span>
          </p>
        )}

        {estado === 'error' && (
          <p className="flex items-start gap-2 text-sm text-texto-suave">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-acento-suave" aria-hidden="true" />
            <span>
              No se pudo enviar. Escríbeme directo a{' '}
              <a
                href={`mailto:${DATOS_PERSONALES.correo}`}
                className="text-acento-suave font-semibold underline underline-offset-2 break-all"
              >
                {DATOS_PERSONALES.correo}
              </a>
              .
            </span>
          </p>
        )}
      </div>
    </form>
  );
};
