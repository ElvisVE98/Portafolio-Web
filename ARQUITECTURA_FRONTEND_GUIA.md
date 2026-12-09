# 📘 Guía Maestra de Arquitectura Frontend con React + TypeScript
> **Autor:** Elvis Velásquez — *Guía de Estándares, Clean Code y Buenas Prácticas Frontend*
>
> Esta guía crece junto con el portafolio: cada patrón nuevo que aprendo al aplicar el [`ROADMAP.md`](ROADMAP.md) se documenta aquí con un ejemplo real del proyecto.

---

## 🎯 ¿Por qué usar una Arquitectura Modular y Ordenada?

Cuando empezamos en React, es muy común crear componentes gigantes donde mezclamos:
- Texto fijo (hardcodeado).
- Estilos de Tailwind desordenados.
- Tipos de TypeScript improvisados.
- Lógica de llamadas a API.

Esto se conoce como **"Código Espagueti"** o componentes monolíticos. Funciona al principio, pero cuando el proyecto crece se vuelve casi imposible de mantener, actualizar o corregir errores.

La **Arquitectura Modular (Clean Code)** se basa en un principio fundamental:
> **"Cada archivo debe tener una sola responsabilidad bien definida."**

---

## 🗺️ Mapa Completo de Carpetas y sus Responsabilidades

En tus proyectos de React + TypeScript, esta es la estructura estándar recomendada para mantener el código limpio y escalable:

```text
mi-proyecto/
├── public/                📁 Archivos estáticos públicos (imágenes, PDFs, logos, favicon)
│   ├── docs/              📄 Documentos para descarga (CV, certificados)
│   ├── img/               🖼️ Imágenes públicas y capturas de proyectos
│   │   ├── icons/         🧩 Iconos SVG de tecnologías
│   │   └── projects/      📸 Screenshots de aplicaciones
│   └── favicon.png        ✨ Ícono de la pestaña del navegador
│
├── src/
│   ├── types/             📐 CONTRATOS (Reglas y formas de los datos)
│   ├── data/              📦 INFORMACIÓN PURA (Tu "base de datos" frontend)
│   ├── components/        🧩 COMPONENTES VISUALES
│   │   ├── ui/            🔹 Piezas básicas reutilizables (Badges, Tarjetas, Títulos)
│   │   ├── layout/        🔸 Estructuras fijas del sitio (Navbar, Footer)
│   │   └── sections/      🏛️ Bloques completos de la página (Hero, Proyectos, Contacto)
│   ├── pages/             📄 PANTALLAS (Página de Inicio, Detalle de proyecto)
│   ├── hooks/             🪝 LÓGICA REUTILIZABLE (useCursorGlow, useScroll...)
│   ├── assets/            🎨 RECURSOS INTERNOS procesados por Vite (imágenes importadas)
│   ├── App.tsx            🚀 Componente Raíz: Navbar/Footer + lista de RUTAS
│   ├── main.tsx           ⚡ Punto de Entrada que monta React (dentro de <BrowserRouter>)
│   └── index.css          🎨 Estilos Globales, tokens @theme y animaciones
│
├── index.html             🌐 El documento HTML único donde vive tu SPA
├── package.json           📦 Lista de librerías y comandos (npm run dev, build)
├── tsconfig.json          ⚙️ Configuración del compilador de TypeScript
└── vite.config.ts         ⚡ Configuración del empaquetador Vite
```

---

## 🔄 El Ciclo de Vida de los Datos: ¿Cómo se conectan los archivos?

El flujo de información en esta arquitectura sigue siempre 4 pasos ordenados:

```mermaid
graph TD
    A["1. src/types/<br>Define la estructura<br>(interface Proyecto)"] --> B["2. src/data/<br>Crea la información real<br>(const PROYECTOS: Proyecto[])"]
    B --> C["3. src/components/sections/<br>Recibe los datos y los maqueta<br>(ProjectsSection.tsx)"]
    C --> D["4. src/pages/ o App.tsx<br>Ensambla las secciones en orden<br>(HomePage / App)"]
```

Una forma fácil de recordarlo es pensar en una cocina:

