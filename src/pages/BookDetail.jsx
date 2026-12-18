import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { books, getBookById, getFeaturedBooks } from "../data/books.js";
import { useContext } from "react";
import { CartContext } from "../context/cartContextObject.js";
import Cart from "../components/Cart.jsx";
import FeaturedBooks from "../components/FeaturedBooks.jsx";

const FEATURED_COUNT = 3;

export default function BookDetail() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const book = getBookById(id);
  if (!book) {
    return (
      <main className="app-main notfound">
        <h1>Libro no encontrado</h1>
        <Link to="/home">Volver a la tienda</Link>
      </main>
    );
  }

  const featured = getFeaturedBooks(books, FEATURED_COUNT);


  return (
    <div className="app-main with-cart">
      <section>
        <Link to="/home" className="back">
          <ArrowLeft size={18} aria-hidden="true" /> Volver al catálogo
        </Link>

        <div className="detail">

          <div className="cover cover-lg" style={{ "--cover": book.color }}>
            <span className="cover-title">{book.title}</span>
            <span className="cover-author">{book.author}</span>
          </div>

          <div className="detail-info">
            <h1>{book.title}</h1>
            <p className="author">{book.author} · {book.year}</p>
            <p className="desc">{book.description}</p>

            <div className="buy">
              <span className="price big">${book.price.toFixed(2)}</span>
              <button className="btn btn-primary btn-lg" onClick={() => addToCart(book)}>
                Añadir al carrito
              </button>

            </div>
          </div>
        </div>
        {/* 5. Destacados */}
        <FeaturedBooks books={featured} />
      </section>
      <Cart />
    </div>
  );
}