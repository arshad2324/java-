import { useEffect, useState } from "react";
import "./UserDashboard.css";
function UserDashboard({ onLogout, user, setUser }) {
  const [itemName, setItemName] = useState("");
  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState(null);
const [editItemName, setEditItemName] = useState("");
const [editRating, setEditRating] = useState("5");
const [editComment, setEditComment] = useState("");
const [editMessage, setEditMessage] = useState("");
const [editError, setEditError] = useState("");
const [editLoading, setEditLoading] = useState(false);
const [profileName, setProfileName] = useState(user?.name || "");
const [profileEmail, setProfileEmail] = useState(user?.email || "");
const [profilePassword, setProfilePassword] = useState("");
const [profileMessage, setProfileMessage] = useState("");
const [profileError, setProfileError] = useState("");
const [profileLoading, setProfileLoading] = useState(false);
  const token = localStorage.getItem("token");

  const fetchMyReviews = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/reviews/my-reviews",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load reviews");
      }

      setReviews(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchMyReviews();
  }, []);
const handleProfileUpdate = async (e) => {
  e.preventDefault();

  setProfileMessage("");
  setProfileError("");

  try {
    setProfileLoading(true);

    const response = await fetch(
      "http://localhost:5000/api/auth/profile",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: profileName,
          email: profileEmail,
          ...(profilePassword && { password: profilePassword }),
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Profile update failed");
    }

    const updatedUser = data.user;

    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);

    setProfileName(updatedUser.name);
    setProfileEmail(updatedUser.email);
    setProfilePassword("");

    setProfileMessage("Profile updated successfully!");
  } catch (err) {
    setProfileError(err.message);
  } finally {
    setProfileLoading(false);
  }
};
const handleEditReview = async (e) => {
  e.preventDefault();

  setEditMessage("");
  setEditError("");

  try {
    setEditLoading(true);

    const response = await fetch(
      `http://localhost:5000/api/reviews/${editingReviewId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          itemName: editItemName,
          rating: Number(editRating),
          comment: editComment,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Review update failed");
    }

    setEditMessage("Review updated successfully! Awaiting moderator approval.");
    setEditingReviewId(null);
    setEditItemName("");
    setEditRating("5");
    setEditComment("");

    await fetchMyReviews();
  } catch (err) {
    setEditError(err.message);
  } finally {
    setEditLoading(false);
  }
};
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/reviews",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            itemName,
            rating: Number(rating),
            comment,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Review submission failed");
      }

      setMessage("Review submitted successfully!");
      setItemName("");
      setRating("5");
      setComment("");

      await fetchMyReviews();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  const handleDeleteReview = async (reviewId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this review?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(
      `http://localhost:5000/api/reviews/${reviewId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Review deletion failed");
    }

    setMessage("Review deleted successfully!");
    setError("");

    await fetchMyReviews();
  } catch (err) {
    setError(err.message);
  }
};
const startEditingReview = (review) => {
  setEditingReviewId(review._id);
  setEditItemName(review.itemName);
  setEditRating(String(review.rating));
  setEditComment(review.comment);
  setEditMessage("");
  setEditError("");
};
  const getStatusClass = (status) => {
    if (status === "APPROVED") return "approved";
    if (status === "REJECTED") return "rejected";
    return "pending";
  };
const totalReviews = reviews.length;

const approvedReviews = reviews.filter(
  (review) => review.status === "APPROVED"
).length;

const pendingReviews = reviews.filter(
  (review) => review.status === "PENDING"
).length;