| Carpeta | Rol en la cocina | Pregunta que responde |
|---|---|---|
| `types/` | El **molde** | ¿Qué forma tiene un dato? |
| `data/` | Los **ingredientes** | ¿Qué contenido real hay? |
| `sections/` | El **cocinero** | ¿Cómo se ve en pantalla? |
| `pages/` | El **mesero** | ¿En qué orden se sirve? |

> ⚠️ **Error típico:** crear una lista nueva en `data/` y esperar que aparezca sola. Un componente solo dibuja lo que **importa y recorre con `.map()`**. Si nadie la importa, no existe para la pantalla.

### 1️⃣ Paso 1: `src/types/` (Las Reglas del Juego)
Aquí solo creas **Interfaces** y **Tipos**. No pones datos reales ni código HTML.
```typescript
// src/types/tecnologias.types.ts
export interface ItemTecnologia {
  nombre: string;
  categoria: 'frontend' | 'backend' | 'database' | 'data-automation' | 'tools';
  rutaIcono?: string; // El signo '?' significa que es OPCIONAL
}
```

### 2️⃣ Paso 2: `src/data/` (La Información Pura)
Aquí creas los arrays y objetos con tus textos reales, aplicando la interfaz del Paso 1. Los `[]` después del tipo significan "lista de":
```typescript
// src/data/tecnologias.data.ts
import { ItemTecnologia } from '../types/tecnologias.types';

export const TECNOLOGIAS_FILA_1: ItemTecnologia[] = [
  { nombre: 'React', categoria: 'frontend', rutaIcono: '/img/icons/react_dark.svg' },
  { nombre: 'TypeScript', categoria: 'frontend', rutaIcono: '/img/icons/typescript.svg' },
];
```
Sin la palabra **`export`**, ningún otro archivo puede importar la lista.

### 3️⃣ Paso 3: `src/components/sections/` (El Maquetado y Diseño)
El componente importa los datos y usa `.map()` para dibujar una tarjeta por cada elemento:
```tsx
// src/components/sections/ProjectsSection.tsx
import React from 'react';
import { PROYECTOS } from '../../data/proyectos.data';

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-24">
      {PROYECTOS.map((proyecto) => (
        <div key={proyecto.id} className="p-6 bg-zinc-900 rounded-xl">
          <h3>{proyecto.titulo}</h3>
          <p>{proyecto.descripcion}</p>
        </div>
      ))}
    </section>
  );
};
```
TypeScript **deduce solo** que `proyecto` es un `Proyecto`, porque viene de una lista `Proyecto[]`. Por eso el editor te sugiere `proyecto.titulo`, `proyecto.descripcion`, etc. La interfaz solo existe mientras programas; no llega al navegador.

### 4️⃣ Paso 4: `src/pages/` o `App.tsx` (El Ensamblaje Final)
El archivo principal simplemente llama a las secciones de arriba hacia abajo:
```tsx
// src/pages/HomePage.tsx
export const HomePage: React.FC = () => (
  <main>
    <HeroSection />
    <TechMarqueeSection />
    <ExperienceSection />
    <ProjectsSection />
  </main>
);
```

---

## 🧭 Patrón: Rutas con react-router (varias páginas en una SPA)

Una **SPA** (aplicación de una sola página) descarga **un solo** `index.html`. Cuando cambia la dirección (URL), el navegador no pide otra página al servidor: React mira la URL y decide qué componente dibujar. Eso hace **react-router** con 4 piezas:

| Pieza | Qué hace | Dónde está en este sitio |
|---|---|---|
| `BrowserRouter` | Vigila la URL y se la entrega a toda la app. Va UNA vez, por fuera de todo | `main.tsx` |
| `Routes` + `Route` | La lista de rutas: dibuja SOLO el `Route` cuyo `path` coincide | `App.tsx` |
| `Link` | Un enlace que cambia la URL **sin recargar** la página | "Ver caso completo →" de cada card |
| `useParams` | Lee los comodines de la URL (`:id`) | `ProyectoPage.tsx` |

