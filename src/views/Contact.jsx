import { useState } from "react";
import { profile } from "../config";

const initialValues = { name: "", email: "", message: "" };

const Contact = () => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (values.name.trim().length < 2) newErrors.name = "Escribí tu nombre.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      newErrors.email = "Ingresá un correo válido.";
    if (values.message.trim().length < 10)
      newErrors.message = "El mensaje debe tener al menos 10 caracteres.";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setStatus("sending");
    try {
      // FormSubmit envía el mail real, sin backend propio
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, _subject: `Mensaje de ${values.name} desde tu portafolio` }),
      });
      const data = await res.json();
      if (!res.ok || data.success === "false") throw new Error();
      setStatus("success");
      setValues(initialValues);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="narrow">
      <h1>Contacto</h1>
      <p>¿Querés hablar sobre una oportunidad? Escribime y te respondo.</p>

      {status === "success" && (
        <p className="notice notice--ok" role="status">
          ¡Listo! Tu mensaje fue enviado. Te respondo pronto.
        </p>
      )}
      {status === "error" && (
        <p className="notice notice--error" role="alert">
          No se pudo enviar el mensaje. Revisá tu conexión e intentá de nuevo.
        </p>
      )}

      <form className="form" onSubmit={handleSubmit} noValidate>
        <label>
          Nombre
          <input name="name" value={values.name} onChange={handleChange} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </label>
        <label>
          Correo electrónico
          <input name="email" type="email" value={values.email} onChange={handleChange} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>
        <label>
          Mensaje
          <textarea name="message" rows="5" value={values.message} onChange={handleChange} />
          {errors.message && <span className="field-error">{errors.message}</span>}
        </label>
        <button className="btn btn--primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Enviando..." : "Enviar mensaje"}
        </button>
      </form>
    </section>
  );
};

export { Contact };