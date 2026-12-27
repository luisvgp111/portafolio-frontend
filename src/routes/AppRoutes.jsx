import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoutes';

import Home from '../pages/Home';
import Login from '../pages/Login';
import AdminDashboard from '../pages/AdminDashboard';
import AdminTecnologias from '../components/AdminTecnologias'; // o '../pages/AdminTecnologias'

const AppRoutes = () => {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      {/* Rutas protegidas / privadas */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminDashboard />}>
          <Route path="tecnologias" element={<AdminTecnologias />} />
        </Route>
      </Route>

      <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
    </Routes>
  );
};

export default AppRoutes;