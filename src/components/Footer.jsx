import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "../assets/images/logo-relatos-de-papel.png";
import "../styles/footer.css";

const FOOTER_LINKS = [
    { to: "/home", label: "Tienda" },
    { to: "/checkout", label: "Carrito" },
    { to: "/profile", label: "Mi perfil" },
];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-inner">
                <div className="footer-brand">
                    <Link to="/" aria-label="Relatos de papel, ir a la portada">
                        <img src={logo} alt="Relatos de papel" className="footer-logo" />
                    </Link>
                    <p>Tu librería online de clásicos y novedades en español.</p>
                </div>

                <nav className="footer-col" aria-label="Enlaces del pie de página">
                    <h2>Explora</h2>
                    <ul>
                        {FOOTER_LINKS.map(({ to, label }) => (
                            <li key={to}>
                                <Link to={to}>{label}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="footer-col">
                    <h2>Contacto</h2>
                    <ul>
                        <li><Mail size={16} aria-hidden="true" /> hola@relatosdepapel.com</li>
                        <li><Phone size={16} aria-hidden="true" /> +1 111 111 11</li>
                        <li><MapPin size={16} aria-hidden="true" /> Barcelona, España</li>
                    </ul>
                </div>
            </div>

            <p className="footer-bottom">© {year} Relatos de papel. Todos los derechos reservados.</p>
        </footer>
    );
}
