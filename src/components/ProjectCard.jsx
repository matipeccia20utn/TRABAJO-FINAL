const ProjectCard = ({ project, onEdit, onDelete }) => {
  const { title, description, tech, repoUrl, demoUrl } = project;

  return (
    <article className="card">
      <span className="tag">{tech}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="card__links">
        {repoUrl && <a href={repoUrl} target="_blank" rel="noreferrer">Ver código</a>}
        {demoUrl && <a href={demoUrl} target="_blank" rel="noreferrer">Ver demo</a>}
      </div>
      {(onEdit || onDelete) && (
        <div className="card__actions">
          {onEdit && (
            <button className="btn btn--small" onClick={() => onEdit(project)}>
              Actualizar
            </button>
          )}
          {onDelete && (
            <button className="btn btn--small btn--danger" onClick={() => onDelete(project)}>
              Borrar
            </button>
          )}
        </div>
      )}
    </article>
  );
};

export { ProjectCard };