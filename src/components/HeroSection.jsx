import { ArrowRight, BookOpen } from "lucide-react";

export default function HeroSection({ books, onExplore, onLogin }) {
  return (
    <section className="landing-hero">
      <div>
        <span className="pill">
          <BookOpen size={16} aria-hidden="true" /> Librería en línea
        </span>
        <h1 className="landing-hero__title">
          Historias que se quedan <span>contigo</span>
        </h1>
        <p className="landing-hero__subtitle">
          En Relatos de papel reunimos +1000 títulos de la literatura,
          elegidos para que encuentres tu próxima gran lectura.
        </p>
        <div className="btn-row">
          <button type="button" className="btn btn-primary btn-lg" onClick={onExplore}>
            Explorar libros <ArrowRight size={18} aria-hidden="true" />
          </button>
          <button type="button" className="btn btn-ghost btn-lg" onClick={onLogin}>
            Iniciar sesión
          </button>
        </div>
      </div>

      <div className="landing-hero__stack" aria-hidden="true">
        {books.map((book) => (
          <div key={book.id} className="cover" style={{ "--cover": book.color }}>
            <span className="cover-title">{book.title}</span>
            <span className="cover-author">{book.author}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
