# Relatos de papel · Guía para entender y reescribir el proyecto

Dec 17, 2026 · @Santy

El enunciado permite la IA para dos cosas: **el CSS** y **los datos de prueba**. La lógica en React (componentes, hooks, rutas y contextos) es lo que se evalúa como trabajo tuyo, así que conviene que la escribas tú siguiendo el plan de abajo, sin copiar y pegar, para entender cada línea y poder explicarla en el video.

## Qué se queda y qué escribes tú

| Archivo | ¿Puede quedar hecho por IA? | Qué hacer |
| --- | --- | --- |
| `src/index.css` | Sí (estilos) | Déjalo. En el video muestra el prompt y explica 2 o 3 estilos destacados. |
| `src/data/books.js` | Sí (datos de prueba) | Déjalo. Puedes cambiar o añadir libros. |
| `src/data/users.js`, `src/data/orders.js` | Sí (datos de prueba) | Déjalos. Cambia tus datos de usuario si quieres. |
| `package.json`, `vite.config.js`, `index.html`, `vercel.json`, `.gitignore`, `public/favicon.svg` | Configuración, no se evalúa | Déjalos. Lo normal es que salgan al crear el proyecto con Vite. |
| `src/main.jsx`, `src/App.jsx` | No | Escríbelos tú (pasos 1 y 7). |
| `src/context/*.jsx` | No | Escríbelos tú (paso 4). |
| `src/hooks/*.js` | No | Escríbelos tú (paso 3). Valen el 10 % de la nota. |
| `src/components/*.jsx` y `src/pages/*.jsx` | No | Escríbelos tú (pasos 2, 5 y 6). |

En el video debes ser transparente: di que usaste IA para el CSS y los datos, muestra los prompts y da las cifras que pide el enunciado. Si también usaste la IA para aprender o para corregir errores en el resto, dilo con honestidad.

## Cómo funciona React en 5 ideas

**1. Un componente es una función que devuelve lo que se ve.** Se escribe en JSX, que parece HTML pero vive dentro de JavaScript. Su nombre empieza con mayúscula y se usa como una etiqueta: `<Footer />`.

```jsx
export default function Footer() {
  return <footer className="footer"><p>© 2026 Relatos de papel</p></footer>;
}
```

En JSX se escribe `className` en lugar de `class`, y las llaves `{ }` insertan JavaScript: `{book.title}`, `{precio.toFixed(2)}`.

**2. Las props son los parámetros de un componente.** El padre le pasa datos al hijo como si fueran atributos, y el hijo los recibe desestructurados:

```jsx
<BookCard book={libro} />                         // en el padre
export default function BookCard({ book }) { ... } // en el hijo
```

**3. El estado es la memoria del componente.** `const [query, setQuery] = useState("")` crea una variable que React recuerda. Cuando llamas a `setQuery("sombra")`, React vuelve a ejecutar la función y la pantalla se actualiza sola. Nunca cambies el estado directamente: usa siempre el setter.

**4. Los efectos ejecutan código después de pintar.** `useEffect(() => { ... }, [deps])` sirve para cargar datos, poner temporizadores o cambiar el título de la pestaña. El array decide cuándo se ejecuta: `[]` solo al montar, `[query]` cada vez que cambia `query`.

**5. El contexto comparte datos sin pasarlos de mano en mano.** El carrito y la sesión los necesitan muchos componentes. En lugar de pasarlos por props nivel a nivel, se publican una vez en un Provider y cada componente los lee con `useContext` (aquí, con `useCart()` y `useAuth()`).

**Y el enrutador:** React Router decide qué página mostrar según la URL. `<Route path="/home" element={<Home />} />` significa: si la URL es /home, pinta Home. `useNavigate()` cambia de página desde el código y `useParams()` lee partes de la URL, como el `:id` de `/book/:id`.

**Cómo se conecta todo:** el navegador carga `index.html` → este carga `src/main.jsx` → `main.jsx` monta `<App />` dentro del router y de los Providers → `App` elige la página según la URL → la página usa componentes, hooks y contextos.

