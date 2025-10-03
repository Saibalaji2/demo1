// src/components/Landing.jsx
import React from 'react';
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing-container">
      <header className="landing-header">
        <h1>Welcome to the Auction App</h1>
        <p>Your favorite place to buy and sell items through auctions!</p>
      </header>

      <section className="intro">
        <h2>Get Started</h2>
        <p>
          Browse exciting items, place your bids, and take part in amazing auctions. It's simple to
          get started – sign up and make your first bid!
        </p>
      </section>

      <div className="actions">
        <button className="btn-signup">Sign Up</button>
        <button className="btn-signin">Sign In</button>
      </div>

      <footer className="footer">
        <p>&copy; 2024 Auction App. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Landing;
