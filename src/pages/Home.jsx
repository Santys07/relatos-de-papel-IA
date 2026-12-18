import { useBookSearch } from "../hooks/useBookSearch.js";
import { useState } from "react";
import BookCard from "../components/BookCard.jsx";

export default function Home() {
  const [query, setQuery] = useState("");
  const { results, loading } = useBookSearch(query);

  return (
    <div>
      <h1>Catálogo</h1>
      <div className="search">

        <span className="search-icon">🔍</span>

        <input type="search" placeholder="Busca por título..."
          value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      {loading && <p>Cargando...</p>}
      <div className="grid">
        {results.map((b) => (
          <BookCard key={b.id} book={b} />
        ))}
      </div>
    </div>

  );
}
