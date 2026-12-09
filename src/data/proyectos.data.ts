/**
 * ============================================================================
 * ARCHIVO: src/data/proyectos.data.ts
 * PROPÓSITO: Lista de proyectos destacados de Elvis Velásquez en español.
 *
 * MOLDE:      src/types/proyectos.types.ts (interface Proyecto)
 * LO MUESTRA: src/components/sections/ProjectsSection.tsx
 * El proyecto con "esDestacado: true" sale arriba en una card grande.
 * Capturas de pantalla → public/img/projects/
 * ============================================================================
 */

import { Proyecto } from '../types/proyectos.types';

export const PROYECTOS: Proyecto[] = [
  {
    id: 'clickbot',
    titulo: 'Clickbot Platform',
    categoria: 'fullstack',
    tipoProyecto: 'academico',
    rol: 'Backend y base de datos (equipo Scrum)',
    esDestacado: true,
    insigniaDestacado: 'PROYECTO ESTRELLA',
    rutaImagen: '/img/projects/clickbot.webp',
    descripcion:
      'Plataforma SaaS desarrollada en equipo bajo metodología Scrum para la digitalización del comercio minorista. Centraliza ventas e inventario con un módulo de Business Intelligence y un Asistente Virtual con IA.',
    casoEstudio: {
      problema: 'Los comercios pequeños llevaban ventas e inventario por separado y sin datos para decidir.',
      solucion: 'Diseñé la base de datos relacional y el backend en Django, e integré las APIs de IA.',
      resultado: 'Plataforma SaaS con BI y asistente con IA, entregada en equipo con Scrum.'
    },
    columnasDetalle: [
      {
        titulo: 'Backend & BD',
        claseColor: 'text-lima',
        elementos: ['Python 3.10+ (Django)', 'PostgreSQL (Supabase)', 'VPS Linux (Nginx/Gunicorn)']
      },
      {
        titulo: 'IA & Data',
        claseColor: 'text-texto',
        elementos: ['Google Gemini API (NLP)', 'Prophet (Predicciones)', 'Metabase (BI)']
      },
      {
        titulo: 'Frontend',
        claseColor: 'text-texto-suave',
        elementos: ['HTML5 / CSS3 / JS', 'Bootstrap 5']
      }
    ],
    etiquetas: ['Python', 'Django', 'PostgreSQL', 'Business Intelligence', 'Scrum', 'Gemini AI'],
    enlaceDemo: 'https://clickbot-demo.netlify.app/'
  },


  {
    id: 'tareo',
    titulo: 'Tareo — Gestor de Tareas Fullstack',
    categoria: 'fullstack',
    tipoProyecto: 'practica',
    rol: 'Desarrollador full stack',
    rutaImagen: '/img/projects/tareo.webp',
    descripcion:
      'Aplicación fullstack de gestión de tareas construida con arquitectura moderna. Incluye autenticación completa con JWT, CRUD de tareas con filtros y buscador, dashboard con métricas en tiempo real y diseño responsive. Backend desplegado en Railway con PostgreSQL y frontend en Netlify.',
    casoEstudio: {
      problema: 'Construir una app full stack completa, desde la base de datos hasta el despliegue.',
      solucion: 'API en Express con Prisma y PostgreSQL, login con JWT y frontend en React con TypeScript.',
      resultado: 'Autenticación con JWT, validación con Zod, Docker y desplegar backend y frontend por separado.'
    },
    etiquetas: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma ORM',
      'Docker',
      'JWT',
      'Zod'
    ],
    enlaceDemo: 'https://tareoapp.netlify.app'
  },

  {
    id: 'resolva',
    titulo: 'Resolva — Sistema de Gestión de Tickets de Soporte',
    categoria: 'fullstack',
    tipoProyecto: 'laboral',
    rol: 'Desarrollador full stack',
    rutaImagen: '/img/projects/resolva.webp',
    descripcion:
      'Plataforma fullstack de mesa de ayuda con control de acceso por roles (solicitante, soporte, administrador), auditoría completa de cambios de estado, adjuntos con URLs firmadas y paginación. Incluye flujo de autenticación con invitación por correo y recuperación de contraseña. Backend desplegado en Railway, frontend en Vercel.',
    casoEstudio: {
      problema: 'Las solicitudes de soporte no tenían un registro ordenado ni un seguimiento de su estado.',
      solucion: 'Mesa de ayuda con 3 roles, historial de cada cambio de estado y adjuntos con enlaces seguros.',
      resultado: 'Cada ticket queda registrado con su responsable y su historial completo.'
    },
    etiquetas: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'shadcn/ui',
      'Supabase',
      'Vite',
      'Zod'
    ],
    enlaceDemo: 'https://gestor-tickets-three.vercel.app/'
  },



  {
    id: 'vyl-group',
    titulo: 'V&L Group SpA — Sitio Web Corporativo',
    categoria: 'fullstack',
    tipoProyecto: 'produccion',
    rol: 'Desarrollador full stack',
    rutaImagen: '/img/projects/VyLgroup.webp',
    descripcion:
      'Desarrollo completo de sitio web corporativo para empresa de externalización de RR.HH. y contabilidad. Incluye una landing page moderna con secciones informativas, formulario funcional conectado al correo corporativo vía EmailJS y un portal privado para clientes con autenticación contra base de datos MySQL, descarga de documentos y rutas protegidas.',
    casoEstudio: {
      problema: 'La empresa necesitaba presencia web y una forma segura de entregar documentos a sus clientes.',
      solucion: 'Sitio en React con formulario conectado a su correo y un portal privado con login y descargas.',
      resultado: 'En uso en vylgroupspa.cl: sus clientes descargan sus documentos desde el portal.'
    },
    etiquetas: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'PHP API',
      'MySQL',
      'React Router',
      'Zod'
    ],
    enlaceDemo: 'https://www.vylgroupspa.cl/'
  },
  {
    id: 'inventaflow',
    titulo: 'InventaFlow — Gestión de Activos & Inventario',
    categoria: 'fullstack',
    tipoProyecto: 'laboral',
    rol: 'Desarrollador full stack',
    rutaImagen: '/img/projects/inventaflow.webp',
    descripcion:
      'Plataforma web de gestión de inventario y activos desarrollada para uso empresarial real. Permite controlar equipos, dispositivos móviles, tablets y licencias de software asignadas a colaboradores, reemplazando planillas Excel. Incluye dashboard con KPIs y gráficos de costos por sucursal, historial de asignaciones y panel de administración.',
    casoEstudio: {
      problema: 'Los equipos, celulares y licencias asignados a cada colaborador se controlaban en planillas Excel.',
      solucion: 'Plataforma con historial de asignaciones, panel de administración y dashboard de costos por sucursal.',
      resultado: 'Centraliza en un solo lugar cada activo, su responsable y su historial de asignaciones.'
    },
    // Historia completa (Fase 5): se muestra en la página del proyecto (/proyectos/inventaflow)
    // en lugar de la descripción. Un string por párrafo.
    historia: [
      'En una empresa con varias sucursales, el inventario de activos TI (equipos, celulares, tablets y licencias) se llevaba en una planilla Excel mantenida a mano. No había historial de asignaciones, era difícil saber con certeza quién tenía qué y cada consulta de costos por sucursal se armaba manualmente. Una primera solución en SharePoint y Power Apps ordenó los datos, pero no permitía análisis ni consultas complejas, así que propuse dar el siguiente paso con una aplicación web propia.',
      'La desarrollé de punta a punta, pensada para el equipo de soporte TI. Usé React, Express y PostgreSQL sobre Supabase, que entrega una base de datos administrada sin mantener un servidor. Dejé un solo nivel de acceso: el sistema era para un único equipo y agregar roles solo sumaba complejidad. El centro del sistema es el historial de asignaciones; el dashboard de costos por sucursal fue lo más valorado por la jefatura.',
      'El mayor desafío fue el modelo de datos. Cada asignación tiene fecha de inicio y de término, y la que sigue abierta es la vigente: así un activo cambia de responsable sin perder su historia. Personas y activos nunca se borran, solo cambian de estado; si alguien se desvincula, sus asignaciones se cierran y sus activos quedan disponibles. Además, la carga del Excel original reveló RUT duplicados, equipos de taller registrados como personas y celulares asignados a exempleados. En vez de migrar datos sucios, planifiqué una limpieza previa y agregué validaciones, como el RUT único, para que no se repitiera.',
      'La versión real ya está desplegada en la infraestructura de la empresa, y el equipo de soporte comenzará a usarla al terminar la limpieza de datos; la de este portafolio es una demo con datos ficticios. El sistema centraliza la información: permite ver al instante qué tiene asignado cada persona y el historial de cada activo. Aprendí que en un sistema así el modelo de datos pesa más que la interfaz, y que la limpieza de datos va antes que la tecnología.'
    ],
    etiquetas: [
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Supabase',
      'Tailwind CSS',
      'Recharts'
    ],
    enlaceDemo: 'https://plataforma-inventario.netlify.app/'
  },
  {
    id: 'mercado-local',
    titulo: 'Mercado Local — E-commerce Fullstack',
    categoria: 'fullstack',
    tipoProyecto: 'practica',
    rol: 'Desarrollador full stack',
    rutaImagen: '/img/projects/mercado.webp',
    descripcion:
      'Plataforma de e-commerce desarrollada con tecnologías modernas. Incluye autenticación de usuarios, catálogo de productos con filtros y buscador, carrito de compras con Context API, historial de pedidos y página interactiva con animaciones GSAP.',
    casoEstudio: {
      problema: 'Crear una tienda online completa: catálogo, carrito, cuentas de usuario y pedidos.',
      solucion: 'Carrito global con Context API, API en Express con PostgreSQL y login con JWT.',
      resultado: 'Manejar estado compartido en React y animar una página con GSAP.'
    },
    etiquetas: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Supabase',
      'JWT',
      'GSAP'
    ],
    enlaceDemo: 'https://mercadoecommerce.netlify.app/'
  },
  {
    id: 'finchile',
    titulo: 'FinChile — Dashboard Financiero',
    categoria: 'frontend',
    tipoProyecto: 'practica',
    rol: 'Desarrollador frontend',
    rutaImagen: '/img/projects/finchile.webp',
    descripcion:
      'Aplicación web interactiva que consume la API de Mindicador.cl en tiempo real. Conversor de divisas multidireccional con TypeScript, gráficos históricos interactivos de los últimos 30 días con Chart.js y diseño responsive. Desplegada en Netlify con CI/CD.',
    casoEstudio: {
      problema: 'Consumir una API pública en tiempo real y mostrar los datos de forma clara.',
      solucion: 'Conversor de divisas en TypeScript con datos de Mindicador.cl y gráficos de 30 días con Chart.js.',
      resultado: 'Consumir APIs REST, tipar sus respuestas con TypeScript y desplegar con CI/CD en Netlify.'
    },
    etiquetas: ['TypeScript', 'Vite', 'Chart.js', 'REST API', 'Netlify'],
    enlaceDemo: 'https://conversor-cl.netlify.app/'
  },

  {
    id: 'evenprod',
    titulo: 'EvenProd — Landing Page de Eventos',
    categoria: 'frontend',
    tipoProyecto: 'cliente',
    rol: 'Desarrollador full stack',
    rutaImagen: '/img/projects/evenprod.webp',
    descripcion:
      'Plataforma web moderna y responsiva para productora de eventos de autor, desarrollada con React y Tailwind CSS. Incluye diseño Glassmorphism, bento grids, modal lightbox interactivo y formulario de cotizaciones validado.',
    casoEstudio: {
      problema: 'Una productora de eventos necesitaba mostrar su trabajo y recibir pedidos de cotización.',
      solucion: 'Landing en React con galería tipo bento, visor de imágenes y formulario de cotización validado.',
      resultado: 'Sitio terminado y entregado; la empresa aún no lo pone en uso.'
    },
    etiquetas: ['React', 'Typescript', 'Tailwind CSS', 'Vite', 'Lucide React','Responsive Design'],
    enlaceDemo: 'https://eventprod.netlify.app'
  }
];
