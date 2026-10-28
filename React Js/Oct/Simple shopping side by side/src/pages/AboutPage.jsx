import React from 'react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="container py-5" style={{ maxWidth: '960px' }}>
      <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
        <div className="d-flex align-items-center gap-3 mb-4">
          <div className="brand-icon-wrapper" style={{ width: '48px', height: '48px', fontSize: '1.5rem' }}>
            <i className="bi bi-info-circle-fill"></i>
          </div>
          <div>
            <h2 className="fw-extrabold text-dark mb-0">Project Architecture & Routing</h2>
            <p className="text-muted small mb-0">Overview of the React + Vite + Bootstrap Master-Detail Implementation</p>
          </div>
        </div>

        <p className="lead text-secondary mb-4">
          This single-page web application is built strictly using <strong>React</strong> and <strong>Bootstrap 5</strong> with <strong>React Router</strong>, fulfilling the complete specifications of dynamic routing, half-page split master-detail layout, and interactive state clearing.
        </p>

        <div className="row g-4 mb-4">
          <div className="col-md-6">
            <div className="card h-100 bg-light border-0 rounded-4 p-3">
              <div className="d-flex align-items-center gap-2 mb-2 text-primary">
                <i className="bi bi-diagram-3-fill fs-5"></i>
                <h6 className="fw-bold mb-0">Dynamic URL Routing</h6>
              </div>
              <p className="text-muted small mb-0">
                When any product card is clicked on the left panel, the application navigates dynamically to <code>/products/:id</code> (e.g., <code>/products/1</code>, <code>/products/2</code>) using React Router&apos;s <code>useParams()</code> hook.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card h-100 bg-light border-0 rounded-4 p-3">
              <div className="d-flex align-items-center gap-2 mb-2 text-success">
                <i className="bi bi-layout-split fs-5"></i>
                <h6 className="fw-bold mb-0">50/50 Master-Detail Split</h6>
              </div>
              <p className="text-muted small mb-0">
                The left half contains the product cards fetched asynchronously from the FakeStore API, arranged neatly in 3 rows/columns. The right half contains the dedicated product details view.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card h-100 bg-light border-0 rounded-4 p-3">
              <div className="d-flex align-items-center gap-2 mb-2 text-warning">
                <i className="bi bi-arrow-left-circle-fill fs-5"></i>
                <h6 className="fw-bold mb-0">Back Button Reset</h6>
              </div>
              <p className="text-muted small mb-0">
                Inside the product details section, clicking the prominent <strong>Back</strong> button calls <code>navigate(&apos;/products&apos;)</code>, which returns the right section back to its clean placeholder state.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card h-100 bg-light border-0 rounded-4 p-3">
              <div className="d-flex align-items-center gap-2 mb-2 text-info">
                <i className="bi bi-bootstrap-fill fs-5"></i>
                <h6 className="fw-bold mb-0">Pure Bootstrap 5 Styling</h6>
              </div>
              <p className="text-muted small mb-0">
                Utilizes Bootstrap 5 cards, grid system, badges, buttons, responsive breakpoints, and Bootstrap Icons for a modern, fluid user experience.
              </p>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-start pt-3 border-top">
          <Link to="/products" className="btn btn-primary rounded-pill px-4 d-inline-flex align-items-center gap-2">
            <i className="bi bi-arrow-left"></i>
            <span>Return to Products Catalog</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
