import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Footer from './Footer';

export default function Productdetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bagAddedToast, setBagAddedToast] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);
    setProduct(null);

    // Validate ID
    if (!id || isNaN(Number(id))) {
      setError('Invalid product identification. Please select a valid artifact.');
      setLoading(false);
      return;
    }

    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) {
          if (res.status === 404) {
            throw new Error(`Product #${id} was not found in our archive.`);
          }
          throw new Error(`Failed to load product (Status: ${res.status})`);
        }
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setProduct(data);
          setSelectedImage(data.thumbnail || (data.images && data.images[0]) || '');
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Unable to retrieve artifact details.');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleAddToBag = () => {
    setBagAddedToast(true);
    setTimeout(() => {
      setBagAddedToast(false);
    }, 4000);
  };

  return (
    <div className="product-details-page-root">
      <div className="product-details-container">
        {/* Breadcrumb Navigation: Home > Products > Product Name */}
        <nav aria-label="Breadcrumb" className="breadcrumbs-strip">
          <Link to="/">Home</Link>
          <i className="bi bi-chevron-right text-muted" style={{ fontSize: '0.75rem' }} />
          <Link to="/products">Products</Link>
          <i className="bi bi-chevron-right text-muted" style={{ fontSize: '0.75rem' }} />
          <span className="current">
            {loading ? 'Cataloging Artifact...' : product ? product.title : 'Not Found'}
          </span>
        </nav>

        {/* Back to Collection Button */}
        <div className="mb-4">
          <button
            type="button"
            className="btn-folio-secondary"
            onClick={() => navigate('/products')}
            style={{ padding: '0.55rem 1.25rem', fontSize: '0.88rem' }}
          >
            <i className="bi bi-arrow-left" />
            <span>Back to Collection</span>
          </button>
        </div>

        {/* Toast Notification */}
        {bagAddedToast && (
          <div
            className="alert alert-success d-flex align-items-center justify-content-between shadow-sm mb-4"
            style={{
              backgroundColor: '#EBF7EE',
              borderColor: '#6AC482',
              color: '#1C5237',
              borderRadius: 'var(--radius-md)',
            }}
            role="alert"
          >
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-check-circle-fill fs-5" />
              <span>
                <strong>&ldquo;{product.title}&rdquo;</strong> has been reserved to your boutique bag!
              </span>
            </div>
            <button
              type="button"
              className="btn-close"
              onClick={() => setBagAddedToast(false)}
              aria-label="Close"
            />
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="product-details-grid">
            <div className="gallery-column">
              <div className="skeleton-box" style={{ width: '100%', height: '480px', borderRadius: 'var(--radius-lg)' }} />
              <div className="d-flex gap-2">
                {[1, 2, 3].map(n => (
                  <div key={n} className="skeleton-box" style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-sm)' }} />
                ))}
              </div>
            </div>
            <div className="details-column">
              <div className="skeleton-box skeleton-line" style={{ width: '30%', height: '24px' }} />
              <div className="skeleton-box skeleton-line" style={{ width: '80%', height: '42px', margin: '1rem 0' }} />
              <div className="skeleton-box skeleton-line" style={{ width: '40%', height: '20px' }} />
              <div className="skeleton-box skeleton-line" style={{ width: '50%', height: '60px', margin: '1.5rem 0' }} />
              <div className="skeleton-box skeleton-line" style={{ width: '100%', height: '100px' }} />
            </div>
          </div>
        )}

        {/* Error / Invalid ID State */}
        {!loading && error && (
          <div className="error-state-card my-5">
            <i className="bi bi-shield-exclamation error-icon" />
            <h2 className="error-title">Artifact Unavailable</h2>
            <p className="error-message">{error}</p>
            <div className="d-flex justify-content-center gap-3">
              <button
                type="button"
                className="btn-folio-primary"
                onClick={() => navigate('/products')}
              >
                Browse Available Products
              </button>
              <button
                type="button"
                className="btn-folio-secondary"
                onClick={() => window.location.reload()}
              >
                Retry Request
              </button>
            </div>
          </div>
        )}

        {/* Product Details Content */}
        {!loading && !error && product && (
          <div className="product-details-grid">
            {/* Gallery Column */}
            <div className="gallery-column">
              <div className="main-image-viewport">
                <div className="detail-badge-float">
                  <span className="editorial-badge forest">
                    ID #{product.id}
                  </span>
                </div>
                <img
                  src={selectedImage || product.thumbnail}
                  alt={product.title}
                />
              </div>

              {/* Thumbnails row (if multiple images available) */}
              {product.images && product.images.length > 1 && (
                <div className="thumbnail-row" aria-label="Product thumbnails">
                  {product.images.map((imgUrl, idx) => (
                    <div
                      key={idx}
                      className={`thumb-item ${selectedImage === imgUrl ? 'active' : ''}`}
                      onClick={() => setSelectedImage(imgUrl)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') setSelectedImage(imgUrl);
                      }}
                      title={`View image ${idx + 1}`}
                    >
                      <img src={imgUrl} alt={`${product.title} thumbnail ${idx + 1}`} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Information Column */}
            <div className="details-column">
              {/* Category & Brand */}
              <div className="detail-category-brand-tag">
                <span className="detail-category-badge">
                  {product.category.replace(/-/g, ' ')}
                </span>
                {product.brand && (
                  <span className="detail-brand-name">
                    Brand: <strong>{product.brand}</strong>
                  </span>
                )}
              </div>

              {/* Title with Editorial Typography */}
              <h1 className="detail-product-title">{product.title}</h1>

              {/* Rating and Reviews */}
              <div className="detail-rating-row">
                <div className="stars-group">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <i
                      key={star}
                      className={`bi ${
                        star <= Math.round(product.rating)
                          ? 'bi-star-fill'
                          : 'bi-star'
                      }`}
                    />
                  ))}
                </div>
                <span className="rating-score-text">{product.rating} / 5.0</span>
                <span className="rating-reviews-count">
                  ({product.reviews ? product.reviews.length : 14} verified boutique reviews)
                </span>
              </div>

              {/* Price & Discount Display */}
              <div className="detail-price-box">
                <div className="d-flex align-items-baseline gap-2">
                  <span className="detail-price-current">${product.price}</span>
                  {product.discountPercentage > 0 && (
                    <span className="detail-price-original">
                      ${(product.price * (1 + product.discountPercentage / 100)).toFixed(2)}
                    </span>
                  )}
                </div>
                {product.discountPercentage > 0 && (
                  <span className="detail-discount-pill">
                    Save {Math.round(product.discountPercentage)}% Today
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="detail-description">{product.description}</p>

              {/* Highlights & Availability Grid */}
              <div className="detail-highlights-grid">
                {/* Stock Availability */}
                <div className="highlight-box">
                  <div className="highlight-icon">
                    <i className="bi bi-box-seam" />
                  </div>
                  <div className="highlight-content">
                    <span className="highlight-title">Availability</span>
                    <span className="highlight-val" style={{ color: product.stock > 10 ? '#2F855A' : '#D96C3B' }}>
                      {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
                    </span>
                  </div>
                </div>

                {/* Shipping */}
                <div className="highlight-box">
                  <div className="highlight-icon">
                    <i className="bi bi-truck" />
                  </div>
                  <div className="highlight-content">
                    <span className="highlight-title">Dispatch</span>
                    <span className="highlight-val">
                      {product.shippingInformation || 'Ships within 24-48 hours'}
                    </span>
                  </div>
                </div>

                {/* Return Policy */}
                <div className="highlight-box">
                  <div className="highlight-icon">
                    <i className="bi bi-arrow-repeat" />
                  </div>
                  <div className="highlight-content">
                    <span className="highlight-title">Returns</span>
                    <span className="highlight-val">
                      {product.returnPolicy || '30-Day Complimentary Return'}
                    </span>
                  </div>
                </div>

                {/* Warranty */}
                <div className="highlight-box">
                  <div className="highlight-icon">
                    <i className="bi bi-patch-check" />
                  </div>
                  <div className="highlight-content">
                    <span className="highlight-title">Guarantee</span>
                    <span className="highlight-val">
                      {product.warrantyInformation || 'Authentic Atelier Warranty'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="detail-actions-row">
                <button
                  type="button"
                  className="btn-folio-primary"
                  onClick={handleAddToBag}
                  style={{ flex: 1, minWidth: '200px' }}
                >
                  <i className="bi bi-bag-plus" />
                  <span>Add to Boutique Bag</span>
                </button>

                <button
                  type="button"
                  className="btn-folio-secondary"
                  onClick={() => navigate('/contact')}
                  style={{ flex: 1, minWidth: '180px' }}
                >
                  <i className="bi bi-envelope" />
                  <span>Inquire with Stylist</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
