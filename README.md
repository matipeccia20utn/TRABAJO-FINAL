# Portafolio personal

Aplicación web en React que funciona como portafolio personal. Muestra mis proyectos (traídos de la API pública JSONPlaceholder), permite gestionarlos con operaciones CRUD y tiene un formulario de contacto que envía correos reales.

## Funcionalidades

- **Navegación** con React Router DOM: Inicio, Proyectos, Sobre mí, Contacto y página 404.
- **Consumo de API**: los proyectos se obtienen de [JSONPlaceholder](https://jsonplaceholder.typicode.com/) (`/posts`) con `fetch`, con estados de carga y manejo de errores.
- **CRUD** de proyectos (página Proyectos): crear, leer, actualizar y borrar. Se envían los pedidos POST, PUT y DELETE a la API, pero JSONPlaceholder solo los simula y no guarda nada. Por eso los cambios también se aplican en el estado de React y se pierden al recargar la página.
- **Formulario de contacto** con validación, confirmación y manejo de errores, usando [FormSubmit](https://formsubmit.co/).
- **Diseño responsive** con CSS.

## Tecnologías

React, JavaScript, React Router DOM, Vite, CSS, API JSONPlaceholder, FormSubmit.

## Cómo ejecutarlo

Requisitos: [Node.js](https://nodejs.org/) 20 o superior.

```bash
git clone https://github.com/TU-USUARIO/TU-REPO.git
cd TU-REPO
npm install
npm run dev
```

Abrí la dirección que aparece en la terminal (normalmente http://localhost:5173).

## Personalización

Editá `src/config.js` con tu nombre, usuario de GitHub, correo, LinkedIn y habilidades. Tu foto va en `public/foto.jpg`.

> Formulario de contacto: la primera vez que se envía un mensaje, FormSubmit manda un mail de activación al correo configurado. Hay que confirmarlo para que lleguen los mensajes.

## Estructura

```
src/
├── components/   # Header, ProjectCard, ProjectForm, ProfilePhoto, Loader, ErrorMessage
├── router/       # RouterApp (rutas)
├── services/     # projectsService (pedidos a la API)
├── views/        # Home, Projects, AboutMe, Contact, NotFound
├── config.js     # Datos personales
└── index.css     # Estilos
```