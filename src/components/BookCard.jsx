import { useNavigate } from "react-router-dom";

export default function BookCard({ book }) {
  const navigate = useNavigate();
  return (
    <article className="card" onClick={() => navigate(`/book/${book.id}`)}>
      <div className="cover cover-md" style={{ "--cover": book.color }}>
        <span className="cover-title">{book.title}</span>
        <span className="cover-author">{book.author}</span>
      </div>
      <div className="card-body">

        <h3>{book.title}</h3>
        <p className="muted">{book.author}</p>
        <div className="card-foot">
          <span className="price">${book.price.toFixed(2)}</span>
        </div>


      </div>
    </article>
  );
}