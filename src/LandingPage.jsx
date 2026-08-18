import React from 'react';

export default function LandingPage({ onGoToLogin }) {
  return (
    <div className="app-shell">
      <header className="hero">
        <nav className="topbar">
          <div className="brand">BookVerse</div>
          <button className="ghost-btn" onClick={onGoToLogin}>
            Go to Login
          </button>
        </nav>

        <div className="hero-content">
          <div className="hero-copy">
            <span className="badge">New arrivals every week</span>
            <h1>Discover your next favorite book.</h1>
            <p>
              Explore bestsellers, timeless classics, and fresh new releases from
              every genre — delivered fast and beautifully packaged.
            </p>
            <div className="hero-actions">
              <button className="primary-btn">Shop Books</button>
              <button className="secondary-btn" onClick={onGoToLogin}>
                Login
              </button>
            </div>
          </div>

          <div className="hero-card">
            <h2>Featured Picks</h2>
            <div className="book-list">
              <div className="book-item">
                <div className="book-cover cover-1" />
                <div>
                  <h3>The Midnight Library</h3>
                  <p>Matt Haig</p>
                </div>
              </div>

              <div className="book-item">
                <div className="book-cover cover-2" />
                <div>
                  <h3>Atomic Habits</h3>
                  <p>James Clear</p>
                </div>
              </div>

              <div className="book-item">
                <div className="book-cover cover-3" />
                <div>
                  <h3>Project Hail Mary</h3>
                  <p>Andy Weir</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="content">
        <section className="features">
          <div className="section-heading">
            <h2>Why readers love BookVerse</h2>
            <p>Simple shopping, curated collections, and exclusive deals.</p>
          </div>

          <div className="feature-grid">
            <div className="feature-card">
              <h3>Curated Collections</h3>
              <p>Handpicked selections for every mood, genre, and age group.</p>
            </div>
            <div className="feature-card">
              <h3>Fast Delivery</h3>
              <p>Get your books delivered quickly and safely to your doorstep.</p>
            </div>
            <div className="feature-card">
              <h3>Member Rewards</h3>
              <p>Earn points and unlock special discounts on every purchase.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}