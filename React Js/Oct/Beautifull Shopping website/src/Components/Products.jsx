import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Footer from './Footer';

export default function Products() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Component state
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter & Search states
  const initialCategory = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  // Keep searchParams in sync if changed from URL
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  // Fetch products & categories from DummyJSON
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    // Fetch 100 products for a rich catalogue
    Promise.all([
      fetch('https://dummyjson.com/products?limit=100').then(res => {
        if (!res.ok) throw new Error(`Products request failed: ${res.status}`);
        return res.json();
      }),
      fetch('https://dummyjson.com/products/categories').then(res => {
        if (!res.ok) return [];
        return res.json();
      }).catch(() => [])
    ])
      .then(([productsData, categoriesData]) => {
        if (isMounted) {
          const prods = productsData.products || [];
          setProducts(prods);

          // Standardize categories format (DummyJSON returns array of objects or strings)
          if (Array.isArray(categoriesData) && categoriesData.length > 0) {
            const parsedCategories = categoriesData.map(c => 
              typeof c === 'string' ? { slug: c, name: c } : { slug: c.slug || c.name, name: c.name || c.slug }
            );
            setCategories(parsedCategories);
          } else {
            // Fallback: extract distinct categories from fetched products
            const distinct = Array.from(new Set(prods.map(p => p.category))).filter(Boolean);
            setCategories(distinct.map(c => ({ slug: c, name: c })));
          }

          setLoading(false);
        }
      })
      .catch(err => {
        if (isMounted) {
          setError(err.message || 'Failed to retrieve products from DummyJSON.');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Handle category selection
  const handleSelectCategory = (catSlug) => {
    setSelectedCategory(catSlug);
    if (catSlug === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: catSlug });
    }
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter(item => 
        item.category && item.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Search filter (by title or description or brand)
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(item =>
        item.title.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        (item.brand && item.brand.toLowerCase().includes(q))
      );
    }

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-high') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, selectedCategory, searchQuery, sortBy]);

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('default');
    setSearchParams({});
  };

  return (
    <div className="products-page-root">
      {/* ================================================================
          CATALOGUE HEADER & TOOLBAR
          ================================================================ */}
      <section className="catalogue-header-area">
        <div className="catalogue-header-inner">
          <div className="d-flex align-items-center gap-2 mb-2">
            <span className="editorial-badge forest">COLLECTION ARCHIVE</span>
            <span className="editorial-badge" style={{ backgroundColor: 'transparent', border: '1px solid var(--border-subtle)' }}>
              LIVE DUMMYJSON INVENTORY
            </span>
          </div>

          <h1 className="catalogue-title">The Curated Collection</h1>
          <p className="catalogue-subtitle">
            Explore our curated inventory of refined objects, personal fragrances, cosmetics, and modern home additions.
          </p>

          {/* Search & Sort Controls */}
          <div className="catalogue-toolbar">
            {/* Search Input */}
            <div className="search-input-wrap">
              <i className="bi bi-search" />
              <input
                type="text"
                className="search-input-folio"
                placeholder="Search products by title, scent, or craft..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search products"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchQuery('')}
                  title="Clear search"
                  aria-label="Clear search"
                >
                  <i className="bi bi-x-circle-fill" />
                </button>
              )}
            </div>

            {/* Sort Select */}
            <div className="sort-select-wrap">
              <label htmlFor="sort-select" className="sort-label">
                Sort By:
              </label>
              <select
                id="sort-select"
                className="sort-select-folio"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Featured Editorial</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating-high">Highest Rated (★)</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="category-pills-bar" aria-label="Filter by category">
            <button
              type="button"
              className={`cat-pill-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => handleSelectCategory('all')}
            >
              All Categories
            </button>
            {categories.slice(0, 14).map((cat) => (
              <button
                key={cat.slug}
                type="button"
                className={`cat-pill-btn ${selectedCategory.toLowerCase() === cat.slug.toLowerCase() ? 'active' : ''}`}
                onClick={() => handleSelectCategory(cat.slug)}
              >
                {cat.name.replace(/-/g, ' ')}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          PRODUCTS GRID CONTENT
          ================================================================ */}
      <main className="section-wrap" style={{ paddingTop: '2.5rem' }}>
        {/* Status Bar: Counter & Reset */}
        <div className="results-status-bar">
          <div>
            Showing <strong>{filteredProducts.length}</strong> of {products.length} cataloged products
            {selectedCategory !== 'all' && (
              <span className="ms-2 badge bg-dark text-capitalize">
                Category: {selectedCategory.replace(/-/g, ' ')}
              </span>
            )}
            {searchQuery && (
              <span className="ms-2 badge bg-secondary">
                &ldquo;{searchQuery}&rdquo;
              </span>
            )}
          </div>

          {(selectedCategory !== 'all' || searchQuery !== '' || sortBy !== 'default') && (
            <button
              type="button"
              className="btn-reset-filters"
              onClick={handleResetFilters}
            >
              <i className="bi bi-arrow-counterclockwise me-1" />
              Reset All Filters
            </button>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="products-editorial-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
              <div key={n} className="skeleton-card">
                <div className="skeleton-box skeleton-img" />
                <div className="skeleton-box skeleton-line" style={{ width: '40%' }} />
                <div className="skeleton-box skeleton-line" style={{ width: '85%' }} />
                <div className="skeleton-box skeleton-line" style={{ width: '35%' }} />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="error-state-card">
            <i className="bi bi-exclamation-octagon error-icon" />
            <h2 className="error-title">Could Not Load Catalogue</h2>
            <p className="error-message">{error}</p>
            <button
              type="button"
              className="btn-folio-primary"
              onClick={() => window.location.reload()}
            >
              <i className="bi bi-arrow-clockwise me-1" />
              Retry Connection
            </button>
          </div>
        )}

        {/* Empty Search/Filter State */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="text-center p-5 my-5 bg-white rounded-4 border shadow-sm">
            <i className="bi bi-search text-muted" style={{ fontSize: '3rem' }} />
            <h3 className="serif-font mt-3" style={{ color: 'var(--bg-forest)' }}>
              No Matching Products Found
            </h3>
            <p className="text-muted" style={{ maxWidth: '420px', margin: '0 auto 1.5rem' }}>
              We could not find any artifacts matching your query &ldquo;{searchQuery}&rdquo; within the selected filters.
            </p>
            <button
              type="button"
              className="btn-folio-primary"
              onClick={handleResetFilters}
            >
              Clear Search &amp; Filters
            </button>
          </div>
        )}

        {/* Product Cards Grid */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="products-editorial-grid">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="product-card"
                onClick={() => navigate(`/products/${product.id}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') navigate(`/products/${product.id}`);
                }}
              >
                {/* Product Thumbnail & Badges */}
                <div className="product-card-thumb-wrap">
                  <span className="card-category-tag">
                    {product.category.replace(/-/g, ' ')}
                  </span>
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

                {/* Product Info */}
                <div className="product-card-info">
                  <div className="product-card-meta-top">
                    <span className="product-brand">{product.brand || 'FOLIO Archive'}</span>
                    <span className="product-rating-pill" title={`Rating: ${product.rating} out of 5`}>
                      <i className="bi bi-star-fill star-icon" />
                      <span>{product.rating}</span>
                    </span>
                  </div>

                  <h2 className="product-card-title" title={product.title}>
                    {product.title}
                  </h2>

                  <div className="product-card-pricing">
                    <span className="price-current">${product.price}</span>
                    {product.discountPercentage > 0 && (
                      <span className="price-original">
                        ${(product.price * (1 + product.discountPercentage / 100)).toFixed(2)}
                      </span>
                    )}
                  </div>

                  {/* Functional View Product Button */}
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
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