## Estructura del proyecto

```
relatos-de-papel/
├─ package.json        Lista de librerías y comandos (dev, build)
├─ index.html          Única página HTML; React se monta en <div id="root">
├─ vite.config.js      Configuración de Vite
├─ vercel.json         Hace que Vercel sirva index.html en cualquier ruta
├─ public/             Archivos estáticos (favicon)
└─ src/
   ├─ main.jsx         Punto de entrada: router + Providers + App
   ├─ App.jsx          Mapa de rutas: qué página va en cada URL
   ├─ index.css        Todos los estilos (IA)
   ├─ data/            Datos de prueba (IA)
   ├─ context/         Estado global: sesión y carrito
   ├─ hooks/           Custom hooks reutilizables
   ├─ components/      Piezas reutilizables de la interfaz
   └─ pages/           Una vista por ruta
```

| Archivo | Qué hace |
| --- | --- |
| `context/AuthContext.jsx` | Guarda el usuario logueado y sus pedidos. Expone `login`, `logout`, `addOrder` y el hook `useAuth()`. |
| `context/CartContext.jsx` | Guarda los libros del carrito. Expone `addToCart`, `removeFromCart`, `changeQty`, `clearCart`, `total`, `count` y `useCart()`. |
| `hooks/useLocalStorage.js` | Como `useState`, pero guarda el valor en el navegador para que sobreviva a un F5. |
| `hooks/useBookSearch.js` | Carga los libros simulando una API y los filtra por título. |
| `components/Header.jsx` | Barra superior: logo, menú, contador del carrito, entrar o salir. |
| `components/Footer.jsx` | Pie de página. |
| `components/ProtectedRoute.jsx` | Si no hay sesión, redirige al login. Protege checkout y perfil. |
| `components/SearchBar.jsx` | Caja de búsqueda. |
| `components/BookCover.jsx` | Portada del libro dibujada con CSS. |
| `components/BookCard.jsx` | Tarjeta de un libro en el catálogo; al hacer clic va al detalle. |
| `components/BookGrid.jsx` | Rejilla de tarjetas o mensaje de “sin resultados”. |
| `components/Spinner.jsx` | Animación de carga. |
| `components/Cart.jsx` | Carrito lateral con total y botón de checkout. |
| `components/CartItem.jsx` | Una fila del carrito con + / − / eliminar. |
| `components/PageWithCart.jsx` | Plantilla de dos columnas: contenido + carrito. |
| `components/OrderList.jsx` | Lista de pedidos del perfil. |
| `pages/Landing.jsx` | Vista de acceso (`/`). |
| `pages/Login.jsx` | Formulario de inicio de sesión (`/login`). |
| `pages/Home.jsx` | Catálogo con buscador y carrito (`/home`). |
| `pages/BookDetail.jsx` | Detalle del libro y “Añadir al carrito” (`/book/:id`). |
| `pages/Checkout.jsx` | Resumen y pago (`/checkout`, protegida). |
| `pages/Profile.jsx` | Datos del usuario y últimos 5 pedidos (`/profile`, protegida). |
| `pages/NotFound.jsx` | Página 404. |

## Dónde están los datos y cómo modificarlos

Los datos viven en dos sitios: los **archivos de prueba** en `src/data/` (lo que la app trae de fábrica) y el **localStorage** del navegador (lo que cambia mientras la usas).

**1. Archivos de prueba (`src/data/`)**

- `books.js`: un array con 32 libros. Cada libro es un objeto:

```js
{ id: "RP-033", title: "Mi libro", author: "Autor", year: 2020, genre: "Novela",
  price: 15.0, pages: 300, rating: 4.5, stock: 10, color: "#336699",
  description: "Resumen corto." },
```

Para añadir uno, copia una línea, pégala antes del `];` final y cambia los valores. El `id` tiene que ser único, y `color` es el color de la portada. Guarda con Ctrl + S y el navegador se actualiza solo.

