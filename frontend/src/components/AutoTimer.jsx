// =============================================
// SEANCE 5 - AutoTimer : useEffect avec cleanup
// (lecon anti-fuite memoire : clearInterval)
// =============================================
import React, { useState, useEffect } from 'react';

export default function AutoTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    let intervalId = null;
    if (isRunning) {
      intervalId = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    // CLEANUP : annule le timer au demontage ou changement d'etat
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isRunning]);

  return (
    <div className="timer-box">
      <span>Chronometre automatique : <strong>{seconds}s</strong></span>
      <button
        className="btn"
        onClick={() => setIsRunning(!isRunning)}
      >
        {isRunning ? 'Pause' : 'Reprendre'}
      </button>
    </div>
  );
}
