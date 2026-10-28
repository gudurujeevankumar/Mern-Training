import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-top py-4 mt-auto">
      <div className="container-fluid px-lg-4">
        <div className="row align-items-center justify-content-between g-3">
          <div className="col-md-6 text-center text-md-start">
            <span className="brand-gradient fw-bold">StoreHub</span>
            <span className="text-muted small ms-2">
              © 2026 • React + Vite + Bootstrap Product Catalog
            </span>
          </div>

          <div className="col-md-6 text-center text-md-end">
            <div className="d-flex align-items-center justify-content-center justify-content-md-end gap-3 text-muted small">
              <Link to="/products" className="text-decoration-none text-muted">
                Catalog
              </Link>
              <span>•</span>
              <Link to="/about" className="text-decoration-none text-muted">
                About Architecture
              </Link>
              <span>•</span>
              <span className="badge bg-light text-secondary border">
                Powered by FakeStore API
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
