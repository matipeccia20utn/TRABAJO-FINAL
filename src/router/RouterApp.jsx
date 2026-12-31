import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "../components/Header";
import { Home } from "../views/Home";
import { Projects } from "../views/Projects";
import { AboutMe } from "../views/AboutMe";
import { Contact } from "../views/Contact";
import { NotFound } from "../views/NotFound";
import { profile } from "../config";

const RouterApp = () => {
  return (
    <BrowserRouter>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos" element={<Projects />} />
          <Route path="/sobre-mi" element={<AboutMe />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>© {profile.name}</p>
      </footer>
    </BrowserRouter>
  );
};

export { RouterApp };