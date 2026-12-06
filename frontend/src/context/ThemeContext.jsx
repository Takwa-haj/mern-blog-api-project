// =============================================
// SEANCE 6 - useContext en 3 etapes :
// 1. DECLARER (createContext) 2. FOURNIR (Provider)
// 3. CONSOMMER (hook useTheme securise)
// =============================================
import React, { createContext, useState, useContext, useEffect } from 'react';

// ETAPPE 1 : declaration du canal, une seule fois, HORS composant
export const ThemeContext = createContext(null);

// ETAPE 2 : composant fournisseur qui diffuse { theme, toggleTheme }
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app_theme') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ETAPE 3 : hook personnalise qui securise la consommation
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme doit etre utilise a l interieur d un <ThemeProvider>');
  }
  return context;
}
