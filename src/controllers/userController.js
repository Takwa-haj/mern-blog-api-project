// =============================================
// SEANCE 3 - Controller Utilisateur (async/await + Mongoose)
// Inclut l'exercice 2 : gestion propre du CastError (400)
// =============================================
const User = require('../models/userModel');
const Article = require('../models/articleModel');

// Helper : differencie un ID malforme (400) d'une vraie erreur serveur (500)
const handleError = (res, err) => {
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid resource identifier (ObjectId expected)' });
  }
  return res.status(500).json({ message: err.message });
};

// 1. Creer un utilisateur (POST /api/users)
const createUser = async (req, res) => {
  try {
    const { name, email, age, role, bio, phone } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: 'Email already in use' });
    }
    const user = await User.create({ name, email, age, role, bio, phone });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 2. Recuperer tous les utilisateurs (GET /api/users)
const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 3. Recuperer un utilisateur par ID (GET /api/users/:id)
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
  } catch (err) {
    handleError(res, err);
  }
};

// 4. (Exercice 1 S3) Suppression securisee avec garde d'integrite referentielle
const deleteUser = async (req, res) => {
  try {
    const dependent = await Article.findOne({ author: req.params.id });
    if (dependent) {
      return res.status(400).json({
        message: 'Impossible to delete an author with published articles'
      });
    }
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found for deletion' });
    }
    res.status(200).json({ message: 'User deleted successfully', id: req.params.id });
  } catch (err) {
    handleError(res, err);
  }
};

module.exports = { createUser, getUsers, getUserById, deleteUser };
