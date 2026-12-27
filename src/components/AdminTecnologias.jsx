import { useState, useEffect } from 'react';
import {
  getTecnologias,
  crearTecnologia,
  actualizarTecnologia,
  eliminarTecnologia,
} from '../services/tecnologiaService';
import Navbar from './Navbar';
import './AdminTecnologias.css';

const AdminTecnologias = () => {
  const [tecnologias, setTecnologias] = useState([]);
  const [nombre, setNombre] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getId = (tech) => tech?.id ?? tech?.id_tecnologia ?? tech?._id;

  const normalizeTechList = (payload) => {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.tecnologias)) return payload.tecnologias;
    if (Array.isArray(payload?.data)) return payload.data;
    return [];
  };

  useEffect(() => {
    fetchTecnologias();
  }, []);

  const fetchTecnologias = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTecnologias();
      setTecnologias(normalizeTechList(data));
    } catch (err) {
      console.error('Error al obtener tecnologías:', err);
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          'No se pudieron cargar las tecnologías.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = nombre.trim();
    if (!cleanName) return;

    const payload = { nombre: cleanName };

    try {
      if (editingId) {
        const res = await actualizarTecnologia(editingId, payload);
        const techActualizada = res?.tecnologia ?? res?.data ?? res ?? {};

        setTecnologias((prev) =>
          prev.map((t) =>
            getId(t) === editingId
              ? { ...t, ...techActualizada, nombre: techActualizada.nombre || cleanName }
              : t
          )
        );
      } else {
        const res = await crearTecnologia(payload);
        const nuevaTech = res?.tecnologia ?? res?.data ?? res;

        if (nuevaTech && typeof nuevaTech === 'object') {
          setTecnologias((prev) => [nuevaTech, ...prev]);
        } else {
          await fetchTecnologias();
        }
      }
      resetForm();
    } catch (err) {
      console.error('Error en guardar:', err);
      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          'Ocurrió un error al procesar la solicitud.'
      );
    }
  };

  const handleEdit = (tech) => {
    const techId = getId(tech);
    if (!techId) {
      alert('No se pudo obtener el identificador de la tecnología.');
      return;
    }
    setEditingId(techId);
    setNombre(tech.nombre || '');
  };

  const handleDelete = async (tech) => {
    const techId = getId(tech);
    if (!techId) {
      alert('No se pudo identificar el registro a eliminar.');
      return;
    }

    if (!window.confirm(`¿Deseas eliminar "${tech.nombre}"?`)) return;

    try {
      await eliminarTecnologia(techId);
      setTecnologias((prev) => prev.filter((t) => getId(t) !== techId));

      if (editingId === techId) {
        resetForm();
      }
    } catch (err) {
      console.error('Error al eliminar:', err);
      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          'Error al eliminar la tecnología.'
      );
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setNombre('');
  };

  return (
    <div className="admin-wrapper">
      <Navbar />

      <div className="admin-tech-page">
        <header className="admin-tech-header">
          <h2>Gestión de Tecnologías</h2>
          <p>Administra los lenguajes, frameworks y herramientas de tu portafolio.</p>
        </header>

        <div className="admin-tech-layout">
          <aside className="admin-tech-sidebar">
            <form onSubmit={handleSubmit} className="admin-tech-form">
              <h3>{editingId ? 'Editar Tecnología' : 'Nueva Tecnología'}</h3>

              <div className="form-group">
                <label>Nombre</label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. React, Node.js, PostgreSQL"
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  {editingId ? 'Guardar Cambios' : 'Agregar Tecnología'}
                </button>
                {editingId && (
                  <button type="button" onClick={resetForm} className="btn-secondary">
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </aside>

          <main className="admin-tech-content">
            {loading && <p className="status-msg">Cargando tecnologías...</p>}
            {error && <p className="error-msg">{error}</p>}

            {!loading && tecnologias.length === 0 && (
              <p className="status-msg">No hay tecnologías registradas.</p>
            )}

            <div className="tech-table-container">
              <table className="tech-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th className="text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {tecnologias.map((tech, idx) => {
                    const currentId = getId(tech);
                    return (
                      <tr
                        key={currentId ?? idx}
                        className={editingId === currentId ? 'is-editing' : ''}
                      >
                        <td className="tech-name">{tech.nombre}</td>
                        <td className="text-right">
                          <div className="action-buttons">
                            <button
                              type="button"
                              onClick={() => handleEdit(tech)}
                              className="btn-action edit"
                            >
                              Editar
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(tech)}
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
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminTecnologias;