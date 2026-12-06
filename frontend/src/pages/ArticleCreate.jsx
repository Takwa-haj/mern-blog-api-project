// =============================================
// SEANCE 7 - Creation : api.post + navigate('/articles')
// =============================================
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ArticleCreate() {
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('Architecture');
  const [contenu, setContenu] = useState('');
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titre.trim() || !contenu.trim()) {
      setErreur('Titre et contenu sont obligatoires.');
      return;
    }
    try {
      await api.post('/articles', { titre, categorie, contenu });
      navigate('/articles'); // redirection SPA (sans rechargement)
    } catch {
      setErreur("Erreur lors de l'enregistrement.");
    }
  };

  return (
    <div className="form-card">
      <h2>Publier un Nouvel Article</h2>
      {erreur && <div className="alert-error">{erreur}</div>}
      <form onSubmit={handleSubmit}>
        <label>Titre de l Article</label>
        <input value={titre} onChange={(e) => setTitre(e.target.value)} />

        <label>Categorie</label>
        <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
          <option>Architecture</option>
          <option>Securite</option>
          <option>React</option>
          <option>Reseau/Securite</option>
          <option>General</option>
        </select>

        <label>Contenu Scientifique</label>
        <textarea rows="6" value={contenu} onChange={(e) => setContenu(e.target.value)} />

        <div className="form-actions">
          <button type="button" className="btn btn-outline" onClick={() => navigate('/articles')}>
            Annuler
          </button>
          <button type="submit" className="btn btn-primary">Enregistrer & Publier</button>
        </div>
      </form>
    </div>
  );
}
