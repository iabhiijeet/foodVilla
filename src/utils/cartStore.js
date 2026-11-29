import { createContext } from "react";

const CART_STORAGE_KEY = "cart";

export const CartContext = createContext({
  items: [],
  totalPrice: 0,
  totalItems: 0,
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
});

export function readSavedCart() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = savedCart ? JSON.parse(savedCart) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && item.id != null)
      .map((item) => ({
        ...item,
        quantity: Number.isFinite(item.quantity) && item.quantity > 0 ? item.quantity : 1,
      }));
  } catch {
    // Corrupted localStorage data should never prevent the app from rendering.
    return [];
  }
}

export function saveCart(items) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage errors (e.g. private browsing / quota exceeded).
  }
}
