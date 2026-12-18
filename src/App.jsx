import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Home from "./pages/Home.jsx";
import Profile from "./pages/Profile.jsx";
import Login from "./pages/Login.jsx";
import OrderHistory from "./pages/OrderHistory.jsx";
import Settings from "./pages/Settings.jsx";
import BookDetail from "./pages/BookDetail.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="app">
      <Header />
      <div className="app-content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/historial" element={<OrderHistory />} />
          <Route path="/profile/configuracion" element={<Settings />} />
          <Route path="/login" element={<Login />} />
          <Route path="/book/:id" element={<BookDetail />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
