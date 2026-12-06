const express = require('express');
const router = express.Router();
const {
  getAllArticles, getMyArticles, getArticleById,
  createArticle, updateArticle, deleteArticle
} = require('../controllers/articleController');
const { protect } = require('../middlewares/authMiddleware');

// IMPORTANT : /my-articles doit etre declare AVANT /:id
// (sinon 'my-articles' serait intercepte comme un :id)
router.get('/my-articles', protect, getMyArticles); // Exercice 2

// Consultation publique
router.get('/', getAllArticles);
router.get('/:id', getArticleById);

// Operations d'ecriture protegees par authentification JWT
router.post('/', protect, createArticle);
router.put('/:id', protect, updateArticle);
router.delete('/:id', protect, deleteArticle);

module.exports = router;
