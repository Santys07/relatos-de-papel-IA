// src/pages/Settings.jsx
// Vista de configuración (ruta "/profile/configuracion"): datos del usuario con sesión iniciada.
import { Navigate } from "react-router-dom";
import { CalendarDays, Mail, MapPin, Phone, User } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";
import { formatoFecha, parseFecha } from "../utils/format.js";
import "../styles/settings.css";

// "Natalia Monsalve" -> "NM"
function iniciales(nombre = "") {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join("");
}

export default function Settings() {
  const { usuario } = useAuth();

  if (!usuario) return <Navigate to="/login" replace />;

  const campos = [
    { label: "Nombre completo", value: usuario.name, Icon: User },
    { label: "Correo electrónico", value: usuario.email, Icon: Mail },
    { label: "Teléfono", value: usuario.phone, Icon: Phone },
    { label: "Dirección", value: usuario.address, Icon: MapPin },
    {
      label: "Miembro desde",
      value: usuario.memberSince && formatoFecha.format(parseFecha(usuario.memberSince)),
      Icon: CalendarDays,
    },
  ];

  return (
    <main className="app-main settings">
      <header className="settings__header">
        <h1>Configuración</h1>
        <p className="muted">Los datos de tu cuenta en Relatos de papel.</p>
      </header>

      <section className="settings-card" aria-labelledby="settings-name">
        <div className="settings-card__profile">
          <span className="settings-avatar" aria-hidden="true">
            {iniciales(usuario.name)}
          </span>
          <div>
            <h2 id="settings-name" className="settings-card__name">{usuario.name}</h2>
            <p className="muted">{usuario.email}</p>
          </div>
        </div>

        <dl className="settings-fields">
          {campos.map(({ label, value, Icon }) => (
            <div key={label} className="settings-field">
              <dt>
                <Icon size={16} aria-hidden="true" />
                {label}
              </dt>
              <dd>{value || <span className="muted">Sin especificar</span>}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
