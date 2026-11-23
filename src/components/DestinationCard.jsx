import { Link } from 'react-router-dom';

export default function DestinationCard({ destination }) {
  return (
    <article className="card">
      <div className="card-header">
        <h2>{destination.name}</h2>
        <span className="muted">{destination.country}</span>
      </div>

      <p className="muted">Actividades populares:</p>
      <ul className="activities-list">
        {destination.activities.map((activity) => (
          <li key={activity}>{activity}</li>
        ))}
      </ul>

      <Link to={`/destinos/${destination.id}`} className="btn">
        Ver vuelos y hoteles
      </Link>
    </article>
  );
}
