// src/pages/Checkout.jsx
// Vista de checkout (ruta protegida "/checkout"): resumen del carrito y confirmación del pedido.
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/cartContextObject.js";
import { formatPrice } from "../utils/format.js";

export default function Checkout() {
  const { items, count, total, clearCart, decreaseQty, addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  function handleConfirm() {
    // Orden exigido por el enunciado: alert -> vaciar carrito -> volver a home
    window.alert(`¡Pedido realizado con éxito! Total: ${formatPrice(total)}`);
    clearCart();
    navigate("/home", { replace: true });
  }

  if (items.length === 0) {
    return (
      <main className="app-main">
        <h1>Checkout</h1>
        <div className="empty">
          <p>Tu carrito está vacío.</p>
          <Link to="/home" className="btn btn-primary">Ir a la tienda</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="app-main">
      <h1>Checkout</h1>
      <div className="checkout-grid">
        <table className="summary">
          <thead>
            <tr>
              <th scope="col">Libro</th>
              <th scope="col">Cantidad</th>
              <th scope="col">Precio</th>
              <th scope="col">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong>{item.title}</strong>
                  <br />
                  <small className="muted">{item.author}</small>
                </td>
                <td>
                  <div className="qty">
                    <button type="button" onClick={() => decreaseQty(item.id)}>−</button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => addToCart(item)}>+</button>
                  </div>
                </td>
                <td>{formatPrice(item.price)}</td>
                <td>{formatPrice(item.price * item.qty)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <aside className="pay-card" aria-label="Resumen del pedido">
          <h2>Resumen</h2>
          <div className="row">
            <span>Libros</span>
            <span>{count}</span>
          </div>
          <div className="row">
            <span>Envío</span>
            <span>Gratis</span>
          </div>
          <div className="row total">
            <span>Total</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <button type="button" className="btn btn-primary btn-block btn-lg" onClick={handleConfirm}>
            Confirmar pedido
          </button>
        </aside>
      </div>
    </main>
  );
}
