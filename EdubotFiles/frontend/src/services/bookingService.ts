import api from './api';
export const bookEvent = (data: any, token: string) => api.post('/bookings', data, { headers: { Authorization: `Bearer ${token}` } });
export const getMyBookings = (token: string) => api.get('/bookings/my', { headers: { Authorization: `Bearer ${token}` } });