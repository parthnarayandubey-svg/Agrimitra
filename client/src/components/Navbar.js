import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { User, LogOut, Home, ShoppingBag, Package, LayoutDashboard } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🌾</span>
          <span className="brand-name">Agrimitra</span>
        </Link>

        <div className="navbar-links">
          <Link to="/" className="nav-link">
            <Home size={18} />
            Home
          </Link>
          <Link to="/marketplace" className="nav-link">
            <ShoppingBag size={18} />
            Marketplace
          </Link>
          
          {isAuthenticated && (
            <>
              <Link to="/dashboard" className="nav-link">
                <LayoutDashboard size={18} />
                Dashboard
              </Link>
              <Link to="/orders" className="nav-link">
                <Package size={18} />
                Orders
              </Link>
            </>
          )}
        </div>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="nav-link user-link">
                <User size={18} />
                {user?.name}
              </Link>
              <button onClick={handleLogout} className="btn btn-outline">
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
