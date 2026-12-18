// src/components/ProtectedRoute.jsx
// Ruta protegida: si no hay sesión, redirige a /login.
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

export default function ProtectedRoute() {
  const { usuario } = useAuth();

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
