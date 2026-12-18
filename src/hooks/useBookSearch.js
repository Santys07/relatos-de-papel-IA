// src/hooks/useBookSearch.js
// Custom hook: carga el catálogo (simulando una petición al back-end) y lo filtra por título.
import { useState, useEffect } from "react";
import { fetchBooks } from "../data/books.js";

export function useBookSearch(query) {
    const [allBooks, setAllBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    // useEffect: se ejecuta una vez al montar el componente y "pide" los libros.
    useEffect(() => {
        let activo = true;
        fetchBooks().then((data) => {
            // Si el componente ya se desmontó, no actualizamos el estado
            if (!activo) return;
            setAllBooks(data);
            setLoading(false);
        });
        // Limpieza: se ejecuta al desmontar el componente
        return () => {
            activo = false;
        };
    }, []);

    const texto = query.trim().toLowerCase();
    const results = allBooks.filter((b) => b.title.toLowerCase().includes(texto));
    return { results, loading };
}
