import { createContext, useContext, useState, useEffect, Children } from "react";
import {loginAdmin} from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [isAuthenticated, setIsAuthenticated] = useState(!!token);

    useEffect(() => {
        if(token) {
            localStorage.setItem('token', token);
            setIsAuthenticated(true);
        } else {
            localStorage.removeItem('token');
            setIsAuthenticated(false);
        }
    }, [token]);

    const login = async (credentials) => {
    try {
        const data = await loginAdmin(credentials);
        
        if (data && data.token) {
            setToken(data.token);
            return { success: true };
        } else {
            return { 
                success: false, 
                message: data?.message || 'Respuesta del servidor no incluye token' 
            };
        }
    } catch (error) {
        console.error('Detalle del error en Backend:', error.response?.data || error);

        return {
            success: false,
            message: error.response?.data?.message || 'Error al iniciar sesión'
        };
    }
};

    const logout = () => {
        setToken(null);
    };

    return(
        <AuthContext.Provider value={{token, isAuthenticated, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if(!context) {
        throw new Error('useAuth debe usarse dentro de un AuthProvider')
    }
    return context;
}