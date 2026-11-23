import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          Viajency
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end>
            Inicio
          </NavLink>
          <NavLink to="/destinos">Destinos</NavLink>
        </nav>
      </div>
    </header>
  );
}
