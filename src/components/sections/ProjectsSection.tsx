import React, { useState } from 'react';
import { Link } from 'react-router';
import { ExternalLink, FolderGit2, Layers, Image as ImageIcon } from 'lucide-react';
import { PROYECTOS } from '../../data/proyectos.data';
import { CategoriaProyecto } from '../../types/proyectos.types';
import { SectionTitle } from '../ui/SectionTitle';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Aparecer } from '../ui/Aparecer';
import { EtiquetaTipo } from '../ui/EtiquetaTipo';
import { CasoEstudio } from '../ui/CasoEstudio';

/**
 * ============================================================================
 * ARCHIVO: src/components/sections/ProjectsSection.tsx
 * PROPÓSITO: Grilla de proyectos con filtro interactivo por categoría e imágenes.
 *
 * MAPA VISUAL (de arriba hacia abajo en pantalla):
 *   1. Título "Proyectos Destacados"  → <SectionTitle>
 *   2. CARD GRANDE del proyecto estrella (el que tiene esDestacado: true):
 *        insignia + etiqueta de tipo, "Ver caso completo →" + botón "Ver Proyecto en Vivo", título, rol,
 *        descripción, caso de estudio en 3 columnas (Problema · Solución · Resultado),
 *        3 columnas de detalle técnico y etiquetas (#tag)
 *   3. Barra de filtros: "Explorar por Categoría" + botones (Todos, Full Stack...)
 *   4. GRILLA de proyectos (1 / 2 / 3 columnas). Una CARD por proyecto con:
 *        captura de pantalla, botón flotante al demo, categoría + etiqueta de tipo,
 *        título, rol, caso de estudio (3 filas), "Ver caso completo →" y etiquetas al pie
 *
 *   "Ver caso completo →" (Fase 5): <Link> a /proyectos/<id> → pages/ProyectoPage.tsx
 *
 *   Caso de estudio (Fase 4.1): 3 líneas por proyecto. Sus títulos cambian según el tipo
 *   (ver ui/CasoEstudio.tsx).
 *
 * ¿DÓNDE SE EDITA EL CONTENIDO? → src/data/proyectos.data.ts
 *   (tipoProyecto, rol y casoEstudio de cada proyecto también están ahí).
 *   Los textos FIJOS de la interfaz viven en sus componentes (Fase 5):
 *     nombre de cada tipo         → ETIQUETAS_TIPO en ui/EtiquetaTipo.tsx
 *     títulos del caso de estudio → TITULOS_CASO en ui/CasoEstudio.tsx
 * Capturas de pantalla → originales en recursos-originales/proyectos/ → npm run optimizar-imagenes
 *   (genera public/img/projects/*.webp; la ruta se escribe en proyectos.data.ts)
 *
 * ARCHIVOS CONECTADOS:
 *   - data/proyectos.data.ts   → los proyectos
 *   - types/proyectos.types.ts → CategoriaProyecto (los valores del filtro)
 *   - ui/Card.tsx              → las tarjetas (aquí SIN efecto de luz: conBrillo={false},
 *                                para no teñir las capturas de pantalla)
 *   - ui/Badge.tsx             → insignia y etiquetas de tecnologías
 *   - ui/EtiquetaTipo.tsx      → etiqueta de tipo ("En producción"...) (Fase 5)
 *   - ui/CasoEstudio.tsx       → las 3 líneas del caso de estudio (Fase 5)
 * ============================================================================
 */

/**
 * Enlace "Ver caso completo →" hacia la página del proyecto (/proyectos/<id>) (Fase 5).
 * Lo usan la card estrella y cada card de la grilla.
 *
 * Es un <Link> de react-router y NO un <a>: <Link> cambia de página SIN recargar
 * (React solo cambia lo que se ve), así que es instantáneo.
 *
 * Como el texto se repite en todas las cards, se agrega el nombre del proyecto
 * solo para el lector de pantalla (sr-only): "Ver caso completo de Tareo".
 */
const EnlaceCasoCompleto: React.FC<{ id: string; titulo: string }> = ({ id, titulo }) => (
  <Link
    to={`/proyectos/${id}`}
    className="group/enlace inline-flex items-center gap-1 font-mono text-xs text-acento-suave hover:text-texto transition-colors"
  >
    Ver caso completo
    <span className="sr-only"> de {titulo}</span>
    {/* La flecha se corre un poco a la derecha al pasar el mouse (solo con motion-safe).
        group/enlace = reacciona al hover de ESTE enlace, no al de la card entera */}
    <span
      aria-hidden="true"
      className="transition-transform motion-safe:group-hover/enlace:translate-x-0.5"
    >
      →
    </span>
  </Link>
);

