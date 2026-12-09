/**
 * ============================================================================
 * ARCHIVO: scripts/generar-imagen-compartir.mjs
 * PROPÓSITO: Genera public/og-image.jpg, la imagen que aparece al compartir el
 *            link del portafolio en LinkedIn, WhatsApp, etc. (Open Graph).
 *            (ROADMAP Fase 2.2 · detalle en specs/fase-2-calidad-profesional.md)
 *
 * CÓMO SE USA:
 *   npm run generar-imagen-compartir
 *
 * CÓMO FUNCIONA:
 *   1. Abre tu Google Chrome (o Edge) en modo invisible ("headless") con
 *      playwright-core, en una ventana de exactamente 1200 × 630 px.
 *   2. Carga el diseño recursos-originales/imagen-compartir.html
 *      (así la imagen usa las MISMAS fuentes y colores del sitio).
 *   3. Le saca una captura y, con sharp, la guarda como JPG liviano.
 *
 * ¿POR QUÉ JPG Y NO WEBP? Algunas redes (LinkedIn, ciertas versiones de WhatsApp)
 * no muestran og:image en WebP. JPG funciona en todas.
 *
 * playwright-core: controla un navegador desde código. La versión "core" NO
 * descarga navegadores; usa el Chrome que ya tienes instalado.
 * Está en devDependencies: solo se usa en tu computador.
 * ============================================================================
 */
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { existsSync } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const PLANTILLA = path.resolve('recursos-originales/imagen-compartir.html');
const DESTINO = 'public/og-image.jpg';

// Dónde suele estar instalado Chrome o Edge en Windows (se usa el primero que exista)
const NAVEGADORES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
];
const navegador = NAVEGADORES.find((ruta) => existsSync(ruta));
if (!navegador) {
  console.error('No se encontró Chrome ni Edge. Agrega su ruta a la lista NAVEGADORES.');
  process.exit(1);
}

// 1. Abrir el navegador invisible con una ventana del tamaño de la imagen
const browser = await chromium.launch({ executablePath: navegador });
const pagina = await browser.newPage({ viewport: { width: 1200, height: 630 } });

// 2. Cargar el diseño y esperar a que lleguen las fuentes de Google
await pagina.goto(pathToFileURL(PLANTILLA).href, { waitUntil: 'networkidle' });
await pagina.evaluate(() => document.fonts.ready);

// 3. Captura → JPG de calidad 88 (se ve nítido y pesa poco)
const captura = await pagina.screenshot({ type: 'png' });
await browser.close();
await sharp(captura).jpeg({ quality: 88, mozjpeg: true }).toFile(DESTINO);

const kb = Math.round((await stat(DESTINO)).size / 1024);
console.log(`✔ ${DESTINO} generada (1200 × 630, ${kb} KB)`);
