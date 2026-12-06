// =============================================
// SEANCE 2 - Controller : logique metier + reponses
// (Le "chef cuisinier" de l'analogie du restaurant)
// =============================================

// Donnees isolees dans le controller (memoire volatile)
let articles = [
  { id: 1, title: 'Bienvenue sur le blog', author: 'Admin' },
  { id: 2, title: 'Mon premier serveur Express', author: 'Aya' },
  { id: 3, title: 'Tester une API avec Postman', author: 'Aya' }
];
let prochainId = 4;

// 1. Recuperer tous les articles (avec filtre optionnel ?author=)
const getAllArticles = (req, res) => {
  const { author } = req.query;
  let resultat = articles;
  if (author) {
    resultat = articles.filter(a => a.author === author);
  }
  res.status(200).json({ total: resultat.length, articles: resultat });
};

// 2. Recuperer un article par son ID
const getArticleById = (req, res) => {
  const id = Number(req.params.id);
  const article = articles.find(a => a.id === id);
  if (!article) {
    return res.status(404).json({ error: `Article ${id} introuvable` });
  }
  res.status(200).json(article);
};

// 3. Creer un nouvel article (avec validation 400)
const createArticle = (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: "Le titre et l'auteur sont obligatoires" });
  }
  const nouvelArticle = { id: prochainId++, title, author };
  articles.push(nouvelArticle);
  res.status(201).json({ message: 'Article cree', article: nouvelArticle });
};

// 4. PUT : remplacement complet d'un article (nouveau en S2)
const updateArticle = (req, res) => {
  const id = Number(req.params.id);
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: "Le titre et l'auteur sont obligatoires" });
  }
  const index = articles.findIndex(a => a.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Article ${id} introuvable` });
  }
  articles[index] = { id, title, author };
  res.status(200).json({ message: 'Article modifie', article: articles[index] });
};

// 5. DELETE : suppression d'un article (nouveau en S2)
const deleteArticle = (req, res) => {
  const id = Number(req.params.id);
  const index = articles.findIndex(a => a.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Article ${id} introuvable` });
  }
  articles.splice(index, 1);
  res.status(200).json({ message: 'Article supprime', id });
};

// Exportation CommonJS
module.exports = {
  getAllArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle
};
