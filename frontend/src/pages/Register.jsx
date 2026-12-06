// =============================================
// SEANCE 8 - Register : creation d'un compte auteur
// =============================================
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/auth/register', { name, email, password });
      dispatch(loginSuccess({ token: res.data.token, user: res.data.user }));
      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || "Erreur d'inscription.");
    }
  };

  return (
    <div className="form-card">
      <h2>Creer un compte auteur</h2>
      {erreur && <div className="alert-error">{erreur}</div>}
      <form onSubmit={handleSubmit}>
        <label>Nom complet</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />

        <label>Adresse Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />

        <label>Mot de passe (6 caracteres min)</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">S inscrire</button>
        </div>
      </form>
      <p className="form-alt">
        Deja inscrit ? <Link to="/login">Se connecter</Link>
      </p>
    </div>
  );
}
