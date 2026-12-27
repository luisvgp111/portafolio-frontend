import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './PublicHeader.css';
import ThemeSwitch from './ThemeToggle';

const PublicHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const headerRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && headerRef.current && !headerRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  const handleBrandClick = () => {
    closeMenu();
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`public-header ${isScrolled ? 'is-sticky' : 'is-banner'}`}
      >
        <div className="header-container">
          <div className="brand">
            <Link to="/" onClick={handleBrandClick}>
              <span>LDVP</span> - PORTAFOLIO
            </Link>
          </div>

          <div className={`center-content ${isMenuOpen ? 'is-open' : ''}`}>
            <div className="banner-tagline">
              Desarrollador Web Full Stack & Apps Móviles
            </div>
            <nav className="nav-menu">
              <a href="#proyectos" onClick={closeMenu}>Proyectos</a>
              <a href="#habilidades" onClick={closeMenu}>Habilidades</a>
              <a href="#tecnologias" onClick={closeMenu}>Tecnologías</a>
              <a href="#contacto" onClick={closeMenu}>Contacto</a>

              {/* SWITCH SÓLO MÓVIL */}
              <div className="theme-switch-mobile">
                <ThemeSwitch />
              </div>
            </nav>
          </div>

          <div className="header-actions">
            <button
              className="mobile-menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Abrir menú"
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {/* SWITCH UNICO EN DESKTOP (FLOTANTE) */}
      <div className="theme-switch-desktop">
        <ThemeSwitch />
      </div>
    </>
  );
};

export default PublicHeader;