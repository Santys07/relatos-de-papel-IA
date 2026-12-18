import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import logo from "../assets/images/logo-relatos-de-papel.png";

// private: true   → solo se muestra si el usuario inició sesión
// guestOnly: true → solo se muestra si NO hay sesión
const NAV_LINKS = [
    { to: "/home", label: "Tienda" },
    { to: "/profile", label: "Mi perfil", private: true },
    { to: "/login", label: "Login", guestOnly: true },
    { to: "/registro", label: "Registro", guestOnly: true },
];

export default function Header() {
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();

    // TEMPORAL: cambia esto por la sesión real cuando exista (por ejemplo, const { user } = useAuth();)
    const isLoggedIn = false;

    const visibleLinks = NAV_LINKS.filter((link) => {
        if (link.private) return isLoggedIn;
        if (link.guestOnly) return !isLoggedIn;
        return true;
    });

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    return (
        <header className="header">
            <Link to="/" className="brand" aria-label="Relatos de papel, ir a la portada">
                <img src={logo} alt="Relatos de papel" className="brand-logo" />
            </Link>

            <button
                type="button"
                className="nav-toggle"
                aria-expanded={open}
                aria-controls="main-nav"
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
                onClick={() => setOpen((o) => !o)}
            >
                <span aria-hidden="true">{open ? "✕" : "☰"}</span>
            </button>

            <nav id="main-nav" className={`nav${open ? " open" : ""}`} aria-label="Navegación principal">
                {visibleLinks.map(({ to, label }) => (
                    <NavLink key={to} to={to} end>
                        {label}
                    </NavLink>
                ))}
                <NavLink to="/checkout" className="nav-cart" aria-label="Carrito" title="Carrito" end>
                    <ShoppingCart size={24} aria-hidden="true" />
                </NavLink>
            </nav>
        </header>
    );
}
