import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="home-box">
      <h1>Agencia de Viajes Viajency</h1>
      <p>
        Explora los destinos disponibles y revisa las opciones de vuelos y hoteles para organizar
        tu viaje.
      </p>
      <Link to="/destinos" className="btn">
        Ver destinos disponibles
      </Link>
    </section>
  );
}
