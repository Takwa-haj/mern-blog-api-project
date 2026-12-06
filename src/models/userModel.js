// =============================================
// SEANCE 3 - Modele Utilisateur (Mongoose)
// Inclut les exercices S3 : bio (maxlength), phone (regex 8 chiffres)
// =============================================
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email format (e.g. name@domain.com)']
    },
    age: {
      type: Number,
      min: [4, 'Minimum age is 4 years old'],
      max: [120, 'Maximum age is 120 years old']
    },
    role: {
      type: String,
      enum: {
        values: ['user', 'admin'],
        message: '{VALUE} is not a supported role'
      },
      default: 'user'
    },
    // --- Exercice 1 (S3) : nouveaux champs ---
    bio: {
      type: String,
      maxlength: [200, 'Bio cannot exceed 200 characters']
    },
    phone: {
      type: String,
      match: [/^[0-9]{8}$/, '8-digit phone number required (e.g. 22123456)']
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