- `users.js`: los usuarios que pueden iniciar sesión. Cambia el nombre, el correo o la contraseña aquí.
- `orders.js`: los pedidos antiguos de cada usuario. La clave `1:` es el `id` del usuario.

**2. localStorage (en el navegador)**

El carrito, la sesión y los pedidos nuevos se guardan en el navegador con estas claves: `rp-cart`, `rp-user` y `rp-orders`. Para verlos:

1. Con la app abierta, pulsa **F12**.
2. Ve a la pestaña **Application** (en Chrome) o **Almacenamiento** (en Firefox).
3. A la izquierda, abre **Local Storage → http://localhost:5173**.

Si cambias `users.js` u `orders.js` y no ves el cambio, es porque el navegador ya tiene una copia guardada. Borra las claves `rp-` (clic derecho → Delete) y recarga la página.

**3. Extra recomendado para el video:** instala la extensión **React Developer Tools** en Chrome. En F12 aparece la pestaña **Components**, donde ves el árbol de componentes, sus props y su estado en vivo.

## Plan paso a paso para reescribir tus archivos

En total son unas 4 a 5 horas. La idea es que cada archivo de lógica lo escribas tú a mano, entendiéndolo, usando el original solo como referencia. Al final de cada paso, la app tiene que seguir funcionando.

**Preparación (5 min)**

1. Copia la carpeta `relatos-de-papel` y llama a la copia `relatos-de-papel-REFERENCIA`. No la toques: es tu chuleta.
2. Trabaja en `relatos-de-papel` con `npm.cmd run dev` corriendo. Cada vez que guardes, mira el navegador y la terminal por si hay errores.
3. Método para cada archivo: ábrelo en la REFERENCIA, léelo junto con lo que dice esta guía, borra el contenido en tu proyecto y escríbelo tú. Puedes cambiar nombres, textos o el orden, porque así se vuelve tuyo.

### Paso 1 · Punto de entrada (15 min)

**Archivo:** `src/main.jsx`.

- **Qué entender:** `createRoot(...).render(...)` monta React en el `<div id="root">` de `index.html`. Se envuelve `<App />` con `BrowserRouter` (activa las rutas), `AuthProvider` y `CartProvider` (hacen que la sesión y el carrito estén disponibles en toda la app). El orden importa: todo lo que va dentro puede usar lo de fuera.
- **Prueba:** la app carga igual.

### Paso 2 · Componentes simples con props (45 min)

**Archivos:** `Footer`, `Spinner`, `BookCover`, `SearchBar`, `BookCard`, `BookGrid` y `OrderList`, en ese orden.

- **Qué entender:**
  - `BookCover({ book, size })` recibe props. `style={{ "--cover": book.color }}` le pasa el color al CSS.
  - `SearchBar` es un **componente controlado**: no guarda el texto, lo recibe en `value` y avisa los cambios con `onChange`. Quien guarda el estado es Home.
  - `BookGrid` usa `books.map(b => <BookCard key={b.id} book={b} />)`. Así se pinta una lista en React, y `key` tiene que ser único.
  - `{value && <span>...</span>}` es el render condicional: solo pinta si `value` tiene algo.
  - `BookCard` usa `useNavigate()` para ir a `/book/ID` al hacer clic.
- **Ejercicio para hacerlo tuyo:** en `BookCard`, muestra también el año o el género.

### Paso 3 · Custom hooks (40 min, el 10 % de la nota)

**Archivos:** `hooks/useLocalStorage.js` y `hooks/useBookSearch.js`.

- **Qué entender en `useLocalStorage`:**
  - `useState(() => ...)` lee el valor guardado una sola vez, al inicio (inicializador perezoso).
  - El `useEffect` con `[key, value]` guarda en localStorage cada vez que el valor cambia.
  - Devuelve `[value, setValue]`, igual que `useState`.
- **Qué entender en `useBookSearch`:**
  - Primer efecto con `[]`: carga los libros una vez, como si llamara a una API. La función que devuelve es la limpieza, y evita actualizar el estado si el componente ya no existe.
  - Segundo efecto con `[query, allBooks]`: vuelve a filtrar cuando cambia el texto.
  - Devuelve `{ results, loading, total }`.
