import React from "react";
import "./App.css";

export default function App() {
  return (
    <>
      <nav>
        <h1>Personal AI Finance Advisor</h1>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#">Login</a></li>
          <li><a href="#">Signup</a></li>
        </ul>
      </nav>

      <main>
        <section className="landing-box" id="features">
          <h2>Manage Your Finances Smarter with AI</h2>
          <p>
            Our AI-powered finance advisor helps you track spending, set
            personalized savings goals, and get actionable advice — all tailored
            just for you.
          </p>

          <div className="features">
            <div className="feature-item">
              <div className="feature-icon">💰</div>
              <div className="feature-text">
                Track and analyze your spending habits effortlessly.
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🎯</div>
              <div className="feature-text">
                Set and achieve your personal financial goals.
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🤖</div>
              <div className="feature-text">
                Receive intelligent, AI-driven recommendations.
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🔒</div>
              <div className="feature-text">
                Your data is secure and private.
              </div>
            </div>
          </div>

          <div className="btn-group">
            <a href="#" className="btn">
              Get Started
            </a>
            <a href="#" className="btn secondary">
              Learn More
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
