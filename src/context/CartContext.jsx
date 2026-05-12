import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [totalItems, setTotalItems] = useState(0);

  const clearCart = () => {
    setCartItems([]);
  };

  const addToCart = (item) => {
    setCartItems(prev => [...prev, { ...item, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);
  const average = cartItems.length > 0 ? (total / cartItems.length).toFixed(2) : 0;

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, total, average, isCartOpen, setIsCartOpen }}>
      {children}
    </CartContext.Provider>
  );
};
