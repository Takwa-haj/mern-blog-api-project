// =============================================
// SEANCE 6 - Slice Panier (Redux Toolkit + Immer)
// Inclut Defi 1 : persistance localStorage automatique
// Inclut Defi 2 : code promo POLY2027 (-20%)
// =============================================
import { createSlice } from '@reduxjs/toolkit';

// Defi 1 : charger le panier depuis localStorage au demarrage
const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem('techstore_cart')) || [];
  } catch {
    return [];
  }
};

const initialItems = loadCart();

const computeTotals = (items) => ({
  totalCount: items.reduce((sum, item) => sum + item.quantity, 0),
  totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0)
});

const initialState = {
  items: initialItems,
  ...computeTotals(initialItems),
  discountPercent: 0 // Defi 2
};

// Persistance (appelee a chaque mutation + vidage)
const persist = (state) => {
  localStorage.setItem('techstore_cart', JSON.stringify(state.items));
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1; // Immer produit un snapshot immuable
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      const t = computeTotals(state.items);
      state.totalCount = t.totalCount;
      state.totalPrice = t.totalPrice;
      persist(state);
    },
    removeItem: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload);
      if (existing) {
        if (existing.quantity > 1) {
          existing.quantity -= 1;
        } else {
          state.items = state.items.filter((item) => item.id !== action.payload);
        }
      }
      const t = computeTotals(state.items);
      state.totalCount = t.totalCount;
      state.totalPrice = t.totalPrice;
      persist(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.totalCount = 0;
      state.totalPrice = 0;
      localStorage.removeItem('techstore_cart');
    },
    // Defi 2 : moteur de code promo
    applyPromoCode: (state, action) => {
      if (action.payload === 'POLY2027') {
        state.discountPercent = 20;
      }
    }
  }
});

export const { addItem, removeItem, clearCart, applyPromoCode } = cartSlice.actions;
export default cartSlice.reducer;
