// =============================================
// SEANCE 5 - Counter : useState + useEffect + localStorage
// Inclut Challenge 1 (bornes +/-50), Challenge 2 (historique
// persiste), Challenge 3 (fleches clavier avec cleanup)
// =============================================
import React, { useState, useEffect } from 'react';

const LIMITE = 50;

export default function Counter() {
  // Step 5.1 : count initialise depuis localStorage
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem('mon_compteur_valeur');
    return saved !== null ? parseInt(saved, 10) : 0;
  });
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('Aucun clic pour le moment');
  const [totalClics, setTotalClics] = useState(0);
  // Challenge 2 : historique persisté en JSON
  const [historique, setHistorique] = useState(() => {
    const saved = localStorage.getItem('mon_compteur_historique');
    return saved !== null ? JSON.parse(saved) : [];
  });

  // Step 5.2 : synchroniser le titre de l'onglet
  useEffect(() => {
    document.title = 'Counter: ' + count;
  }, [count]);

  // Step 5.3 : persister count ET historique (Challenge 2)
  useEffect(() => {
    localStorage.setItem('mon_compteur_valeur', count.toString());
    localStorage.setItem('mon_compteur_historique', JSON.stringify(historique));
  }, [count, historique]);

  const handleIncrement = () => {
    if (count + step > LIMITE) {
      alert('Maximum threshold of 50 reached!'); // Challenge 1
      return;
    }
    setCount(count + step);
    setMessage('Ajout de ' + step);
    setTotalClics(totalClics + 1);
    setHistorique([...historique, '+' + step]); // nouvelle reference !
  };

  const handleDecrement = () => {
    if (count - step < -LIMITE) {
      alert('Minimum threshold of -50 reached!');
      return;
    }
    setCount(count - step);
    setMessage('Retrait de ' + step);
    setTotalClics(totalClics + 1);
    setHistorique([...historique, '-' + step]);
  };

  const handleReset = () => {
    setCount(0);
    setMessage('Reinitialisation a zero');
    setTotalClics(totalClics + 1);
    setHistorique([]);
  };

  // Challenge 3 : controle clavier avec cleanup obligatoire
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowUp') handleIncrement();
      if (e.key === 'ArrowDown') handleDecrement();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown); // CLEANUP
  });

  const getStyleClass = () => {
    if (count > 0) return 'counter-display positive';
    if (count < 0) return 'counter-display negative';
    return 'counter-display zero';
  };

  return (
    <div className="counter-card">
      <div className={getStyleClass()}>{count}</div>

      <div className="btn-group">
        <button className="btn btn-dec" onClick={handleDecrement}>-{step}</button>
        <button className="btn btn-reset" onClick={handleReset}>Reset</button>
        <button className="btn btn-inc" onClick={handleIncrement}>+{step}</button>
      </div>

      <div className="step-control">
        <label>Pas d'incrementation : </label>
        <select value={step} onChange={(e) => setStep(parseInt(e.target.value, 10))}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="5">5</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="history-card">
        <p><strong>Derniere action :</strong> {message}</p>
        <p><strong>Nombre total de clics :</strong> {totalClics}</p>
        {historique.length > 0 && (
          <p><strong>Historique simple :</strong> {historique.join(', ')}</p>
        )}
      </div>
    </div>
  );
}
