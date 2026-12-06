// =============================================
// SEANCE 7 - Liste : triptych d etat asynchrone
// (articles, loading, error) + Challenge 2 (filtre categorie)
// =============================================
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('Toutes'); // Challenge 2

  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        const res = await api.get('/articles');
        setArticles(res.data);
      } catch (err) {
        setError('Impossible de joindre le serveur Express (port 5000).');
      } finally {
        setLoading(false);
      }
    }
    fetchArticles();
  }, []);

  if (loading) return <p className="status">Chargement des articles depuis Express ...</p>;
  if (error) return <div className="alert-error">Erreur : {error}</div>;

  const categories = ['Toutes', ...new Set(articles.map(a => a.categorie))];
  const filtered = activeCategory === 'Toutes'
    ? articles
    : articles.filter(a => a.categorie === activeCategory);

  return (
    <div>
      <div className="list-header">
        <h2>Catalogue des Publications ({filtered.length})</h2>
        <Link to="/nouveau" className="btn btn-primary">+ Rediger un Article</Link>
      </div>

      {/* Challenge 2 : filtres categorie instantanes */}
      <div className="filter-bar">
        {categories.map(cat => (
          <button
            key={cat}
            className={cat === activeCategory ? 'filter active' : 'filter'}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {filtered.map((article) => (
          <div key={article.id} className="card">
            <span className="badge">{article.categorie}</span>
            <h3>{article.titre}</h3>
            <p>{article.contenu.substring(0, 120)}...</p>
            <Link to={`/articles/${article.id}`}>Lire la suite →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