```tsx
// main.tsx: el "cerebro" envuelve toda la app
<BrowserRouter>
  <App />
</BrowserRouter>

// App.tsx: la lista de rutas. Lo que está FUERA de <Routes> se ve en todas las páginas
<Navbar />
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/proyectos/:id" element={<ProyectoPage />} />   {/* ":id" = comodín */}
  <Route path="*" element={<Navigate to="/" replace />} />     {/* cualquier otra → inicio */}
</Routes>
<Footer />

// ProjectsSection.tsx: Link en vez de <a>
<Link to={`/proyectos/${proyecto.id}`}>Ver caso completo →</Link>

// ProyectoPage.tsx: leer el comodín y buscar en los datos
const { id } = useParams();                          // /proyectos/tareo → id = 'tareo'
const proyecto = PROYECTOS.find((p) => p.id === id); // undefined si no existe
```

**`<Link>` o `<a>`:**
- `<Link to="/proyectos/tareo">`: cambia de página **sin recargar**. Es instantáneo y no se pierde el estado. Se usa para ir a otra ruta de la app.
- `<a href="/#projects">`: **recarga** el inicio y el navegador baja solo a la sección. Se usa a propósito desde la página de un proyecto, porque las secciones solo existen en el inicio.

**Tres cosas que una SPA debe resolver a mano:**
1. **El servidor.** Al abrir `/proyectos/tareo` directo, Netlify busca ese archivo, no existe y responde 404. Por eso existe `public/_redirects` (`/*  /index.html  200`): "para cualquier dirección, entrega `index.html` y que React decida".
2. **El scroll.** Al cambiar de página con `Link`, el scroll queda donde estaba. La página nueva sube arriba en un `useEffect`.
3. **El título de la pestaña.** Un solo `index.html` = un solo `<title>`. Cada página lo cambia en un `useEffect` con `document.title`, y lo devuelve en la limpieza.

> 💡 **Los hooks van antes de cualquier `return`.** `ProyectoPage` tiene un `return` temprano ("No encontré ese proyecto"). Su `useEffect` va **arriba** de ese `if`, porque React reconoce cada hook por el orden en que se llama, y ese orden debe ser el mismo en cada dibujo.

---

## 🧠 Cómo funciona `.map()` por dentro

```tsx
{fila1Duplicada.map((tecnologia, indice) => (
  <div key={`fila1-${tecnologia.nombre}-${indice}`}>
    {tecnologia.nombre}
  </div>
))}
```

- `.map()` recorre la lista y, **por cada elemento**, devuelve lo que pongas dentro (aquí, una card).
- `(tecnologia, indice) =>` es una función. `.map()` siempre le pasa **el elemento actual** y **su posición** (0, 1, 2...). Los nombres los eliges tú; lo que importa es el orden.
- `key` es un identificador **único** que React usa para saber qué card es cuál. Si un mismo dato aparece varias veces en la lista, se combina con el `indice` para que no se repita.
- Las comillas invertidas `` `texto ${variable}` `` arman un texto mezclando partes fijas y variables.

---

## 🪝 Patrón: Hook Personalizado (lógica reutilizable)

Cuando la **misma lógica** se necesita en varios componentes, se extrae a una función que empieza con `use` dentro de `src/hooks/`. Ejemplo real del portafolio:

```typescript
// src/hooks/useCursorGlow.ts
import { useCallback, type MouseEvent } from 'react';

export function useCursorGlow() {
  const handleMouseMove = useCallback((event: MouseEvent<HTMLElement>) => {
    const card = event.currentTarget;                // La card bajo el mouse
    const rect = card.getBoundingClientRect();       // Su posición en pantalla
    card.style.setProperty('--glow-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--glow-y', `${event.clientY - rect.top}px`);
  }, []);
  return { handleMouseMove };
}
```

Cómo se conectan las piezas:

```text
useCursorGlow.ts  ──(calcula la posición)──▶  variables CSS --glow-x / --glow-y
                                                      │
index.css  .interactive-card::before  ◀──(las lee con var())──┘  y dibuja la luz
                                                      ▲
ui/Card.tsx  <div onMouseMove={handleMouseMove} className="interactive-card ...">
                                                      ▲
Secciones    <Card>...</Card>   ← ya no saben nada del hook ni de la clase
```

> ⚠️ **Regla:** `onMouseMove` y `interactive-card` van **en el mismo elemento**, y ese elemento es **la card que se repite** dentro del `.map()`, no el contenedor que la envuelve. Si lo pones en la grilla, verás una sola luz gigante sobre todas las cards.

