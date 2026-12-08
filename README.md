# 🚀 Portafolio Web — Elvis Velásquez

Portafolio profesional desarrollado con **React 19**, **TypeScript**, **Tailwind CSS v4** y **Vite**, diseñado bajo arquitectura limpia (*Clean Code*), modularidad de componentes y separación entre datos y presentación.

Este proyecto también es mi camino de aprendizaje en frontend: las mejoras se planifican y documentan en [`ROADMAP.md`](ROADMAP.md), y las decisiones de arquitectura en [`ARQUITECTURA_FRONTEND_GUIA.md`](ARQUITECTURA_FRONTEND_GUIA.md).

---

## 🛠️ Tecnologías Utilizadas

- **Framework:** [React 19](https://react.dev/)
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/) (modo estricto)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) (configuración con `@theme`, sin `tailwind.config.js`)
- **Empaquetador:** [Vite 6](https://vite.dev/)
- **Íconos:** [Lucide React](https://lucide.dev/) y SVGs de tecnologías
- **Tipografías:** Google Fonts (*Outfit* y *JetBrains Mono*)

---

## ✨ Secciones

| Sección | Qué muestra |
|---|---|
| **Hero** | Presentación, disponibilidad, datos rápidos y foto de perfil |
| **Stack Tecnológico** | Tres cintas animadas infinitas con las tecnologías que uso |
| **Trayectoria** | Línea de tiempo con experiencia laboral y logros |
| **Proyectos** | Proyecto destacado + grilla con filtro por categoría |
| **Credenciales** | Título profesional y cursos certificados con enlaces de validación |
| **Contacto** | Correo (con botón para copiar) y redes sociales |

Las cards comparten un componente base (`Card`) con un efecto de luz que sigue al cursor, implementado con un hook propio (`useCursorGlow`) y variables CSS.

---

## 📁 Estructura del Proyecto

```text
public/
├── hero.jpg                     # Fondo de la sección Hero
├── docs/                        # PDFs descargables (CV, certificado de título)
└── img/
    ├── icons/                   # Íconos SVG de la cinta de tecnologías
    └── projects/                # Capturas de pantalla de los proyectos

src/
├── assets/images/               # Foto de perfil y logo (importados con Vite)
├── components/
│   ├── layout/                  # Estructura fija: Navbar (con menú móvil) y Footer
│   ├── sections/                # Hero, TechMarquee, Experience, Projects, Certifications, Contact
│   └── ui/                      # Piezas reutilizables: Card, Badge, CintaTecnologias, SectionTitle, SocialIcons
├── data/                        # Contenido real del sitio (lo único que se edita para actualizarlo)
│   ├── personal.data.ts         # Nombre, títulos, biografía, ubicación, correo, redes y ruta del CV
│   ├── experiencia.data.ts      # Trayectoria profesional y logros
│   ├── proyectos.data.ts        # Proyectos (incluido el destacado)
│   ├── certificaciones.data.ts  # Título profesional y cursos
│   └── tecnologias.data.ts      # Las 3 filas de la cinta de tecnologías
├── hooks/
│   └── useCursorGlow.ts         # Efecto de luz que sigue al cursor en las cards
├── pages/
│   └── HomePage.tsx             # Ensambla todas las secciones en orden
├── types/                       # Interfaces de TypeScript (la "forma" de cada dato)
├── App.tsx                      # Componente raíz: Navbar + HomePage + Footer
├── main.tsx                     # Punto de entrada que monta React en el HTML
├── index.css                    # Estilos globales, tokens @theme y animaciones
└── vite-env.d.ts                # Tipos para importar imágenes y PDFs
```

**Flujo de los datos:** `types/` define la forma → `data/` tiene el contenido → `sections/` lo dibuja con `.map()` → `HomePage` ordena las secciones.

---

## ⚙️ Comandos de Desarrollo

```bash
npm install        # Instalar dependencias
npm run dev        # Servidor local en http://localhost:3000
npm run build      # Compilar para producción (carpeta dist/)
npm run preview    # Ver la compilación de producción
npm run typecheck  # Verificar tipos de TypeScript (el build no lo hace)
```

---

## 📝 Cómo Editar el Contenido

Toda la información está centralizada en `src/data/`; los componentes no necesitan tocarse para actualizar textos:

- **Datos personales o redes:** `src/data/personal.data.ts`
- **Nuevo trabajo:** agregar un objeto en `src/data/experiencia.data.ts`
- **Nuevo proyecto:** agregar un objeto en `src/data/proyectos.data.ts` y su captura en `public/img/projects/`
- **Nueva certificación o curso:** agregar un objeto en `src/data/certificaciones.data.ts`
- **Nueva tecnología:** agregarla a una de las filas de `src/data/tecnologias.data.ts` y su ícono en `public/img/icons/`
