// ETAPE 2 : <NavLink> au lieu de <a href> (zero rechargement, onglet actif)
import React from 'react';
import { NavLink } from 'react-router-dom';

const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <h1 className="brand">Polytechnique Sousse — Portal</h1>
        <nav className="nav">
          <NavLink to="/" end className={linkClass}>Accueil</NavLink>
          <NavLink to="/articles" className={linkClass}>Articles (API)</NavLink>
          <NavLink to="/nouveau" className={linkClass}>+ Publier</NavLink>
        </nav>
      </div>
    </header>
  );
}
