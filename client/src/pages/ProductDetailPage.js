import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { MapPin, Package, User, Phone, Calendar } from 'lucide-react';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [orderForm, setOrderForm] = useState({ quantity: 1, notes: '', deliveryCity: '', deliveryState: '' });
  const [ordering, setOrdering] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState('');

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(`/api/products/${id}`);
      setProduct(res.data.data);
    } catch (err) {
      setError('Product not found');
    }
    setLoading(false);
  };

  const handleOrder = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setOrdering(true);
    try {
      await axios.post('/api/orders', {
        productId: id,
        quantity: {
          value: Number(orderForm.quantity),
          unit: product.quantity.unit
        },
        deliveryAddress: {
          city: orderForm.deliveryCity,
          state: orderForm.deliveryState
        },
        notes: orderForm.notes
      });

      setOrderSuccess('Order placed successfully! Check your orders page.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    }
    setOrdering(false);
  };

  if (loading) return <div className="loading"><div className="spinner"></div></div>;
  if (error) return <div className="container"><div className="alert alert-error" style={{ marginTop: 20 }}>{error}</div></div>;

  const categoryEmoji = {
    grains: '🌾', vegetables: '🥦', fruits: '🍎',
    pulses: '🫘', spices: '🌶️', dairy: '🥛', other: '🌿'
  };

  const isSeller = user && product.seller._id === user.id;
  const canOrder = isAuthenticated && !isSeller && (user?.role === 'wholesaler' || user?.role === 'retailer');

  return (
    <div className="product-detail-page">
      <div className="container product-detail-layout">
        {/* Product Info */}
        <div className="product-detail-main">
          {/* Image */}
          <div className="product-detail-image">
            {product.images?.length > 0 ? (
              <img src={product.images[0]} alt={product.name} />
            ) : (
              <div className="detail-image-placeholder">
                <span>{categoryEmoji[product.category] || '🌿'}</span>
              </div>
            )}
            {product.organic && (
              <div className="detail-organic-badge">🌱 Certified Organic</div>
            )}
          </div>

          {/* Details */}
          <div className="product-detail-info">
            <div className="detail-category-badge badge badge-success">
              {product.category}
            </div>

            <h1 className="detail-name">{product.name}</h1>

            <div className="detail-price">
              <span className="detail-price-value">₹{product.price}</span>
              <span className="detail-price-unit">{product.priceUnit}</span>
              <span className={`badge ${product.qualityGrade === 'A' ? 'badge-success' : 'badge-info'}`}>
                Grade {product.qualityGrade}
              </span>
            </div>

            <p className="detail-description">{product.description}</p>

            <div className="detail-meta-grid">
              <div className="detail-meta-item">
                <Package size={18} />
                <div>
                  <span className="meta-label">Available Quantity</span>
                  <span className="meta-value">{product.quantity.value} {product.quantity.unit}</span>
                </div>
              </div>
              {product.location?.district && (
                <div className="detail-meta-item">
                  <MapPin size={18} />
                  <div>
                    <span className="meta-label">Location</span>
                    <span className="meta-value">
                      {product.location.district}, {product.location.state}
                    </span>
                  </div>
                </div>
              )}
              {product.harvestDate && (
                <div className="detail-meta-item">
                  <Calendar size={18} />
                  <div>
                    <span className="meta-label">Harvested</span>
                    <span className="meta-value">
                      {new Date(product.harvestDate).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Seller Info */}
            <div className="seller-card">
              <h3 className="seller-title">Seller Information</h3>
              <div className="seller-info">
                <div className="seller-avatar">
                  {product.sellerType === 'farmer' ? '👨‍🌾' : '🤝'}
                </div>
                <div className="seller-details">
                  <div className="seller-name">
                    <User size={16} />
                    {product.seller?.name}
                  </div>
                  <div className="seller-type badge badge-info">
                    {product.sellerType}
                  </div>
                  {product.seller?.phone && (
                    <div className="seller-phone">
                      <Phone size={16} />
                      {product.seller.phone}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Form */}
        <div className="order-sidebar">
          <div className="card order-form-card">
            <h3 className="order-form-title">Place Order</h3>

            {orderSuccess ? (
              <div className="alert alert-success">{orderSuccess}</div>
            ) : !isAuthenticated ? (
              <div className="order-login-prompt">
                <p>Login to place an order</p>
                <button className="btn btn-primary btn-block" onClick={() => navigate('/login')}>
                  Login Now
                </button>
              </div>
            ) : isSeller ? (
              <div className="alert alert-info">This is your product listing.</div>
            ) : !canOrder ? (
              <div className="alert alert-info">
                Only wholesalers and retailers can place orders.
              </div>
            ) : (
              <form onSubmit={handleOrder}>
                <div className="form-group">
                  <label>Quantity ({product.quantity.unit})</label>
                  <input
                    type="number"
                    className="form-control"
                    min="1"
                    max={product.quantity.value}
                    value={orderForm.quantity}
                    onChange={(e) => setOrderForm({ ...orderForm, quantity: e.target.value })}
                    required
                  />
                  <small className="form-hint">Max: {product.quantity.value} {product.quantity.unit}</small>
                </div>

                <div className="form-group">
                  <label>Delivery City</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your city"
                    value={orderForm.deliveryCity}
                    onChange={(e) => setOrderForm({ ...orderForm, deliveryCity: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Delivery State</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your state"
                    value={orderForm.deliveryState}
                    onChange={(e) => setOrderForm({ ...orderForm, deliveryState: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Notes (Optional)</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Any special requirements..."
                    value={orderForm.notes}
                    onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                  />
                </div>

                <div className="order-total">
                  <span>Estimated Total</span>
                  <strong>₹{(orderForm.quantity * product.price).toFixed(2)}</strong>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                <button type="submit" className="btn btn-primary btn-block" disabled={ordering}>
                  {ordering ? 'Placing Order...' : '🛒 Place Order'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
