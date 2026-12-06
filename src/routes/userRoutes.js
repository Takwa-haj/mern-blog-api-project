const express = require('express');
const router = express.Router();
const {
  registerUser, loginUser, getUserProfile,
  getAllUsers, updatePassword, updateUserRole
} = require('../controllers/userController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Routes d'authentification publiques
router.post('/register', registerUser);
router.post('/login', loginUser);

// Routes privees protegees par Token JWT
router.get('/profile', protect, getUserProfile);
router.put('/update-password', protect, updatePassword); // Exercice 1

// Route reservee aux administrateurs (JWT valide + role admin requis)
router.get('/', protect, adminOnly, getAllUsers);
router.put('/:id/role', protect, adminOnly, updateUserRole); // Exercice 2.4

module.exports = router;
