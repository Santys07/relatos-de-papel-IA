import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="header">
            <Link to="/" className="brand">Relatos de papel</Link>
            <Link to="/home" className="brand">Inicio</Link>
            <nav className="nav">
                {
                    <Link to="/home" className="brand">Inicio</Link>
                }
            </nav>
            <nav className="nav">
                {
                    <Link to="/profile" className="brand">Perfil</Link>
                }
            </nav>
        </header>
    );
}