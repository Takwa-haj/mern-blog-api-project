// =============================================
// SEANCE 1 - Exercice 2 : Idiomes JavaScript essentiels
// Execution : node exercices_js.js
// =============================================
const products = [
  { name: 'Keyboard', price: 45 },
  { name: 'Monitor', price: 320 },
  { name: 'Mouse', price: 25 }
];

// 1. Destructuring : extraire name et price du premier produit
const { name, price } = products[0];
console.log(name, price); // Keyboard 45

// 2. find : localiser l'item 'Mouse' et afficher son prix
const mouse = products.find(p => p.name === 'Mouse');
console.log(mouse.price); // 25

// 3. filter : tous les produits a prix strictement inferieur a 100
const cheap = products.filter(p => p.price < 100);
console.log(cheap);

// 4. Arrow function avec remise de 10%
const withDiscount = (price) => price * 0.9;
console.log(withDiscount(320)); // 288
