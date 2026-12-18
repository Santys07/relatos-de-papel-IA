// src/context/AuthContext.jsx
// Autenticación simulada: valida contra los usuarios de prueba de data/users.js.
import { useState } from "react";
import { users } from "../data/users.js";
import { AuthContext } from "./authContextObject.js";

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);

  function login(email, password) {
    const encontrado = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!encontrado) return false;
    // No guardamos la contraseña en la sesión
    const datosPublicos = { ...encontrado };
    delete datosPublicos.password;
    setUsuario(datosPublicos);
    return true;
  }

  function logout() {
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
