import api from '../api/api';

export const getTecnologias = async () => {
  const response = await api.get('/tecnologias');
  return response.data;
};

export const crearTecnologia = async (tecnologiaData) => {
  const response = await api.post('/tecnologias', tecnologiaData);
  return response.data;
};

export const actualizarTecnologia = async (id, tecnologiaData) => {
  const response = await api.put(`/tecnologias/${id}`, tecnologiaData);
  return response.data;
};

export const eliminarTecnologia = async (id) => {
  const response = await api.delete(`/tecnologias/${id}`);
  return response.data;
};