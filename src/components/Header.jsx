import { useEffect, useState, useContext } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { LogOut, ShoppingCart } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";
import { CartContext } from "../context/cartContextObject.js";
import logo from "../assets/images/logo-relatos-de-papel.png";


// private: solo se muestra si el usuario inició sesión
// guestOnly:solo se muestra si NO hay sesión
const NAV_LINKS = [
    { to: "/home", label: "Tienda" },
    { to: "/profile", label: "Mi perfil", private: true },
    { to: "/login", label: "Login", guestOnly: true },
];


export default function Header() {
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();

    const navigate = useNavigate();
    const { usuario, logout } = useAuth();
    const { count } = useContext(CartContext);
    const isLoggedIn = Boolean(usuario);

    function handleLogout() {
        logout();
        setOpen(false);
        navigate("/home", { replace: true });
    }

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
                {isLoggedIn && (
                    <button type="button" className="nav-logout" onClick={handleLogout}>
                        <LogOut size={18} aria-hidden="true" />
                        Cerrar sesión
                    </button>
                )}
                <NavLink to="/checkout" className="nav-cart" aria-label="Carrito" title="Carrito" end>
                    <ShoppingCart size={24} aria-hidden="true" />
                    <span className="badge">{count}</span>
                </NavLink>
            </nav>
        </header>
    );
}
