/**
 * ============================================================================
 * ARCHIVO: scripts/optimizar-imagenes.mjs
 * PROPÓSITO: Convierte las imágenes ORIGINALES (pesadas) a formato .webp,
 *            achicadas al tamaño en que realmente se ven en pantalla.
 *            (ROADMAP Fase 2.1 · detalle en specs/fase-2-calidad-profesional.md)
 *
 * CÓMO SE USA:
 *   npm run optimizar-imagenes
 *
 * FLUJO (una sola dirección, igual que types → data → sections):
 *
 *   recursos-originales/   ──(este script + sharp)──►   public/  y  src/assets/
 *   (originales pesados,                                (versiones .webp livianas,
 *    NO se publican)                                     las que usa el sitio)
 *
 * ¿CÓMO AGREGO UNA IMAGEN NUEVA? (por ejemplo, la captura de un proyecto nuevo)
 *   1. Guarda el original en recursos-originales/proyectos/mi-proyecto.png
 *   2. Ejecuta: npm run optimizar-imagenes
 *   3. Usa la ruta generada en src/data/proyectos.data.ts:
 *        rutaImagen: '/img/projects/mi-proyecto.webp'
 *
 * ¿POR QUÉ .webp? Es un formato moderno que pesa entre 30% y 80% menos que
 * PNG/JPG con la misma calidad visible. Todos los navegadores actuales lo leen.
 *
 * sharp: librería de Node.js para procesar imágenes. Está en devDependencies
 * porque solo la usas TÚ al preparar las imágenes; el sitio publicado no la necesita.
 * ============================================================================
 */
import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';

// Carpeta con los originales (no se sirve: no está dentro de public/)
const ORIGINALES = 'recursos-originales';

/**
 * LISTA DE TRABAJOS: qué imagen convertir, a dónde y a qué tamaño.
 * - anchoMaximo: el ancho en píxeles al que se achica (nunca se agranda).
 *   Regla: ~2 veces el ancho en que se ve en pantalla, para que se vea nítida
 *   en pantallas de alta densidad (celulares, Mac).
 * - calidad: 0–100. Entre 75 y 85 la diferencia no se nota y el peso baja mucho.
 */
const TRABAJOS = [
  // Fondo del Hero: ocupa todo el ancho de la pantalla → 1920px
  { origen: 'hero.jpg', destino: 'public/hero.webp', anchoMaximo: 1920, calidad: 75 },

  // Foto de perfil: se ve a 320px de ancho como máximo → 640px (el doble)
  { origen: 'foto-retrato.jpeg', destino: 'src/assets/images/foto-retrato.webp', anchoMaximo: 640, calidad: 82 },

  // Logo de la Navbar: se ve a 32px → 96px (el triple, queda perfecto en cualquier pantalla)
  { origen: 'logo.png', destino: 'src/assets/images/logo.webp', anchoMaximo: 96, calidad: 90 },
];

// Capturas de proyectos: TODAS las imágenes de recursos-originales/proyectos/
// Se ven a ~400px en las cards → 960px (con margen para pantallas de alta densidad)
const CARPETA_PROYECTOS = { origen: 'proyectos', destino: 'public/img/projects', anchoMaximo: 960, calidad: 80 };

// Convierte una imagen y muestra en la terminal cuánto pesaba y cuánto pesa ahora
async function convertir({ origen, destino, anchoMaximo, calidad }) {
  const rutaOrigen = path.join(ORIGINALES, origen);
  await mkdir(path.dirname(destino), { recursive: true }); // crea la carpeta si no existe

  await sharp(rutaOrigen)
    .resize({ width: anchoMaximo, withoutEnlargement: true }) // achica, nunca agranda
    .webp({ quality: calidad })
    .toFile(destino);

  const antes = (await stat(rutaOrigen)).size;
  const despues = (await stat(destino)).size;
  const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;
  const ahorro = Math.round((1 - despues / antes) * 100);
  console.log(`✔ ${origen.padEnd(32)} ${kb(antes).padStart(8)} → ${kb(despues).padStart(7)}  (-${ahorro}%)`);
  return { antes, despues };
}

// ---------- Programa principal ----------
let totalAntes = 0;
let totalDespues = 0;

// 1. Imágenes sueltas de la lista
for (const trabajo of TRABAJOS) {
  const { antes, despues } = await convertir(trabajo);
  totalAntes += antes;
  totalDespues += despues;
}

// 2. Todas las capturas de proyectos (cualquier .png / .jpg / .jpeg de la carpeta)
const archivos = await readdir(path.join(ORIGINALES, CARPETA_PROYECTOS.origen));
for (const archivo of archivos.filter((a) => /\.(png|jpe?g)$/i.test(a))) {
  const nombreSinExtension = path.parse(archivo).name;
  const { antes, despues } = await convertir({
    origen: path.join(CARPETA_PROYECTOS.origen, archivo),
    destino: path.join(CARPETA_PROYECTOS.destino, `${nombreSinExtension}.webp`),
    anchoMaximo: CARPETA_PROYECTOS.anchoMaximo,
    calidad: CARPETA_PROYECTOS.calidad,
  });
  totalAntes += antes;
  totalDespues += despues;
}

console.log(`\nTOTAL: ${Math.round(totalAntes / 1024)} KB → ${Math.round(totalDespues / 1024)} KB`);
