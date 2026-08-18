import React from 'react';

export default function LoginPage({ onGoToLanding }) {
  return (
    <div className="app-shell">
      <header className="hero">
        <nav className="topbar">
          <div className="brand">BookVerse</div>
          <button className="ghost-btn" onClick={onGoToLanding}>
            Go to Landing
          </button>
        </nav>
      </header>

      <main className="content">
        <section className="login-panel">
          <div className="login-box">
            <h2>Welcome Back</h2>
            <p>Login to continue shopping for your favorite books.</p>
            <form className="login-form">
              <label>
                Email
                <input type="email" placeholder="you@example.com" />
              </label>
              <label>
                Password
                <input type="password" placeholder="••••••••" />
              </label>
              <button type="button" className="primary-btn full-width">
                Sign In
              </button>
            </form>
            <div className="login-footer">
              <span>New to BookVerse?</span>
              <button className="link-btn" onClick={onGoToLanding}>
                Browse Landing Page
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}