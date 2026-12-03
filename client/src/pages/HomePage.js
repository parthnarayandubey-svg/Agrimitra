import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, ShoppingCart, Shield, Zap, Globe } from 'lucide-react';
import './HomePage.css';

const HomePage = () => {
  const features = [
    {
      icon: <TrendingUp size={32} />,
      title: 'Real-Time Market Prices',
      description: 'Access live mandi prices to make informed decisions about your produce pricing.'
    },
    {
      icon: <Users size={32} />,
      title: 'Direct Connection',
      description: 'Connect directly with buyers and sellers, eliminating middlemen from the supply chain.'
    },
    {
      icon: <ShoppingCart size={32} />,
      title: 'Smart Marketplace',
      description: 'Browse and filter thousands of products from verified farmers and FPOs.'
    },
    {
      icon: <Shield size={32} />,
      title: 'Verified Sellers',
      description: 'All farmers and FPOs are verified to ensure quality and authenticity.'
    },
    {
      icon: <Zap size={32} />,
      title: 'Instant Notifications',
      description: 'Get real-time updates on orders, price changes, and new opportunities.'
    },
    {
      icon: <Globe size={32} />,
      title: 'Pan-India Network',
      description: 'Trade across states and reach buyers from any corner of India.'
    }
  ];

  const stats = [
    { value: '1000+', label: 'Farmers' },
    { value: '50+', label: 'FPOs' },
    { value: '500+', label: 'Products' },
    { value: '₹10L+', label: 'Trade Volume' }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Empowering Farmers,<br />
              <span className="text-primary">Connecting Markets</span>
            </h1>
            <p className="hero-subtitle">
              Agrimitra bridges the gap between farmers and buyers, bringing transparency, 
              fair pricing, and efficiency to India's agricultural supply chain.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-lg">
                Get Started Free
              </Link>
              <Link to="/marketplace" className="btn btn-outline btn-lg">
                Explore Marketplace
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-illustration">
              <span className="illustration-emoji">🌾🤝🏪</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Agrimitra?</h2>
            <p className="section-subtitle">
              We're transforming agricultural trade with technology and transparency
            </p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Transform Your Agricultural Business?</h2>
            <p className="cta-subtitle">
              Join thousands of farmers and buyers already using Agrimitra
            </p>
            <Link to="/register" className="btn btn-primary btn-lg">
              Create Your Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
