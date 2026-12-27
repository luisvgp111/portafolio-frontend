import { useState, useEffect } from "react";
import PublicHeader from "../components/PublicHeader";
import FadeIn from "../components/FadeIn";
import ScrollToTop from "../components/ScrollToTop";
import "./Home.css";
import { getProyectos } from "../services/proyectoService";
import Contact from "../components/Contact";

import {
  SiReact,
  SiPostgresql,
  SiNodedotjs,
  SiJavascript,
  SiSequelize,
} from "react-icons/si";

const stackPrincipal = [
  {
    nombre: "React.js",
    descripcion:
      "Desarrollo de SPAs dinámicas, gestión de estado global, Custom Hooks y consumo de APIs RESTful.",
  },
  {
    nombre: "Node.js & Express",
    descripcion:
      "Diseño de arquitecturas backend, rutas modulares, middlewares de autenticación y lógica de negocio.",
  },
  {
    nombre: "PostgreSQL & Sequelize",
    descripcion:
      "Modelado de bases de datos relacionales, migraciones, relaciones compuestas y optimización de consultas.",
  },
  {
    nombre: "JavaScript",
    descripcion:
      "Programación asíncrona (Async/Await, Promises), manipulación del DOM y estructuración limpia de código.",
  },
];

const tecnologiasData = [
  { nombre: "React", Icon: SiReact, color: "#61DAFB" },
  { nombre: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { nombre: "Node.js", Icon: SiNodedotjs, color: "#339933" },
  { nombre: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { nombre: "Sequelize", Icon: SiSequelize, color: "#52B0E7" },
];

const Home = () => {
  const [proyectos, setProyectos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProyectos();
  }, []);

  const fetchProyectos = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProyectos();
      setProyectos(data);
    } catch (err) {
      console.error("Error fetching proyectos:", err);
      setError("No se pudieron obtener los proyectos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      <PublicHeader />

      <main className="home-container">
        <section id="sobre-mi" className="hero-grid-section">
          <div className="hero-image-box">
            <img
              src="https://res.cloudinary.com/htg8fduv/image/upload/v1798344906/Luisv_wedkf7.jpg"
              alt="Workspace de desarrollo"
              className="hero-img"
            />
          </div>

          <div className="hero-text-box">
            <span className="hero-badge">Desarrollador Web Full Stack</span>
            <h1>Hola, me dedico a construir aplicaciones web y móviles.</h1>
            <p>
              Mi nombre es Luis Diego Vega Parra. Estoy interesado en crear proyectos 
              útiles con interfaces limpias, interactivas y eficientes.
            </p>

            <div className="hero-actions">
              <a href="#contacto" className="btn-hero-secondary">
                Contacto
              </a>
            </div>
          </div>
        </section>

        <FadeIn>
          <section id="proyectos" className="content-section">
            <h2>Proyectos</h2>

            {loading && (
              <div className="projects-grid-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="project-skeleton-card">
                    <div className="skeleton-img shimmer" />
                    <div className="skeleton-line title shimmer" />
                    <div className="skeleton-line text shimmer" />
                    <div className="skeleton-line text short shimmer" />
                  </div>
                ))}
              </div>
            )}

            {error && (
              <div className="projects-feedback error">
                <p>{error}</p>
                <button
                  type="button"
                  onClick={fetchProyectos}
                  className="btn-retry"
                >
                  Reintentar
                </button>
              </div>
            )}

            {!loading && !error && proyectos.length === 0 && (
              <div className="projects-feedback">
                <p>Aún no hay proyectos publicados.</p>
              </div>
            )}

            {!loading && !error && proyectos.length > 0 && (
              <>
                <div className="projects-grid-3">
                  {proyectos.slice(0, 3).map((proyecto) => {
                    const imagenUrl =
                      proyecto.imagenes && proyecto.imagenes.length > 0
                        ? typeof proyecto.imagenes[0] === "object"
                          ? proyecto.imagenes[0].url
                          : proyecto.imagenes[0]
                        : "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=600&q=80";

                    return (
                      <article
                        key={proyecto.id}
                        className="project-banner-card"
                      >
                        <div className="card-banner-image">
                          <img src={imagenUrl} alt={proyecto.nombre} />
                        </div>

                        <div className="card-body">
                          <h3>{proyecto.nombre}</h3>
                          <p>{proyecto.descripcion}</p>

                          <div className="tech-tags">
                            {Array.isArray(proyecto.tecnologias) &&
                              proyecto.tecnologias.map((tech, idx) => (
                                <span
                                  key={tech.id || idx}
                                  className="tech-badge"
                                >
                                  {typeof tech === "object"
                                    ? tech.nombre
                                    : tech}
                                </span>
                              ))}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {proyectos.length > 3 && (
                  <div className="projects-more-container">
                    <a href="/proyectos" className="btn-see-all">
                      Ver todos los proyectos →
                    </a>
                  </div>
                )}
              </>
            )}
          </section>
        </FadeIn>

        <FadeIn>
          <section id="habilidades" className="content-section">
            <h2>Habilidades</h2>

            <div className="main-stack-grid">
              {stackPrincipal.map((tech, idx) => (
                <div key={idx} className="main-stack-card">
                  <h3 className="stack-title">{tech.nombre}</h3>
                  <p className="stack-description">{tech.descripcion}</p>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <section id="tecnologias" className="content-section">
            <h2>Tecnologías</h2>

            <div className="tech-icons-grid">
              {tecnologiasData.map((item, idx) => {
                const IconComponent = item.Icon;
                return (
                  <div key={idx} className="tech-icon-card">
                    <div
                      className="tech-icon-wrapper"
                      style={{ "--brand-color": item.color }}
                    >
                      <IconComponent className="tech-icon" />
                    </div>
                    <span className="tech-icon-name">{item.nombre}</span>
                  </div>
                );
              })}
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <Contact />
        </FadeIn>
      </main>

      <ScrollToTop />
    </div>
  );
};

export default Home;
