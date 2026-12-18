import { Navigate, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import BookDetail from "./pages/BookDetail.jsx";
import Checkout from "./pages/Checkout.jsx";
import Profile from "./pages/Profile.jsx";
import OrderHistory from "./pages/OrderHistory.jsx";
import Settings from "./pages/Settings.jsx";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  return (
    <Routes>
      {/* Landing: solo presentación, sin cabecera ni menú */}
      <Route path="/" element={<Landing />} />

      <Route element={<Layout />}>
        {/* Públicas */}
        <Route path="/home" element={<Home />} />
        <Route path="/book/:id" element={<BookDetail />} />
        <Route path="/login" element={<Login />} />

        {/* Protegidas: requieren sesión */}
        <Route element={<ProtectedRoute />}>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/historial" element={<OrderHistory />} />
          <Route path="/profile/configuracion" element={<Settings />} />
        </Route>
      </Route>

      {/* Cualquier otra ruta vuelve a la portada */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
