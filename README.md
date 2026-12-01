# Viajency — Agencia de Viajes

Aplicación web desarrollada con React, JavaScript, HTML y CSS para explorar destinos turísticos y consultar vuelos y hoteles disponibles.

## Funcionalidades

- **API REST mock (MSW)**: obtiene el listado de destinos (`GET /api/destinations`) y el detalle por ID (`GET /api/destinations/:id`), incluyendo país y actividades populares, con búsqueda por ciudad o país.
- **API GraphQL mock (MSW)**: consulta `GetTravelOptions($destinationId: ID!)` sobre `/graphql` para obtener vuelos y hoteles con precios, fechas y disponibilidad.
- **Planificación de viaje**: permite seleccionar un vuelo y un hotel disponible en cada destino y ver el resumen actualizado dinámicamente.
- **Navegación con React Router**: rutas `/` (inicio), `/destinos` (listado) y `/destinos/:id` (vuelos y hoteles), configuradas con `HashRouter` para funcionar en GitHub Pages.

## Estructura del proyecto

```
.github/workflows/
└── deploy.yml
public/
└── mockServiceWorker.js
src/
├── __tests__/
│   ├── App.test.jsx
│   ├── DestinationDetailPage.test.jsx
│   ├── DestinationsPage.test.jsx
│   ├── components.test.jsx
│   └── services.test.js
├── components/
│   ├── DestinationCard.jsx
│   ├── FlightCard.jsx
│   ├── HotelCard.jsx
│   └── Navbar.jsx
├── mocks/
│   ├── browser.js
│   ├── data.js
│   ├── handlers.js
│   └── server.js
├── pages/
│   ├── DestinationDetailPage.jsx
│   ├── DestinationsPage.jsx
│   ├── HomePage.jsx
│   └── NotFoundPage.jsx
├── services/
│   ├── destinationsApi.js
│   └── travelGraphqlApi.js
├── styles/
│   └── app.css
├── App.jsx
├── main.jsx
└── setupTests.js
```

## Ejecución local

```bash
npm install
npm run dev
```

## Pruebas unitarias y cobertura

El proyecto utiliza **Jest**, **React Testing Library (RTL)** y **MSW (`msw/node`)** para probar componentes, servicios REST/GraphQL y flujos de interacción de usuario sin depender de un backend real.

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas y ver reporte de cobertura (Stmts, Funcs, Lines)
npm run test:coverage
```

### Casos cubiertos

- **`components.test.jsx`**: renderizado e interacciones de `Navbar`, `DestinationCard`, `FlightCard` y `HotelCard` (disponibles, seleccionados y deshabilitados).
- **`services.test.js`**: consumo y manejo de errores HTTP/GraphQL en `destinationsApi` y `travelGraphqlApi` usando MSW.
- **`DestinationsPage.test.jsx`**: carga inicial, búsqueda interactiva por ciudad o país, estado vacío y manejo de errores.
- **`DestinationDetailPage.test.jsx`**: carga combinada REST + GraphQL, selección y deselección de vuelo/hotel con actualización del resumen, listas vacías y destino inexistente (404).
- **`App.test.jsx`**: navegación entre rutas (`/`, `/destinos`, `/destinos/:id` y ruta no encontrada).