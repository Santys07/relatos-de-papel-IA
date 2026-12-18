import { Link } from "react-router-dom";
import { formatPrice } from "../utils/format.js";

export default function BookCard({ book }) {
  return (
    <Link to={`/book/${book.id}`} className="card" aria-label={`${book.title}, de ${book.author}`}>
      <div className="cover cover-md" style={{ "--cover": book.color }}>
        <span className="cover-title">{book.title}</span>
        <span className="cover-author">{book.author}</span>
      </div>
      <div className="card-body">
        <h3>{book.title}</h3>
        <p className="muted">{book.author}</p>
        <div className="card-foot">
          <span className="price">{formatPrice(book.price)}</span>
        </div>
      </div>
    </Link>
  );
}
