// src/pages/Landing.jsx
// Vista de presentación de la tienda (ruta "/").
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Feather,
  Ghost,
  Heart,
  Landmark,
  Library,
  Lightbulb,
  LogIn,
  RotateCcw,
  Scroll,
  ShieldCheck,
  Sparkles,
  Tag,
  Truck,
} from "lucide-react";
import { books } from "../data/books.js";
import "../styles/landing.css";

const STORE_PATH = "/inicio";
const LOGIN_PATH = "/login";

const FEATURED_COUNT = 4;
const CATEGORY_COUNT = 6;

const ADVANTAGES = [
  { icon: Truck, title: "Envío rápido", text: "Recibe tus libros en pocos días, bien protegidos." },
  { icon: ShieldCheck, title: "Pago seguro", text: "Tus datos están protegidos en cada compra." },
  { icon: Library, title: "Catálogo amplio", text: "Clásicos, novedades y joyas por descubrir." },
  { icon: RotateCcw, title: "Devoluciones fáciles", text: "Si no te convence, lo devuelves sin complicaciones." },
];

// Icono para cada género de books.js; los géneros no listados usan BookOpen.
const GENRE_ICONS = {
  "Realismo mágico": Sparkles,
  Clásico: Landmark,
  Misterio: Ghost,
  Fantástico: Ghost,
  Romance: Heart,
  Cuentos: Feather,
  "Novela corta": Feather,
  Psicológica: Brain,
  Histórica: Scroll,
  Ensayo: Lightbulb,
};

// Géneros con más títulos, de mayor a menor.
function getTopGenres(list, limit) {
  const counts = {};
  list.forEach((book) => {
    counts[book.genre] = (counts[book.genre] || 0) + 1;
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name, count]) => ({ name, count }));
}

// Libros mejor valorados.
function getFeaturedBooks(list, limit) {
  return [...list].sort((a, b) => b.rating - a.rating).slice(0, limit);
}

const formatPrice = (value) => `$${value.toFixed(2)}`;

export default function Landing() {
  const navigate = useNavigate();
  const goToStore = () => navigate(STORE_PATH);
  const goToLogin = () => navigate(LOGIN_PATH);

  const categories = getTopGenres(books, CATEGORY_COUNT);
  const featured = getFeaturedBooks(books, FEATURED_COUNT);


  return (
    <div className="landing">
      {/* 1. Hero */}
      <section className="landing-hero">
        <div>
          <span className="pill">
            <BookOpen size={16} aria-hidden="true" /> Librería en línea
          </span>
          <h1 className="landing-hero__title">
            Historias que se quedan <span>contigo</span>
          </h1>
          <p className="landing-hero__subtitle">
            En Relatos de papel reunimos {books.length} títulos de la literatura en español,
            elegidos para que encuentres tu próxima gran lectura.
          </p>
          <div className="btn-row">
            <button type="button" className="btn btn-primary btn-lg" onClick={goToStore}>
              Explorar libros <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button type="button" className="btn btn-ghost btn-lg" onClick={goToLogin}>
              <LogIn size={18} aria-hidden="true" /> Iniciar sesión
            </button>
          </div>
        </div>

        <div className="landing-hero__stack" aria-hidden="true">
          {featured.slice(0, 3).map((book) => (
            <div key={book.id} className="cover" style={{ "--cover": book.color }}>
              <span className="cover-title">{book.title}</span>
              <span className="cover-author">{book.author}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Ventajas */}
      <section className="section" aria-labelledby="landing-advantages-title">
        <h2 id="landing-advantages-title" className="section-title">
          ¿Por qué comprar con nosotros?
        </h2>
        <div className="tile-grid">
          {ADVANTAGES.map(({ icon: Icon, title, text }) => (
            <article key={title} className="tile tile-pad tile-center">
              <span className="icon-circle">
                <Icon size={26} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Categorías */}
      <section className="section" aria-labelledby="landing-categories-title">
        <h2 id="landing-categories-title" className="section-title">
          Explora por categoría
        </h2>
        <div className="tile-grid tile-grid-sm">
          {categories.map(({ name, count }) => {
            const Icon = GENRE_ICONS[name] || BookOpen;
            return (
              <button key={name} type="button" className="landing-category" onClick={goToStore}>
                <Icon size={28} aria-hidden="true" />
                <span className="landing-category__name">{name}</span>
                <span className="landing-category__count">
                  {count} {count === 1 ? "título" : "títulos"}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Promoción */}
      <section className="landing-promo" aria-labelledby="landing-promo-title">
        <span className="pill pill-gold">
          <Tag size={18} aria-hidden="true" /> Oferta de temporada
        </span>
        <h2 id="landing-promo-title" className="landing-promo__title">
          20 % de descuento en tu primera compra
        </h2>
        <p className="landing-promo__text">
          Regístrate y estrena tu biblioteca con un precio especial. Promoción válida por tiempo limitado.
        </p>
        <button type="button" className="btn btn-light btn-lg" onClick={goToStore}>
          Aprovechar oferta <ArrowRight size={18} aria-hidden="true" />
        </button>
      </section>

      {/* 5. Destacados */}
      <section className="section" aria-labelledby="landing-featured-title">
        <h2 id="landing-featured-title" className="section-title">
          Libros destacados
        </h2>
        <div className="tile-grid tile-grid-fill">
          {featured.map((book) => (
            <article key={book.id} className="tile landing-book">
              <div className="cover cover-md" style={{ "--cover": book.color }}>
                <span className="cover-title">{book.title}</span>
                <span className="cover-author">{book.author}</span>
              </div>
              <div className="landing-book__info">
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <p className="price">{formatPrice(book.price)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Pie con llamada a la acción */}
      <footer className="landing-footer">
        <h2 className="landing-footer__title">Tu próxima historia te está esperando</h2>
        <p>Entra a la tienda y descubre todo el catálogo de Relatos de papel.</p>
        <div className="btn-row">
          <button type="button" className="btn btn-primary btn-lg" onClick={goToStore}>
            Ir a la tienda <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
        <small className="landing-footer__copy">
          © {new Date().getFullYear()} Relatos de papel
        </small>
      </footer>
    </div>
  );
}
