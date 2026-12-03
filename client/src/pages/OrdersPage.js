import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import './OrdersPage.css';

const statusColors = {
  pending: 'badge-warning',
  confirmed: 'badge-info',
  processing: 'badge-info',
  shipped: 'badge-info',
  delivered: 'badge-success',
  cancelled: 'badge-danger',
  disputed: 'badge-danger'
};

const sellerStatusFlow = ['confirmed', 'processing', 'shipped', 'delivered'];

const OrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [updating, setUpdating] = useState(null);

  const isSeller = user?.role === 'farmer' || user?.role === 'fpo';

  useEffect(() => {
    fetchOrders();
  }, [activeTab]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const params = {};
      if (isSeller) params.role = 'seller';
      else params.role = 'buyer';
      if (activeTab !== 'all') params.status = activeTab;

      const res = await axios.get('/api/orders', { params });
      setOrders(res.data.data);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    }
    setLoading(false);
  };

  const updateStatus = async (orderId, newStatus) => {
    setUpdating(orderId);
    try {
      await axios.put(`/api/orders/${orderId}/status`, { status: newStatus });
      await fetchOrders();
    } catch (err) {
      console.error('Failed to update order status:', err);
    }
    setUpdating(null);
  };

  const tabs = ['all', 'pending', 'confirmed', 'delivered', 'cancelled'];

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="orders-title">
          {isSeller ? '📦 Incoming Orders' : '🛒 My Orders'}
        </h1>

        {/* Status Tabs */}
        <div className="orders-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`orders-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              {tab === 'all' && ` (${orders.length})`}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading"><div className="spinner"></div></div>
        ) : orders.length === 0 ? (
          <div className="empty-orders">
            <div className="empty-icon">📋</div>
            <h3>No orders found</h3>
            <p>Orders in this category will appear here.</p>
          </div>
        ) : (
          <div className="orders-list-full">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-card-header">
                  <div className="order-card-id">
                    <span className="order-number-label">Order #</span>
                    <span className="order-number-value">{order.orderNumber}</span>
                  </div>
                  <span className={`badge ${statusColors[order.status] || 'badge-info'}`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>

                <div className="order-card-body">
                  <div className="order-product-info">
                    <div className="order-product-icon">
                      {order.product?.category === 'grains' ? '🌾' :
                       order.product?.category === 'vegetables' ? '🥦' :
                       order.product?.category === 'fruits' ? '🍎' : '📦'}
                    </div>
                    <div>
                      <p className="order-product-name">{order.product?.name || 'Product'}</p>
                      <p className="order-product-qty">
                        Qty: {order.quantity?.value} {order.quantity?.unit}
                      </p>
                    </div>
                  </div>

                  <div className="order-party-info">
                    <div className="order-party">
                      <span className="party-label">
                        {isSeller ? '👤 Buyer' : '👨‍🌾 Seller'}
                      </span>
                      <span className="party-name">
                        {isSeller ? order.buyer?.name : order.seller?.name}
                      </span>
                      <span className="party-phone">
                        {isSeller ? order.buyer?.phone : order.seller?.phone}
                      </span>
                    </div>

                    <div className="order-financial">
                      <span className="order-total-label">Total Amount</span>
                      <span className="order-total-amount">
                        ₹{order.totalPrice?.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                {order.timeline?.length > 0 && (
                  <div className="order-timeline">
                    {order.timeline.slice(-3).map((event, i) => (
                      <div key={i} className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-info">
                          <span className="timeline-status">{event.status}</span>
                          <span className="timeline-time">
                            {new Date(event.timestamp).toLocaleDateString('en-IN')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Seller Actions */}
                {isSeller && order.status !== 'delivered' && order.status !== 'cancelled' && (
                  <div className="order-actions">
                    {sellerStatusFlow.map((s) => (
                      s !== order.status && (
                        <button
                          key={s}
                          className="btn btn-primary"
                          style={{ padding: '8px 16px', fontSize: '14px' }}
                          onClick={() => updateStatus(order._id, s)}
                          disabled={updating === order._id}
                        >
                          {updating === order._id ? '...' : `Mark as ${s.charAt(0).toUpperCase() + s.slice(1)}`}
                        </button>
                      )
                    )).filter(Boolean)[0]}
                    
                    <button
                      className="btn"
                      style={{
                        padding: '8px 16px',
                        fontSize: '14px',
                        background: '#fee2e2',
                        color: '#991b1b'
                      }}
                      onClick={() => updateStatus(order._id, 'cancelled')}
                      disabled={updating === order._id}
                    >
                      Cancel Order
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
