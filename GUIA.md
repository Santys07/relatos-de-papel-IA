# Relatos de papel · Guía paso a paso (Actividad 1 DWFS)

## Paso 0 · Requisitos en tu PC
- Node.js LTS, Git y VS Code instalados.
- Comprueba en PowerShell: `node -v` y `npm -v` deben mostrar un número de versión.

## Paso 1 · Arrancar el proyecto en local
1. Abre VS Code → *File → Open Folder* → esta carpeta `relatos-de-papel`.
2. Abre la terminal de VS Code (Ctrl + ñ o *Terminal → New Terminal*).
3. Ejecuta:
   ```
   npm install
   npm run dev
   ```
4. Abre en el navegador la URL que aparece (normalmente http://localhost:5173).

Usuario de prueba: **santy@relatos.com** / **1234** (otro: ana@relatos.com / 1234).

## Paso 2 · Qué revisar (checklist de la rúbrica)
- [ ] `/` Landing: se ve la portada con libros animados.
- [ ] `/home` Catálogo: escribe "sombra" en el buscador → solo queda ese libro (filtra por título).
- [ ] Clic en un libro → `/book/RP-003`: detalle + botón **Añadir al carrito** (el catálogo NO tiene botón de añadir).
- [ ] El carrito aparece a la derecha en `/home` y en `/book/:id`; puedes sumar, restar y eliminar.
- [ ] Sin sesión, ve a `/checkout` → te manda al login. Al entrar, vuelve al checkout.
- [ ] Iniciar sesión desde el botón del header → te lleva a `/profile`.
- [ ] En checkout, **Pagar ahora** → 1) alerta, 2) carrito vacío, 3) vuelves a `/home`.
- [ ] `/profile`: datos del usuario y últimos 5 pedidos (el pedido nuevo aparece el primero).
- [ ] Recarga la página (F5): el carrito y la sesión se mantienen (localStorage).
- [ ] Una URL inventada (`/xyz`) muestra la página 404.

## Paso 3 · Lo que debes saber explicar (para el video)

### Estructura
```
src/
  main.jsx            BrowserRouter + AuthProvider + CartProvider
  App.jsx             Rutas (React Router v6)
  index.css           Estilos (generados con IA)
  data/               Mocks: books.js (32 libros), users.js, orders.js
  context/            AuthContext.jsx (sesión y pedidos), CartContext.jsx (carrito)
  hooks/              useLocalStorage.js, useBookSearch.js (custom hooks)
  components/         Header, Footer, ProtectedRoute, SearchBar, BookCover, BookCard,
                      BookGrid, Spinner, Cart, CartItem, PageWithCart, OrderList
  pages/              Landing, Login, Home, BookDetail, Checkout, Profile, NotFound
```
**19 componentes funcionales** (12 en components + 7 páginas) + App. El mínimo es 10.

### Rutas (React Router v6, `react-router-dom` 6.30)
| Ruta | Vista | Protegida |
| --- | --- | --- |
| `/` | Landing | No |
| `/login` | Login | No |
| `/home` | Página principal | No |
| `/book/:id` | Vista de libro (useParams) | No |
| `/checkout` | Checkout | Sí (ProtectedRoute) |
| `/profile` | Perfil | Sí (ProtectedRoute) |
| `*` | 404 | No |

Hooks del router usados: `useNavigate` (Header, Login, Checkout, BookCard, Cart, Landing), `useParams` (BookDetail), `useLocation` (Login, ProtectedRoute). Componente `<Navigate>` para redirigir.

### Hooks de React y dónde están
| Hook | Dónde | Para qué |
| --- | --- | --- |
| useState | Home (búsqueda), Login (email, password, error), BookDetail (aviso "añadido"), useBookSearch, useLocalStorage | Estado local |
| useEffect | Todas las páginas (título de la pestaña), BookDetail (timer con limpieza), useBookSearch (carga al montar `[]` + filtrado `[query, allBooks]`), useLocalStorage (guardar `[key, value]`) | Efectos tras el render |
| useContext | AuthContext (`useAuth`) y CartContext (`useCart`), usados en Header, Cart, CartItem, BookDetail, Checkout, Profile, Login, ProtectedRoute | Compartir sesión y carrito sin prop drilling |

