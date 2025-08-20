import api from './api';
export const login = (data: any) => api.post('/users/login', data);
export const register = (data: any) => api.post('/users/register', data);