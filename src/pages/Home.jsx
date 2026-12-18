import { books } from "../data/books.js";
import { useState } from "react";
import BookCard from "../components/BookCard.jsx";

export default function Home() {
  const [query, setQuery] = useState("");
  const results = books.filter((b) => b.title.toLowerCase().includes(query.toLowerCase()));
  return (
    <div>
      <h1>Catálogo</h1>
      <div className="search">
        <span className="search-icon">🔍</span>
        <input type="search" placeholder="Busca por título..."
          value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="grid">
        {results.map((b) => (
          <BookCard key={b.id} book={b} />
        ))}
      </div>
    </div>

  );
}