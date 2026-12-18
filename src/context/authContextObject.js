// src/context/authContextObject.js
// El objeto de contexto vive aparte para que AuthContext.jsx solo exporte componentes
// (requisito de Fast Refresh de Vite: si no, al recargar en caliente se duplica el contexto).
import { createContext } from "react";

export const AuthContext = createContext(null);
