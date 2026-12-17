// Pedidos anteriores de prueba por usuario (los nuevos se añaden al hacer checkout)
export const initialOrders = {
  1: [
    { id: "PED-1042", date: "2026-11-28", items: [{ id: "RP-003", title: "La sombra del viento", qty: 1, price: 18.0 }], total: 18.0, status: "Entregado" },
    { id: "PED-1031", date: "2026-11-02", items: [{ id: "RP-001", title: "Cien años de soledad", qty: 1, price: 19.9 }, { id: "RP-018", title: "La tregua", qty: 2, price: 13.5 }], total: 46.9, status: "Entregado" },
    { id: "PED-1017", date: "2026-09-19", items: [{ id: "RP-010", title: "Huasipungo", qty: 1, price: 11.5 }], total: 11.5, status: "Entregado" },
    { id: "PED-1009", date: "2026-07-05", items: [{ id: "RP-030", title: "El infinito en un junco", qty: 1, price: 23.9 }], total: 23.9, status: "Entregado" },
    { id: "PED-1002", date: "2026-05-21", items: [{ id: "RP-007", title: "Ficciones", qty: 1, price: 14.5 }], total: 14.5, status: "Entregado" },
    { id: "PED-0995", date: "2026-03-14", items: [{ id: "RP-005", title: "Pedro Páramo", qty: 1, price: 12.9 }], total: 12.9, status: "Entregado" },
  ],
  2: [
    { id: "PED-1040", date: "2026-11-25", items: [{ id: "RP-020", title: "Patria", qty: 1, price: 21.9 }], total: 21.9, status: "En camino" },
  ],
};
