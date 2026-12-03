import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AddProductPage.css';

const AddProductPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState({
    name: '',
    category: 'grains',
    description: '',
    quantityValue: '',
    quantityUnit: 'kg',
    price: '',
    priceUnit: 'per kg',
    qualityGrade: 'B',
    organic: false,
    district: '',
    state: '',
    harvestDate: ''
  });

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const productData = {
        name: form.name,
        category: form.category,
        description: form.description,
        quantity: {
          value: Number(form.quantityValue),
          unit: form.quantityUnit
        },
        price: Number(form.price),
        priceUnit: form.priceUnit,
        qualityGrade: form.qualityGrade,
        organic: form.organic,
        location: {
          district: form.district,
          state: form.state
        }
      };

      if (form.harvestDate) {
        productData.harvestDate = form.harvestDate;
      }

      await axios.post('/api/products', productData);

      setSuccess('Product listed successfully!');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to list product');
    }

    setLoading(false);
  };

  return (
    <div className="add-product-page">
      <div className="container">
        <div className="add-product-container">
          <div className="add-product-header">
            <h1 className="add-product-title">📦 List Your Product</h1>
            <p className="add-product-subtitle">
              Fill in the details to list your produce on the marketplace
            </p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit} className="add-product-form">
            {/* Basic Info */}
            <div className="form-section">
              <h2 className="form-section-title">Basic Information</h2>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Product Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-control"
                    placeholder="e.g., Basmati Rice, Tomatoes"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="category">Category *</label>
                  <select
                    id="category"
                    name="category"
                    className="form-control"
                    value={form.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="grains">Grains</option>
                    <option value="vegetables">Vegetables</option>
                    <option value="fruits">Fruits</option>
                    <option value="pulses">Pulses</option>
                    <option value="spices">Spices</option>
                    <option value="dairy">Dairy</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  className="form-control"
                  rows="4"
                  placeholder="Describe your produce: quality, storage, special characteristics..."
                  value={form.description}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Quantity & Pricing */}
            <div className="form-section">
              <h2 className="form-section-title">Quantity & Pricing</h2>

              <div className="form-row-3">
                <div className="form-group">
                  <label htmlFor="quantityValue">Quantity *</label>
                  <input
                    type="number"
                    id="quantityValue"
                    name="quantityValue"
                    className="form-control"
                    placeholder="Amount"
                    min="1"
                    value={form.quantityValue}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="quantityUnit">Unit *</label>
                  <select
                    id="quantityUnit"
                    name="quantityUnit"
                    className="form-control"
                    value={form.quantityUnit}
                    onChange={handleChange}
                  >
                    <option value="kg">Kilogram (kg)</option>
                    <option value="quintal">Quintal</option>
                    <option value="ton">Ton</option>
                    <option value="liter">Liter</option>
                    <option value="piece">Piece</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="price">Price (₹) *</label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    className="form-control"
                    placeholder="Price"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="priceUnit">Price Unit</label>
                  <select
                    id="priceUnit"
                    name="priceUnit"
                    className="form-control"
                    value={form.priceUnit}
                    onChange={handleChange}
                  >
                    <option value="per kg">Per Kilogram</option>
                    <option value="per quintal">Per Quintal</option>
                    <option value="per ton">Per Ton</option>
                    <option value="per liter">Per Liter</option>
                    <option value="per piece">Per Piece</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="qualityGrade">Quality Grade</label>
                  <select
                    id="qualityGrade"
                    name="qualityGrade"
                    className="form-control"
                    value={form.qualityGrade}
                    onChange={handleChange}
                  >
                    <option value="A">Grade A (Premium)</option>
                    <option value="B">Grade B (Standard)</option>
                    <option value="C">Grade C (Economy)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Additional Details */}
            <div className="form-section">
              <h2 className="form-section-title">Additional Details</h2>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="district">District</label>
                  <input
                    type="text"
                    id="district"
                    name="district"
                    className="form-control"
                    placeholder="Your district"
                    value={form.district}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="state">State</label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    className="form-control"
                    placeholder="Your state"
                    value={form.state}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="harvestDate">Harvest Date</label>
                  <input
                    type="date"
                    id="harvestDate"
                    name="harvestDate"
                    className="form-control"
                    value={form.harvestDate}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group organic-checkbox">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="organic"
                      checked={form.organic}
                      onChange={handleChange}
                    />
                    <span>🌱 This product is organically grown</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigate('/dashboard')}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Listing...' : '✅ List Product'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProductPage;
