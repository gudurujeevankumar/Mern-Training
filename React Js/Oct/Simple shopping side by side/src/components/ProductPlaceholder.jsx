import React from 'react';

export default function ProductPlaceholder() {
  return (
    <div className="placeholder-card shadow-sm h-100">
      <div className="placeholder-icon-circle">
        <i className="bi bi-cursor-fill"></i>
      </div>

      <h4 className="fw-bold text-dark mb-2">No Product Selected</h4>
      <p className="text-muted mb-4 px-md-4" style={{ maxWidth: '440px' }}>
        Click on any product card from the left panel to load its complete specifications, high-resolution preview, ratings, and checkout details right here.
      </p>

      <div className="card bg-light border-0 rounded-4 p-3 w-100" style={{ maxWidth: '380px' }}>
        <div className="d-flex align-items-center gap-3 text-start">
          <div className="bg-white rounded-3 p-2 shadow-sm text-primary">
            <i className="bi bi-lightning-charge-fill fs-5"></i>
          </div>
          <div>
            <h6 className="mb-0 fw-bold small text-dark">Dynamic Routing Active</h6>
            <p className="mb-0 text-muted small" style={{ fontSize: '0.78rem' }}>
              URLs update dynamically to <code>/products/:id</code> on selection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
