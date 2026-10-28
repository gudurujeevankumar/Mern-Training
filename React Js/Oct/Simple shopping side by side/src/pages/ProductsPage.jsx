import React, { useState, useEffect } from 'react';
import { Outlet, useParams, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const { id: activeId } = useParams();
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters & Controls
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [gridColumns, setGridColumns] = useState(3); // 2 or 3 per row on left

  // Fetch all products
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load products list (Status: ${res.status})`);
        }
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setProducts(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Error fetching products');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Filter & Sort
  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      item.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return (b.rating?.rate || 0) - (a.rating?.rate || 0);
    return a.id - b.id; // default
  });

  const categories = [
    { label: 'All', value: 'all' },
    { label: "Men's Clothing", value: "men's clothing" },
    { label: "Women's Clothing", value: "women's clothing" },
    { label: 'Jewelery', value: 'jewelery' },
    { label: 'Electronics', value: 'electronics' },
  ];

  return (
    <div className="container-fluid px-lg-4 py-4">
      {/* Top Banner / Breadcrumb & Route Indicator */}
      <div className="card bg-white border-0 shadow-sm rounded-4 mb-4 p-3 p-md-4">
        <div className="row align-items-center g-3">
          <div className="col-lg-7">
            <div className="d-flex align-items-center gap-2 mb-1">
              <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-2 py-1 small">
                React Router Dynamic Routing
              </span>
              <span className="text-muted small">Current Path:</span>
              <code className="text-dark bg-light px-2 py-1 rounded small fw-bold">
                {location.pathname}
              </code>
            </div>
            <h2 className="fw-extrabold text-dark mb-1">Product Catalog & Live Detail</h2>
            <p className="text-muted mb-0 small">
              Split-view master-detail interface: select any product on the left to inspect its dynamic route &amp; full details on the right.
            </p>
          </div>

          <div className="col-lg-5">
            {/* Search Input */}
            <div className="input-group shadow-sm rounded-pill overflow-hidden border">
              <span className="input-group-text bg-white border-0 text-muted ps-3">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control border-0 shadow-none ps-2"
                placeholder="Search products by title or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search products"
              />
              {searchQuery && (
                <button
                  className="btn btn-white border-0 text-muted pe-3"
                  type="button"
                  onClick={() => setSearchQuery('')}
                >
                  <i className="bi bi-x-circle-fill"></i>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filters and Sorting Row */}
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3 pt-3 border-top">
          {/* Category Pills */}
          <div className="d-flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                type="button"
                className={`filter-btn ${selectedCategory === cat.value ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.value)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sort By & Column Toggle */}
          <div className="d-flex align-items-center gap-2 ms-auto">
            <div className="d-flex align-items-center gap-1">
              <label htmlFor="sortSelect" className="small text-muted fw-semibold text-nowrap d-none d-sm-inline">
                Sort:
              </label>
              <select
                id="sortSelect"
                className="form-select form-select-sm rounded-pill border-secondary-subtle"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{ width: '155px' }}
              >
                <option value="default">Default (ID)</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* Grid Column Selector (2 cols or 3 cols in left view) */}
            <div className="btn-group btn-group-sm d-none d-md-inline-flex" role="group" aria-label="Columns">
              <button
                type="button"
                className={`btn btn-outline-secondary ${gridColumns === 2 ? 'active' : ''}`}
                onClick={() => setGridColumns(2)}
                title="2 columns per row"
              >
                <i className="bi bi-grid"></i>
              </button>
              <button
                type="button"
                className={`btn btn-outline-secondary ${gridColumns === 3 ? 'active' : ''}`}
                onClick={() => setGridColumns(3)}
                title="3 columns per row"
              >
                <i className="bi bi-grid-3x3-gap"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Layout: Left Side Products (Half Page) | Right Side Details (Half Page) */}
      <div className="row g-4">
        {/* Left Side: Products Column */}
        <div className="col-12 col-lg-6 col-xl-7">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <div>
              <h5 className="fw-bold text-dark mb-0">
                Products List
                <span className="badge bg-light text-secondary border rounded-pill ms-2 fw-medium">
                  {sortedProducts.length} items
                </span>
              </h5>
            </div>

            {activeId && (
              <span className="text-primary small fw-semibold">
                <i className="bi bi-arrow-right-circle me-1"></i>
                Product #{activeId} Selected
              </span>
            )}
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-5 bg-white rounded-4 shadow-sm p-4">
              <div className="spinner-border text-primary mb-3" role="status">
                <span className="visually-hidden">Loading products...</span>
              </div>
              <p className="text-muted fw-medium mb-0">Fetching catalog from FakeStore API...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="alert alert-danger rounded-4 p-4 text-center shadow-sm" role="alert">
              <i className="bi bi-wifi-off fs-2 mb-2 d-block"></i>
              <h5 className="fw-bold">Unable to Fetch Products</h5>
              <p className="small mb-3">{error}</p>
              <button
                className="btn btn-outline-danger btn-sm rounded-pill px-3"
                onClick={() => window.location.reload()}
              >
                Retry Request
              </button>
            </div>
          )}

          {/* Empty Search Result */}
          {!loading && !error && sortedProducts.length === 0 && (
            <div className="text-center py-5 bg-white rounded-4 shadow-sm p-4">
              <i className="bi bi-search text-muted fs-1 mb-2 d-block"></i>
              <h5 className="fw-bold text-dark">No Products Found</h5>
              <p className="text-muted small mb-3">
                No items match your filter &quot;{searchQuery}&quot; in category &quot;{selectedCategory}&quot;.
              </p>
              <button
                className="btn btn-outline-primary btn-sm rounded-pill px-3"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Products Grid */}
          {!loading && !error && sortedProducts.length > 0 && (
            <div
              className={`row g-3 ${
                gridColumns === 3
                  ? 'row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-xl-3'
                  : 'row-cols-1 row-cols-sm-2 row-cols-md-2'
              }`}
            >
              {sortedProducts.map((product) => (
                <div key={product.id} className="col">
                  <ProductCard
                    product={product}
                    isSelected={String(product.id) === String(activeId)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Reserved for Product Details (Half Page) */}
        <div className="col-12 col-lg-6 col-xl-5">
          <div className="sticky-details-pane">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
