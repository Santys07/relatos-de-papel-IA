import { useBookSearch } from "../hooks/useBookSearch.js";
import { useState } from "react";
import { Search } from "lucide-react";
import BookCard from "../components/BookCard.jsx";
import Cart from "../components/Cart.jsx";

export default function Home() {
  const [query, setQuery] = useState("");
  const { results, loading } = useBookSearch(query);

  return (
    <div className="app-main with-cart">
      <section>
        <h1>Catálogo</h1>
        <div className="search">

          <Search size={20} strokeWidth={2.25} className="search-icon" aria-hidden="true" />

          <input type="search" aria-label="Buscar libros por título" placeholder="Busca por título..."
            value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        {loading && <p>Cargando...</p>}
        <div className="grid">
          {results.map((b) => (
            <BookCard key={b.id} book={b} />
          ))}
        </div>
      </section>
      <Cart />
    </div>

  );
}
