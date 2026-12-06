// =============================================
// SEANCE 6 - Store central (configureStore)
// =============================================
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import uiReducer from './uiSlice'; // Defi 3

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer
  }
});
