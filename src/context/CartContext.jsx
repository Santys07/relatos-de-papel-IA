import { useState } from "react";
import { CartContext } from "./cartContextObject.js";

export function CartProvider({ children }) {
  
  const [items, setItems] = useState([]);

  
  function addToCart(book) {
    setItems((prev) => {
      const existe = prev.find((i) => i.id === book.id);
      if (existe) {
        return prev.map((i) => (i.id === book.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...book, qty: 1 }];
    });
  }

  
  function removeFromCart(id) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  
  function clearCart() {
    setItems([]);
  }

  
  const count = items.reduce((suma, i) => suma + i.qty, 0);
  const total = items.reduce((suma, i) => suma + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ items, count, total, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}