import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Menu Endpoints
export const getMenu = async (params = {}) => {
  const response = await apiClient.get('/menu', { params });
  return response.data;
};

export const getMenuItemById = async (id) => {
  const response = await apiClient.get(`/menu/${id}`);
  return response.data;
};

// Reviews Endpoints
export const getReviews = async () => {
  const response = await apiClient.get('/reviews');
  return response.data;
};

export const createReview = async (reviewData) => {
  const response = await apiClient.post('/reviews', reviewData);
  return response.data;
};

// Reservations Endpoints
export const checkTableAvailability = async (date, time, guests) => {
  const response = await apiClient.get('/reservations/availability', {
    params: { date, time, guests },
  });
  return response.data;
};

export const createReservation = async (reservationData) => {
  const response = await apiClient.post('/reservations', reservationData);
  return response.data;
};

export const getReservationDetails = async (id) => {
  const response = await apiClient.get(`/reservations/${id}`);
  return response.data;
};

export const lookupReservation = async ({ reservationId, phone }) => {
  const response = await apiClient.post('/reservations/lookup', { reservationId, phone });
  return response.data;
};

export const cancelReservation = async (id, { reason, phone } = {}) => {
  const response = await apiClient.post(`/reservations/${id}/cancel`, { reason, phone });
  return response.data;
};

export default apiClient;
