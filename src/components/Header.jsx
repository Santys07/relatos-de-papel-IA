import { useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, History, LogOut, Settings, ShoppingCart } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";
import { CartContext } from "../context/cartContextObject.js";
import logo from "../assets/images/logo-relatos-de-papel.png";

// guestOnly: solo se muestra si NO hay sesión
const NAV_LINKS = [
    { to: "/home", label: "Tienda" },
    { to: "/login", label: "Login", guestOnly: true },
];

// Opciones del desplegable "Mi perfil"
const PROFILE_LINKS = [
    { to: "/profile/configuracion", label: "Configuración", Icon: Settings },
    { to: "/profile/historial", label: "Historial", Icon: History },
];

export default function Header() {
    const [open, setOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef(null);
    const { pathname } = useLocation();

    const navigate = useNavigate();
    const { usuario, logout } = useAuth();
    const { count } = useContext(CartContext);
    const isLoggedIn = Boolean(usuario);

    function handleLogout() {
        logout();
        setOpen(false);
        setProfileOpen(false);
        navigate("/home", { replace: true });
    }

    const visibleLinks = NAV_LINKS.filter((link) => !link.guestOnly || !isLoggedIn);

    // Cierra los menús al cambiar de ruta (ajuste de estado durante el render,
    // patrón recomendado por React en lugar de un useEffect)
    const [lastPath, setLastPath] = useState(pathname);
    if (pathname !== lastPath) {
        setLastPath(pathname);
        setOpen(false);
        setProfileOpen(false);
    }

    // Cierra el desplegable al hacer clic fuera o al pulsar Escape
    useEffect(() => {
        if (!profileOpen) return;

        function handleClickOutside(event) {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setProfileOpen(false);
            }
        }
        function handleEscape(event) {
            if (event.key === "Escape") setProfileOpen(false);
        }

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [profileOpen]);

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
                    <div className="nav-dropdown" ref={profileRef}>
                        <button
                            type="button"
                            className={`nav-dropdown-toggle${pathname.startsWith("/profile") ? " active" : ""}`}
                            aria-expanded={profileOpen}
                            aria-controls="profile-menu"
                            onClick={() => setProfileOpen((o) => !o)}
                        >
                            Mi perfil
                            <ChevronDown size={16} aria-hidden="true" className="nav-dropdown-chevron" />
                        </button>

                        {profileOpen && (
                            <ul id="profile-menu" className="nav-dropdown-menu">
                                {PROFILE_LINKS.map(({ to, label, Icon }) => (
                                    <li key={to}>
                                        <NavLink to={to} end>
                                            <Icon size={16} aria-hidden="true" />
                                            {label}
                                        </NavLink>
                                    </li>
                                ))}
                                <li>
                                    <button type="button" className="nav-logout" onClick={handleLogout}>
                                        <LogOut size={16} aria-hidden="true" />
                                        Cerrar sesión
                                    </button>
                                </li>
                            </ul>
                        )}
                    </div>
                )}

                <NavLink to="/checkout" className="nav-cart" aria-label="Carrito" title="Carrito" end>
                    <ShoppingCart size={24} aria-hidden="true" />
                    <span className="badge">{count}</span>
                </NavLink>
            </nav>
        </header>
    );
}
