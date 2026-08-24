import { useEffect, useState } from "react";
import BookCard from "../components/BookCard";

const DEFAULT_QUERY = "Kenyan literature";

export default function Home() {
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBooks() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(DEFAULT_QUERY)}&limit=12`,
        );
        if (!response.ok) throw new Error("Unable to load books.");

        const data = await response.json();
        setBooks(data.docs || []);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    }

    loadBooks();
  }, []);

  async function handleSearch(event) {
    event.preventDefault();
    const searchTerm = query.trim();
    if (!searchTerm) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(searchTerm)}&limit=12`,
      );
      if (!response.ok) throw new Error("Unable to search for books.");

      const data = await response.json();
      setBooks(data.docs || []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <section className="hero-section">
        <h1>Kenyan Literature Library</h1>
        <p>Explore Kenyan authors and the stories that shaped a nation.</p>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search books or authors"
            aria-label="Search books or authors"
          />
          <button type="submit">Search</button>
        </form>
      </section>

      {loading && <p className="loader">Loading books...</p>}
      {error && <p className="loader">{error}</p>}
      {!loading && !error && (
        <section className="books-grid" aria-label="Book catalog">
          {books.length ? (
            books.map((book) => <BookCard key={book.key} book={book} />)
          ) : (
            <p className="loader">No books found.</p>
          )}
        </section>
      )}
    </main>
  );
}
