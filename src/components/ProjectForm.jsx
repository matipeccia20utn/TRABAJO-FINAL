import { useState } from "react";

const emptyProject = { title: "", description: "", tech: "", repoUrl: "", demoUrl: "" };

const ProjectForm = ({ initialData, onSubmit, submitLabel }) => {
  const [values, setValues] = useState({ ...emptyProject, ...initialData });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!values.title.trim()) newErrors.title = "Escribí un título.";
    if (values.description.trim().length < 10)
      newErrors.description = "La descripción debe tener al menos 10 caracteres.";
    if (!values.tech.trim()) newErrors.tech = "Indicá la tecnología principal.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) onSubmit(values);
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label>
        Título
        <input name="title" value={values.title} onChange={handleChange} />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </label>
      <label>
        Descripción
        <textarea name="description" rows="4" value={values.description} onChange={handleChange} />
        {errors.description && <span className="field-error">{errors.description}</span>}
      </label>
      <label>
        Tecnología principal
        <input name="tech" value={values.tech} onChange={handleChange} placeholder="React, JavaScript..." />
        {errors.tech && <span className="field-error">{errors.tech}</span>}
      </label>
      <label>
        Link al repositorio (opcional)
        <input name="repoUrl" value={values.repoUrl} onChange={handleChange} placeholder="https://github.com/..." />
      </label>
      <label>
        Link a la demo (opcional)
        <input name="demoUrl" value={values.demoUrl} onChange={handleChange} placeholder="https://..." />
      </label>
      <button className="btn btn--primary" type="submit">{submitLabel}</button>
    </form>
  );
};

export { ProjectForm };