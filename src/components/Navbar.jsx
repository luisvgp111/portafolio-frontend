// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <header className="admin-navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/admin">
            <span>Admin</span>
          </Link>
        </div>

        <div className="navbar-actions-group">
          <nav className="navbar-links">
            <Link to="/admin" className="nav-item">
              Proyectos
            </Link>
          </nav>
          <nav className="navbar-links">
            <Link to="/admin/tecnologias" className="nav-item">
              Tecnologias
            </Link>
          </nav>

          <button type="button" className="btn-logout" onClick={handleLogout}>
            Cerrar Sesión
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
