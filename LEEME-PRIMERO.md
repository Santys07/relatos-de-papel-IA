# Proyecto base (solo lo generado con IA)

Esta copia contiene únicamente lo que el enunciado permite hacer con IA, más la configuración de Vite:

- `src/index.css` → estilos (IA)
- `src/data/books.js`, `users.js`, `orders.js` → datos de prueba (IA)
- `package.json`, `vite.config.js`, `index.html`, `vercel.json`, `.gitignore`, `public/` → configuración del proyecto

Lo que debes escribir tú (carpetas vacías con un LEEME.txt):

- `src/main.jsx` y `src/App.jsx` (hay una versión mínima para que arranque)
- `src/context/` → AuthContext.jsx, CartContext.jsx
- `src/hooks/` → useLocalStorage.js, useBookSearch.js
- `src/components/` → Header, Footer, ProtectedRoute, SearchBar, BookCover, BookCard, BookGrid, Spinner, Cart, CartItem, PageWithCart, OrderList
- `src/pages/` → Landing, Login, Home, BookDetail, Checkout, Profile, NotFound

Sigue GUIA-REACT.md paso a paso. El proyecto completo de referencia está en la carpeta `relatos-de-papel`.

Arrancar: `npm.cmd install` y luego `npm.cmd run dev`.
