import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="narrow">
      <h1>Página no encontrada</h1>
      <p>La dirección que buscás no existe.</p>
      <Link to="/" className="btn btn--primary">Volver al inicio</Link>
    </section>
  );
};

export { NotFound };