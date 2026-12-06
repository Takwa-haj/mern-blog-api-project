import React from 'react';
import { Link } from 'react-router-dom';

export default function Accueil() {
  return (
    <div className="hero">
      <h2>Portail de Recherche & Publications MERN</h2>
      <p>
        Bienvenue sur la plateforme Single Page Application (SPA). Naviguez
        instantanement entre les catalogues de recherche, la lecture d articles
        et la soumission de travaux sans rechargement de page.
      </p>
      <div className="hero-actions">
        <Link to="/articles" className="btn btn-primary">Explorer les Articles</Link>
        <Link to="/nouveau" className="btn btn-outline">Publier un Travail</Link>
      </div>
    </div>
  );
}
