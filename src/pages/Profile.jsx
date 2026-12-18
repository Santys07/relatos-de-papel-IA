// src/pages/Profile.jsx
// Vista de perfil (ruta protegida "/profile"): datos del usuario y sus últimos 5 pedidos.
import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";
import { initialOrders } from "../data/orders.js";
import { formatPrice, formatoFecha, parseFecha } from "../utils/format.js";

const MAX_PEDIDOS = 5;

function iniciales(nombre = "") {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join("");
}

export default function Profile() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const userId = usuario.id;

  // Últimos 5 pedidos, del más reciente al más antiguo
  const ultimosPedidos = useMemo(() => {
    const pedidos = initialOrders[userId] ?? [];
    return [...pedidos]
      .sort((a, b) => parseFecha(b.date) - parseFecha(a.date))
      .slice(0, MAX_PEDIDOS);
  }, [userId]);

  function handleLogout() {
    logout();
    navigate("/home", { replace: true });
  }

  return (
    <main className="app-main">
      <h1>Mi perfil</h1>
      <div className="profile">
        <section className="profile-card" aria-labelledby="profile-name">
          <span className="avatar" aria-hidden="true">{iniciales(usuario.name)}</span>
          <h2 id="profile-name">{usuario.name}</h2>
          <dl>
            <dt>Email</dt>
            <dd>{usuario.email}</dd>
            <dt>Teléfono</dt>
            <dd>{usuario.phone}</dd>
            <dt>Dirección</dt>
            <dd>{usuario.address}</dd>
            <dt>Miembro desde</dt>
            <dd>{formatoFecha.format(parseFecha(usuario.memberSince))}</dd>
          </dl>
          <button type="button" className="btn btn-ghost btn-block" onClick={handleLogout} style={{ marginTop: 20 }}>
            <LogOut size={16} aria-hidden="true" /> Cerrar sesión
          </button>
        </section>

        <section className="profile-orders" aria-labelledby="profile-orders-title">
          <h2 id="profile-orders-title">Últimos pedidos</h2>
          {ultimosPedidos.length === 0 ? (
            <p className="muted">Todavía no tienes pedidos.</p>
          ) : (
            <ul className="orders">
              {ultimosPedidos.map((pedido) => (
                <li key={pedido.id} className="order">
                  <div className="order-head">
                    <strong>{pedido.id}</strong>
                    <time className="muted" dateTime={pedido.date}>
                      {formatoFecha.format(parseFecha(pedido.date))}
                    </time>
                    <span className={`status ${pedido.status === "Entregado" ? "status-ok" : "status-pending"}`}>
                      {pedido.status}
                    </span>
                  </div>
                  <p className="muted">
                    {pedido.items.map((item) => `${item.title}${item.qty > 1 ? ` × ${item.qty}` : ""}`).join(", ")}
                  </p>
                  <p className="order-total">{formatPrice(pedido.total)}</p>
                </li>
              ))}
            </ul>
          )}
          <p>
            <Link to="/profile/historial">Ver historial completo →</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
