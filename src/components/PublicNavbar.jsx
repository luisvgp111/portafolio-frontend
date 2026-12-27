import { Link, useLocation, useNavigate } from 'react-router-dom';
import './PublicNavbar.css';

const PublicNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();

    if (location.pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <header className="public-navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span>Luis Vega</span>
          </Link>
        </div>

        <nav className="navbar-links">
          <a href="#proyectos" onClick={(e) => handleNavClick(e, 'proyectos')} className="nav-item">
            Proyectos
          </a>
          <a href="#habilidades" onClick={(e) => handleNavClick(e, 'habilidades')} className="nav-item">
            Habilidades
          </a>
          <a href="#tecnologias" onClick={(e) => handleNavClick(e, 'tecnologias')} className="nav-item">
            Tecnologías
          </a>
          <a href="#contacto" onClick={(e) => handleNavClick(e, 'contacto')} className="nav-item">
            Contacto
          </a>
        </nav>

        <div className="navbar-actions">
          <Link to="/login" className="btn-admin-link">
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
};

export default PublicNavbar;