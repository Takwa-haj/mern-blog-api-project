// =============================================
// SEANCE 6 - Defi 3 : composant Toast
// =============================================
import React from 'react';
import { useSelector } from 'react-redux';

export default function NotificationToast() {
  const { message, visible } = useSelector((state) => state.ui);
  if (!visible) return null;
  return <div className="toast">{message}</div>;
}
