// src/components/FeaturedBooks.jsx
// Sección "Libros destacados": muestra los libros recibidos.
const formatPrice = (value) => `$${value.toFixed(2)}`;

export default function FeaturedBooks({ books }) {
  return (
    <section className="section" aria-labelledby="landing-featured-title">
      <h2 id="landing-featured-title" className="section-title">
        Libros destacados
      </h2>
      <div className="tile-grid tile-grid-fill">
        {books.map((book) => (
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
  );
}
