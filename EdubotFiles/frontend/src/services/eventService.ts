import api from './api';
export const getEvents = () => api.get('/events');
export const createEvent = (data: any, token: string) => api.post('/events', data, { headers: { Authorization: `Bearer ${token}` } });