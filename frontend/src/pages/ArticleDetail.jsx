// =============================================
// SEANCE 7 - Detail : useParams + api.get('/articles/:id')
// Challenge 1 : bouton Supprimer (DELETE) avec redirection
// =============================================
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } catch {
        setArticle(null);
      } finally {
        setLoading(false);
      }
    }
    fetchOne();
  }, [id]);

  // Challenge 1 : suppression puis retour au catalogue
  const handleDelete = async () => {
    if (!window.confirm('Supprimer definitivement cet article ?')) return;
    await api.delete(`/articles/${id}`);
    navigate('/articles');
  };

  if (loading) return <p className="status">Chargement ...</p>;
  if (!article) return <p className="status">Article non trouve.</p>;

  return (
    <article className="detail">
      <span className="badge">{article.categorie}</span>
      <h1>{article.titre}</h1>
      <p className="detail-author">Par {article.auteur}</p>
      <p className="detail-content">{article.contenu}</p>
      <div className="detail-actions">
        <Link to="/articles">← Retour au catalogue</Link>
        <button className="btn btn-danger" onClick={handleDelete}>Supprimer cet article</button>
      </div>
    </article>
  );
}
