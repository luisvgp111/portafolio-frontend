import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import ThemeToggle from './components/ThemeToggle';
import AdminTecnologias from './components/AdminTecnologias';

const ConditionalThemeToggle = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';
  const isAdminRoute = location.pathname.startsWith('/admin');
  if (isLoginPage || isAdminRoute) {
    return null;
  }

  return <ThemeToggle />;
};

function App() {
  return (
    <BrowserRouter>
      <ConditionalThemeToggle />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
        <Route path="/admin/tecnologias" element={<AdminTecnologias />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;