**Evolución en el portafolio:** al principio cada sección importaba el hook y ponía `onMouseMove` + `interactive-card` a mano. En la Fase 0 eso se movió **dentro de `Card`**. Ahora la regla de arriba se cumple sola, porque `Card` siempre es la card. Este es el siguiente nivel del patrón: **hook + componente que lo encapsula**.

> 📏 **Regla de los hooks:** se llaman siempre al inicio del componente y **nunca dentro de un `if`**. Por eso `Card` llama a `useCursorGlow()` aunque `conBrillo` sea `false`, y solo decide después si conecta el evento.

---

## 🧩 Patrón: Componente de `ui/` con props y variantes

Si un bloque de clases de Tailwind se repite en varias secciones (cards, etiquetas, botones), se convierte en un componente de `ui/` que recibe **props**:

```tsx
// src/components/ui/Badge.tsx (versión simplificada)
interface BadgeProps {
  children: React.ReactNode;          // Lo que va adentro (texto, ícono...)
  variante?: 'neutral' | 'acento';    // Colores predefinidos
  tamano?: 'sm' | 'md' | 'lg';        // Tamaños predefinidos
}

const ESTILOS_VARIANTE = {
  neutral: 'bg-zinc-900 text-zinc-400 border-zinc-800',
  acento: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
};

export const Badge: React.FC<BadgeProps> = ({ children, variante = 'neutral', tamano = 'md' }) => (
  <span className={`font-mono border ${ESTILOS_VARIANTE[variante]} ${ESTILOS_TAMANO[tamano]}`}>
    {children}
  </span>
);

// Uso en cualquier sección:
<Badge>React</Badge>
<Badge variante="acento" tamano="lg">Proyecto estrella</Badge>
```

Ventaja: si mañana cambias el diseño de las etiquetas, lo cambias **en un solo archivo** y se actualiza en todo el sitio.

**Componentes de este tipo en el portafolio:**

| Componente | Reemplazó a... | Props principales |
|---|---|---|
| `Card` | Las cards escritas a mano en 4 secciones (+ el hook en cada una) | `variante`, `conBrillo`, `className` |
| `Badge` | 7 tipos de etiquetas copiadas (habilidades, fechas, insignias) | `variante`, `tamano`, `className` |
| `CintaTecnologias` | El bloque de cada fila de la cinta, copiado 3 veces | `tecnologias`, `direccion` |

> 💡 **`className` para lo que cambia, variantes para lo que se repite.** El relleno y el layout cambian en cada uso, así que se pasan por `className`. Los colores deben ser consistentes, así que se eligen con `variante`. No mezcles los dos: si pasas `bg-...` por `className` y la variante también pone un `bg-...`, Tailwind no garantiza cuál gana.

### Patrón: "diccionario" para traducir claves

Los datos no deberían depender de librerías visuales. Por eso las mini-cards del Hero guardan una **clave** de texto, y el componente la traduce:

```tsx
// En los datos (personal.data.ts): solo texto
{ icono: 'ubicacion', etiqueta: 'Ubicación', valor: 'Santiago, Chile' }

// En el componente (HeroSection.tsx): el diccionario
const ICONOS_DATOS_RAPIDOS: Record<DatoRapido['icono'], LucideIcon> = {
  ubicacion: MapPin,
  titulo: GraduationCap,
  enfoque: Code2,
};
const Icono = ICONOS_DATOS_RAPIDOS[dato.icono]; // → MapPin
<Icono className="w-4 h-4" />                    // con mayúscula, porque es un componente
```

`Record<A, B>` significa "objeto cuyas claves son A y sus valores son B". Si agregas una clave nueva al tipo y olvidas ponerla en el diccionario, TypeScript te avisa.

---

## 🎨 Patrón: Tokens de diseño con `@theme` (Tailwind v4)

En vez de escribir colores a mano (`bg-[#121215]`) en cada componente, se definen **una sola vez** en `src/index.css`:

```css
@theme {
  --color-acento: #6D4AFF;      /* Crea las clases bg-acento, text-acento, border-acento... */
  --color-superficie: #1A1625;  /* Crea bg-superficie, border-superficie... */
}
```