### Custom hooks (criterio 3)
- **useBookSearch(query)**: simula la petición al back-end (efecto de montaje), gestiona `loading` y filtra por título cuando cambia la búsqueda. Valor: la vista Home queda limpia y la lógica se podrá cambiar por un `fetch` real a Elasticsearch en la actividad 2 sin tocar los componentes.
- **useLocalStorage(key, initial)**: igual que useState pero persistente. Valor: el carrito y la sesión sobreviven a un F5; se reutiliza en los dos contextos.

## Paso 4 · Subir a GitHub y desplegar en Vercel
1. Crea un repositorio vacío en GitHub (p. ej. `relatos-de-papel`).
2. En la terminal, dentro del proyecto:
   ```
   git init
   git add .
   git commit -m "Actividad 1: front-end Relatos de papel"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/relatos-de-papel.git
   git push -u origin main
   ```
3. Entra en https://vercel.com con tu cuenta de GitHub → **Add New → Project** → importa el repositorio.
4. Vercel detecta Vite solo (Build: `npm run build`, Output: `dist`). Pulsa **Deploy**.
5. Copia la URL (`https://relatos-de-papel-xxx.vercel.app`) en un archivo `URL.txt`.
6. Prueba recargar en `/home` o `/profile`: funciona gracias a `vercel.json` (redirige todas las rutas a index.html).

## Paso 5 · Uso de IA (criterio 6) — datos para el video
Herramienta usada: Claude (asistente de IA). Lo que se generó con IA:
- **CSS completo** (`src/index.css`, ~180 líneas): paleta "papel, tinta y granate", portadas de libro hechas solo con CSS, animaciones (flotar, fadeUp, pop), diseño responsive.
- **Datos de prueba** (`src/data/*.js`, ~70 líneas): 32 libros con autor, año, género, precio, páginas, valoración, stock y descripción; usuarios y pedidos.
- Además, la estructura base de componentes, contextos y hooks (~720 líneas).

Prompts de ejemplo que puedes mostrar (y repetir tú en ChatGPT/Copilot para tus capturas):
1. "Genera un archivo books.js con 30 libros de literatura en español con id, title, author, year, genre, price, pages, rating, stock, color y description."
2. "Crea un CSS para una librería online con estilo clásico (papel, tinta y granate), con tarjetas de libro, carrito lateral sticky, formulario de login y diseño responsive."
3. "Haz que las portadas de los libros se dibujen solo con CSS usando una variable de color."

Estimaciones (ajústalas con tu experiencia real): ~85 % respuestas correctas, ~10 % parcialmente correctas (pequeños ajustes de estilos), ~5 % incorrectas; ~970 líneas generadas con IA; tiempo ahorrado estimado 8–10 horas.

## Paso 6 · Guion del video (máx. 20 min, narrado por ti, NO por IA)
1. (1 min) Presentación del equipo y del proyecto Relatos de papel.
2. (4 min) Componentes: recorre las carpetas `components/` y `pages/`; explica `App.jsx` y el enrutador.
3. (4 min) Hooks: useState, useEffect, useContext (tabla de arriba) y los dos custom hooks, por qué aportan valor.
4. (6 min) Vistas en local: `npm run dev` y recorre la checklist del Paso 2, destacando estilos CSS (portadas con CSS, carrito sticky, animaciones, responsive).
5. (2 min) Uso de IA: prompts, resultados y porcentajes.
6. (2 min) Despliegue: la app funcionando en la URL de Vercel.

Graba con Teams, sube el MP4 a tu OneDrive @comunidadunir y comparte el enlace público.

## Paso 7 · Empaquetar la entrega
Comprime con 7-Zip (sin `node_modules` ni `dist`): la carpeta del proyecto, `URL.txt` y la tabla de integrantes (el .docx del enunciado relleno).
