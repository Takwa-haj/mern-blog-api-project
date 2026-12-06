import React from 'react';
import { useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import NotificationToast from './components/NotificationToast';

export default function App() {
  const { theme } = useTheme();

  return (
    <div className={`app-wrapper ${theme}`}>
      <Navbar />
      <main className="container">
        <h1 className="page-title">
          Etat Global : <span className="hl-context">useContext</span> &amp;{' '}
          <span className="hl-redux">Redux Toolkit</span>
        </h1>
        <p className="page-sub">
          Seance 6 : Coexistence d un etat applicatif leger (Theme / Context)
          et d un etat metier transactionnel (Panier / Redux Toolkit).
        </p>
        <div className="layout">
          <section className="catalog">
            <h3>📦 Catalogue Produits</h3>
            <p className="hint">
              Chaque clic sur le bouton declenche une action via{' '}
              <code>dispatch(addItem(produit))</code>.
            </p>
            <ProductList />
          </section>
          <aside className="sidebar">
            <Cart />
          </aside>
        </div>
      </main>
      <NotificationToast />
    </div>
  );
}
