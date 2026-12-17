import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// TODO (paso 1 de GUIA-REACT.md): envolver <App /> con BrowserRouter, AuthProvider y CartProvider
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
