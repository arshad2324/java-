
import PublicReviews from "./pages/PublicReviews";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    setReviews([]);
    setError("");
    window.location.href = "/";
  };

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/moderator/reviews",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          handleLogout();
          throw new Error(data.message || "Please log in again.");
        }
        throw new Error(data.message || "Failed to load reviews");
      }

      setReviews(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && user?.role === "MODERATOR") {
      fetchReviews();
    }
  }, [token, user]);

 const handleLoginSuccess = (newToken, newUser) => {
  setToken(newToken);
  setUser(newUser);
  window.location.href = "/";
};

  const updateReview = async (id, action) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/moderator/reviews/${id}/${action}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      alert(data.message || "Review updated successfully");
      await fetchReviews();
    } catch (err) {
      alert(err.message);
    }
  };

  const pending = reviews.filter(
    (review) => review.status === "PENDING"
  ).length;

  const approved = reviews.filter(
    (review) => review.status === "APPROVED"
  ).length;

  const path = window.location.pathname;

  if (path === "/public-reviews") {
    return <PublicReviews />;
  }

  if (path === "/register") {
    return <Register />;
  }

  if (path === "/login") {
  return <Login onLoginSuccess={handleLoginSuccess} />;
}
  if (!token) {
    return <Home />;
  }

  if (user?.role === "USER") {
  return (
    <UserDashboard
      onLogout={handleLogout}
      user={user}
      setUser={setUser}
    />
  );
}

  if (user?.role !== "MODERATOR") {
    return <Home />;
  }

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
            <h1>{reviews.length}</h1>
          </div>

          <div className="stat-card pending">
            <h3>Pending Reviews</h3>
            <h1>{pending}</h1>
          </div>

          <div className="stat-card approved">
            <h3>Approved Reviews</h3>
            <h1>{approved}</h1>
          </div>
        </section>

        <section className="reviews-section" id="reviews">
          <h2>Review Management</h2>

          {loading && <p>Loading reviews...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}

          {!loading && !error && reviews.length === 0 && (
            <p>No reviews available yet.</p>
          )}

          {!loading && reviews.map((review) => (
            <div
              key={review._id}
              style={{
                background: "#f8fafc",
                padding: "20px",
                marginTop: "15px",
                borderRadius: "10px",
              }}
            >
              <h3>{review.itemName}</h3>
              <p><strong>Rating:</strong> {review.rating}/5</p>
              <p><strong>Comment:</strong> {review.comment}</p>
              <p>
                <strong>Reviewer:</strong>{" "}
                {review.userId?.name || "Unknown"}
              </p>
              <p><strong>Status:</strong> {review.status}</p>

              {review.status === "PENDING" && (
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => updateReview(review._id, "approve")}
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => updateReview(review._id, "reject")}
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