export const ProjectsSection: React.FC = () => {
  // Estado para la categoría de filtro seleccionada (empieza en 'todos').
  // Al hacer clic en un botón del filtro se llama a setCategoriaActiva y la grilla se redibuja.
  const [categoriaActiva, setCategoriaActiva] = useState<CategoriaProyecto>('todos');

  // Buscamos el proyecto estrella principal
  const proyectoEstrella = PROYECTOS.find((p) => p.esDestacado);
  
  // Filtramos la lista según la categoría seleccionada
  const proyectosFiltrados = PROYECTOS.filter((proyecto) => {
    if (categoriaActiva === 'todos') return true;
    return proyecto.categoria === categoriaActiva;
  });

  // Lista de botones de categorías.
  // clave    = valor interno que se compara con proyecto.categoria
  // etiqueta = texto que se ve en el botón
  const categorias: { clave: CategoriaProyecto; etiqueta: string }[] = [
    { clave: 'todos', etiqueta: 'Todos los Proyectos' },
    { clave: 'fullstack', etiqueta: 'Full Stack' },
    { clave: 'frontend', etiqueta: 'Frontend & UI' },
    { clave: 'backend-datos', etiqueta: 'Backend & Datos' },
  ];

  return (
    // id="projects" es el ancla del link "Proyectos" del Navbar y del botón "Ver Proyectos" del Hero
    // FRANJA: fondo apenas más claro que el base (bg-superficie/40) con bordes arriba y abajo.
    // Ritmo del sitio: las secciones alternan fondo base y franja (spec Fase 1, tarea 1.4)
    <section id="projects" className="py-24 bg-superficie/40 border-y border-borde relative">

      {/* Contenedor que centra el contenido y limita el ancho máximo (max-w-6xl) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado de la sección */}
        <SectionTitle
          numero="02"
          textoNormal="Proyectos"
          textoResaltado="Destacados"
          subtitulo="Portfolio & Soluciones Reales"
        />

        {/* ==================================================================
            PROYECTO ESTRELLA (Clickbot Platform Showcase)
           ================================================================== */}
        {/* Solo se dibuja si algún proyecto tiene esDestacado: true */}
        {proyectoEstrella && (
          // <Aparecer> (Fase 3.1): la card estrella sube y aparece al llegar con el scroll.
          // mb-14 (en el envoltorio) la separa del filtro.
          <Aparecer className="mb-14">
          {/* LA CARD del proyecto estrella (variante 'destacada' = borde morado). Sin efecto de luz */}
          <Card
            variante="destacada"
            conBrillo={false}
            className="relative p-6 sm:p-8 backdrop-blur-xl group"
          >

              {/* Encabezado del proyecto estrella: insignia morada + etiqueta de tipo a la izquierda,
                  botón "Ver Proyecto en Vivo" a la derecha (solo si tiene enlaceDemo).
                  "a || b" = usa insigniaDestacado y, si está vacío, el texto 'PROYECTO ESTRELLA' */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variante="acento" tamano="lg" className="font-bold">
                    {proyectoEstrella.insigniaDestacado || 'PROYECTO ESTRELLA'}
                  </Badge>
                  {/* Etiqueta de tipo (Fase 4.1): ej. "Proyecto académico" */}
                  <EtiquetaTipo tipo={proyectoEstrella.tipoProyecto} tamano="md" />
                </div>

                {/* Lado derecho: enlace a la página del proyecto (Fase 5) + botón al demo */}
                <div className="flex flex-wrap items-center gap-4">
                  <EnlaceCasoCompleto id={proyectoEstrella.id} titulo={proyectoEstrella.titulo} />

                  {proyectoEstrella.enlaceDemo && (
                    <a
                      href={proyectoEstrella.enlaceDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl bg-texto hover:bg-superficie-alta hover:shadow-brillo motion-safe:hover:-translate-y-0.5 hover:text-texto text-tinta shadow-sm transition-all font-mono"
                    >
                      <span>Ver Proyecto en Vivo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Título, rol y descripción */}
              <h3 className="font-titulo text-2xl sm:text-3xl font-extrabold text-texto mb-1">
                {proyectoEstrella.titulo}
              </h3>

              {/* Rol (Fase 4.1): una línea discreta bajo el título. Solo si el proyecto tiene rol */}
              {proyectoEstrella.rol && (
                <p className="text-xs sm:text-sm text-texto-tenue mb-3">Rol: {proyectoEstrella.rol}</p>
              )}

              <p className="text-texto-suave text-sm sm:text-base leading-relaxed mb-6 font-light">
                {proyectoEstrella.descripcion}
              </p>

              {/* Caso de estudio (Fase 4.1): 3 columnas en PC (enColumnas), una debajo de otra
                  en celular. El componente está en ui/CasoEstudio.tsx */}
              <CasoEstudio
                caso={proyectoEstrella.casoEstudio}
                tipo={proyectoEstrella.tipoProyecto}
                enColumnas
                className="mb-6"
              />

              {/* Columnas de desglose técnico (caja oscura con 3 columnas).
                  Primer .map = una columna por cada elemento de columnasDetalle;
                  segundo .map = un punto "•" por cada elemento dentro de la columna */}
              {proyectoEstrella.columnasDetalle && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 rounded-xl bg-fondo border border-borde mb-6">
                  {proyectoEstrella.columnasDetalle.map((col, idx) => (
                    <div key={idx} className="space-y-2">
                      <h4 className={`text-xs font-mono uppercase font-bold tracking-wider ${col.claseColor || 'text-texto-suave'}`}>
                        {col.titulo}
                      </h4>
                      <ul className="space-y-1 text-xs text-texto-tenue">
                        {col.elementos.map((item, itemIdx) => (
                          <li key={itemIdx} className="flex items-center gap-1.5">
                            <span className="text-acento-suave font-bold">•</span> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Etiquetas del proyecto estrella */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-borde">
                {proyectoEstrella.etiquetas.map((tag) => (
                  <Badge key={tag} tamano="lg">#{tag}</Badge>
                ))}
              </div>

          </Card>
          </Aparecer>
        )}

        {/* ==================================================================
            FILTRO INTERACTIVO DE CATEGORÍAS
           ================================================================== */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          {/* Lado izquierdo: ícono + texto "Explorar por Categoría:" */}
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-acento-suave" />
            <span className="text-xs font-mono uppercase tracking-wider text-texto-tenue font-bold">
              Explorar por Categoría:
            </span>
          </div>

          {/* Lado derecho: un botón por cada categoría.
              El botón activo se pinta blanco con brillo; los demás, oscuros */}
          <div className="flex flex-wrap gap-2">
            {categorias.map((cat) => (
              <button
                key={cat.clave}
                onClick={() => setCategoriaActiva(cat.clave)}
                // aria-pressed: el lector de pantalla anuncia cuál filtro está activo
                // (sin esto, solo se distinguía por el color)
                aria-pressed={categoriaActiva === cat.clave}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                  categoriaActiva === cat.clave
                    ? 'bg-texto text-tinta font-bold' // activo: el único botón claro (sin brillo permanente)
                    : 'bg-superficie-alta/90 text-texto-tenue hover:text-texto-suave border border-borde hover:border-acento/40'
                }`}
              >
                {cat.etiqueta}
              </button>
            ))}
          </div>
        </div>

        {/* ==================================================================
            GRILLA DE TARJETAS DE PROYECTOS
           ================================================================== */}
        {/* Contenedor de la grilla: 1 columna en celular, 2 en tablet (md), 3 en PC (lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* .filter extra: con el filtro en 'todos' se oculta el proyecto estrella,
              porque ya aparece arriba en su card grande (así no sale repetido).
              Luego .map dibuja una card por cada proyecto que quede.
              <Aparecer> (Fase 3.1): cada card aparece al llegar con el scroll. El retraso depende
              de la COLUMNA (indice % 3 → 0, 0,1 o 0,2 s): las cards de una misma fila entran en
              cascada de izquierda a derecha. h-full (envoltorio y card) = todas las cards de una
              fila con la misma altura, como antes. Al cambiar el filtro, las cards nuevas también
              aparecen animadas porque se montan de nuevo */}
          {proyectosFiltrados
            .filter((p) => !p.esDestacado || categoriaActiva !== 'todos')
            .map((proyecto, indice) => (
              <Aparecer key={proyecto.id} retraso={(indice % 3) * 0.1} className="h-full">
              {/* LA CARD de cada proyecto (variante 'base', sin efecto de luz para no teñir la captura).
                  "group" permite que los hijos reaccionen al hover de la card (zoom de la imagen).
                  Para probar el efecto de luz aquí, basta con borrar conBrillo={false}.
                  OJO: dentro de una etiqueta JSX los comentarios van con llaves, no con "//"
                  (con "//" React los muestra como texto en pantalla) */}
              <Card
                conBrillo={false}
                className="group h-full flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Espacio para la vista previa / captura de pantalla (proporción 16:9).
                      Al pasar el mouse, la imagen hace zoom (motion-safe:group-hover:scale-105;
                      motion-safe = solo si la persona no pidió "menos movimiento").
                      onError: si la imagen no carga, la oculta y muestra el placeholder */}
                  <div className="relative aspect-video w-full bg-fondo border-b border-borde overflow-hidden flex items-center justify-center">
                    {proyecto.rutaImagen ? (
                      <img
                        src={proyecto.rutaImagen}
                        alt={`Captura del proyecto ${proyecto.titulo}`}
                        // loading="lazy": el navegador NO descarga la imagen hasta que la card
                        // está por aparecer en pantalla (las de abajo no frenan la carga inicial).
                        // decoding="async": la decodifica sin bloquear el resto de la página
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top motion-safe:group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const fallback = e.currentTarget.parentElement?.querySelector('.fallback-placeholder');
                          if (fallback) fallback.classList.remove('hidden');
                        }}
                      />
                    ) : null}

                    {/* Placeholder elegante en caso de que aún no exista la imagen */}
                    <div className={`fallback-placeholder ${proyecto.rutaImagen ? 'hidden' : ''} flex flex-col items-center justify-center text-texto-tenue gap-1.5 p-4`}>
                      <ImageIcon className="w-8 h-8 text-texto-tenue/50 group-hover:text-acento-suave/50 transition-colors" />
                      <span className="text-[10px] font-mono text-texto-tenue uppercase">Vista previa</span>
                    </div>

                    {/* Botón flotante directo al demo (esquina superior derecha de la imagen) */}
                    {proyecto.enlaceDemo && (
                      <a
                        href={proyecto.enlaceDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute top-3 right-3 p-2 rounded-lg bg-superficie-alta/90 backdrop-blur-md border border-borde text-texto-suave hover:text-acento-suave shadow-lg transition-all"
                        title="Ver proyecto en vivo"
                        // aria-label: el botón solo tiene un ícono; esto es lo que lee el lector de pantalla
                        aria-label={`Ver ${proyecto.titulo} en vivo (se abre en una pestaña nueva)`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {/* Contenido de la tarjeta: categoría + tipo, título, rol y caso de estudio */}
                  <div className="p-6">
                    {/* Fila de arriba: categoría a la izquierda y etiqueta de tipo (Fase 4.1) a la derecha.
                        flex-wrap: si no caben en una línea, la etiqueta baja a la siguiente */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      {/* Categoría: traduce el valor interno a texto legible
                          ('fullstack' → 'Full Stack', 'frontend' → 'Frontend', otro → 'Backend & Datos') */}
                      <div className="flex items-center gap-2 text-texto-tenue">
                        <FolderGit2 className="w-4 h-4 text-acento-suave" />
                        <span className="text-[11px] font-mono uppercase tracking-wider text-texto-tenue">
                          {proyecto.categoria === 'fullstack' ? 'Full Stack' : proyecto.categoria === 'frontend' ? 'Frontend' : 'Backend & Datos'}
                        </span>
                      </div>
                      <EtiquetaTipo tipo={proyecto.tipoProyecto} tamano="sm" />
                    </div>

                    <h3 className="font-titulo text-lg font-bold text-texto mb-1">
                      {proyecto.titulo}
                    </h3>

                    {/* Rol (Fase 4.1): una línea discreta bajo el título. Solo si el proyecto tiene rol */}
                    {proyecto.rol && (
                      <p className="text-xs text-texto-tenue mb-4">Rol: {proyecto.rol}</p>
                    )}

                    {/* Caso de estudio (Fase 4.1): reemplaza a la descripción en la card.
                        3 filas: título chico en violeta + texto (ui/CasoEstudio.tsx, sin enColumnas).
                        La descripción completa se muestra en la página del proyecto (Fase 5) */}
                    <CasoEstudio
                      caso={proyecto.casoEstudio}
                      tipo={proyecto.tipoProyecto}
                      className="mb-6"
                    />
                  </div>
                </div>

                {/* Pie de cada tarjeta: enlace a su página (Fase 5) y, debajo, las etiquetas */}
                <div className="p-6 pt-0">
                  <div className="mb-4">
                    <EnlaceCasoCompleto id={proyecto.id} titulo={proyecto.titulo} />
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-borde mt-auto">
                    {proyecto.etiquetas.map((tag) => (
                      <Badge key={tag} tamano="sm">{tag}</Badge>
                    ))}
                  </div>
                </div>

              </Card>
              </Aparecer>
            ))}
        </div>

      </div>
    </section>
  );
};
