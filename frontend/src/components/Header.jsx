// Composant fonctionnel standard recevant 2 props : title et subtitle
export default function Header({ title, subtitle }) {
  // ZONE A : logique JavaScript pure
  const currentDate = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // ZONE B : JSX retourne
  return (
    <header className="header">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <small className="header-date">Session Date : {currentDate}</small>
    </header>
  );
}
