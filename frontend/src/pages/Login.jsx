// =============================================
// SEANCE 8 - Login : POST /auth/login + dispatch(loginSuccess)
// =============================================
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Login() {
  const [email, setEmail] = useState('etudiant@polytecsousse.tn');
  const [password, setPassword] = useState('mern2026');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/auth/login', { email, password });
      // 1. Envoie { token, user } au reducer (visible dans Redux DevTools)
      dispatch(loginSuccess({ token: res.data.token, user: res.data.user }));
      // 2. Redirection SPA vers le catalogue
      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Identifiants invalides.');
    }
  };

  return (
    <div className="form-card">
      <h2>Connexion au Portal</h2>
      {erreur && <div className="alert-error">{erreur}</div>}
      <form onSubmit={handleSubmit}>
        <label>Adresse Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />

        <label>Mot de passe</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Se connecter</button>
        </div>
      </form>
      <p className="form-alt">
        Pas encore de compte ? <Link to="/register">Creer un compte auteur</Link>
      </p>
    </div>
  );
}
