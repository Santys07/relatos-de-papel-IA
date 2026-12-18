// src/pages/Login.jsx
// Vista de inicio de sesión (ruta "/login"). Autenticación simulada vía AuthContext.
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { users } from "../data/users.js";
import "../styles/login.css";

const RUTA_PERFIL = "/profile";
const RUTA_TIENDA = "/home";
const demo = users[0];

export default function Login() {
  const { usuario, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Si ya hay sesión, no tiene sentido mostrar el formulario
  if (usuario) return <Navigate to={RUTA_PERFIL} replace />;

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim() || !password) {
      setError("Completa el email y la contraseña.");
      return;
    }

    if (login(email, password)) {
      navigate(RUTA_PERFIL, { replace: true });
    } else {
      setError("Email o contraseña incorrectos");
    }
  }

  return (
    <main className="login">
      <section className="login-card" aria-labelledby="login-title">
        <header className="login-header">
          <h1 id="login-title" className="login-title">Bienvenido de nuevo</h1>
          <p className="login-subtitle">
            Entra en Relatos de papel y sigue descubriendo historias que se quedan contigo.
          </p>
        </header>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="login-field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "login-error" : undefined}
            />
          </div>

          <div className="login-field">
            <label htmlFor="login-password">Contraseña</label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              placeholder="••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "login-error" : undefined}
            />
          </div>

          {error && (
            <p id="login-error" className="login-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="login-submit">
            Iniciar sesión
          </button>
        </form>

        <aside className="login-demo" aria-label="Credenciales de prueba">
          <p className="login-demo__title">Credenciales de prueba</p>
          <p>
            Usuario: <code>{demo.email}</code>
            <br />
            Contraseña: <code>{demo.password}</code>
          </p>
        </aside>

        <Link to={RUTA_TIENDA} className="login-back">
          ← Volver a la tienda
        </Link>
      </section>
    </main>
  );
}
