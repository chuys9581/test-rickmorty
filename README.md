Rick & Morty — Technical Test

Aplicación Next.js (App Router) que consume la API pública de Rick & Morty y ofrece:

Búsqueda con debounce.

Listado de personajes con tarjetas, “likes” (Redux).
Panel de detalle con status dinámico (VIVO / MUERTO / DESCONOCIDO).
UI responsiva con comportamientos diferenciados desktop vs mobile:
Desktop: grilla scrollable (2 columnas) con flechas ↑ / ↓ pegadas a la derecha.
Mobile: solo 2 cards visibles y navegación con flechas ← / → de 1 en 1; el detalle se fija a tamaño constante y el botón FAVS queda centrado sobre el gradiente inferior.

🚀 Requisitos

Node.js 18+ (recomendado 18 LTS o superior).
npm (o pnpm / yarn, ajusta los comandos según tu gestor).
Acceso a Internet (la app consume https://rickandmortyapi.com).

Estructura (parcial)
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    CharacterDashboard/
      CharacterDashboard.tsx
      CharacterDashboard.module.css
    CharacterDetail/
      CharacterDetail.tsx
      CharacterDetail.module.css
    CharacterCard/
      CharacterCard.tsx
      CharacterCard.module.css
    SearchBar/
      SearchBar.tsx
      SearchBar.module.css
      test/
        SearchBar.test.tsx
  store/
    StoreProvider.tsx
    store.ts
    favoritesSlice.ts
public/
  images/
    logo.png
    fondo1.jpg
    fondo-mobil.jpg
jest.config.js (o .mjs / .ts)
jest.setup.ts


Importante (assets): coloca en public/images/ al menos:

logo.png
fondo1.jpg (fondo desktop)
fondo-mobil.jpg (fondo mobile)

🧭 Cómo levantar el proyecto

Instalar dependencias

npm install


Entorno (no se requieren variables)
La app usa la API pública; no necesitas .env.

Ejecutar en desarrollo

npm run dev


Visita: http://localhost:3000

Build de producción

npm run build
npm start

✅ Pruebas unitarias (Jest + Testing Library)
Instalación (dev)
npm i -D jest @testing-library/react @testing-library/jest-dom \
@testing-library/user-event jest-environment-jsdom identity-obj-proxy \
@types/jest @types/testing-library__jest-dom

Configuración mínima

jest.config.js (usa esta variante si tu lint prohíbe require, ver alternativas abajo):

/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-var-requires */
// jest.config.js
const nextJest = require('next/jest');
const createJestConfig = nextJest({ dir: './' });

/** @type {import('jest').Config} */
const customJestConfig = {
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],

  // Asegura que busque tests en src/
  roots: ['<rootDir>/src'],
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.{js,jsx,ts,tsx}',
    '<rootDir>/src/**/*.(spec|test).{js,jsx,ts,tsx}',
  ],

  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '\\.(css|scss|sass|less)$': 'identity-obj-proxy',
  },
  testPathIgnorePatterns: ['/node_modules/', '<rootDir>/.next/'],
};

module.exports = createJestConfig(customJestConfig);


jest.setup.ts

import '@testing-library/jest-dom';


Scripts en package.json

{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}


Tipos en los tests (opción directa por archivo):
Pon en la primera línea de tus archivos de prueba:

/// <reference types="jest" />


Alternativas de config:

ESM: usar jest.config.mjs con import nextJest from 'next/jest' y export default.

TS: jest.config.ts con export default.

Ejecutar pruebas

Toda la suite

npm test


Modo watch

npm run test:watch


Solo un archivo

npx jest src/components/SearchBar/test/SearchBar.test.tsx


Por nombre de test

npx jest -t "onSearchChange"

🧩 Detalles de UX / Comportamientos clave
Desktop

Grilla de cards en 2 columnas con scroll vertical interno.

Flechas pegadas a la derecha (posición absoluta) para scroll suave arriba/abajo.

Nombre de cada card siempre blanco, texto Like siempre blanco; solo el contorno del corazón cambia a rojo al marcar favorito.

Mobile

Solo 2 cards visibles; flechas laterales (sobre el detalle) navegan 1 en 1.

