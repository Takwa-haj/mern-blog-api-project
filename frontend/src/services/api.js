// =============================================
// SEANCE 8 - Intercepteur Axios : injecte Bearer automatiquement
// Challenge 2 : logout automatique sur HTTP 401
// =============================================
import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Intercepteur REQUETE : s execute avant CHAQUE appel HTTP
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token || localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config; // OBLIGATOIRE : renvoyer la config modifiee
});

// Challenge 2 : Intercepteur REPONSE : deconnexion automatique si 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      store.dispatch(logout());
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
