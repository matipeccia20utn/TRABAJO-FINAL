const API_URL = "https://jsonplaceholder.typicode.com/posts";

// Convierte un "post" de la API en un "proyecto" 

const toProject = (post) => ({
  id: String(post.id),
  title: post.title,
  description: post.body,
  tech: "Proyecto de ejemplo",
  repoUrl: "",
  demoUrl: "",
});

// Los registros de la API existen en el servidor 
// Los registros creados se muestran en pantalla
const existsInServer = (id) => /^\d+$/.test(id);

// Hacer el pedido y lanzar un error si algo sale mal
const request = async (url, options) => {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`La API respondió con error ${res.status}`);
  return res.json();
};

const headers = { "Content-Type": "application/json" };

// READ
const getProjects = async (limit = 6) => {
  const data = await request(`${API_URL}?_limit=${limit}`);
  return data.map(toProject);
};

// CREATE
const createProject = (project) =>
  request(API_URL, {
    method: "POST",
    headers,
    body: JSON.stringify({ title: project.title, body: project.description, userId: 1 }),
  });

// UPDATE
const updateProject = async (id, project) => {
  if (!existsInServer(id)) return;
  await request(`${API_URL}/${id}`, {
    method: "PUT",
    headers,
    body: JSON.stringify({ id: Number(id), title: project.title, body: project.description, userId: 1 }),
  });
};

// DELETE
const deleteProject = async (id) => {
  if (!existsInServer(id)) return;
  await request(`${API_URL}/${id}`, { method: "DELETE" });
};

export { getProjects, createProject, updateProject, deleteProject };