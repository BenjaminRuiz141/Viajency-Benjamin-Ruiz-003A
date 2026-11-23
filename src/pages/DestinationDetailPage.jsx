import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getDestinationById } from '../services/destinationsApi';
import { getTravelOptions } from '../services/travelGraphqlApi';
import FlightCard from '../components/FlightCard';
import HotelCard from '../components/HotelCard';

export default function DestinationDetailPage() {
  const { id } = useParams();

  const [destination, setDestination] = useState(null);
  const [flights, setFlights] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setSelectedFlight(null);
    setSelectedHotel(null);

    Promise.all([getDestinationById(id), getTravelOptions(id)])
      .then(([destData, travelData]) => {
        if (!active) return;
        setDestination(destData);
        setFlights(travelData.flights);
        setHotels(travelData.hotels);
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
  }, [id]);

  if (loading) {
    return <p className="info-text">Cargando opciones de viaje...</p>;
  }

  if (error || !destination) {
    return (
      <div>
        <p className="error-text">{error || 'Destino no encontrado.'}</p>
        <Link to="/destinos" className="btn">
          Volver a destinos
        </Link>
      </div>
    );
  }

  return (
    <section>
      <Link to="/destinos" className="back-link">
        ← Volver a destinos
      </Link>

      <div className="detail-header">
        <h1>
          {destination.name}, {destination.country}
        </h1>
        <h2>Actividades populares</h2>
        <ul className="activities-list">
          {destination.activities.map((activity) => (
            <li key={activity}>{activity}</li>
          ))}
        </ul>
      </div>

      <div className="section-block">
        <h2>Vuelos</h2>
        {flights.length === 0 ? (
          <p className="info-text">No hay vuelos registrados para este destino.</p>
        ) : (
          <div className="cards-grid">
            {flights.map((flight) => (
              <FlightCard
                key={flight.id}
                flight={flight}
                isSelected={selectedFlight?.id === flight.id}
                onSelect={(item) =>
                  setSelectedFlight((prev) => (prev?.id === item.id ? null : item))
                }
              />
            ))}
          </div>
        )}
      </div>

      <div className="section-block">
        <h2>Hoteles</h2>
        {hotels.length === 0 ? (
          <p className="info-text">No hay hoteles registrados para este destino.</p>
        ) : (
          <div className="cards-grid">
            {hotels.map((hotel) => (
              <HotelCard
                key={hotel.id}
                hotel={hotel}
                isSelected={selectedHotel?.id === hotel.id}
                onSelect={(item) =>
                  setSelectedHotel((prev) => (prev?.id === item.id ? null : item))
                }
              />
            ))}
          </div>
        )}
      </div>

      {(selectedFlight || selectedHotel) && (
        <div className="summary-box">
          <h3>Resumen de tu viaje a {destination.name}</h3>
          <p className="muted">
            Vuelo:{' '}
            {selectedFlight
              ? `${selectedFlight.airline} ($${selectedFlight.price} USD)`
              : 'Sin seleccionar'}
          </p>
          <p className="muted">
            Hotel:{' '}
            {selectedHotel
              ? `${selectedHotel.name} ($${selectedHotel.pricePerNight} USD / noche)`
              : 'Sin seleccionar'}
          </p>
        </div>
      )}
    </section>
  );
}
