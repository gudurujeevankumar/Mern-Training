import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCategoryBadgeClass, formatPrice } from '../utils/categoryHelper';

export default function ProductDetail({ onAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);
    setQuantity(1);
    setAddedMessage(false);

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch product details (Status: ${res.status})`);
        }
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          if (!data || !data.id) {
            throw new Error('Product not found in database');
          }
          setProduct(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Unable to load product data');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleBack = () => {
    // Navigate to /products which empties the card details section
    navigate('/products');
  };

  const handleAddToCart = () => {
    if (!product) return;
    if (onAddToCart) {
      onAddToCart(product, quantity);
    }
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
    }, 2800);
  };

  if (loading) {
    return (
      <div className="card details-card p-4">
        {/* Back button during loading */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary rounded-pill px-3 d-inline-flex align-items-center gap-2"
            onClick={handleBack}
          >
            <i className="bi bi-arrow-left"></i>
            <span>Back</span>
          </button>
          <span className="badge bg-secondary-subtle text-secondary rounded-pill">
            Loading #{id}...
          </span>
        </div>

        <div className="text-center py-5">
          <div className="spinner-border text-primary mb-3" style={{ width: '3rem', height: '3rem' }} role="status">
            <span className="visually-hidden">Loading product...</span>
          </div>
          <p className="text-muted fw-medium">Fetching details from FakeStore API...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="card details-card p-4 text-center">
        <div className="d-flex justify-content-start mb-3">
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary rounded-pill px-3 d-inline-flex align-items-center gap-2"
            onClick={handleBack}
          >
            <i className="bi bi-arrow-left"></i>
            <span>Back to List</span>
          </button>
        </div>
        <div className="py-4">
          <i className="bi bi-exclamation-triangle-fill text-danger fs-1 mb-3 d-block"></i>
          <h5 className="fw-bold text-dark">Error Loading Product</h5>
          <p className="text-muted small mb-4">{error || 'Product could not be loaded.'}</p>
          <button
            type="button"
            className="btn btn-primary rounded-pill px-4"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card details-card p-4 position-relative">
      {/* Top Header Bar: Back Button & Dynamic URL Badge */}
      <div className="d-flex align-items-center justify-content-between pb-3 mb-3 border-bottom">
        <button
          type="button"
          id="back-button"
          className="btn btn-outline-dark rounded-pill px-3 py-1 d-inline-flex align-items-center gap-2 shadow-sm"
          onClick={handleBack}
          title="Return to products and clear this detail section"
        >
          <i className="bi bi-arrow-left"></i>
          <span className="fw-semibold">Back</span>
        </button>

        <div className="d-flex align-items-center gap-2">
          <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-2 py-1 small">
            <i className="bi bi-link-45deg me-1"></i> /products/{id}
          </span>
          <span className="badge bg-success-subtle text-success rounded-pill px-2 py-1 small">
            In Stock
          </span>
        </div>
      </div>

      {/* Product Image Section */}
      <div className="details-img-wrapper mb-3">
        <img
          src={product.image}
          alt={product.title}
          className="img-fluid"
        />
      </div>

      {/* Category & Rating */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
        <span className={`badge badge-category ${getCategoryBadgeClass(product.category)}`}>
          {product.category}
        </span>

        <div className="d-flex align-items-center rating-stars bg-light px-2 py-1 rounded-pill">
          <i className="bi bi-star-fill text-warning me-1"></i>
          <span className="fw-bold text-dark me-1">{product.rating?.rate || 0}</span>
          <span className="text-muted small">({product.rating?.count || 0} customer reviews)</span>
        </div>
      </div>

      {/* Product Title */}
      <h4 className="fw-bold text-dark mb-2" style={{ lineHeight: 1.3 }}>
        {product.title}
      </h4>

      {/* Price Block */}
      <div className="d-flex align-items-baseline gap-2 mb-3">
        <span className="fs-2 fw-extrabold text-primary">
          {formatPrice(product.price)}
        </span>
        <span className="text-muted text-decoration-line-through small">
          {formatPrice(product.price * 1.25)}
        </span>
        <span className="badge bg-danger-subtle text-danger rounded-pill small ms-1">
          20% OFF
        </span>
      </div>

      {/* Description */}
      <div className="mb-4">
        <h6 className="fw-bold text-dark mb-1 small text-uppercase text-secondary">
          Description
        </h6>
        <p className="text-muted mb-0" style={{ fontSize: '0.92rem', lineHeight: '1.6' }}>
          {product.description}
        </p>
      </div>

      {/* Value Badges */}
      <div className="row g-2 mb-4">
        <div className="col-4">
          <div className="border rounded-3 p-2 text-center bg-light">
            <i className="bi bi-truck text-primary d-block mb-1"></i>
            <span style={{ fontSize: '0.72rem' }} className="fw-semibold text-secondary d-block">Free Delivery</span>
          </div>
        </div>
        <div className="col-4">
          <div className="border rounded-3 p-2 text-center bg-light">
            <i className="bi bi-arrow-repeat text-success d-block mb-1"></i>
            <span style={{ fontSize: '0.72rem' }} className="fw-semibold text-secondary d-block">30d Return</span>
          </div>
        </div>
        <div className="col-4">
          <div className="border rounded-3 p-2 text-center bg-light">
            <i className="bi bi-shield-check text-info d-block mb-1"></i>
            <span style={{ fontSize: '0.72rem' }} className="fw-semibold text-secondary d-block">100% Genuine</span>
          </div>
        </div>
      </div>

      {/* Quantity & Actions */}
      <div className="d-flex flex-column gap-3 pt-2 border-top">
        <div className="d-flex align-items-center justify-content-between">
          <span className="fw-semibold small text-secondary">Quantity</span>
          <div className="input-group" style={{ width: '130px' }}>
            <button
              className="btn btn-outline-secondary btn-sm"
              type="button"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              disabled={quantity <= 1}
            >
              <i className="bi bi-dash"></i>
            </button>
            <input
              type="text"
              className="form-control form-control-sm text-center fw-bold bg-white"
              value={quantity}
              readOnly
            />
            <button
              className="btn btn-outline-secondary btn-sm"
              type="button"
              onClick={() => setQuantity((prev) => prev + 1)}
            >
              <i className="bi bi-plus"></i>
            </button>
          </div>
        </div>

        <div className="d-grid gap-2">
          <button
            type="button"
            className="btn btn-primary rounded-pill py-2 d-flex align-items-center justify-content-center gap-2 shadow-sm"
            onClick={handleAddToCart}
          >
            <i className="bi bi-cart-plus-fill"></i>
            <span className="fw-semibold">Add to Cart • {formatPrice(product.price * quantity)}</span>
          </button>
        </div>

        {addedMessage && (
          <div className="alert alert-success d-flex align-items-center py-2 px-3 rounded-pill mt-1 mb-0 shadow-sm" role="alert">
            <i className="bi bi-check-circle-fill me-2 fs-6"></i>
            <span className="small fw-semibold">
              Added {quantity} × &quot;{product.title.slice(0, 24)}...&quot; to cart!
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
