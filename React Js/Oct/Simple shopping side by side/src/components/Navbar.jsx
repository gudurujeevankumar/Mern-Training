import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container-fluid px-lg-4">
        {/* Brand */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/products">
          <div className="brand-icon-wrapper">
            <i className="bi bi-bag-check-fill"></i>
          </div>
          <span className="brand-gradient">StoreHub</span>
          <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill ms-1 px-2 py-1" style={{ fontSize: '0.68rem' }}>
            Vite + React
          </span>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Content */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3 gap-lg-1">
            <li className="nav-item">
              <NavLink
                to="/products"
                className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active' : ''}`}
              >
                <i className="bi bi-grid-fill me-1"></i> Products
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active' : ''}`}
              >
                <i className="bi bi-info-circle-fill me-1"></i> About & Architecture
              </NavLink>
            </li>
          </ul>

          {/* Right Section */}
          <div className="d-flex align-items-center gap-3">
            <div className="d-none d-md-flex align-items-center text-muted small">
              <i className="bi bi-hdd-network text-success me-1"></i>
              <span>FakeStore API Connected</span>
            </div>

            <Link
              to="/products"
              className="btn btn-outline-primary btn-sm rounded-pill px-3 d-inline-flex align-items-center gap-2"
              title="Browse catalog"
            >
              <i className="bi bi-shop"></i>
              <span>Catalog</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
