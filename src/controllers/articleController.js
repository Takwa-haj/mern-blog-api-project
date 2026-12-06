// =============================================
// SEANCE 4 - Controller Article securise
// L'auteur est extrait du token (req.user._id) : usurpation impossible.
// Inclut Exercice 2.1-2.2 : GET /api/articles/my-articles
// =============================================
const Article = require('../models/articleModel');

// GET /api/articles (consultation publique)
const getAllArticles = async (req, res) => {
  try {
    const articles = await Article.find().populate('author', 'name email role');
    res.status(200).json(articles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Exercice 2.2 : GET /api/articles/my-articles (articles du compte connecte)
const getMyArticles = async (req, res) => {
  try {
    const articles = await Article.find({ author: req.user._id }).populate('author', 'name email');
    res.status(200).json(articles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/articles/:id
const getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id).populate('author', 'name email role');
    if (!article) {
      return res.status(404).json({ message: 'Article non trouve' });
    }
    res.status(200).json(article);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/articles (creation protegee : auteur = token, jamais le body)
const createArticle = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Titre et contenu obligatoires' });
    }
    const newArticle = await Article.create({
      title,
      content,
      author: req.user._id
    });
    const populated = await newArticle.populate('author', 'name email role');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Verifie que le client est l'auteur de l'article ou un admin
const isOwnerOrAdmin = (article, user) =>
  article.author.toString() === user._id.toString() || user.role === 'admin';

// PUT /api/articles/:id (modification protegee)
const updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: 'Article non trouve' });
    }
    if (!isOwnerOrAdmin(article, req.user)) {
      return res.status(403).json({ message: "Action interdite : vous n'etes pas l'auteur de cet article" });
    }
    article.title = req.body.title || article.title;
    article.content = req.body.content || article.content;
    const updated = await article.save();
    const populated = await updated.populate('author', 'name email role');
    res.status(200).json(populated);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/articles/:id (suppression protegee)
const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: 'Article non trouve' });
    }
    if (!isOwnerOrAdmin(article, req.user)) {
      return res.status(403).json({ message: "Action interdite : vous n'etes pas l'auteur de cet article" });
    }
    await Article.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Article supprime avec succes', id: req.params.id });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllArticles,
  getMyArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle
};
