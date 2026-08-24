import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  // Cleans the work ID out of the Open Library key string
  const bookId = book.key ? book.key.replace("/works/", "") : "";
  const coverId = book.cover_i;
  const isbn = book.isbn?.[0];
  const fallbackCoverUrl =
    "https://placehold.co/300x420/1e1e1e/e0e0e0?text=No+Cover";
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : isbn
      ? `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg`
      : fallbackCoverUrl;

  return (
    <div className="book-card">
      <img
        src={coverUrl}
        alt={book.title}
        className="book-cover"
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = fallbackCoverUrl;
        }}
      />
      <div className="book-info">
        <h3>{book.title}</h3>
        <p className="book-author">
          By:{" "}
          {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
        </p>
        <p className="book-year">
          First Published: {book.first_publish_year || "N/A"}
        </p>
        <Link to={`/book/${bookId}`} className="view-btn">
          View Archival Details
        </Link>
      </div>
    </div>
  );
}
