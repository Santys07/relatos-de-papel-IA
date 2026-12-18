import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, X } from "lucide-react";
import { CartContext } from "../context/cartContextObject.js";

export default function Cart() {
  // Abrimos la "caja" y sacamos lo que necesitamos
  const { items, count, total, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <aside className="cart">
      <h2>
        <ShoppingCart size={22} strokeWidth={2.25} className="cart-icon" aria-hidden="true" />
        Tu carrito <span className="badge">{count}</span></h2>

      {items.length === 0 ? (
        <p className="muted">Aún no has añadido libros.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((i) => (
              <li key={i.id} className="cart-item">
                <span className="cart-dot" style={{ background: i.color }} />
                <div className="cart-info">
                  <strong>{i.title}</strong>
                  <small>{i.qty} × ${i.price.toFixed(2)}</small>
                </div>
                <button type="button" className="remove" aria-label={`Eliminar ${i.title} del carrito`} onClick={() => removeFromCart(i.id)}>
                  <X size={16} strokeWidth={2.5} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          <div className="cart-total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>

          <button className="btn btn-primary btn-block" onClick={() => navigate("/checkout")}>
            Proceder al checkout
          </button>
        </>
      )}
    </aside>
  );
}