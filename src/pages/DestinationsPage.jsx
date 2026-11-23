import { useEffect, useState } from 'react';
import { getDestinations } from '../services/destinationsApi';
import DestinationCard from '../components/DestinationCard';

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    getDestinations(query)
      .then((data) => {
        if (active) setDestinations(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [query]);

  return (
    <section>
      <h1 className="page-title">Destinos</h1>
      <p className="page-subtitle">Selecciona un destino para consultar vuelos y hoteles.</p>

      <input
        type="search"
        aria-label="Buscar destino por ciudad o país"
        placeholder="Buscar por ciudad o país..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />

      {error && <p className="error-text">{error}</p>}

      {loading ? (
        <p className="info-text">Cargando destinos...</p>
      ) : destinations.length === 0 ? (
        <p className="info-text">No se encontraron destinos.</p>
      ) : (
        <div className="cards-grid">
          {destinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      )}
    </section>
  );
}
