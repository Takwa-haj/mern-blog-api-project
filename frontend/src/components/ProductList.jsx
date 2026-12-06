// =============================================
// SEANCE 6 - ProductList : dispatch(addItem(product))
// + notification toast (Defi 3)
// =============================================
import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/cartSlice';
import { showToast } from '../redux/uiSlice';

const PRODUCTS = [
  { id: 1, name: 'Ecran UltraWide 4K 34"', price: 850, category: 'Affichage' },
  { id: 2, name: 'Clavier Mecanique RGB', price: 180, category: 'Peripherique' },
  { id: 3, name: 'Souris Sans Fil Ergonomique', price: 95, category: 'Accessoire' },
  { id: 4, name: 'Casque Haute Fidelite ANC', price: 320, category: 'Audio' }
];

export default function ProductList() {
  const dispatch = useDispatch();

  // Defi 3 : toast visible 3 secondes a chaque ajout
  const handleAdd = (product) => {
    dispatch(addItem(product));
    dispatch(showToast(`${product.name} ajoute au panier !`));
    setTimeout(() => dispatch(showToast('')), 3000);
  };

  return (
    <div className="product-grid">
      {PRODUCTS.map((product) => (
        <div key={product.id} className="product-card">
          <span className="product-category">{product.category}</span>
          <h4>{product.name}</h4>
          <span className="product-price">{product.price} DT</span>
          <button onClick={() => handleAdd(product)}>+ Ajouter</button>
        </div>
      ))}
    </div>
  );
}