Tailwind genera automáticamente las clases a partir del nombre: `--color-acento` → `bg-acento`, `text-acento`, `border-acento/30`, etc. Para cambiar la identidad visual completa del sitio basta con editar esos valores.

**Tres formas de usar un token (ejemplos reales del portafolio):**

| Dónde | Cómo | Ejemplo |
|---|---|---|
| En una clase de Tailwind | por su nombre | `className="bg-acento text-texto"` |
| Con opacidad | nombre + `/N` | `bg-acento/10` (10% de opacidad) |
| En CSS puro (`index.css`) | `var()` | `background: var(--color-fondo);` |
| En CSS puro, con transparencia | `color-mix()` | `color-mix(in srgb, var(--color-acento) 25%, transparent)` |

**Elegir el token por su ROL, no por su parecido.** Antes de reemplazar un color, pregúntate *¿qué es esto?* (fondo, borde, texto principal, texto secundario, acento) y usa el token de ese rol. Así, `zinc-800` como borde pasa a `border-borde`, pero `zinc-900` como fondo de cajita pasa a `bg-superficie-alta`.

**Un color de marca, varios tonos según dónde se usa.** El violeta `acento` sirve para rellenos (botones), pero como texto sobre fondo oscuro se lee mal (contraste 3.8 : 1). Por eso existen `acento-suave` (texto sobre oscuro) y `acento-fuerte` (texto sobre claro). Los sistemas de diseño profesionales trabajan así.

**Clases guardadas como texto en `data/`:** Tailwind revisa todos los archivos de `src/` buscando nombres de clases, también los `.ts` de datos. Por eso `claseColor: 'text-lima'` funciona, pero `'text-' + color` no (Tailwind nunca ve la palabra completa).

**Un token puede valer distinto en una parte de la página.** Las clases guardan la *variable* (`.text-texto { color: var(--color-texto) }`), y las variables CSS se heredan de padre a hijo. Por eso basta con redefinirlas en un contenedor para que todo lo de adentro cambie:

```css
.seccion-clara {
  --color-texto: #17141F;       /* dentro de esta sección, "texto" es oscuro */
  --color-superficie: #FFFFFF;  /* y las cards son blancas */
}
```
```tsx
<section className="seccion-clara bg-fondo">  {/* Card, Badge, SectionTitle se adaptan solos */}
```
Es la misma técnica con la que se hace un **modo claro / oscuro** completo (cambiando las variables en `<html>`).

> En el portafolio se probó en la Fase 1.4 para crear secciones claras y funcionó técnicamente, pero se descartó por diseño: en un sitio oscuro, los bloques claros rompían la atmósfera. La técnica queda lista para un futuro modo claro.

**Las sombras también son tokens.** Con el prefijo `--shadow-*` Tailwind crea clases de sombra:

```css
@theme {
  --shadow-brillo: 0 0 24px -6px color-mix(in srgb, var(--color-acento) 55%, transparent);
}
```
```tsx
<a className="hover:shadow-brillo hover:-translate-y-0.5">  {/* sube y brilla al pasar el mouse */}
```

> 📌 **Estado actual del portafolio (Fase 1 terminada):** todo el sitio usa tokens (paleta B "violeta + lima", ver `specs/fase-1-identidad-visual.md`). No queda ningún color, brillo ni degradado escrito a mano.

**¿Clase de Tailwind o clase propia?** Busca el nombre con `Ctrl+Shift+F`. Si aparece definido en `index.css` con un punto (`.animate-marquee-left {`), es propia. Si no aparece en ningún lado, es de Tailwind.

---

## 🏆 Las 6 Reglas de Oro de un Desarrollador Frontend

### Regla 1: Nunca escribas textos largos repetidos dentro del JSX
- Si tu correo o nombre se usa en más de un componente, ponlo en `src/data/personal.data.ts`.
- Si tienes una lista de habilidades o proyectos, ponla en un archivo `.data.ts`.

### Regla 2: Componentes Pequeños y Reutilizables en `src/components/ui/`
- Si tienes un botón especial o un título con degradado que vas a usar en 4 secciones, **conviértelo en un componente reutilizable en `ui/`** y pásale propiedades (`props`).
- Esto evita tener que copiar y pegar las mismas 15 clases de Tailwind una y otra vez.
- Un componente de `ui/` que nadie importa es código muerto: o se usa, o se borra.

