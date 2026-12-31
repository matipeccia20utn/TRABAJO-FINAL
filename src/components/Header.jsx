import { NavLink, Link } from "react-router-dom";
import { profile } from "../config";

const Header = () => {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand">{profile.name}</Link>
        <nav className="navbar__links">
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/proyectos">Proyectos</NavLink>
          <NavLink to="/sobre-mi">Sobre mí</NavLink>
          <NavLink to="/contacto">Contacto</NavLink>
        </nav>
      </div>
    </header>
  );
};

export { Header };