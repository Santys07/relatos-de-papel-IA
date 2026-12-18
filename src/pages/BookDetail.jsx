import { useParams } from "react-router-dom";
import { getBookById } from "../data/books.js";

export default function BookDetail() {
  const { id } = useParams();

  const book = getBookById(id);
 
 
  return (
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
          <button className="btn btn-primary btn-lg">Añadir al carrito</button>
        </div>
      </div>
    </div>
  );
}