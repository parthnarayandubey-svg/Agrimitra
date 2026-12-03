import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Search, Filter, MapPin, Package, TrendingUp } from 'lucide-react';
import './MarketplacePage.css';

const categories = ['all', 'grains', 'vegetables', 'fruits', 'pulses', 'spices', 'dairy', 'other'];

const MarketplacePage = () => {
  const [products, setProducts] = useState([]);
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: 'all', search: '', minPrice: '', maxPrice: '' });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchProducts();
    fetchPrices();
  }, [filters, page]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 12, status: 'available' };
      if (filters.category !== 'all') params.category = filters.category;
      if (filters.search) params.search = filters.search;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;

      const res = await axios.get('/api/products', { params });
      setProducts(res.data.data);
      setTotalPages(res.data.pages || 1);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    }
    setLoading(false);
  };

  const fetchPrices = async () => {
    try {
      const res = await axios.get('/api/prices');
      setPrices(res.data.data.slice(0, 6));
    } catch (err) {
      console.error('Failed to fetch prices:', err);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
    setPage(1);
  };

  const categoryLabel = (c) => c.charAt(0).toUpperCase() + c.slice(1);

  const gradeColor = { A: 'badge-success', B: 'badge-info', C: 'badge-warning' };

  return (
    <div className="marketplace-page">
      {/* Price Ticker */}
      {prices.length > 0 && (
        <div className="price-ticker">
          <div className="container ticker-content">
            <span className="ticker-label">
              <TrendingUp size={16} /> Live Mandi Prices
            </span>
            <div className="ticker-scroll">
              {prices.map((p, i) => (
                <span key={i} className="ticker-item">
                  <strong>{p.commodity}</strong>: ₹{p.modalPrice} {p.priceUnit}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="container marketplace-layout">
        {/* Sidebar */}
        <aside className="marketplace-sidebar">
          <div className="card">
            <h3 className="filter-heading">
              <Filter size={18} /> Filters
            </h3>

            {/* Search */}
            <div className="form-group">
              <label>Search</label>
              <div className="search-input-wrap">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  className="form-control search-input"
                  placeholder="Search products..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                />
              </div>
            </div>

            {/* Category */}
            <div className="form-group">
              <label>Category</label>
              <select
                className="form-control"
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{categoryLabel(c)}</option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="form-group">
              <label>Price Range (₹/kg)</label>
              <div className="price-range">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                />
                <span>–</span>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                />
              </div>
            </div>

            <button
              className="btn btn-outline btn-block"
              onClick={() => {
                setFilters({ category: 'all', search: '', minPrice: '', maxPrice: '' });
                setPage(1);
              }}
            >
              Clear Filters
            </button>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="marketplace-main">
          <div className="marketplace-header">
            <h2 className="marketplace-title">
              {filters.category !== 'all' ? categoryLabel(filters.category) : 'All Products'}
            </h2>
            <span className="marketplace-count">
              {products.length} products
            </span>
          </div>

          {loading ? (
            <div className="loading"><div className="spinner"></div></div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🌾</div>
              <h3>No products found</h3>
              <p>Try changing your search or filters.</p>
            </div>
          ) : (
            <>
              <div className="products-grid">
                {products.map((product) => (
                  <Link
                    to={`/products/${product._id}`}
                    key={product._id}
                    className="product-card"
                  >
                    <div className="product-image">
                      {product.images?.length > 0 ? (
                        <img src={product.images[0]} alt={product.name} />
                      ) : (
                        <div className="product-image-placeholder">
                          {product.category === 'grains' ? '🌾' :
                           product.category === 'vegetables' ? '🥦' :
                           product.category === 'fruits' ? '🍎' :
                           product.category === 'spices' ? '🌶️' : '🌿'}
                        </div>
                      )}
                      {product.organic && (
                        <span className="organic-badge">🌱 Organic</span>
                      )}
                    </div>
                    <div className="product-info">
                      <div className="product-top">
                        <h3 className="product-name">{product.name}</h3>
                        <span className={`badge ${gradeColor[product.qualityGrade] || 'badge-info'}`}>
                          Grade {product.qualityGrade}
                        </span>
                      </div>
                      <p className="product-price">
                        ₹{product.price} <span className="price-unit">{product.priceUnit}</span>
                      </p>
                      <div className="product-meta">
                        <span className="product-qty">
                          <Package size={14} />
                          {product.quantity.value} {product.quantity.unit}
                        </span>
                        {product.location?.district && (
                          <span className="product-location">
                            <MapPin size={14} />
                            {product.location.district}
                          </span>
                        )}
                      </div>
                      <p className="product-seller">
                        {product.seller?.name}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    className="btn btn-outline"
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                  >
                    ← Previous
                  </button>
                  <span>Page {page} of {totalPages}</span>
                  <button
                    className="btn btn-outline"
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default MarketplacePage;
