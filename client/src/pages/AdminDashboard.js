import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Package, ShoppingCart, CheckCircle } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes] = await Promise.all([
        axios.get('/api/admin/stats'),
        axios.get('/api/admin/users')
      ]);

      setStats(statsRes.data.data);
      setUsers(usersRes.data.data);
    } catch (err) {
      console.error('Failed to fetch admin data:', err);
    }
    setLoading(false);
  };

  const verifyUser = async (userId) => {
    try {
      await axios.put(`/api/admin/users/${userId}/verify`);
      await fetchAdminData();
    } catch (err) {
      console.error('Failed to verify user:', err);
    }
  };

  if (loading) return <div className="loading"><div className="spinner"></div></div>;

  return (
    <div className="admin-dashboard">
      <div className="container">
        <h1 className="admin-title">⚙️ Admin Dashboard</h1>

        {/* Stats */}
        {stats && (
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <div className="stat-icon" style={{ background: '#dbeafe' }}>
                <Users size={28} color="#2563eb" />
              </div>
              <div className="stat-info">
                <span className="stat-number">{stats.users.total}</span>
                <span className="stat-label">Total Users</span>
              </div>
            </div>
            <div className="admin-stat-card">
              <div className="stat-icon" style={{ background: '#d1fae5' }}>
                <Package size={28} color="#059669" />
              </div>
              <div className="stat-info">
                <span className="stat-number">{stats.products.total}</span>
                <span className="stat-label">Total Products</span>
              </div>
            </div>
            <div className="admin-stat-card">
              <div className="stat-icon" style={{ background: '#fef3c7' }}>
                <ShoppingCart size={28} color="#d97706" />
              </div>
              <div className="stat-info">
                <span className="stat-number">{stats.orders.total}</span>
                <span className="stat-label">Total Orders</span>
              </div>
            </div>
            <div className="admin-stat-card">
              <div className="stat-icon" style={{ background: '#d1fae5' }}>
                <CheckCircle size={28} color="#059669" />
              </div>
              <div className="stat-info">
                <span className="stat-number">{stats.users.verified}</span>
                <span className="stat-label">Verified Users</span>
              </div>
            </div>
          </div>
        )}

        {/* Users Table */}
        <div className="card admin-table-card">
          <h2 className="admin-section-title">All Users</h2>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Verified</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>
                      <span className="badge badge-info">
                        {user.role}
                      </span>
                    </td>
                    <td>
                      {user.verified ? (
                        <span className="badge badge-success">✓ Verified</span>
                      ) : (
                        <span className="badge badge-warning">Pending</span>
                      )}
                    </td>
                    <td>
                      {!user.verified && (
                        <button
                          className="btn-small btn-primary"
                          onClick={() => verifyUser(user._id)}
                        >
                          Verify
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
