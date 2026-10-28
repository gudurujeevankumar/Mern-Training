import React from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found-page-root">
      <main className="not-found-page">
        <div className="not-found-editorial-box">
          <div className="not-found-numeral">404</div>
          <span className="editorial-badge accent mb-3">ARCHIVE NOTICE</span>
          <h1 className="not-found-title">Page Out of Circulation</h1>
          <p className="not-found-desc">
            The page or product artifact you requested does not exist in our current volume 
            or has been re-indexed. Explore our current collections or return to the main archive.
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <button
              type="button"
              className="btn-folio-primary"
              onClick={() => navigate('/')}
            >
              <i className="bi bi-house-door me-1" />
              <span>Return to Home</span>
            </button>

            <button
              type="button"
              className="btn-folio-secondary"
              onClick={() => navigate('/products')}
            >
              <i className="bi bi-grid me-1" />
              <span>Browse Products</span>
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
