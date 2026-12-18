import { useEffect, useState } from "react";
import { CartContext } from "./cartContextObject.js";

const STORAGE_KEY = "relatos-carrito";

// Lee el carrito guardado (si existe) para no perderlo al recargar la página
function cargarCarrito() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(cargarCarrito);

  // useEffect: cada vez que cambia el carrito, lo guardamos en localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);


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

  function decreaseQty(id) {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  }

  const count = items.reduce((suma, i) => suma + i.qty, 0);
  const total = items.reduce((suma, i) => suma + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ items, count, total, addToCart, removeFromCart, clearCart, decreaseQty  }}>
      {children}
    </CartContext.Provider>
  );
}