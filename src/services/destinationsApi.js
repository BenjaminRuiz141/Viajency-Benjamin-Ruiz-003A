import { destinations } from '../mocks/data.js';

function filterDestinationsLocally(query) {
  const search = query.toLowerCase();
  return destinations.filter(
    (dest) =>
      !search ||
      dest.name.toLowerCase().includes(search) ||
      dest.country.toLowerCase().includes(search)
  );
}

export async function getDestinations(query = '') {
  if (window.__MOCK_FALLBACK__ || !('serviceWorker' in navigator)) {
    return filterDestinationsLocally(query);
  }

  const endpoint = query
    ? `./api/destinations?q=${encodeURIComponent(query)}`
    : './api/destinations';

  const response = await fetch(endpoint);
  if (!response.ok) {
    throw new Error('No se pudieron cargar los destinos.');
  }
  return response.json();
}

export async function getDestinationById(id) {
  if (window.__MOCK_FALLBACK__ || !('serviceWorker' in navigator)) {
    const destination = destinations.find((item) => item.id === id);
    if (!destination) {
      throw new Error('Destino no encontrado.');
    }
    return destination;
  }

  const response = await fetch(`./api/destinations/${id}`);
  if (!response.ok) {
    throw new Error('Destino no encontrado.');
  }
  return response.json();
}