Si el personaje seleccionado no queda visible tras navegar, el detalle se actualiza al primer elemento visible.

Detalle con alto fijo, centrado, sin scroll interno.

Botón FAVS centrado sobre el gradiente verde inferior (posición fixed con cálculo basado en --ground-h).

Fondo mobile distinto: fondo-mobil.jpg.

Altura del gradiente en mobile reducida redefiniendo --ground-h vía media query.

🏗️ Decisiones técnicas

Next.js (App Router) por DX, SSR SSG y estructura moderna (src/app).

Redux Toolkit para favorites (simple, escalable).

rickmortyapi para tipado de Character y consumo simple.

CSS Modules por aislamiento de estilos sin dependencia de framework CSS.

Jest + React Testing Library para testear interacción real (inputs, eventos, accesibilidad básica).

🧪 Ejemplo de test incluido (SearchBar)

Test de componente controlado que verifica:

Render del placeholder,

Valor inicial,

Eventos de escritura (con user-event) reflejados en el valor y en el callback,

Presencia del ícono (SVG).

Nota interesante: al ser un input controlado, el test usa un wrapper con useState para simular el padre y actualizar el value en cada onSearchChange. Así el mock recibe 'M', 'Mo', … hasta 'Morty'.

❤️ ¿Qué fue lo que más me gustó de este desarrollo?

El flujo mobile con “ventana” de 2 cards y navegación de 1 en 1, manteniendo sincronizado el detalle. Es una micro-interacción que mejora mucho la UX.

La coherencia visual lograda con pequeñas decisiones: gradiente inferior, flechas con currentColor, sombras suaves, y el status badge del detalle (cambio de color del dot según status).

Resolver posicionamiento sin “hacks”: flechas con position: absolute, separación interna con padding-right en la grilla, pointer-events: none en decorativos para no romper interacción.

⏱️ Si tuviera más tiempo…

Tests adicionales:

CharacterDashboard (búsqueda con debounce: “spies” en getCharacters, ventana móvil, navegación y selección).

favoritesSlice (reducers puros).

Accesibilidad con axe (role de botones, labels, foco visible).

Lighthouse/CLS y optimización de imágenes (next/image en todas las imágenes dinámicas con tamaños responsivos).

Animaciones sutiles (Framer Motion) al cambiar de par en mobile.

Virtualización del listado en desktop si escalan los resultados.

🐞 Pain point / Bug y cómo lo solucioné

Flechas de scroll “centradas” dentro de la grilla (desktop)

Síntoma: las flechas aparecían en medio de las cards.

Causa: .scrollArrow tenía margin: 0 auto; y estaba en flujo.

Solución: position: absolute; right: 12px; y espacio en la grilla padding-right: 56px; para que no tapen las cards. z-index para mantenerlas por encima.

Mobile: flecha izquierda parecía no funcionar

Síntoma: al ir a la izquierda, a veces no se movía; luego saltaba de a 2.

Causa: un useEffect “reajustaba” el índice de la ventana al personaje seleccionado (que seguía visible), “rebotando” el movimiento.

Solución: solo reajustar si el seleccionado queda fuera de la ventana. Además, al navegar siempre seleccionar el primer elemento visible de la nueva ventana para garantizar cambio perceptible inmediato.

Tests de SearchBar fallaban con 'Morty'

Síntoma: el último valor recibido por el mock era 'y'.

Causa: el componente es controlado, pero el test no actualizaba el value.

Solución: envolver en un Controlled wrapper con useState que propague el onSearchChange y actualice el estado.

🔧 Troubleshooting

“No tests found”
Asegúrate de tener en jest.config.js:

roots: ['<rootDir>/src'],
testMatch: [
  '<rootDir>/src/**/__tests__/**/*.{js,jsx,ts,tsx}',
  '<rootDir>/src/**/*.(spec|test).{js,jsx,ts,tsx}',
],


y ejecuta npx jest --listTests para ver qué detecta.

ESLint: no-require-imports en jest.config.js
Añade al inicio:

/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-var-requires */


Tipos Jest no reconocidos (describe/test no existen)
Instala @types/jest y añade en el test:

/// <reference types="jest" />