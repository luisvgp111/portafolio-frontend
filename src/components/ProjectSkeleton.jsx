import './ProjectSkeleton.css';

const ProjectSkeleton = ({ variant = 'table', count = 4 }) => {
  const items = Array.from({ length: count });

  if (variant === 'cards') {
    return (
      <div className="skeleton-cards-grid" aria-busy="true" aria-label="Cargando proyectos">
        {items.map((_, index) => (
          <div key={index} className="skeleton-card">
            <div className="skeleton-block skeleton-card-img" />
            <div className="skeleton-card-body">
              <div className="skeleton-block skeleton-title" />
              <div className="skeleton-block skeleton-line" />
              <div className="skeleton-block skeleton-line short" />
              <div className="skeleton-tags">
                <span className="skeleton-block skeleton-tag" />
                <span className="skeleton-block skeleton-tag" />
                <span className="skeleton-block skeleton-tag" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="skeleton-table-wrap" aria-busy="true" aria-label="Cargando proyectos">
      <table className="projects-table skeleton-table">
        <thead>
          <tr>
            <th>Imagen</th>
            <th>Nombre</th>
            <th>Tecnologías</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {items.map((_, index) => (
            <tr key={index}>
              <td>
                <div className="skeleton-block skeleton-thumb" />
              </td>
              <td>
                <div className="skeleton-block skeleton-text-md" />
              </td>
              <td>
                <div className="skeleton-tags">
                  <span className="skeleton-block skeleton-tag" />
                  <span className="skeleton-block skeleton-tag" />
                </div>
              </td>
              <td>
                <div className="skeleton-actions">
                  <span className="skeleton-block skeleton-btn" />
                  <span className="skeleton-block skeleton-btn" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectSkeleton;