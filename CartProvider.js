'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { getCart, saveCart } from '../lib/storage';

const CartCtx = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  useEffect(() => { setCart(getCart()); }, []);

  function persist(next) { setCart(next); saveCart(next); }

  function addToCart(product) {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      const next = exists
        ? prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { ...product, qty: 1 }];
      saveCart(next);
      return next;
    });
  }

  function removeFromCart(id) {
    persist(cart.filter(i => i.id !== id));
  }

  function updateQty(id, qty) {
    if (qty < 1) return removeFromCart(id);
    persist(cart.map(i => i.id === id ? { ...i, qty } : i));
  }

  function clearCart() { persist([]); }

  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <CartCtx.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, count, total }}>
      {children}
    </CartCtx.Provider>
  );
}

export const useCart = () => useContext(CartCtx);
