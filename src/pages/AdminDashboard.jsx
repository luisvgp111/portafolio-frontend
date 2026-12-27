// src/pages/AdminDashboard.jsx
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [availableTechs, setAvailableTechs] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [selectedTechs, setSelectedTechs] = useState([]);
  const [imagenFile, setImagenFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchProjects();
    fetchTechnologies();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('http://localhost:3000/api/proyectos', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!response.ok) throw new Error('Error al obtener los proyectos');

      const data = await response.json();
      setProjects(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchTechnologies = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/tecnologias', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setAvailableTechs(data);
      }
    } catch (err) {
      console.error('Error cargando catálogo de tecnologías:', err);
    }
  };

  const handleOpenCreateModal = () => {
    setEditingProject(null);
    setNombre('');
    setDescripcion('');
    setSelectedTechs([]);
    setImagenFile(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (project) => {
    setEditingProject(project);
    setNombre(project.nombre || '');
    setDescripcion(project.descripcion || '');
    
    // Mapea los IDs de las tecnologías asociadas
    const initialTechs = Array.isArray(project.tecnologias)
      ? project.tecnologias.map(t => typeof t === 'object' ? String(t.id) : String(t))
      : [];
    setSelectedTechs(initialTechs);
    
    setImagenFile(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProject(null);
  };

  const handleTechChange = (e) => {
    const options = e.target.options;
    const selected = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selected.push(options[i].value);
      }
    }
    setSelectedTechs(selected);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      let imageUrls = [];

      if (imagenFile) {
        const cloudinaryData = new FormData();
        cloudinaryData.append('file', imagenFile);
        cloudinaryData.append('upload_preset', 'portafolio-preset'); 

        const cloudRes = await fetch('https://api.cloudinary.com/v1_1/htg8fduv/image/upload', {
          method: 'POST',
          body: cloudinaryData
        });

        if (!cloudRes.ok) {
          throw new Error('Error al subir la imagen a Cloudinary');
        }

        const cloudData = await cloudRes.json();
        imageUrls = [cloudData.secure_url];
      } else if (editingProject && editingProject.imagenes) {
        imageUrls = editingProject.imagenes.map(img => typeof img === 'object' ? img.url : img);
      }

      const payload = {
        nombre,
        descripcion,
        tecnologias: selectedTechs.map(id => Number(id)), // Se parsea a número por compatibilidad con la BD
        imagenes: imageUrls
      };

      const isEdit = Boolean(editingProject);
      const url = isEdit
        ? `http://localhost:3000/api/proyectos/${editingProject.id}`
        : 'http://localhost:3000/api/proyectos';

      const method = isEdit ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => null);
        throw new Error(errData?.detalles || errData?.error || `Error al ${isEdit ? 'actualizar' : 'crear'} el proyecto`);
      }

      await fetchProjects();
      handleCloseModal();
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Estás seguro de que deseas eliminar este proyecto?")) return;

    try {
      const response = await fetch(`http://localhost:3000/api/proyectos/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!response.ok) throw new Error('No se pudo eliminar el proyecto');
      setProjects(projects.filter(p => p.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="admin-layout">
      <Navbar />
      <main className="admin-content">
        <header className="admin-header">
          <div>
            <h1>Gestión de Proyectos</h1>
            <p>Administra los proyectos publicados en tu portafolio.</p>
          </div>
          <button className="btn-prim" onClick={handleOpenCreateModal}>
            + Nuevo Proyecto
          </button>
        </header>

        {loading && <div className="admin-status">Cargando proyectos...</div>}
        {error && <div className="admin-status error">{error}</div>}

        {!loading && !error && (
          <div className="table-container">
            {projects.length === 0 ? (
              <p className="no-data">No hay proyectos registrados aún.</p>
            ) : (
              <table className="projects-table">
                <thead>
                  <tr>
                    <th>Imagen</th>
                    <th>Nombre</th>
                    <th>Tecnologías</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => {
                    const imageUrl = project.imagenes && project.imagenes.length > 0 
                      ? (typeof project.imagenes[0] === 'object' ? project.imagenes[0].url : project.imagenes[0])
                      : 'https://placehold.co/60x60?text=No+Img';

                    return (
                      <tr key={project.id}>
                        <td>
                          <img src={imageUrl} alt={project.nombre} className="table-img" />
                        </td>
                        <td className="font-semibold">{project.nombre}</td>
                        <td>
                          <div className="tech-tags">
                            {Array.isArray(project.tecnologias) && project.tecnologias.map((tech, idx) => (
                              <span key={tech.id || idx} className="tech-badge">
                                {typeof tech === 'object' ? tech.nombre : tech}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td>
                          <div className="actions-cell">
                            <button 
                              onClick={() => handleOpenEditModal(project)} 
                              className="btn-action edit"
                            >
                              Editar
                            </button>
                            <button 
                              onClick={() => handleDelete(project.id)} 
                              className="btn-action delete"
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* MODAL / FORMULARIO */}
        {isModalOpen && (
          <div className="modal-overlay" onClick={handleCloseModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{editingProject ? 'Editar Proyecto' : 'Nuevo Proyecto'}</h2>
                <button className="btn-close" onClick={handleCloseModal}>&times;</button>
              </div>

              <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-group">
                  <label htmlFor="nombre">Nombre del Proyecto</label>
                  <input
                    id="nombre"
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. E-Commerce con React"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="descripcion">Descripción</label>
                  <textarea
                    id="descripcion"
                    rows="3"
                    required
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    placeholder="Escribe una breve descripción..."
                  />
                </div>

                {/* SELECT MÚLTIPLE DE TECNOLOGÍAS */}
                <div className="form-group">
                  <label htmlFor="tecnologias">
                    Tecnologías (Mantén presionada la tecla Ctrl / Cmd para seleccionar varias)
                  </label>
                  <select
                    id="tecnologias"
                    multiple
                    className="select-multiple"
                    value={selectedTechs}
                    onChange={handleTechChange}
                  >
                    {availableTechs.length === 0 ? (
                      <option disabled>No hay tecnologías registradas</option>
                    ) : (
                      availableTechs.map((tech) => (
                        <option key={tech.id} value={String(tech.id)}>
                          {tech.nombre}
                        </option>
                      ))
                    )}
                  </select>
                  <small className="form-hint">
                    Seleccionadas: {selectedTechs.length}
                  </small>
                </div>

                <div className="form-group">
                  <label htmlFor="imagen">Imagen promocional</label>
                  <input
                    id="imagen"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImagenFile(e.target.files[0])}
                  />
                  {editingProject && !imagenFile && (
                    <small className="form-hint">Deja este campo vacío para conservar la imagen actual.</small>
                  )}
                </div>

                <div className="modal-actions">
                  <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                    Cancelar
                  </button>
                  <button type="submit" className="prim" disabled={submitting}>
                    {submitting ? 'Guardando...' : (editingProject ? 'Actualizar' : 'Guardar')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;