import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());       // reset state.auth + vide localStorage
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <h1 className="brand">Polytech MERN Blog</h1>
        <nav className="nav">
          <NavLink to="/" end className={linkClass}>Catalogue</NavLink>
          {user && <NavLink to="/nouveau" className={linkClass}>+ Publier</NavLink>}
          {user ? (
            <>
              <span className="nav-user">👤 {user.name}</span>
              <button className="btn-logout" onClick={handleLogout}>Deconnexion</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>Connexion</NavLink>
              <NavLink to="/register" className="btn-register">Inscription</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
