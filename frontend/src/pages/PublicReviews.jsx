
import { useEffect, useState } from "react";
import "./PublicReviews.css";

function PublicReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
const [ratingFilter, setRatingFilter] = useState("all");
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/reviews/public"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load reviews");
        }

        setReviews(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  // Filter reviews by product name
 const filteredReviews = reviews.filter((review) => {
  const matchesSearch = (review.itemName || "")
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesRating =
    ratingFilter === "all" ||
    String(review.rating) === ratingFilter;

  return matchesSearch && matchesRating;
});

  return (
    <div className="public-reviews">
      <header className="public-header">
        <h1>ReviewHub</h1>
        <p>Real experiences. Honest reviews.</p>
      </header>

      <main className="public-content">
        <h2>Customer Reviews</h2>
        <p>Discover what our customers are saying.</p>

        {/* Search Box */}
        <div className="review-search">
          <input
            type="text"
            placeholder="Search reviews by product name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
<div className="rating-filter">
  <select
    value={ratingFilter}
    onChange={(e) => setRatingFilter(e.target.value)}
  >
    <option value="all">All Ratings</option>
    <option value="5">5 Stars ⭐⭐⭐⭐⭐</option>
    <option value="4">4 Stars ⭐⭐⭐⭐</option>
    <option value="3">3 Stars ⭐⭐⭐</option>
    <option value="2">2 Stars ⭐⭐</option>
    <option value="1">1 Star ⭐</option>
  </select>
</div>
        {loading && <p>Loading reviews...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && reviews.length === 0 && (
          <p>No approved reviews available yet.</p>
        )}

        {!loading && !error && reviews.length > 0 &&
          filteredReviews.length === 0 && (
            <p>No reviews found for "{searchTerm}".</p>
          )}

        <div className="public-review-list">
          {!loading && !error && filteredReviews.map((review) => (
            <div className="public-review-card" key={review._id}>
              <h3>{review.itemName}</h3>

              <p className="public-rating">
                {"⭐".repeat(review.rating)}
              </p>

              <p>{review.comment}</p>

              <p className="reviewer-name">
                Reviewed by: {review.userId?.name || "Customer"}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default PublicReviews;
