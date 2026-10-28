import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getCategoryBadgeClass, formatPrice } from '../utils/categoryHelper';

export default function ProductCard({ product, isSelected }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/products/${product.id}`);
  };

  return (
    <div
      className={`card product-card h-100 ${isSelected ? 'selected-card' : ''}`}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
      aria-label={`View details for ${product.title}`}
    >
      {/* Selection Tag */}
      {isSelected && (
        <div className="position-absolute top-0 end-0 m-2 z-1">
          <span className="badge bg-primary shadow-sm rounded-pill px-2 py-1">
            <i className="bi bi-check-circle-fill me-1"></i> Active
          </span>
        </div>
      )}

      {/* Product Image */}
      <div className="product-img-container">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />
      </div>

      {/* Card Body */}
      <div className="card-body d-flex flex-column p-3">
        {/* Category & Rating Row */}
        <div className="d-flex align-items-center justify-content-between mb-2">
          <span className={`badge badge-category ${getCategoryBadgeClass(product.category)}`}>
            {product.category}
          </span>
          <div className="d-flex align-items-center rating-stars" title={`${product.rating?.rate || 0} out of 5 stars`}>
            <i className="bi bi-star-fill text-warning me-1"></i>
            <span className="fw-bold text-dark small">{product.rating?.rate || 0}</span>
            <span className="text-muted ms-1" style={{ fontSize: '0.75rem' }}>
              ({product.rating?.count || 0})
            </span>
          </div>
        </div>

        {/* Title */}
        <h6 className="card-title fw-bold text-dark mb-2 line-clamp-2" title={product.title}>
          {product.title}
        </h6>

        {/* Price & Action Button Footer */}
        <div className="mt-auto pt-2 border-top d-flex align-items-center justify-content-between">
          <div>
            <span className="text-muted small d-block" style={{ fontSize: '0.7rem' }}>Price</span>
            <span className="fw-extrabold text-primary fs-5">
              {formatPrice(product.price)}
            </span>
          </div>

          <button
            type="button"
            className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-outline-primary'} rounded-pill px-3 d-flex align-items-center gap-1`}
            onClick={(e) => {
              e.stopPropagation();
              handleCardClick();
            }}
          >
            <span>{isSelected ? 'Viewing' : 'Details'}</span>
            <i className={`bi ${isSelected ? 'bi-eye-fill' : 'bi-arrow-right-short'}`}></i>
          </button>
        </div>
      </div>
    </div>
  );
}
