// =============================================
// SEANCE 8 - Router /api/auth : register + login (bcrypt+JWT)
// =============================================
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../middleware/authMiddleware.js';

const router = express.Router();

// Compte de demonstration (a remplacer par MongoDB en production)
const users = [{
  id: 'u1',
  name: 'Etudiant Polytech',
  email: 'etudiant@polytecsousse.tn',
  passwordHash: bcrypt.hashSync('mern2026', 10),
  role: 'author'
}];

// POST /api/auth/register : creation d'un compte auteur
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6) {
    return res.status(400).json({ message: 'Nom, email et mot de passe (6+ caracteres) requis.' });
  }
  if (users.find(u => u.email === email)) {
    return res.status(409).json({ message: 'Cet email est deja enregistre.' });
  }
  const newUser = {
    id: 'u' + (users.length + 1),
    name,
    email,
    passwordHash: bcrypt.hashSync(password, 10),
    role: 'author'
  };
  users.push(newUser);
  const token = jwt.sign({ id: newUser.id, name: newUser.name, role: newUser.role }, JWT_SECRET, { expiresIn: '2h' });
  res.status(201).json({ token, user: { id: newUser.id, name, email, role: 'author' } });
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const user = users.find(u => u.email === req.body.email);
  if (!user || !(await bcrypt.compare(req.body.password || '', user.passwordHash))) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }
  const token = jwt.sign({ id: user.id, name: user.name, role: user.role }, JWT_SECRET, { expiresIn: '2h' });
  res.status(200).json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  });
});

export default router;
