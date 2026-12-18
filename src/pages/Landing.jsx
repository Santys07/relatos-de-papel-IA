// src/pages/Landing.jsx
// Vista de presentación de la tienda (ruta "/").
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { books } from "../data/books.js";
import HeroSection from "../components/HeroSection.jsx";
import AdvantagesSection from "../components/AdvantagesSection.jsx";
import CategorySection from "../components/CategorySection.jsx";
import PromoSection from "../components/PromoSection.jsx";
import FeaturedBooks from "../components/FeaturedBooks.jsx";
import "../styles/landing.css";

const STORE_PATH = "/home";
const LOGIN_PATH = "/login";

const FEATURED_COUNT = 4;
const CATEGORY_COUNT = 6;
const HERO_COVERS = 3;

// Libros mejor valorados.
function getFeaturedBooks(list, limit) {
  return [...list].sort((a, b) => b.rating - a.rating).slice(0, limit);
}

export default function Landing() {
  const navigate = useNavigate();
  const goToStore = () => navigate(STORE_PATH);
  const goToLogin = () => navigate(LOGIN_PATH);

  const featured = getFeaturedBooks(books, FEATURED_COUNT);


  return (
    <div className="landing">
      {/* 1. Hero */}
      <HeroSection books={featured.slice(0, HERO_COVERS)} onExplore={goToStore} onLogin={goToLogin} />

      {/* 2. Ventajas */}
      <AdvantagesSection />

      {/* 3. Categorías */}
      <CategorySection books={books} limit={CATEGORY_COUNT} onSelect={goToStore} />

      {/* 4. Promoción */}
      <PromoSection onAction={goToStore} />

      {/* 5. Destacados */}
      <FeaturedBooks books={featured} />

      {/* 6. Pie con llamada a la acción */}
      <footer className="landing-footer">
        <h2 className="landing-footer__title">Tu próxima historia te está esperando</h2>
        <p>Entra a la tienda y descubre todo el catálogo de Relatos de papel.</p>
        <div className="btn-row">
          <button type="button" className="btn btn-primary btn-lg" onClick={goToStore}>
            Ir a la tienda <ArrowRight size={18} aria-hidden="true" />
          </button>
          <button type="button" className="btn btn-ghost btn-lg" onClick={goToLogin}>
            Iniciar sesión
          </button>
        </div>
        <small className="landing-footer__copy">
          © {new Date().getFullYear()} Relatos de papel
        </small>
      </footer>
    </div>
  );
}
