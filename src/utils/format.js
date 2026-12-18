// src/utils/format.js
// Utilidades de formato compartidas entre vistas.

export const formatPrice = (value) => `$${value.toFixed(2)}`;

export const formatoFecha = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

// "2026-11-28" -> fecha local (evita el desfase de zona horaria de new Date("YYYY-MM-DD"))
export function parseFecha(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}
