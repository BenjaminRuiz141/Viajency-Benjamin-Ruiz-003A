import { flights, hotels } from '../mocks/data.js';

const GET_TRAVEL_OPTIONS_QUERY = `
  query GetTravelOptions($destinationId: ID!) {
    flights(destinationId: $destinationId) {
      id
      airline
      departureDate
      returnDate
      price
      available
    }
    hotels(destinationId: $destinationId) {
      id
      name
      checkIn
      checkOut
      pricePerNight
      available
    }
  }
`;

export async function getTravelOptions(destinationId) {
  const useLocalFallback =
    !window.__MSW_NODE__ && (window.__MOCK_FALLBACK__ || !('serviceWorker' in navigator));

  if (useLocalFallback) {
    return {
      flights: flights.filter((f) => f.destinationId === destinationId),
      hotels: hotels.filter((h) => h.destinationId === destinationId),
    };
  }

  const response = await fetch(new URL('./graphql', window.location.href).toString(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: GET_TRAVEL_OPTIONS_QUERY,
      variables: { destinationId },
    }),
  });

  if (!response.ok) {
    throw new Error('Error al consultar vuelos y hoteles.');
  }

  const result = await response.json();
  if (result.errors?.length) {
    throw new Error(result.errors[0].message);
  }

  return result.data;
}
