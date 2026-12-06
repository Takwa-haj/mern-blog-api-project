// Challenge 3 : bouton retour historique navigate(-1)
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="hero">
      <h2>404 — Page introuvable</h2>
      <p>La route demandee n existe pas sur ce portail.</p>
      <button className="btn btn-primary" onClick={() => navigate(-1)}>
        ← Retour a la page precedente
      </button>
    </div>
  );
}
