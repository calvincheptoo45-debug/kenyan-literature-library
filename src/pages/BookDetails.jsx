import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBook() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://openlibrary.org/works/${id}.json`,
        );
        if (!response.ok)
          throw new Error("Unable to load this book's details.");

        setBook(await response.json());
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    }

    loadBook();
  }, [id]);

  const description =
    typeof book?.description === "string"
      ? book.description
      : book?.description?.value ||
        "No description is available for this work.";
  const coverUrl = book?.covers?.[0]
    ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`
    : "https://placehold.co/300x420/1e1e1e/e0e0e0?text=No+Cover";

  return (
    <main className="details-container">
      <Link to="/" className="back-link">
        Back to catalog
      </Link>
      {loading && <p className="loader">Loading book details...</p>}
      {error && <p className="loader">{error}</p>}
      {!loading && !error && book && (
        <section className="details-layout">
          <h1>{book.title}</h1>
          <div className="description-block">
            <h3>About this work</h3>
            <p>{description}</p>
            {book.subjects?.length > 0 && (
              <p>
                <strong>Subjects:</strong>{" "}
                {book.subjects.slice(0, 8).join(", ")}
              </p>
            )}
          </div>
          <div className="cover-wrap">
            <img
              src={coverUrl}
              alt={`Cover of ${book.title}`}
              className="details-large-cover"
            />
          </div>
        </section>
      )}
    </main>
  );
}
