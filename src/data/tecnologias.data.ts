/**
 * ============================================================================
 * ARCHIVO: src/data/tecnologias.data.ts
 * PROPÓSITO: Stack tecnológico y herramientas para el carrusel infinito.
 *
 * MOLDE:      src/types/tecnologias.types.ts (interface ItemTecnologia)
 * LO MUESTRA: src/components/ui/CintaTecnologias.tsx, una cinta por cada fila
 *             (TechMarqueeSection decide el orden y la dirección de las filas).
 * Para agregar una tecnología: súmala a una fila y pon su ícono en public/img/icons/.
 * ============================================================================
 */

import { ItemTecnologia } from '../types/tecnologias.types';

export const TECNOLOGIAS_FILA_1: ItemTecnologia[] = [
  { nombre: 'React', categoria: 'frontend', rutaIcono: '/img/icons/react_dark.svg' },
  { nombre: 'TypeScript', categoria: 'frontend', rutaIcono: '/img/icons/typescript.svg' },
  { nombre: 'Tailwind CSS', categoria: 'frontend', rutaIcono: '/img/icons/tailwindcss.svg' },
  { nombre: 'JavaScript ES6+', categoria: 'frontend', rutaIcono: '/img/icons/javascript.svg' },
  { nombre: 'Node.js', categoria: 'backend', rutaIcono: '/img/icons/nodejs.svg' },
  { nombre: 'Express.js', categoria: 'backend', rutaIcono: '/img/icons/expressjs_dark.svg' },
  { nombre: 'Python', categoria: 'backend', rutaIcono: '/img/icons/python.svg' },
  { nombre: 'Django', categoria: 'backend', rutaIcono: '/img/icons/django.svg' },
  
];

export const TECNOLOGIAS_FILA_2: ItemTecnologia[] = [
  { nombre: 'REST APIs & Axios', categoria: 'backend', rutaIcono: '/img/icons/fastapi.svg' },
  { nombre: 'Prisma ORM', categoria: 'backend', rutaIcono: '/img/icons/prisma_dark.svg' },
  { nombre: 'PostgreSQL', categoria: 'database', rutaIcono: '/img/icons/postgresql.svg' },
  { nombre: 'SQL Server', categoria: 'database', rutaIcono: '/img/icons/sql-server.svg' },
  { nombre: 'Supabase', categoria: 'database', rutaIcono: '/img/icons/supabase.svg' },
  { nombre: 'Railway', categoria: 'tools', rutaIcono: '/img/icons/railway_dark.svg' },
  { nombre: 'Vercel', categoria: 'tools', rutaIcono: '/img/icons/vercel_dark.svg' },
  { nombre: 'Claude Code', categoria: 'tools', rutaIcono: '/img/icons/claude-code.svg' }
  
];


export const TECNOLOGIAS_FILA_3: ItemTecnologia[] = [
  { nombre: 'Git & GitHub', categoria: 'tools', rutaIcono: '/img/icons/github_dark.svg' },
  { nombre: 'Vite', categoria: 'tools', rutaIcono: '/img/icons/vite.svg' },
  { nombre: 'Docker', categoria: 'tools', rutaIcono: '/img/icons/docker.svg' },
  { nombre: 'Netlify', categoria: 'tools', rutaIcono: '/img/icons/netlify.svg' },
  { nombre: 'Power Apps', categoria: 'data-automation', rutaIcono: '/img/icons/power-apps.svg' },
  { nombre: 'Power BI', categoria: 'data-automation', rutaIcono: '/img/icons/powerbi.svg' },
  { nombre: 'Power Automate', categoria: 'data-automation', rutaIcono: '/img/icons/microsoft-power-automate.svg' },
  { nombre: 'Excel Avanzado (VBA)', categoria: 'data-automation', rutaIcono: '/img/icons/microsoft-excel.svg' }
];


