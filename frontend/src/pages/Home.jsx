
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <nav className="home-navbar">
        <h2>ReviewHub</h2>

        <div className="home-nav-links">
          <a href="/">Home</a>
          <a href="/public-reviews">Explore Reviews</a>
          <a href="/register">Register</a>
          <a href="/login" className="nav-login">Login</a>
        </div>
      </nav>

      <section className="home-hero">
        <div className="hero-content">
          <h1>Discover. Review. Share.</h1>

          <p>
            Read honest reviews, share your experiences,
            and help others make better decisions.
          </p>

          <div className="hero-buttons">
            <a href="/public-reviews" className="explore-btn">
              Explore Reviews
            </a>

            <a href="/register" className="register-btn">
              Get Started
            </a>
          </div>
        </div>
      </section>

      <section className="home-features">
        <h2>Why Choose ReviewHub?</h2>

        <div className="feature-container">
          <div className="feature-card">
            <h3>⭐ Honest Reviews</h3>
            <p>Read genuine customer experiences.</p>
          </div>

          <div className="feature-card">
            <h3>✍️ Share Your Experience</h3>
            <p>Submit reviews and share your feedback.</p>
          </div>

          <div className="feature-card">
            <h3>🛡️ Trusted Platform</h3>
            <p>Reviews are checked by moderators.</p>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <p>© 2026 ReviewHub. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
