
import { useEffect, useState } from "react";

function Dashboard() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [itemName, setItemName] = useState("");
  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");

  // Fetch user's reviews
  const fetchReviews = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/reviews/my-reviews",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        setReviews(data);
      } else {
        console.error(data.message || "Failed to fetch reviews");
      }
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [token]);

  // Submit a new review
  const handleSubmitReview = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!itemName.trim() || !comment.trim()) {
      setMessage("Please fill in all fields.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(
        "http://localhost:5000/api/reviews",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            itemName,
            rating: Number(rating),
            comment
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setReviews((previousReviews) => [
          data.review,
          ...previousReviews
        ]);

        setItemName("");
        setRating("5");
        setComment("");

        setMessage("Review submitted successfully!");
      } else {
        setMessage(data.message || "Failed to submit review.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Backend connection failed!");
    } finally {
      setSubmitting(false);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <h2>Review Management System</h2>
        <button onClick={logout}>Logout</button>
      </header>

      <main className="dashboard-content">

        <h1>Welcome, {user.name || "User"}!</h1>
        <p>Manage your product reviews here.</p>

        {/* Dashboard Statistics */}
        <div className="dashboard-cards">

          <div className="dashboard-card">
            <h2>{reviews.length}</h2>
            <p>Total Reviews</p>
          </div>

          <div className="dashboard-card">
            <h2>
              {reviews.filter(
                (r) => r.status === "APPROVED"
              ).length}
            </h2>
            <p>Approved Reviews</p>
          </div>

          <div className="dashboard-card">
            <h2>
              {reviews.filter(
                (r) => r.status === "PENDING"
              ).length}
            </h2>
            <p>Pending Reviews</p>
          </div>

        </div>

        {/* Submit Review Form */}
        <section className="review-section">

          <h2>Submit a Product Review</h2>

          <form onSubmit={handleSubmitReview}>

            <label>Product Name</label>

            <input
              type="text"
              placeholder="Enter product name"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              required
            />

            <label>Rating</label>

            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              required
            >
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Very Good</option>
              <option value="3">3 - Good</option>
              <option value="2">2 - Fair</option>
              <option value="1">1 - Poor</option>
            </select>

            <label>Your Review</label>

            <textarea
              placeholder="Write your product experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows="5"
              required
            />

            <button type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Review"}
            </button>

            {message && (
              <p>{message}</p>
            )}

          </form>

        </section>

        {/* My Reviews */}
        <section className="review-section">

          <h2>My Reviews</h2>

          {loading ? (
            <p>Loading reviews...</p>
          ) : reviews.length === 0 ? (
            <p>You haven't submitted any reviews yet.</p>
          ) : (
            reviews.map((review) => (

              <div className="review-item" key={review._id}>

                <h3>{review.itemName}</h3>

                <p>Rating: {review.rating}/5</p>

                <p>{review.comment}</p>

                <strong>
                  Status: {review.status}
                </strong>

              </div>

            ))
          )}

        </section>

      </main>
    </div>
  );
}

export default Dashboard;
