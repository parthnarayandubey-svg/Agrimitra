import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Phone, MapPin, Award } from 'lucide-react';
import './ProfilePage.css';

const ProfilePage = () => {
  const { user } = useAuth();

  if (!user) return null;

  const roleEmoji = {
    farmer: '👨‍🌾',
    fpo: '🤝',
    wholesaler: '🏭',
    retailer: '🏪',
    admin: '⚙️'
  };

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-container">
          <div className="profile-header-card">
            <div className="profile-avatar">{roleEmoji[user.role] || '👤'}</div>
            <div className="profile-header-info">
              <h1 className="profile-name">{user.name}</h1>
              <div className="profile-role-badge badge badge-success">
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </div>
              {user.verified && (
                <div className="verified-badge">
                  <Award size={14} /> Verified
                </div>
              )}
            </div>
          </div>

          <div className="profile-details-card card">
            <h2 className="profile-section-title">Contact Information</h2>
            <div className="profile-info-grid">
              <div className="profile-info-item">
                <Mail size={18} />
                <div>
                  <span className="info-label">Email</span>
                  <span className="info-value">{user.email}</span>
                </div>
              </div>
              <div className="profile-info-item">
                <Phone size={18} />
                <div>
                  <span className="info-label">Phone</span>
                  <span className="info-value">{user.phone}</span>
                </div>
              </div>
            </div>
          </div>

          {user.farmerDetails && (
            <div className="profile-details-card card">
              <h2 className="profile-section-title">Farmer Details</h2>
              <div className="profile-info-grid">
                {user.farmerDetails.landArea && (
                  <div className="profile-info-item">
                    <MapPin size={18} />
                    <div>
                      <span className="info-label">Land Area</span>
                      <span className="info-value">{user.farmerDetails.landArea} acres</span>
                    </div>
                  </div>
                )}
                {user.farmerDetails.location && (
                  <div className="profile-info-item">
                    <MapPin size={18} />
                    <div>
                      <span className="info-label">Location</span>
                      <span className="info-value">
                        {user.farmerDetails.location.district}, {user.farmerDetails.location.state}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {user.buyerDetails && (
            <div className="profile-details-card card">
              <h2 className="profile-section-title">Business Details</h2>
              <div className="profile-info-grid">
                {user.buyerDetails.businessName && (
                  <div className="profile-info-item">
                    <User size={18} />
                    <div>
                      <span className="info-label">Business Name</span>
                      <span className="info-value">{user.buyerDetails.businessName}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
