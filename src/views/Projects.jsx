import { useEffect, useState } from "react";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectForm } from "../components/ProjectForm";
import { Loader } from "../components/Loader";
import { ErrorMessage } from "../components/ErrorMessage";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../services/projectsService";
import { profile } from "../config";

const Projects = () => {
  const [projects, setProjects] = useState(profile.projects);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [editing, setEditing] = useState(null); // proyecto que se está actualizando
  const [formKey, setFormKey] = useState(0); // sirve para limpiar el formulario
  const [reloadKey, setReloadKey] = useState(0); // sirve para volver a pedir los datos

  // READ: se ejecuta al entrar a la página y cada vez que cambia reloadKey
  useEffect(() => {
    const fetchingProjects = async () => {
      try {
        const data = await getProjects(3);
        setProjects([...profile.projects, ...data]);
      } catch (err) {
        setError(err.message || "No se pudieron cargar los proyectos.");
      } finally {
        setLoading(false);
      }
    };

    fetchingProjects();
  }, [reloadKey]);

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    setReloadKey(reloadKey + 1);
  };

  // CREATE y UPDATE: el mismo formulario sirve para los dos
  const handleSave = async (data) => {
    setActionError(null);
    try {
      if (editing) {
        await updateProject(editing.id, data);
        setProjects(projects.map((p) => (p.id === editing.id ? { ...p, ...data } : p)));
        setEditing(null);
      } else {
        await createProject(data);
        // JSONPlaceholder siempre devuelve el mismo id, así que generamos uno propio
        const newProject = { ...data, id: crypto.randomUUID() };
        setProjects([newProject, ...projects]);
      }
      setFormKey(formKey + 1);
    } catch {
      setActionError("No se pudo guardar el proyecto. Revisá tu conexión e intentá de nuevo.");
    }
  };

  const handleEdit = (project) => {
    setEditing(project);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    setEditing(null);
    setFormKey(formKey + 1);
  };

  // DELETE
  const handleDelete = async (project) => {
    if (!window.confirm(`¿Borrar "${project.title}"?`)) return;
    setActionError(null);
    try {
      await deleteProject(project.id);
      setProjects(projects.filter((p) => p.id !== project.id));
      if (editing && editing.id === project.id) handleCancel();
    } catch {
      setActionError("No se pudo borrar el proyecto. Intentá de nuevo.");
    }
  };

  return (
    <>
      <section className="narrow">
        <h1>{editing ? "Actualizar proyecto" : "Agregar proyecto"}</h1>
        {actionError && <p className="notice notice--error" role="alert">{actionError}</p>}
        <ProjectForm
          key={`${editing ? editing.id : "nuevo"}-${formKey}`}
          initialData={editing}
          onSubmit={handleSave}
          submitLabel={editing ? "Guardar cambios" : "Crear proyecto"}
        />
        {editing && (
          <button className="btn btn--small" type="button" onClick={handleCancel}>
            Cancelar
          </button>
        )}
      </section>

      <section>
        <h2>Mis proyectos</h2>
        {loading && <Loader text="Cargando proyectos..." />}
        {error && <ErrorMessage message={error} onRetry={handleRetry} />}
        {!loading && !error && projects.length === 0 && (
          <p className="muted">Todavía no hay proyectos. Agregá el primero.</p>
        )}
        <div className="grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export { Projects };