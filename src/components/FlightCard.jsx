export default function FlightCard({ flight, isSelected, onSelect }) {
  return (
    <article className={`card ${isSelected ? 'selected' : ''}`}>
      <div className="card-header">
        <h3>{flight.airline}</h3>
        <span className={flight.available ? 'status-ok' : 'status-no'}>
          {flight.available ? 'Disponible' : 'No disponible'}
        </span>
      </div>

      <p className="muted">Salida: {flight.departureDate}</p>
      <p className="muted">Regreso: {flight.returnDate}</p>
      <p className="price">${flight.price} USD</p>

      <button
        type="button"
        className={`btn ${isSelected ? 'btn-secondary' : ''}`}
        disabled={!flight.available}
        onClick={() => onSelect(flight)}
      >
        {isSelected ? 'Vuelo seleccionado' : 'Seleccionar vuelo'}
      </button>
    </article>
  );
}
