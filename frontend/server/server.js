// =============================================
// SEANCE 8 - API Express : ajout de /api/auth + protect
// =============================================
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import { protect } from './middleware/authMiddleware.js';

const app = express();
const PORT = 5000;

app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173']
}));
app.use(express.json());

let articles = [
  { id: 1, titre: 'Authentification Stateless JWT dans la Stack MERN', categorie: 'Securite', auteur: 'Dr. GUEDDES', contenu: 'Pourquoi les sessions serveur traditionnelles disparaissent au profit des jetons signes cryptographiquement. Revue des attaques XSS et CSRF.' },
  { id: 2, titre: 'Protection Declarative avec ProtectedRoute & Outlet', categorie: 'Architecture', auteur: 'Ing. Mariem K.', contenu: 'Cacher un lien ne securise rien : tout visiteur peut taper /nouveau dans la barre d adresse. Le garde ProtectedRoute lit state.auth.user et bloque avant le rendu.' },
  { id: 3, titre: 'Hachage Bcrypt vs Encodage Base64Url', categorie: 'Cryptographie', auteur: 'Dr. GUEDDES', contenu: 'Un hash bcrypt a sens unique avec sel aleatoire (10 tours) n a rien a voir avec l encodage Base64Url du payload JWT, qui reste lisible par tous.' }
];
let nextId = 4;

// Router d authentification (public)
app.use('/api/auth', authRoutes);

// Routes publiques
app.get('/api/articles', (req, res) => res.json(articles));
app.get('/api/articles/:id', (req, res) => {
  const article = articles.find(a => a.id === Number(req.params.id));
  if (!article) return res.status(404).json({ message: 'Article non trouve' });
  res.json(article);
});

// Route privee : creation protegee par JWT
app.post('/api/articles', protect, (req, res) => {
  const { titre, categorie, contenu } = req.body;
  if (!titre || !contenu) {
    return res.status(400).json({ message: 'Titre et contenu obligatoires' });
  }
  const nouvelArticle = {
    id: nextId++,
    titre,
    categorie: categorie || 'General',
    auteur: req.user.name, // auteur extrait du TOKEN, jamais du body
    contenu
  };
  articles.push(nouvelArticle);
  res.status(201).json(nouvelArticle);
});

app.delete('/api/articles/:id', protect, (req, res) => {
  const id = Number(req.params.id);
  const index = articles.findIndex(a => a.id === id);
  if (index === -1) return res.status(404).json({ message: 'Article non trouve' });
  articles.splice(index, 1);
  res.status(200).json({ message: 'Article supprime', id });
});

app.listen(PORT, () => {
  console.log(`API Express en ecoute sur http://localhost:${PORT}`);
});
