# 🧪 Rick & Morty — Technical Test

![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Tests](https://img.shields.io/badge/Tests-66%20passing-green?logo=jest)
![Architecture](https://img.shields.io/badge/Architecture-MVVM-purple)

Aplicación Next.js (App Router) que consume la API pública de Rick & Morty. Implementa una arquitectura **MVVM** con principios **SOLID** y prácticas de **Clean Code**.

---

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Requisitos](#-requisitos)
- [Instalación y Ejecución](#-instalación-y-ejecución)
- [Pruebas Unitarias](#-pruebas-unitarias)
- [Arquitectura del Proyecto](#-arquitectura-del-proyecto)
- [Lo que más me gustó del desarrollo](#-lo-que-más-me-gustó-del-desarrollo)
- [Mejoras con más tiempo](#-si-tuviera-más-tiempo)
- [Pain Points y Soluciones](#-pain-points-y-cómo-los-solucioné)

---

## ✨ Características

- 🔍 **Búsqueda con debounce** - Filtrado en tiempo real
- ❤️ **Sistema de favoritos** - Persistencia con Redux Toolkit
- 📱 **Diseño responsivo** - Comportamientos diferenciados desktop/mobile
- ⚡ **Optimizado para rendimiento** - next/image, next/dynamic, React.memo
- 🎨 **UI moderna** - Roboto Condensed, gradientes, animaciones sutiles
- ✅ **66 tests unitarios** - Cobertura en todas las capas

### Desktop
- Grilla de cards en 2 columnas con scroll vertical interno
- Flechas de navegación ↑ / ↓ para scroll suave

### Mobile
- 2 cards visibles con navegación ← / → de 1 en 1
- Detalle de personaje con tamaño fijo
- Panel de favoritos centrado sobre gradiente inferior

---

## 🚀 Requisitos

| Requisito | Versión |
|-----------|---------|
| Node.js | 18+ (LTS recomendado) |
| npm | 9+ |

---

## 💻 Instalación y Ejecución

### 1. Clonar e instalar dependencias

```bash
git clone <repository-url>
cd technicaltest
npm install
```

### 2. Ejecutar en desarrollo

```bash
npm run dev
```

Visita: **http://localhost:3000**

### 3. Build de producción

```bash
npm run build
npm start
```

---

## 🧪 Pruebas Unitarias

La aplicación incluye **66 tests unitarios** cubriendo todas las capas de la arquitectura.

### Ejecutar todos los tests

```bash
npm test
```

### Ejecutar tests en modo watch

```bash
npm run test:watch
```

### Ejecutar tests con cobertura

```bash
npm test -- --coverage
```

### Resultado esperado

```
Test Suites: 9 passed, 9 total
Tests:       66 passed, 66 total
```

### Cobertura de tests por capa

| Capa | Archivo de Test |
|------|-----------------|
| **ViewModels** | `useCharacters.test.tsx`, `useFavorites.test.tsx`, `useDebounce.test.ts`, `useMobileNavigation.test.tsx` |
| **Repository** | `character.repository.test.ts` |
| **Service** | `character.service.test.ts` |
| **Redux Store** | `favoritesSlice.test.ts` |
| **Components** | `CharacterCard.test.tsx`, `SearchBar.test.tsx` |

---

## 🏗️ Arquitectura del Proyecto

El proyecto sigue una arquitectura **MVVM (Model-View-ViewModel)** con clara separación de responsabilidades:

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Layout principal con metadata SEO
│   ├── page.tsx            # Página principal (SSR)
│   ├── loading.tsx         # Loading state automático
│   └── globals.css         # Estilos globales
├── components/             # Vista (UI Components)
│   ├── CharacterDashboard/
│   ├── CharacterDetail/
│   ├── CharacterCard/
│   ├── CharacterList/
│   ├── FavoritesPanel/
│   ├── SearchBar/
│   └── ui/                 # Componentes atómicos
├── viewmodels/             # ViewModel (Custom Hooks)
│   ├── useCharacters.ts
│   ├── useFavorites.ts
│   ├── useDebounce.ts
│   ├── useMobileNavigation.ts
│   └── __tests__/
├── services/               # Lógica de negocio
│   └── character.service.ts
├── repositories/           # Acceso a datos (API)
│   └── character.repository.ts
├── store/                  # Estado global (Redux)
│   ├── store.ts
│   └── favoritesSlice.ts
└── types/                  # Definiciones TypeScript
    └── character.types.ts
```

### Principios aplicados

| Principio | Implementación |
|-----------|----------------|
| **SRP** | Cada módulo tiene una única responsabilidad |
| **OCP** | Hooks extensibles sin modificación |
| **DIP** | Componentes dependen de abstracciones (hooks) |
| **Clean Code** | Documentación JSDoc, funciones pequeñas, sin magic numbers |

---

## ❤️ Lo que más me gustó del desarrollo

### 1. Arquitectura MVVM con separación clara de capas

Diseñar la aplicación con capas bien definidas (Repository → Service → ViewModel → Component) fue muy satisfactorio. Esta arquitectura permite:
- **Testabilidad**: Cada capa se puede probar de forma aislada
- **Mantenibilidad**: Los cambios están localizados
- **Escalabilidad**: Fácil agregar nuevas funcionalidades

### 2. El flujo de navegación mobile

Implementar la "ventana" de 2 cards con navegación de 1 en 1, manteniendo sincronizado el detalle con el personaje seleccionado. Es una micro-interacción que mejora significativamente la UX en dispositivos táctiles.

### 3. Aprovechamiento de Next.js

Utilizar características modernas de Next.js como:
- `next/image` para optimización automática de imágenes
- `next/dynamic` para code splitting
- `next/font` para carga optimizada de Roboto Condensed
- Metadata API para SEO completo (Open Graph, Twitter cards)

### 4. Cobertura de tests comprehensiva

Lograr 66 tests que cubren todas las capas de la arquitectura, incluyendo mocks apropiados para las dependencias externas y tests de integración para los hooks personalizados.

---

## ⏱️ Si tuviera más tiempo...

### Tests adicionales
- Tests E2E con Playwright o Cypress para flujos completos
- Tests de accesibilidad automatizados con axe-core
- Tests de regresión visual con Chromatic

### Optimizaciones de rendimiento
- Virtualización del listado en desktop para grandes conjuntos de datos
- Implementar infinite scroll en lugar de paginación
- Service Worker para funcionamiento offline

### Mejoras de UX
- Animaciones con Framer Motion al cambiar entre personajes
- Transiciones suaves en el panel de favoritos
- Skeleton loaders más detallados

### Funcionalidades adicionales
- Filtros avanzados (por estado, especie, género)
- Ordenamiento de resultados
- Persistencia de favoritos en localStorage
- Modo oscuro/claro

---

## 🐞 Pain Points y cómo los solucioné

### 1. Imágenes externas con next/image

**Problema**: Al migrar de `<img>` a `next/image`, las imágenes de `rickandmortyapi.com` no cargaban.

**Causa**: Next.js requiere configurar explícitamente los dominios externos permitidos por seguridad.

**Solución**: Configurar `remotePatterns` en `next.config.ts`:
```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'rickandmortyapi.com',
      pathname: '/api/character/avatar/**',
    },
  ],
}
```

### 2. Navegación mobile con flechas "rebotando"

**Problema**: Al navegar hacia la izquierda en mobile, a veces no se movía o saltaba de a 2 posiciones.

**Causa**: Un `useEffect` reajustaba el índice de la ventana al personaje seleccionado (que seguía visible), causando un "rebote" del movimiento.

**Solución**: Modificar la lógica para solo reajustar si el personaje seleccionado queda *fuera* de la ventana visible. Además, al navegar, siempre seleccionar el primer elemento visible de la nueva ventana para garantizar un cambio perceptible inmediato.

### 3. Tests fallaban con componentes que usan next/image

**Problema**: Los tests de `CharacterCard` fallaban al verificar el atributo `src` de la imagen.

**Causa**: `next/image` transforma el `src` automáticamente a una URL optimizada (`/_next/image?url=...`).

**Solución**: Modificar la aserción para verificar que el `src` *contiene* la URL original codificada:
```typescript
expect(image.getAttribute('src')).toContain(encodeURIComponent(originalUrl));
```

### 4. Conflicto de múltiples elementos button en tests

**Problema**: Tests de React Testing Library fallaban con "Found multiple elements with role button".

**Causa**: El `CharacterCard` tiene un `div` con `role="button"` y un `<button>` interno para el like.

**Solución**: Usar selectores más específicos con `container.querySelector`:
```typescript
const card = container.querySelector('[role="button"][aria-pressed]');
```

---

## 🔧 Tecnologías utilizadas

| Tecnología | Uso |
|------------|-----|
| **Next.js 16** | Framework React con App Router |
| **React 19** | UI Components |
| **TypeScript 5** | Tipado estático |
| **Redux Toolkit** | Estado global (favoritos) |
| **CSS Modules** | Estilos aislados |
| **Jest** | Framework de testing |
| **React Testing Library** | Tests de componentes |
| **next/font** | Optimización de fuentes (Roboto Condensed) |
| **rickmortyapi** | Cliente tipado para la API |

---

## 📄 Licencia

Este proyecto fue desarrollado como prueba técnica.