import { http, graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server.js';
import { getDestinations, getDestinationById } from '../services/destinationsApi';
import { getTravelOptions } from '../services/travelGraphqlApi';

describe('Servicios API (REST y GraphQL con MSW)', () => {
  test('getDestinations obtiene todos los destinos desde la API REST mock', async () => {
    const data = await getDestinations();

    expect(data).toHaveLength(6);
    expect(data[0].name).toBe('Tokio');
  });

  test('getDestinations filtra destinos por ciudad o país usando el parámetro q', async () => {
    const byCity = await getDestinations('cusco');
    expect(byCity).toHaveLength(1);
    expect(byCity[0].country).toBe('Perú');

    const byCountry = await getDestinations('chile');
    expect(byCountry).toHaveLength(1);
    expect(byCountry[0].name).toBe('Puerto Natales');
  });

  test('getDestinations lanza error cuando el servidor responde con fallo HTTP', async () => {
    server.use(
      http.get('*/api/destinations', () =>
        HttpResponse.json({ message: 'Error interno' }, { status: 500 })
      )
    );

    await expect(getDestinations()).rejects.toThrow('No se pudieron cargar los destinos.');
  });

  test('getDestinationById obtiene un destino válido y lanza error si no existe (404)', async () => {
    const paris = await getDestinationById('paris');
    expect(paris.name).toBe('París');

    await expect(getDestinationById('no-existe')).rejects.toThrow('Destino no encontrado.');
  });

  test('getTravelOptions obtiene vuelos y hoteles mediante GraphQL mock', async () => {
    const result = await getTravelOptions('tokio');

    expect(result.flights.length).toBeGreaterThan(0);
    expect(result.hotels.length).toBeGreaterThan(0);
    expect(result.flights.every((f) => f.destinationId === 'tokio')).toBe(true);
    expect(result.hotels.every((h) => h.destinationId === 'tokio')).toBe(true);
  });

  test('getTravelOptions maneja errores HTTP y errores de GraphQL', async () => {
    server.use(
      graphql.query('GetTravelOptions', () =>
        HttpResponse.json({ errors: [{ message: 'Fallo en consulta GraphQL' }] })
      )
    );

    await expect(getTravelOptions('tokio')).rejects.toThrow('Fallo en consulta GraphQL');

    server.use(
      http.post('*/graphql', () => HttpResponse.json({ message: 'Error' }, { status: 500 }))
    );

    await expect(getTravelOptions('tokio')).rejects.toThrow(
      'Error al consultar vuelos y hoteles.'
    );
  });
});