const rejectedReviews = reviews.filter(
  (review) => review.status === "REJECTED"
).length;
  return (
    <div className="user-dashboard">
      <header className="user-header">
        <div>
          <h1>ReviewHub</h1>
          <p>User Dashboard</p>
        </div>

        <button onClick={onLogout}>Logout</button>
      </header>

      <main className="user-content">
        <section className="review-stats-section">
  <h2>Review Statistics</h2>

  <div className="review-stats-grid">
    <div className="stat-card">
      <h3>Total Reviews</h3>
      <p>{totalReviews}</p>
    </div>

    <div className="stat-card">
      <h3>Approved</h3>
      <p>{approvedReviews}</p>
    </div>

    <div className="stat-card">
      <h3>Pending</h3>
      <p>{pendingReviews}</p>
    </div>

    <div className="stat-card">
      <h3>Rejected</h3>
      <p>{rejectedReviews}</p>
    </div>
  </div>
</section>
        <section className="welcome-section">
  <h2>Welcome to ReviewHub!</h2>
  <p>Share your experience and help others make better decisions.</p>
</section>
<section className="profile-section">
  <h2>My Profile</h2>

  <form onSubmit={handleProfileUpdate}>
    <label>Name</label>
    <input
      type="text"
      value={profileName}
      onChange={(e) => setProfileName(e.target.value)}
      required
    />

    <label>Email</label>
    <input
      type="email"
      value={profileEmail}
      onChange={(e) => setProfileEmail(e.target.value)}
      required
    />

    <label>New Password (Optional)</label>
    <input
      type="password"
      placeholder="Enter new password"
      value={profilePassword}
      onChange={(e) => setProfilePassword(e.target.value)}
    />

    <button type="submit" disabled={profileLoading}>
      {profileLoading ? "Updating..." : "Update Profile"}
    </button>
  </form>

  {profileMessage && (
    <p className="success-message">{profileMessage}</p>
  )}

  {profileError && (
    <p className="error-message">{profileError}</p>
  )}
</section>
        <section className="review-form-section">
          <h2>Write a Review</h2>

          <form onSubmit={handleSubmit}>
            <label>Product or Item Name</label>
            <input
              type="text"
              placeholder="Enter item name"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              required
            />

            <label>Rating</label>
            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            >
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Very Good</option>
              <option value="3">3 - Good</option>
              <option value="2">2 - Fair</option>
              <option value="1">1 - Poor</option>
            </select>

            <label>Your Comment</label>
            <textarea
              placeholder="Write your experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit Review"}
            </button>
          </form>

          {message && <p className="success-message">{message}</p>}
          {error && <p className="error-message">{error}</p>}
        </section>

        <section className="my-reviews-section">
          {editingReviewId && (
  <form onSubmit={handleEditReview} className="edit-review-form">
    <h3>Edit Review</h3>

    <label>Product or Item Name</label>
    <input
      type="text"
      value={editItemName}
      onChange={(e) => setEditItemName(e.target.value)}
      required
    />

    <label>Rating</label>
    <select
      value={editRating}
      onChange={(e) => setEditRating(e.target.value)}
    >
      <option value="5">5 - Excellent</option>
      <option value="4">4 - Very Good</option>
      <option value="3">3 - Good</option>
      <option value="2">2 - Fair</option>
      <option value="1">1 - Poor</option>
    </select>

    <label>Your Comment</label>
    <textarea
      value={editComment}
      onChange={(e) => setEditComment(e.target.value)}
      required
    />

    <button type="submit" disabled={editLoading}>
      {editLoading ? "Updating..." : "Save Changes"}
    </button>

    <button
      type="button"
      onClick={() => setEditingReviewId(null)}
    >
      Cancel
    </button>
  </form>
)}

{editMessage && <p className="success-message">{editMessage}</p>}
{editError && <p className="error-message">{editError}</p>}
          <h2>My Reviews</h2>

          {reviews.length === 0 && (
            <p>You haven't submitted any reviews yet.</p>
          )}

          {reviews.map((review) => (
            <div className="user-review-card" key={review._id}>
              <h3>{review.itemName}</h3>
              <p>Rating: {"⭐".repeat(review.rating)}</p>
              <p>{review.comment}</p>

              <span className={getStatusClass(review.status)}>
                {review.status}
              </span>
              <button
  type="button"
  onClick={() => startEditingReview(review)}
>
  Edit Review
</button>
<button
  type="button"
  onClick={() => handleDeleteReview(review._id)}
>
  Delete Review
</button>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default UserDashboard;
