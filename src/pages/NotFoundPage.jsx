import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="home-box">
      <h1>Página no encontrada</h1>
      <p>La ruta solicitada no existe.</p>
      <Link to="/" className="btn">
        Volver al inicio
      </Link>
    </section>
  );
}