### Regla 3: `public/` vs `src/assets/`
- **Usa `public/`** para archivos que se acceden por ruta directa (PDFs descargables, capturas de pantalla de proyectos, favicon).
- **Usa `src/assets/`** para imágenes locales críticas que quieras importar con `import Foto from './assets/foto.jpg'` para que Vite las optimice en el empaquetado.

### Regla 4: Nombres Claros y Explícitos
- En vez de nombrar variables como `d`, `temp`, `x`, usa nombres descriptivos como `proyecto`, `experienciaActual`, `estaCopiado`.
- Tu código debe poder leerse casi como un libro en español sin necesidad de adivinar qué contiene cada variable.

### Regla 5: Comenta para tu "yo del futuro"
- Cada archivo de sección empieza con un **MAPA VISUAL** (qué se ve de arriba hacia abajo) y **dónde se edita el contenido**.
- Cada bloque de JSX lleva un comentario que diga **qué es en pantalla**, no qué clases tiene.
- En JSX los comentarios van como `{/* ... */}`. Un `//` dentro del HTML **se muestra como texto**.

### Regla 6: Mantén `.gitignore` configurado desde el Día 1
- **NUNCA** subas `node_modules` ni `dist` a GitHub.
- Siempre ten tu archivo `.gitignore` con:
```gitignore
node_modules
dist
.env
```

---

## 📖 Glosario de Términos para el Desarrollador Junior

| Término | ¿Qué significa en lenguaje sencillo? |
| :--- | :--- |
| **Interface / Type** | La plantilla o molde que define qué datos obligatorios debe tener un objeto. |
| **Props (Propiedades)** | Parámetros que le envías a un componente hijo (como los argumentos de una función). |
| **State (`useState`)** | La memoria interna de un componente (ej: saber si el menú móvil está abierto o cerrado). |
| **Hook** | Función especial de React que empieza con `use` (`useState`, `useEffect`, o propias como `useCursorGlow`). |
| **`useEffect`** | Ejecuta lógica cuando el componente aparece o algo cambia (ej: escuchar el scroll de la ventana). |
| **`useCallback`** | Guarda una función en memoria para no recrearla en cada render. |
| **`.map()`** | Recorre una lista y devuelve un elemento visual por cada dato. |
| **`key`** | Identificador único que React exige en cada elemento creado con `.map()`. |
| **Spread (`...lista`)** | "Pon aquí todos los elementos de esta lista". `[...a, ...a]` duplica la lista `a`. |
| **`condición && (...)`** | Dibuja lo de la derecha **solo si** la condición es verdadera. |
| **Ternario (`a ? b : c`)** | "Si `a`, muestra `b`; si no, muestra `c`". |
| **Variable CSS (`--nombre`)** | Valor guardado en CSS que se lee con `var(--nombre)`; JavaScript puede cambiarlo en vivo. |
| **Token de diseño** | Color, fuente o medida con nombre propio (`accent`, `surface`) definido una sola vez y usado en todo el sitio. |
| **SPA (Single Page App)**| Aplicación web de una sola página que nunca recarga la pantalla por completo al navegar. |
| **Ruta** | Una dirección de la app (`/`, `/proyectos/tareo`) asociada a un componente. En este sitio la lista está en `App.tsx`. |
| **Comodín de ruta (`:id`)** | Parte de la URL que puede cambiar. `/proyectos/:id` sirve para todos los proyectos; `useParams()` dice qué se escribió ahí. |
| **Vite** | La herramienta ultrarrápida que compila, recarga y prepara tu código React para producción. |
| **Clean Code** | Código fácil de leer, fácil de entender y fácil de modificar por cualquier desarrollador. |

---

> 💡 **Consejo Profesional para tus Entrevistas:**  
> Cuando te pregunten sobre arquitectura en una entrevista técnica, menciona que aplicas **Separación de Responsabilidades (*Separation of Concerns*)**, aislando los **tipos de TypeScript**, la **capa de datos**, los **componentes de interfaz de usuario**, la **lógica reutilizable en hooks** y la **maquetación modular por secciones**. ¡Esto demuestra de inmediato mentalidad de desarrollador profesional!
