import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container py-5 text-center" style={{ maxWidth: '600px' }}>
      <div className="card border-0 shadow-sm rounded-4 p-5 bg-white">
        <div className="placeholder-icon-circle mx-auto mb-3" style={{ background: '#fee2e2', color: '#ef4444' }}>
          <i className="bi bi-question-lg"></i>
        </div>
        <h1 className="fw-extrabold text-dark display-5 mb-2">404</h1>
        <h4 className="fw-bold text-dark mb-3">Page Not Found</h4>
        <p className="text-muted mb-4">
          The page or product route you are looking for does not exist or may have been moved.
        </p>
        <div>
          <Link to="/products" className="btn btn-primary rounded-pill px-4">
            <i className="bi bi-house-door-fill me-2"></i> Back to Products
          </Link>
        </div>
      </div>
    </div>
  );
}
