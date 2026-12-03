import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Package, ShoppingCart, TrendingUp, User } from 'lucide-react';
import './DashboardPage.css';

const DashboardPage = () => {
  const { user } = useAuth();
  const [myProducts, setMyProducts] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);

  const isSeller = user?.role === 'farmer' || user?.role === 'fpo';
  const isBuyer = user?.role === 'wholesaler' || user?.role === 'retailer';
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const promises = [
        axios.get('/api/prices'),
        axios.get(`/api/orders?${isSeller ? 'role=seller' : 'role=buyer'}`)
      ];

      if (isSeller) {
        promises.push(axios.get(`/api/products?seller=${user.id}`));
      }

      const results = await Promise.allSettled(promises);

      if (results[0].status === 'fulfilled') {
        setPrices(results[0].value.data.data.slice(0, 5));
      }
      if (results[1].status === 'fulfilled') {
        setRecentOrders(results[1].value.data.data.slice(0, 5));
      }
      if (results[2]?.status === 'fulfilled') {
        setMyProducts(results[2].value.data.data);
      }
    } catch (err) {
      console.error('Dashboard fetch error:', err);
    }
    setLoading(false);
  };

  const roleGreeting = {
    farmer: '👨‍🌾 Farmer',
    fpo: '🤝 FPO',
    wholesaler: '🏭 Wholesaler',
    retailer: '🏪 Retailer',
    admin: '⚙️ Admin'
  };

  const statusColor = {
    pending: 'badge-warning',
    confirmed: 'badge-info',
    processing: 'badge-info',
    delivered: 'badge-success',
    cancelled: 'badge-danger'
  };

  if (loading) return <div className="loading"><div className="spinner"></div></div>;

  return (
    <div className="dashboard-page">
      <div className="container">

        {/* Welcome Header */}
        <div className="dashboard-header">
          <div className="welcome-info">
            <h1 className="welcome-title">Welcome back, {user?.name}! 👋</h1>
            <p className="welcome-role">{roleGreeting[user?.role] || user?.role}</p>
          </div>

          {isSeller && (
            <Link to="/add-product" className="btn btn-primary">
              <Plus size={20} />
              List New Product
            </Link>
          )}

          {isAdmin && (
            <Link to="/admin" className="btn btn-primary">
              <User size={20} />
              Admin Panel
            </Link>
          )}
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          {isSeller && (
            <>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#d1fae5' }}>
                  <Package size={28} color="#059669" />
                </div>
                <div className="stat-info">
                  <span className="stat-number">{myProducts.length}</span>
                  <span className="stat-label">Listed Products</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#dbeafe' }}>
                  <ShoppingCart size={28} color="#2563eb" />
                </div>
                <div className="stat-info">
                  <span className="stat-number">{recentOrders.length}</span>
                  <span className="stat-label">Total Orders</span>
                </div>
              </div>
            </>
          )}

          {isBuyer && (
            <>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#dbeafe' }}>
                  <ShoppingCart size={28} color="#2563eb" />
                </div>
                <div className="stat-info">
                  <span className="stat-number">{recentOrders.length}</span>
                  <span className="stat-label">My Orders</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#d1fae5' }}>
                  <TrendingUp size={28} color="#059669" />
                </div>
                <div className="stat-info">
                  <span className="stat-number">
                    ₹{recentOrders.reduce((acc, o) => acc + (o.totalPrice || 0), 0).toLocaleString('en-IN')}
                  </span>
                  <span className="stat-label">Total Spent</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="dashboard-grid">
          {/* My Products (Sellers) */}
          {isSeller && (
            <div className="dashboard-section">
              <div className="section-header-row">
                <h2 className="dashboard-section-title">My Products</h2>
                <Link to="/marketplace" className="view-all-link">View Marketplace →</Link>
              </div>

              {myProducts.length === 0 ? (
                <div className="empty-section">
                  <div className="empty-icon">📦</div>
                  <p>No products listed yet.</p>
                  <Link to="/add-product" className="btn btn-primary" style={{ marginTop: 16 }}>
                    <Plus size={18} /> List First Product
                  </Link>
                </div>
              ) : (
                <div className="product-list">
                  {myProducts.map((product) => (
                    <div key={product._id} className="product-list-item">
                      <div className="product-list-icon">
                        {product.category === 'grains' ? '🌾' :
                         product.category === 'vegetables' ? '🥦' :
                         product.category === 'fruits' ? '🍎' : '🌿'}
                      </div>
                      <div className="product-list-info">
                        <span className="product-list-name">{product.name}</span>
                        <span className="product-list-qty">
                          {product.quantity.value} {product.quantity.unit}
                        </span>
                      </div>
                      <div className="product-list-right">
                        <span className="product-list-price">₹{product.price}</span>
                        <span className={`badge ${product.status === 'available' ? 'badge-success' : 'badge-warning'}`}>
                          {product.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Recent Orders */}
          <div className="dashboard-section">
            <div className="section-header-row">
              <h2 className="dashboard-section-title">Recent Orders</h2>
              <Link to="/orders" className="view-all-link">View All Orders →</Link>
            </div>

            {recentOrders.length === 0 ? (
              <div className="empty-section">
                <div className="empty-icon">📋</div>
                <p>No orders yet.</p>
                {isBuyer && (
                  <Link to="/marketplace" className="btn btn-primary" style={{ marginTop: 16 }}>
                    Browse Marketplace
                  </Link>
                )}
              </div>
            ) : (
              <div className="orders-list">
                {recentOrders.map((order) => (
                  <div key={order._id} className="order-list-item">
                    <div className="order-list-info">
                      <span className="order-number">#{order.orderNumber}</span>
                      <span className="order-product">
                        {order.product?.name}
                      </span>
                    </div>
                    <div className="order-list-right">
                      <span className="order-price">₹{order.totalPrice?.toLocaleString('en-IN')}</span>
                      <span className={`badge ${statusColor[order.status] || 'badge-info'}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Market Prices */}
          <div className="dashboard-section">
            <div className="section-header-row">
              <h2 className="dashboard-section-title">
                <TrendingUp size={20} /> Live Market Prices
              </h2>
            </div>

            {prices.length === 0 ? (
              <div className="empty-section">
                <p>No price data available</p>
              </div>
            ) : (
              <div className="prices-list">
                {prices.map((price, i) => (
                  <div key={i} className="price-list-item">
                    <div className="price-commodity">
                      <span className="price-name">{price.commodity}</span>
                      <span className="price-market">{price.market}</span>
                    </div>
                    <div className="price-values">
                      <span className="price-modal">₹{price.modalPrice}</span>
                      <span className="price-range-text">
                        {price.minPrice}–{price.maxPrice}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
