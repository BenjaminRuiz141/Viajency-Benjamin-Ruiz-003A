import { http, graphql, HttpResponse, delay } from 'msw';
import { destinations, flights, hotels } from './data.js';

export const handlers = [
  http.get('*/api/destinations', async ({ request }) => {
    await delay(150);
    const url = new URL(request.url);
    const search = (url.searchParams.get('q') || '').toLowerCase();

    const filtered = destinations.filter(
      (dest) =>
        !search ||
        dest.name.toLowerCase().includes(search) ||
        dest.country.toLowerCase().includes(search)
    );

    return HttpResponse.json(filtered);
  }),

  http.get('*/api/destinations/:id', async ({ params }) => {
    await delay(150);
    const destination = destinations.find((item) => item.id === params.id);

    if (!destination) {
      return HttpResponse.json({ message: 'Destino no encontrado' }, { status: 404 });
    }

    return HttpResponse.json(destination);
  }),

  graphql.query('GetTravelOptions', async ({ variables }) => {
    await delay(200);
    const { destinationId } = variables;

    return HttpResponse.json({
      data: {
        flights: flights.filter((f) => f.destinationId === destinationId),
        hotels: hotels.filter((h) => h.destinationId === destinationId),
      },
    });
  }),
];
