// =============================================
// SEANCE 2 - Routeur : aiguilleur (verb + URL -> fonction)
// (Le "serveur en salle" de l'analogie du restaurant)
// =============================================
const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');

// Le prefixe '/api/articles' est defini dans server.js.
// Ici, '/' represente la racine de la ressource.
router.get('/', articleController.getAllArticles);
router.get('/:id', articleController.getArticleById);
router.post('/', articleController.createArticle);
router.put('/:id', articleController.updateArticle);
router.delete('/:id', articleController.deleteArticle);

module.exports = router;
