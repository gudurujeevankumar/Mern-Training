import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Footer from './Footer';

export default function Home() {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [heroProducts, setHeroProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetch('https://dummyjson.com/products?limit=12')
      .then(res => {
        if (!res.ok) {
          throw new Error(`Server returned ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        if (isMounted) {
          const prods = data.products || [];
          // Pick two distinctive products for hero composition
          setHeroProducts(prods.slice(0, 3));
          // Featured products showcase
          setFeaturedProducts(prods.slice(0, 8));
          setLoading(false);
        }
      })
      .catch(err => {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const curatedCategories = [
    { name: 'Beauty', icon: 'bi-gem', count: '45+ Artifacts', filter: 'beauty' },
    { name: 'Fragrances', icon: 'bi-droplet-half', count: '28+ Essences', filter: 'fragrances' },
    { name: 'Furniture', icon: 'bi-lamp', count: '32+ Modern Pieces', filter: 'furniture' },
    { name: 'Groceries', icon: 'bi-cup-hot', count: '60+ Pantry Items', filter: 'groceries' },
    { name: 'Home Decoration', icon: 'bi-flower1', count: '50+ Objects', filter: 'home-decoration' },
  ];

  const handleCategoryClick = (categoryFilter) => {
    navigate(`/products?category=${encodeURIComponent(categoryFilter)}`);
  };

  return (
    <div className="home-page-root">
      {/* ================================================================
          HERO SECTION (ASYMMETRICAL TWO-COLUMN EDITORIAL)
          ================================================================ */}
      <section className="hero-section">
        <div className="hero-bg-shape-1" />
        <div className="hero-bg-shape-2" />

        <div className="hero-grid">
          {/* Left Column: Headlines & Actions */}
          <div className="hero-left-editorial">
            <div className="hero-issue-tag">
              <span className="line" />
              <span>EDITION Nº 04 &bull; AUTUMN CURATION</span>
            </div>

            {/* Decorative badge: CURATED FOR YOU */}
            <div className="mb-3">
              <span className="editorial-badge">
                <i className="bi bi-stars" /> CURATED FOR YOU
              </span>
            </div>

            <h1 className="hero-headline">
              Find Your <br />
              Next <span className="italic-word">Favorite.</span>
            </h1>

            <p className="hero-description">
              Step into an unconventional boutique archive. We scour design ateliers, 
              perfumeries, and artisanal makers worldwide to present goods of exceptional character, 
              longevity, and quiet luxury.
            </p>

            {/* Functional Buttons: Explore Collection & Talk to Us */}
            <div className="hero-cta-group">
              <button
                type="button"
                className="btn-folio-primary"
                onClick={() => navigate('/products')}
              >
                <span>Explore Collection</span>
                <i className="bi bi-arrow-right" />
              </button>

              <button
                type="button"
                className="btn-folio-secondary"
                onClick={() => navigate('/contact')}
              >
                <span>Talk to Us</span>
                <i className="bi bi-chat-quote" />
              </button>
            </div>

            {/* Micro Stats */}
            <div className="hero-stat-strip">
              <div className="stat-item">
                <span className="stat-number">190+</span>
                <span className="stat-label">Unique Products</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">4.8★</span>
                <span className="stat-label">Customer Rating</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Verified Authentic</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Composition with Overlapping Cards */}
          <div className="hero-composition-wrap">
            <div className="composition-orbit-ring" />

            {/* Main Overlapping Card */}
            {heroProducts[0] ? (
              <div
                className="hero-main-card"
                onClick={() => navigate(`/products/${heroProducts[0].id}`)}
                style={{ cursor: 'pointer' }}
                title={`View ${heroProducts[0].title}`}
              >
                <div className="hero-floating-badge">
                  <span className="editorial-badge accent">
                    SPOTLIGHT &bull; ${heroProducts[0].price}
                  </span>
                </div>
                <div className="hero-card-img-wrap">
                  <img
                    src={heroProducts[0].thumbnail}
                    alt={heroProducts[0].title}
                    loading="lazy"
                  />
                </div>
                <div className="hero-card-body">
                  <h3 className="hero-card-title">{heroProducts[0].title}</h3>
                  <span className="hero-card-price">${heroProducts[0].price}</span>
                </div>
              </div>
            ) : (
              <div className="hero-main-card skeleton-box" style={{ height: '360px' }} />
            )}

            {/* Secondary Rotated Card */}
            {heroProducts[1] && (
              <div
                className="hero-secondary-card"
                onClick={() => navigate(`/products/${heroProducts[1].id}`)}
                style={{ cursor: 'pointer' }}
                title={`View ${heroProducts[1].title}`}
              >
                <div className="hero-sec-img-wrap">
                  <img
                    src={heroProducts[1].thumbnail}
                    alt={heroProducts[1].title}
                    loading="lazy"
                  />
                </div>
                <div className="hero-sec-meta">
                  <span style={{ maxWidth: '120px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {heroProducts[1].title}
                  </span>
                  <span style={{ color: 'var(--accent-orange)' }}>
                    ${heroProducts[1].price}
                  </span>
                </div>
              </div>
            )}

            {/* Floating Boutique Stamp Seal */}
            <div className="hero-boutique-stamp">
              <span className="stamp-icon">✦</span>
              <div className="stamp-text">
                <span className="stamp-heading">FOLIO ATELIER</span>
                <span className="stamp-sub">Artisanal Choice</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          ANNOUNCEMENT TICKER STRIP
          ================================================================ */}
      <div className="folio-ticker-bar" aria-hidden="true">
        <div className="folio-ticker-track">
          <span className="folio-ticker-item">
            <span className="spark">✦</span> NEW EDITORIAL CURATION EVERY WEDNESDAY
          </span>
          <span className="folio-ticker-item">
            <span className="spark">✦</span> COMPLIMENTARY WORLDWIDE COURIER OVER $150
          </span>
          <span className="folio-ticker-item">
            <span className="spark">✦</span> 100% VERIFIED AUTHENTIC OBJECTS
          </span>
          <span className="folio-ticker-item">
            <span className="spark">✦</span> 30-DAY HASSLE-FREE RETURNS GUARANTEE
          </span>
          <span className="folio-ticker-item">
            <span className="spark">✦</span> DUMMYJSON POWERED LIVE INVENTORY
          </span>
          {/* Duplicate track for seamless infinite marquee */}
          <span className="folio-ticker-item">
            <span className="spark">✦</span> NEW EDITORIAL CURATION EVERY WEDNESDAY
          </span>
          <span className="folio-ticker-item">
            <span className="spark">✦</span> COMPLIMENTARY WORLDWIDE COURIER OVER $150
          </span>
          <span className="folio-ticker-item">
            <span className="spark">✦</span> 100% VERIFIED AUTHENTIC OBJECTS
          </span>
          <span className="folio-ticker-item">
            <span className="spark">✦</span> 30-DAY HASSLE-FREE RETURNS GUARANTEE
          </span>
        </div>
      </div>

      {/* ================================================================
          FEATURED CATEGORIES SECTION
          ================================================================ */}
      <section className="section-wrap">
        <div className="section-header-editorial">
          <div>
            <div className="section-label-tag">EXPLORE BY ARCHIVE</div>
            <h2 className="section-title-large">Curated Departments</h2>
          </div>
          <Link to="/products" className="section-editorial-link">
            <span>Browse Full Catalogue</span>
            <i className="bi bi-arrow-right" />
          </Link>
        </div>

        <div className="categories-grid">
          {curatedCategories.map((cat, idx) => (
            <div
              key={idx}
              className="category-card"
              onClick={() => handleCategoryClick(cat.filter)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleCategoryClick(cat.filter);
              }}
            >
              <div className="cat-icon-circle">
                <i className={`bi ${cat.icon}`} />
              </div>
              <h3 className="cat-name">{cat.name}</h3>
              <span className="cat-curation-text">{cat.count}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================
          FEATURED PRODUCTS SECTION (USING REAL DUMMYJSON API DATA)
          ================================================================ */}
      <section className="section-wrap" style={{ paddingTop: '1rem' }}>
        <div className="section-header-editorial">
          <div>
            <div className="section-label-tag">HANDPICKED ARTIFACTS</div>
            <h2 className="section-title-large">Featured Selections</h2>
          </div>
          <Link to="/products" className="section-editorial-link">
            <span>View All ({featuredProducts.length}+)</span>
            <i className="bi bi-arrow-right" />
          </Link>
        </div>

        {loading ? (
          <div className="products-editorial-grid">
            {[1, 2, 3, 4].map(n => (
              <div key={n} className="skeleton-card">
                <div className="skeleton-box skeleton-img" />
                <div className="skeleton-box skeleton-line" style={{ width: '40%' }} />
                <div className="skeleton-box skeleton-line" style={{ width: '80%' }} />
                <div className="skeleton-box skeleton-line" style={{ width: '30%' }} />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="error-state-card">
            <i className="bi bi-exclamation-triangle error-icon" />
            <h3 className="error-title">Inventory Unavailable</h3>
            <p className="error-message">{error}</p>
            <button
              className="btn-folio-primary"
              onClick={() => window.location.reload()}
            >
              Retry Connection
            </button>
          </div>
        ) : (
          <div className="products-editorial-grid">
            {featuredProducts.map(product => (
              <div
                key={product.id}
                className="product-card"
                onClick={() => navigate(`/products/${product.id}`)}
                style={{ cursor: 'pointer' }}
              >
                {/* Image & tags */}
                <div className="product-card-thumb-wrap">
                  <span className="card-category-tag">{product.category}</span>
                  {product.discountPercentage > 10 && (
                    <span className="card-discount-tag">
                      -{Math.round(product.discountPercentage)}%
                    </span>
                  )}
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    loading="lazy"
                  />
                </div>

                {/* Card Body */}
                <div className="product-card-info">
                  <div className="product-card-meta-top">
                    <span className="product-brand">{product.brand || 'Boutique Collection'}</span>
                    <span className="product-rating-pill">
                      <i className="bi bi-star-fill star-icon" />
                      <span>{product.rating}</span>
                    </span>
                  </div>

                  <h3 className="product-card-title">{product.title}</h3>

                  <div className="product-card-pricing">
                    <span className="price-current">${product.price}</span>
                    {product.discountPercentage > 0 && (
                      <span className="price-original">
                        ${(product.price * (1 + product.discountPercentage / 100)).toFixed(2)}
                      </span>
                    )}
                  </div>

                  {/* View Product Button */}
                  <button
                    type="button"
                    className="btn-view-product"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/products/${product.id}`);
                    }}
                  >
                    <span>View Product</span>
                    <i className="bi bi-arrow-right" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ================================================================
          EDITORIAL MANIFESTO BLOCK
          ================================================================ */}
      <section className="section-wrap" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        <div
          style={{
            borderLeft: '4px solid var(--accent-orange)',
            paddingLeft: '2rem',
            margin: '2rem 0',
          }}
        >
          <span className="editorial-badge forest mb-3">MANIFESTO</span>
          <blockquote
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)',
              lineHeight: 1.35,
              color: 'var(--bg-forest-deep)',
              fontStyle: 'italic',
              margin: '0.75rem 0 1rem',
            }}
          >
            &ldquo;Every object cataloged at FOLIO is evaluated not for mere utility, 
            but for the quiet conversation it strikes between material integrity, timeless silhouette, 
            and everyday delight.&rdquo;
          </blockquote>
          <span style={{ fontSize: '0.85rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-charcoal-light)', fontWeight: 600 }}>
            &mdash; FOLIO Editorial Board, Autumn Issue
          </span>
        </div>
      </section>

      {/* ================================================================
          PROMOTIONAL BANNER LINKING TO PRODUCTS
          ================================================================ */}
      <div className="section-wrap" style={{ paddingTop: '1rem', paddingBottom: '3rem' }}>
        <div className="promo-banner-wrap">
          <div className="promo-banner-decor-circle" />
          <div className="promo-grid">
            <div>
              <div className="promo-tag">LIMITED RELEASE</div>
              <h2 className="promo-heading">The Seasonal Artifacts Edition</h2>
              <p className="promo-subtext">
                Uncover rare fragrances, handcrafted homewares, and exquisite skincare formulations 
                assembled exclusively for the new season.
              </p>
              <button
                type="button"
                className="btn-folio-primary"
                onClick={() => navigate('/products')}
              >
                <span>Shop The Collection</span>
                <i className="bi bi-arrow-up-right" />
              </button>
            </div>

            <div className="promo-right-box">
              <div className="promo-stamp-badge">
                <span className="stamp-value">25%</span>
                <span className="stamp-caption">Autumn Edit Savings</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
