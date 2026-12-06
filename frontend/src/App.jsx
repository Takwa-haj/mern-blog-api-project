// =============================================
// SEANCE 5 - App : composition Header + Counter + AutoTimer
// Inclut Challenge 3 : controle clavier fleches (dans Counter)
// =============================================
import React, { useState } from 'react';
import Header from './components/Header';
import Counter from './components/Counter';
import AutoTimer from './components/AutoTimer';

export default function App() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div className="app-container">
      <Header
        title="Mon Super Compteur React"
        subtitle="Seance 5 : Maitrise fondamentale des Hooks useState et useEffect"
      />
      <Counter />
      <button className="btn btn-reset" onClick={() => setShowTimer(!showTimer)}>
        {showTimer ? 'Masquer le Chronometre' : 'Afficher le Chronometre'}
      </button>
      {showTimer && <AutoTimer />}
    </div>
  );
}
