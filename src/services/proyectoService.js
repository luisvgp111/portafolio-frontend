import api from '../api/api';

export const getProyectos = async () => {
    const response = await api.get('/proyectos');
    return response.data;
};

export const getProyectosById = async (id) => {
    const response = await api.get(`/proyectos/${id}`);
    return response.data;
};

export const crearProyecto = async (proyectoData) => {
    const response = await api.post('/proyectos', proyectoData);
    return response.data;
};

export const eliminarProyecto = async (id) => {
    const response = await api.delete(`/proyectos/${id}`)
    return response.data;
};