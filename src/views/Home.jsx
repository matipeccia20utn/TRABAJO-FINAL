import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ProjectCard } from "../components/ProjectCard";
import { ProfilePhoto } from "../components/ProfilePhoto";
import { Loader } from "../components/Loader";
import { getProjects } from "../services/projectsService";
import { profile } from "../config";

const Home = () => {
  const [projects, setProjects] = useState(profile.projects);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // 1 - una función que ejecuta el efecto secundario
  // 2 - array de dependencias
  useEffect(() => {
    const fetchingProjects = async () => {
      try {
        const data = await getProjects(3);
        setProjects([...profile.projects, ...data].slice(0, 3));
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchingProjects();
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero__text">
          <p className="hero__role">{profile.role}</p>
          <h1>Hola, soy {profile.name}.</h1>
          <p className="hero__tagline">{profile.tagline}</p>
          <div className="hero__cta">
            <Link to="/proyectos" className="btn btn--primary">Ver mis proyectos</Link>
            <Link to="/contacto" className="btn">Contactame</Link>
          </div>
        </div>
        <ProfilePhoto className="hero__photo" />
      </section>

      <section>
        <h2>Proyectos recientes</h2>
        {loading && <Loader />}
        {error && <p className="muted">No se pudieron cargar los proyectos ahora.</p>}
        <div className="grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </>
  );
};

export { Home };