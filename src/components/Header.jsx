import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="brand">📖 Relatos de papel</Link>
      <nav className="nav">
        {/* TODO: un <Link> a /home ("Catálogo"), otro a /profile ("Mi perfil"),
            otro a /checkout ("🛒") y otro a /login con className="btn btn-primary" */}
      </nav>
    </header>
  );
}