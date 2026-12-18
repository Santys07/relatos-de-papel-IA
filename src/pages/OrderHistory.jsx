// src/pages/OrderHistory.jsx
// Vista de historial (ruta "/profile/historial"): todos los pedidos del usuario.
import { useMemo } from "react";
import { Link, Navigate } from "react-router-dom";
import { CheckCircle2, Clock, PackageOpen, Truck, XCircle } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";
import { initialOrders } from "../data/orders.js";
import "../styles/order-history.css";

// Indicador visual por estado: clase CSS + icono
const ESTADOS = {
  Entregado: { className: "status--delivered", Icon: CheckCircle2 },
  "En camino": { className: "status--shipping", Icon: Truck },
  Procesando: { className: "status--processing", Icon: Clock },
  Cancelado: { className: "status--cancelled", Icon: XCircle },
};
const ESTADO_POR_DEFECTO = { className: "status--processing", Icon: Clock };

const formatoFecha = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

// "2026-11-28" -> fecha local (evita el desfase de zona horaria de new Date("YYYY-MM-DD"))
function parseFecha(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

const formatPrice = (value) => `$${value.toFixed(2)}`;

export default function OrderHistory() {
  const { usuario } = useAuth();
  const userId = usuario?.id;

  // Más reciente primero
  const pedidosOrdenados = useMemo(() => {
    const pedidos = initialOrders[userId] ?? [];
    return [...pedidos]
      .sort((a, b) => parseFecha(b.date) - parseFecha(a.date));
  }, [userId]);

  if (!usuario) return <Navigate to="/login" replace />;

  return (
    <main className="app-main order-history">
      <header className="order-history__header">
        <h1>Historial de pedidos</h1>
        <p className="muted">Todos tus pedidos, del más reciente al más antiguo.</p>
      </header>

      {pedidosOrdenados.length === 0 ? (
        <section className="order-history__empty tile tile-pad tile-center">
          <span className="icon-circle">
            <PackageOpen size={28} aria-hidden="true" />
          </span>
          <p>Todavía no tienes pedidos</p>
          <Link to="/home" className="btn btn-primary">Ir a la tienda</Link>
        </section>
      ) : (
        <ol className="order-list">
          {pedidosOrdenados.map((pedido) => {
            const { className, Icon } = ESTADOS[pedido.status] ?? ESTADO_POR_DEFECTO;
            const numLibros = pedido.items.reduce((acc, item) => acc + item.qty, 0);
            const fecha = parseFecha(pedido.date);

            return (
              <li key={pedido.id} className="order-card">
                <div className="order-card__top">
                  <div>
                    <p className="order-card__id">{pedido.id}</p>
                    <time className="order-card__date muted" dateTime={pedido.date}>
                      {formatoFecha.format(fecha)}
                    </time>
                  </div>
                  <span className={`order-status ${className}`}>
                    <Icon size={16} aria-hidden="true" />
                    {pedido.status}
                  </span>
                </div>

                <ul className="order-card__items">
                  {pedido.items.map((item) => (
                    <li key={item.id}>
                      <span>{item.title}</span>
                      {item.qty > 1 && <span className="muted"> × {item.qty}</span>}
                    </li>
                  ))}
                </ul>

                <div className="order-card__bottom">
                  <span className="muted">
                    {numLibros} {numLibros === 1 ? "libro" : "libros"}
                  </span>
                  <strong className="order-card__total">{formatPrice(pedido.total)}</strong>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </main>
  );
}