- **Por qué aportan valor (para el video):** sacan la lógica de las vistas, se reutilizan (`useLocalStorage` lo usan los dos contextos) y en la actividad 2 bastará con cambiar `fetchBooks` por un `fetch` real sin tocar Home.
- **Ejercicio:** haz que la búsqueda también encuentre por autor (cambia el `filter`).

### Paso 4 · Contextos (45 min)

**Archivos:** `context/CartContext.jsx` y `context/AuthContext.jsx`.

- **Qué entender:**
  - El patrón tiene 3 partes: `createContext(null)` → un Provider que guarda el estado y lo publica en `value={{...}}` → un hook `useCart()` que hace `useContext` y lanza un error si se usa fuera del Provider.
  - En el carrito, `setItems(prev => ...)` usa la **forma funcional** y siempre crea arrays nuevos (`[...prev, nuevo]`, `map` y `filter`). Nunca hace `push`, porque React solo se entera del cambio si recibe un array nuevo.
  - `count` y `total` no se guardan en el estado: se **calculan** a partir de `items`.
  - `login` busca el usuario en `users.js`, quita la contraseña y guarda el resto.
- **Ejercicio:** limita la cantidad de un libro en el carrito a su `stock`.

### Paso 5 · Componentes con contexto (40 min)

**Archivos:** `CartItem`, `Cart`, `PageWithCart`, `Header` y `ProtectedRoute`.

- **Qué entender:**
  - `Cart` y `CartItem` leen y modifican el carrito con `useCart()`, sin recibir props del padre. Eso es evitar el prop drilling.
  - `PageWithCart({ children })`: `children` es lo que pongas entre `<PageWithCart>` y `</PageWithCart>`. Así el carrito queda visible en Home y en BookDetail.
  - `NavLink` es como `Link`, pero le pone la clase `active` al enlace de la página actual.
  - `ProtectedRoute`: si no hay sesión, devuelve `<Navigate to="/login" state={{ from: ... }} />`, y así el login sabe a dónde volver.

### Paso 6 · Páginas (75 min)

**Archivos:** `Landing`, `Login`, `Home`, `BookDetail`, `Checkout`, `Profile` y `NotFound`.

- **Qué entender:**
  - `Login`: formulario con 3 estados (email, password, error). `e.preventDefault()` evita que la página se recargue. Si el login sale bien, `navigate(location.state?.from || "/profile")`.
  - `Home`: guarda `query` con useState, se la pasa a `useBookSearch(query)` y a `SearchBar`.
  - `BookDetail`: `const { id } = useParams()` lee el id de la URL. Aquí está el **único** botón “Añadir al carrito”. Un efecto con `setTimeout` y su `clearTimeout` oculta el aviso.
  - `Checkout`: `handlePay` sigue el orden que pide el enunciado: `window.alert` → `clearCart()` → `navigate("/home")`.
  - `Profile`: `orders.slice(0, 5)` toma los 5 últimos pedidos.
  - Todas las páginas usan `useEffect` para cambiar `document.title`.
- **Ejercicio:** cambia los textos de la Landing con tu propio estilo.

### Paso 7 · Rutas (15 min)

**Archivo:** `src/App.jsx`.

- **Qué entender:** `<Routes>` elige la primera `<Route>` cuyo `path` coincida con la URL. `/book/:id` es una ruta dinámica, `*` atrapa cualquier ruta que no exista, y checkout y perfil van envueltos en `<ProtectedRoute>`. Header y Footer están fuera de `<Routes>`, por eso salen en todas las páginas.

### Paso 8 · Prueba final (20 min)

- [ ] Recorre la checklist del Paso 2 de `GUIA.md`.
- [ ] Ejecuta `npm.cmd run build`: tiene que terminar sin errores.
- [ ] Si algo falla, compara tu archivo con la REFERENCIA o pégame el error.

Cuando termines, seguimos con GitHub y Vercel, y luego preparas el video.
