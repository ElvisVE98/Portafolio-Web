import React, { useEffect } from 'react';
import { useParams } from 'react-router';
import { irArribaAlInstante } from '../lib/scrollSuave';
import { ExternalLink, FolderGit2, Image as ImageIcon } from 'lucide-react';
import { PROYECTOS } from '../data/proyectos.data';
import { Proyecto } from '../types/proyectos.types';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Aparecer } from '../components/ui/Aparecer';
import { EtiquetaTipo } from '../components/ui/EtiquetaTipo';
import { CasoEstudio } from '../components/ui/CasoEstudio';

/**
 * ============================================================================
 * ARCHIVO: src/pages/ProyectoPage.tsx
 * PROPÓSITO: Página de detalle de UN proyecto (Fase 5). Se abre en la
 *            dirección /proyectos/<id> (ej: /proyectos/tareo).
 *
 * CÓMO SABE QUÉ PROYECTO MOSTRAR:
 *   1. App.tsx tiene la ruta <Route path="/proyectos/:id" ... />.
 *      ":id" es un comodín: lo que se escriba ahí se guarda con el nombre "id".
 *   2. useParams() lee ese trozo de la URL:  /proyectos/tareo → id = 'tareo'
 *   3. PROYECTOS.find(...) busca en los datos el proyecto con ese id.
 *
 * AL ABRIRSE: sube arriba al instante y cambia el título de la pestaña a
 *   "<título del proyecto> — Elvis Velásquez" (ver el useEffect).
 *
 * MAPA VISUAL (de arriba hacia abajo en pantalla):
 *   ← Volver a proyectos
 *   [Etiqueta de tipo]  CATEGORÍA
 *   Título del proyecto (h1, el único de la página)
 *   Rol: ...
 *   ┌──────────── Captura grande (rutaImagen) ────────────┐
 *   └──────────────────────────────────────────────────────┘
 *   [ Ver proyecto en vivo ↗ ]                 (solo si hay enlaceDemo)
 *   Problema · Solución · Resultado            ← <CasoEstudio enColumnas />
 *   "Sobre el proyecto" (h2): párrafos de historia (si hay) o, si no, la descripcion
 *   "Detalle técnico" (h2): columnas (solo si tiene columnasDetalle, como Clickbot)
 *   "Tecnologías" (h2): #etiquetas                ← <Badge>
 *   ← Volver a proyectos
 *
 *   Si el id no existe: "No encontré ese proyecto" + "← Volver a proyectos".
 *
 * ¿DÓNDE SE EDITA EL CONTENIDO? → src/data/proyectos.data.ts
 *   Todo lo que se ve aquí sale del proyecto (titulo, rol, rutaImagen, casoEstudio,
 *   descripcion, historia, columnasDetalle, etiquetas, enlaceDemo).
 *   El "id" de cada proyecto es parte de su URL: si se cambia, se rompen los
 *   links que alguien haya compartido.
 *
 * ARCHIVOS CONECTADOS:
 *   - ui/EtiquetaTipo.tsx, ui/CasoEstudio.tsx → las mismas piezas que la card (Fase 5, Paso 4)
 *   - ui/Card.tsx, ui/Badge.tsx, ui/Aparecer.tsx
 * ============================================================================
 */

// Enlace para volver a la sección de proyectos del inicio.
// Es un <a> normal (no <Link>): recarga el inicio y el navegador baja solo a #projects
const ENLACE_VOLVER = '/#projects';

// Texto legible de cada categoría (los mismos textos que usa la card de la grilla).
// Record<Proyecto['categoria'], ...> obliga a tener una entrada por cada categoría
const NOMBRE_CATEGORIA: Record<Proyecto['categoria'], string> = {
  fullstack: 'Full Stack',
  frontend: 'Frontend',
  'backend-datos': 'Backend & Datos',
};

/** Enlace "← Volver a proyectos" (se usa arriba y abajo de la página) */
const EnlaceVolver: React.FC = () => (
  <a
    href={ENLACE_VOLVER}
    className="inline-flex items-center gap-1.5 font-mono text-sm text-acento-suave hover:text-texto transition-colors"
  >
    ← Volver a proyectos
  </a>
);

