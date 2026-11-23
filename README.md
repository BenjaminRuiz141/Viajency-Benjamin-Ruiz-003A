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
├── components/
│   ├── DestinationCard.jsx
│   ├── FlightCard.jsx
│   ├── HotelCard.jsx
│   └── Navbar.jsx
├── mocks/
│   ├── browser.js
│   ├── data.js
│   └── handlers.js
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
└── main.jsx
```

## Ejecución local

```bash
npm install
npm run dev
```

## Publicación en GitHub Pages

El proyecto incluye el workflow `.github/workflows/deploy.yml` y configuración compatible con subrutas (`base: './'`, `HashRouter` y rutas relativas de MSW):

1. Sube el repositorio a GitHub en la rama `main`.
2. En el repositorio, entra a **Settings → Pages**.
3. En **Source**, selecciona **GitHub Actions**.
4. Cada push a `main` compilará y publicará automáticamente el sitio.
