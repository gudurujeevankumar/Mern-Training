import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => {
        setSubscribed(false);
      }, 5000);
    }
  };

  return (
    <footer className="folio-footer">
      <div className="footer-inner">
        <div className="footer-top-grid">
          {/* Brand Bio */}
          <div>
            <div className="d-flex align-items-center gap-2">
              <span className="brand-symbol-wrap" style={{ width: '30px', height: '30px', fontSize: '0.95rem' }}>
                ✦
              </span>
              <span className="brand-title" style={{ fontSize: '1.5rem' }}>FOLIO</span>
            </div>
            <p className="footer-brand-bio">
              An editorial boutique dedicated to artisanal craftsmanship, modern living objects, and considered lifestyle essentials.
            </p>
            <div className="mt-3 d-flex gap-3">
              <span className="editorial-badge" style={{ backgroundColor: 'rgba(240, 217, 140, 0.2)', color: 'var(--highlight-yellow)' }}>
                EST. 2026
              </span>
              <span className="editorial-badge" style={{ backgroundColor: 'rgba(217, 108, 59, 0.2)', color: 'var(--highlight-yellow)' }}>
                PARIS &bull; NEW YORK
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links-list">
              <li><Link to="/">Home Archive</Link></li>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/contact">Editorial Desk &amp; Inquiries</Link></li>
            </ul>
          </div>

          {/* Curations */}
          <div>
            <h4 className="footer-col-title">Collections</h4>
            <ul className="footer-links-list">
              <li><Link to="/products">Beauty &amp; Essence</Link></li>
              <li><Link to="/products">Artisanal Fragrances</Link></li>
              <li><Link to="/products">Interior &amp; Living</Link></li>
              <li><Link to="/products">Curated Accessories</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="footer-col-title">The Gazette</h4>
            <p className="footer-newsletter-text">
              Subscribe to receive weekly dispatches on new artifact arrivals and design stories.
            </p>
            {subscribed ? (
              <div className="p-2 px-3 rounded" style={{ backgroundColor: 'rgba(240, 217, 140, 0.2)', color: 'var(--highlight-yellow)', fontSize: '0.85rem' }}>
                ✦ Thank you for joining our weekly gazette list!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="footer-newsletter-form">
                <input
                  type="email"
                  className="footer-newsletter-input"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn-folio-primary" style={{ padding: '0.65rem 1.25rem', fontSize: '0.85rem' }}>
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div>
            &copy; {new Date().getFullYear()} FOLIO Boutique. All rights reserved. Designed for editorial excellence.
          </div>
          <div className="d-flex gap-4">
            <span>DummyJSON Live Data</span>
            <span>Client Side Routing</span>
            <span>React Router v7</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