export const ProyectoPage: React.FC = () => {
  // Lee el ":id" de la URL. Puede venir vacío (undefined), por eso find
  // simplemente no encontrará nada en ese caso
  const { id } = useParams();

  // Busca el proyecto cuyo id coincide con el de la URL (undefined si no existe)
  const proyecto = PROYECTOS.find((p) => p.id === id);

  // AL ENTRAR A LA PÁGINA (y cada vez que cambia el id):
  //   1. sube arriba al instante (si no, quedaría a mitad de pantalla, donde
  //      estaba la grilla del inicio al hacer clic en la card);
  //   2. pone el título del proyecto en la pestaña del navegador;
  //   3. al salir (limpieza), devuelve el título que había antes.
  // OJO: este useEffect va ANTES del "if (!proyecto) return": React exige que los
  // hooks se llamen siempre, y en el mismo orden, en cada dibujo del componente.
  // [id] = se repite solo si cambia el id (proyecto sale del id, así que basta con él)
  useEffect(() => {
    irArribaAlInstante();

    // Si el proyecto no existe, la pestaña conserva su título de siempre
    if (!proyecto) return;

    const tituloAnterior = document.title; // ej: "Elvis Velásquez | Desarrollador..."
    document.title = `${proyecto.titulo} — Elvis Velásquez`;

    // Limpieza: React la ejecuta al salir de la página o antes de cambiar de proyecto
    return () => {
      document.title = tituloAnterior;
    };
  }, [id]);

  // ---- Caso 1: el proyecto NO existe (ej: /proyectos/no-existe) ----
  if (!proyecto) {
    return (
      // id="contenido": destino del enlace "Saltar al contenido" de App.tsx.
      // pt-32: espacio para que la Navbar (fija arriba) no tape el contenido
      <main id="contenido" className="min-h-screen pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Mensaje de "no encontrado" */}
          <h1 className="font-titulo text-3xl sm:text-4xl font-extrabold text-texto mb-6">
            No encontré ese proyecto
          </h1>

          {/* Enlace de vuelta a la grilla de proyectos del inicio */}
          <EnlaceVolver />
        </div>
      </main>
    );
  }

  // ---- Caso 2: el proyecto existe → la página completa ----
  return (
    // id="contenido": destino del enlace "Saltar al contenido" de App.tsx.
    // pt-32: espacio para la Navbar fija
    <main id="contenido" className="min-h-screen pt-32 pb-24">
      {/* Contenedor centrado; más angosto que el inicio para que el texto se lea cómodo */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ==================================================================
            ENCABEZADO: volver, tipo + categoría, título y rol
           ================================================================== */}
        {/* alCargar: aparece apenas se abre la página (no espera al scroll) */}
        <Aparecer alCargar>
          {/* Enlace "Volver a proyectos" (arriba) */}
          <div className="mb-8">
            <EnlaceVolver />
          </div>

          {/* Fila: etiqueta de tipo + categoría */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <EtiquetaTipo tipo={proyecto.tipoProyecto} tamano="md" />
            <div className="flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-acento-suave" aria-hidden="true" />
              <span className="text-[11px] font-mono uppercase tracking-wider text-texto-tenue">
                {NOMBRE_CATEGORIA[proyecto.categoria]}
              </span>
            </div>
          </div>

          {/* Título del proyecto: el ÚNICO h1 de la página */}
          <h1 className="font-titulo text-3xl sm:text-5xl font-extrabold text-texto mb-2">
            {proyecto.titulo}
          </h1>

          {/* Rol: solo si el proyecto tiene rol */}
          {proyecto.rol && (
            <p className="text-sm sm:text-base text-texto-tenue mb-8">Rol: {proyecto.rol}</p>
          )}
        </Aparecer>

        {/* ==================================================================
            CAPTURA GRANDE + BOTÓN AL DEMO
           ================================================================== */}
        <Aparecer alCargar retraso={0.1} className="mb-10">
          {/* Marco de la captura: una Card sin efecto de luz (para no teñir la imagen).
              aspect-video = proporción 16:9 fija, igual que en la grilla */}
          {proyecto.rutaImagen ? (
            <Card conBrillo={false} className="overflow-hidden">
              <div className="aspect-video w-full bg-fondo">
                {/* Sin loading="lazy": la captura está arriba y se ve apenas se abre la página */}
                <img
                  src={proyecto.rutaImagen}
                  alt={`Captura del proyecto ${proyecto.titulo}`}
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </Card>
          ) : (
            // Sin captura: el mismo placeholder "Vista previa" que la card de la grilla
            <Card conBrillo={false} className="overflow-hidden">
              <div className="aspect-video w-full bg-fondo flex flex-col items-center justify-center gap-1.5 text-texto-tenue">
                <ImageIcon className="w-8 h-8 text-texto-tenue/50" aria-hidden="true" />
                <span className="text-[10px] font-mono uppercase">Vista previa</span>
              </div>
            </Card>
          )}

          {/* Botón "Ver proyecto en vivo": solo si hay enlaceDemo.
              Mismo estilo que el de la card estrella (brillo y subida solo con motion-safe) */}
          {proyecto.enlaceDemo && (
            <div className="mt-5">
              <a
                href={proyecto.enlaceDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl bg-texto hover:bg-superficie-alta hover:shadow-brillo motion-safe:hover:-translate-y-0.5 hover:text-texto text-tinta shadow-sm transition-all font-mono"
              >
                <span>Ver proyecto en vivo</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                {/* Texto solo para lector de pantalla: avisa que se abre otra pestaña */}
                <span className="sr-only">(se abre en una pestaña nueva)</span>
              </a>
            </div>
          )}
        </Aparecer>

        {/* ==================================================================
            CASO DE ESTUDIO (3 columnas en PC, una debajo de otra en celular)
           ================================================================== */}
        <Aparecer className="mb-12">
          <Card conBrillo={false} className="p-6 sm:p-8">
            <CasoEstudio caso={proyecto.casoEstudio} tipo={proyecto.tipoProyecto} enColumnas />
          </Card>
        </Aparecer>

        {/* ==================================================================
            SOBRE EL PROYECTO: la historia (si hay) o, si no, la descripción
           ================================================================== */}
        <Aparecer className="mb-12">
          <h2 className="font-titulo text-2xl font-bold text-texto mb-4">Sobre el proyecto</h2>
          {/* space-y-4: separa los párrafos entre sí */}
          <div className="space-y-4 text-texto-suave text-sm sm:text-base leading-relaxed font-light">
            {/* Si el proyecto tiene historia, se muestran SOLO sus párrafos (la descripción
                diría lo mismo más corto y quedaría repetida). Si no la tiene, la descripción,
                que tienen todos los proyectos. Así nunca queda un espacio vacío */}
            {proyecto.historia && proyecto.historia.length > 0 ? (
              proyecto.historia.map((parrafo, indice) => <p key={indice}>{parrafo}</p>)
            ) : (
              <p>{proyecto.descripcion}</p>
            )}
          </div>
        </Aparecer>

        {/* ==================================================================
            DETALLE TÉCNICO: columnas (solo si tiene columnasDetalle, como Clickbot)
           ================================================================== */}
        {proyecto.columnasDetalle && (
          <Aparecer className="mb-12">
            <h2 className="font-titulo text-2xl font-bold text-texto mb-4">Detalle técnico</h2>
            {/* Misma caja que en la card estrella: 3 columnas en PC.
                Primer .map = una columna; segundo .map = un punto "•" por elemento */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 rounded-xl bg-fondo border border-borde">
              {proyecto.columnasDetalle.map((col, idx) => (
                <div key={idx} className="space-y-2">
                  {/* h3: va debajo del h2 "Detalle técnico" */}
                  <h3 className={`text-xs font-mono uppercase font-bold tracking-wider ${col.claseColor || 'text-texto-suave'}`}>
                    {col.titulo}
                  </h3>
                  <ul className="space-y-1 text-xs text-texto-tenue">
                    {col.elementos.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-center gap-1.5">
                        <span className="text-acento-suave font-bold" aria-hidden="true">•</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Aparecer>
        )}

        {/* ==================================================================
            TECNOLOGÍAS: etiquetas #tag
           ================================================================== */}
        <Aparecer className="mb-12">
          <h2 className="font-titulo text-2xl font-bold text-texto mb-4">Tecnologías</h2>
          <div className="flex flex-wrap gap-2">
            {proyecto.etiquetas.map((tag) => (
              <Badge key={tag} tamano="lg">#{tag}</Badge>
            ))}
          </div>
        </Aparecer>

        {/* Enlace "Volver a proyectos" (abajo), separado con una línea */}
        <div className="pt-6 border-t border-borde">
          <EnlaceVolver />
        </div>

      </div>
    </main>
  );
};
