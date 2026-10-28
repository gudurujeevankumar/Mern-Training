import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(prev => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="folio-navbar-wrapper">
      <div className="folio-nav-container">
        {/* Brand Name on the Left */}
        <Link to="/" className="folio-brand-link" onClick={closeMobileMenu}>
          <div className="brand-symbol-wrap" title="FOLIO Boutique">
            <span>✦</span>
          </div>
          <div className="brand-text-block">
            <span className="brand-title">FOLIO</span>
            <span className="brand-subtext">Editions & Objects</span>
          </div>
        </Link>

        {/* Desktop Navigation Links on the Right */}
        <nav className="d-none d-md-block" aria-label="Main Navigation">
          <ul className="folio-nav-links">
            <li className="folio-nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `folio-nav-link ${isActive ? 'active' : ''}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>Home</span>
                    {isActive && <span className="active-indicator-dot" />}
                  </>
                )}
              </NavLink>
            </li>
            <li className="folio-nav-item">
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `folio-nav-link ${isActive ? 'active' : ''}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>Products</span>
                    {isActive && <span className="active-indicator-dot" />}
                  </>
                )}
              </NavLink>
            </li>
            <li className="folio-nav-item">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `folio-nav-link ${isActive ? 'active' : ''}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>Contact</span>
                    {isActive && <span className="active-indicator-dot" />}
                  </>
                )}
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Mobile Hamburger Toggle Button */}
        <button
          className="folio-mobile-toggle d-md-none"
          onClick={toggleMobileMenu}
          aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          aria-expanded={mobileMenuOpen}
        >
          <i className={mobileMenuOpen ? 'bi bi-x-lg' : 'bi bi-list'} />
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`folio-mobile-menu d-md-none ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="folio-nav-links">
          <li className="folio-nav-item">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `folio-nav-link ${isActive ? 'active' : ''}`
              }
              onClick={closeMobileMenu}
            >
              {({ isActive }) => (
                <>
                  <span>Home</span>
                  {isActive && <span className="active-indicator-dot" />}
                </>
              )}
            </NavLink>
          </li>
          <li className="folio-nav-item">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `folio-nav-link ${isActive ? 'active' : ''}`
              }
              onClick={closeMobileMenu}
            >
              {({ isActive }) => (
                <>
                  <span>Products</span>
                  {isActive && <span className="active-indicator-dot" />}
                </>
              )}
            </NavLink>
          </li>
          <li className="folio-nav-item">
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `folio-nav-link ${isActive ? 'active' : ''}`
              }
              onClick={closeMobileMenu}
            >
              {({ isActive }) => (
                <>
                  <span>Contact</span>
                  {isActive && <span className="active-indicator-dot" />}
                </>
              )}
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  );
}
