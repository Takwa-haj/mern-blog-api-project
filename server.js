// =============================================
// SEANCE 1 - My First Express Server : Blog API
// Serveur monolithique (tout dans un seul fichier)
// =============================================
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware indispensable pour lire les corps JSON (POST)
app.use(express.json());

// --- Route racine (Step 2) ---
app.get('/', (req, res) => {
  res.json({ message: "Hello, I am the blog API" });
});

// --- Step 3 : collection d'articles en memoire ---
const articles = [
  { id: 1, title: 'Welcome to the blog', author: 'Admin' },
  { id: 2, title: 'My first Express server', author: 'Aya' },
  { id: 3, title: 'Testing an API with Postman', author: 'Aya' }
];
let nextId = 4;

// --- Step 5 : GET /api/articles (+ filtre optionnel ?author=Aya) ---
app.get('/api/articles', (req, res) => {
  const { author } = req.query;
  let result = articles;
  if (author) {
    result = articles.filter(a => a.author === author);
  }
  res.json({ total: result.length, articles: result });
});

// --- Step 4 : GET /api/articles/:id ---
app.get('/api/articles/:id', (req, res) => {
  const id = Number(req.params.id); // "2" (string) -> 2 (number)
  const article = articles.find(a => a.id === id);
  if (!article) {
    return res.status(404).json({ error: `Article ${id} not found` });
  }
  res.json(article);
});

// --- Step 6 : POST /api/articles ---
app.post('/api/articles', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: "Title and author are required" });
  }
  const newArticle = { id: nextId++, title, author };
  articles.push(newArticle);
  res.status(201).json({ message: 'Article created', article: newArticle });
});

// =============================================
// ASSIGNMENT - Exercice 1 : Extension de l'API
// =============================================
const users = [
  { id: 1, name: 'Aya Ben Salah', email: 'aya@polytechnique.tn' },
  { id: 2, name: 'Omar Trabelsi', email: 'omar@polytechnique.tn' },
  { id: 3, name: 'Sami Gharbi', email: 'sami@polytechnique.tn' }
];

// 1. GET /about
app.get('/about', (req, res) => {
  res.json({
    app: 'Blog API',
    student: 'Votre Nom Prenom',
    version: '1.0.0'
  });
});

// 2. + 5(bonus). GET /api/users (+ filtre ?name=Aya)
app.get('/api/users', (req, res) => {
  const { name } = req.query;
  let result = users;
  if (name) {
    result = users.filter(u => u.name === name);
  }
  res.json(result);
});

// 3. GET /api/users/:id
app.get('/api/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) {
    return res.status(404).json({ error: `User ${id} not found` });
  }
  res.json(user);
});

// 4. POST /contact
app.post('/contact', (req, res) => {
  const { email, message } = req.body;
  if (!email || !message) {
    return res.status(400).json({ error: "email and message are required" });
  }
  res.status(200).json({ message: "Thank you, your message has been received" });
});

// --- Step 2 : ecoute sur le port 3000 ---
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
