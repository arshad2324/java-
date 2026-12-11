
import { useEffect, useState } from "react";
import "./ModeratorDashboard.css";

function ModeratorDashboard() {
  const [reviews, setReviews] = useState([]);
const token = localStorage.getItem("token");
const handleStatusUpdate = async (reviewId, status) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/reviews/${reviewId}/status`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Status update failed");
    }

    setReviews((previousReviews) =>
      previousReviews.map((review) =>
        review._id === reviewId
          ? { ...review, status }
          : review
      )
    );

  } catch (error) {
    alert(error.message);
  }
};
const totalReviews = reviews.length;

const pendingReviews = reviews.filter(
  (review) => review.status === "PENDING"
).length;

const approvedReviews = reviews.filter(
  (review) => review.status === "APPROVED"
).length;
useEffect(() => {
  const fetchReviews = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/reviews/all",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        setReviews(data);
      }
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  fetchReviews();
}, [token]);
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <div className="moderator-container">

      <aside className="sidebar">
        <h2>ReviewHub</h2>

        <nav>
          <a className="active" href="#">
            Dashboard
          </a>
          <a href="#reviews">
            Review Management
          </a>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="main-content">

        <header className="dashboard-header">
          <h1>Moderator Dashboard</h1>
          <p>Welcome, Moderator! Manage your platform reviews.</p>
        </header>

        <section className="stats-container">

          <div className="stat-card">
  <h3>Total Reviews</h3>
  <h1>{totalReviews}</h1>
</div>
          <div className="stat-card pending">
  <h3>Pending Reviews</h3>
  <h1>{pendingReviews}</h1>
</div>

          <div className="stat-card approved">
  <h3>Approved Reviews</h3>
  <h1>{approvedReviews}</h1>
</div>
        </section>

        <section className="reviews-section" id="reviews">
  <h2>Review Management</h2>

  {reviews.length === 0 ? (
    <p>No reviews available yet.</p>
  ) : (
    reviews.map((review) => (
      <div className="review-card" key={review._id}>
        <h3>{review.itemName}</h3>

        <p>Rating: {review.rating} / 5</p>

        <p>{review.comment}</p>

        <p>Status: {review.status}</p>
{review.status === "PENDING" && (
  <div>
    <button
      onClick={() => handleStatusUpdate(review._id, "APPROVED")}
    >
      Approve
    </button>

    <button
      onClick={() => handleStatusUpdate(review._id, "REJECTED")}
    >
      Reject
    </button>
  </div>
)}
        <p>
          Submitted by: {review.userId?.name || "Unknown User"}
        </p>
      </div>
    ))
  )}
</section>

      </main>
    </div>
  );
}

export default ModeratorDashboard;
