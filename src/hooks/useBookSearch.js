import { useState, useEffect } from "react";
import { fetchBooks } from "../data/books.js";

export function useBookSearch(query) {
    const [allBooks, setAllBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBooks().then((data) => {
            setAllBooks(data);
            setLoading(false);
        });
    }, []);

    const results = allBooks.filter((b) =>
        b.title.toLowerCase().includes(query.toLowerCase())
    );
    return { results, loading };
}