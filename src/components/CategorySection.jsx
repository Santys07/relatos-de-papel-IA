// src/components/CategorySection.jsx
// Sección "Explora por categoría": muestra los géneros con más títulos.
import {
  BookOpen,
  Brain,
  Feather,
  Ghost,
  Heart,
  Landmark,
  Lightbulb,
  Scroll,
  Sparkles,
} from "lucide-react";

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

export default function CategorySection({ books, limit = 6, onSelect }) {
  const categories = getTopGenres(books, limit);

  return (
    <section className="section" aria-labelledby="landing-categories-title">
      <h2 id="landing-categories-title" className="section-title">
        Explora por categoría
      </h2>
      <div className="tile-grid tile-grid-sm">
        {categories.map(({ name, count }) => {
          const Icon = GENRE_ICONS[name] || BookOpen;
          return (
            <button
              key={name}
              type="button"
              className="landing-category"
              onClick={() => onSelect?.(name)}
            >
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
  );
}
