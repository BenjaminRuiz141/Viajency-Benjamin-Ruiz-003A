export default function HotelCard({ hotel, isSelected, onSelect }) {
  return (
    <article className={`card ${isSelected ? 'selected' : ''}`}>
      <div className="card-header">
        <h3>{hotel.name}</h3>
        <span className={hotel.available ? 'status-ok' : 'status-no'}>
          {hotel.available ? 'Disponible' : 'No disponible'}
        </span>
      </div>

      <p className="muted">Entrada: {hotel.checkIn}</p>
      <p className="muted">Salida: {hotel.checkOut}</p>
      <p className="price">${hotel.pricePerNight} USD / noche</p>

      <button
        type="button"
        className={`btn ${isSelected ? 'btn-secondary' : ''}`}
        disabled={!hotel.available}
        onClick={() => onSelect(hotel)}
      >
        {isSelected ? 'Hotel seleccionado' : 'Seleccionar hotel'}
      </button>
    </article>
  );
}
