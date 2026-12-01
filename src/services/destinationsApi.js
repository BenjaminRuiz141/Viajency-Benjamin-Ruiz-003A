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

function shouldUseLocalFallback() {
  return !window.__MSW_NODE__ && (window.__MOCK_FALLBACK__ || !('serviceWorker' in navigator));
}

function resolveApiUrl(path) {
  return new URL(path, window.location.href).toString();
}

export async function getDestinations(query = '') {
  if (shouldUseLocalFallback()) {
    return filterDestinationsLocally(query);
  }

  const path = query
    ? `./api/destinations?q=${encodeURIComponent(query)}`
    : './api/destinations';

  const response = await fetch(resolveApiUrl(path));
  if (!response.ok) {
    throw new Error('No se pudieron cargar los destinos.');
  }
  return response.json();
}

export async function getDestinationById(id) {
  if (shouldUseLocalFallback()) {
    const destination = destinations.find((item) => item.id === id);
    if (!destination) {
      throw new Error('Destino no encontrado.');
    }
    return destination;
  }

  const response = await fetch(resolveApiUrl(`./api/destinations/${id}`));
  if (!response.ok) {
    throw new Error('Destino no encontrado.');
  }
  return response.json();
}
