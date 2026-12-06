// =============================================
// SEANCE 7 - API Express (port 5000) avec CORS
// =============================================
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

// 1. Autoriser le client Vite React (5173) a appeler cette API (5000)
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173']
}));
app.use(express.json());

// Donnees de demonstration (remplacees par MongoDB en production)
let articles = [
  { id: 1, titre: 'Architecture 3-Tiers React, Express & MongoDB Atlas', categorie: 'Architecture', auteur: 'Dr. GUEDDES', contenu: 'La separation stricte entre le client SPA (React Router), le serveur d API REST (Express) et la base documentaire cloud garantit stabilite, maintenabilite et securite des acces.' },
  { id: 2, titre: 'Maitriser les Intercepteurs Axios et AbortController', categorie: 'Securite', auteur: 'Ing. Mariem K.', contenu: 'Centraliser la configuration reseau dans services/api.js permet d ajouter automatiquement responsabilites, normaliser les erreurs HTTP et annuler les requetes obsoletes lors du demontage d un composant.' },
  { id: 3, titre: 'Politique CORS (Cross Origin Resource Sharing) en Production', categorie: 'Reseau/Securite', auteur: 'Dr. GUEDDES', contenu: 'Pourquoi le navigateur bloque les appels entre localhost:5173 et localhost:5000 sans l en-tete Access-Control-Allow-Origin explicite cote Express, et comment durcir la liste blanche en production.' },
  { id: 4, titre: 'Hooks React : useState, useEffect et cycle de vie', categorie: 'React', auteur: 'Aya B.S.', contenu: 'Un composant React se re-execute a chaque changement d etat. Maitriser le tableau de dependances evite les boucles infinies et les fuites memoire dans les applications SPA modernes.' }
];
let nextId = 5;

// 2. Routes REST exposees
app.get('/api/articles', (req, res) => {
  res.json(articles);
});

app.get('/api/articles/:id', (req, res) => {
  const article = articles.find(a => a.id === Number(req.params.id));
  if (!article) return res.status(404).json({ message: 'Article non trouve' });
  res.json(article);
});

app.post('/api/articles', (req, res) => {
  const { titre, categorie, contenu } = req.body;
  if (!titre || !contenu) {
    return res.status(400).json({ message: 'Titre et contenu obligatoires' });
  }
  const nouvelArticle = { id: nextId++, titre, categorie: categorie || 'General', auteur: 'Etudiant Polytech', contenu };
  articles.push(nouvelArticle);
  res.status(201).json(nouvelArticle);
});

// Challenge 1 (S7) : DELETE
app.delete('/api/articles/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = articles.findIndex(a => a.id === id);
  if (index === -1) return res.status(404).json({ message: 'Article non trouve' });
  articles.splice(index, 1);
  res.status(200).json({ message: 'Article supprime', id });
});

app.listen(PORT, () => {
  console.log(`API Express en ecoute sur http://localhost:${PORT}`);
});
