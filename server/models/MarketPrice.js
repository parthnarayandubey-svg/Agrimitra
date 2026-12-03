const mongoose = require('mongoose');

const marketPriceSchema = new mongoose.Schema({
  commodity: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  market: {
    type: String,
    required: true
  },
  state: {
    type: String,
    required: true
  },
  district: {
    type: String,
    required: true
  },
  minPrice: {
    type: Number,
    required: true
  },
  maxPrice: {
    type: Number,
    required: true
  },
  modalPrice: {
    type: Number,
    required: true
  },
  priceUnit: {
    type: String,
    default: 'per quintal'
  },
  priceDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for quick searches
marketPriceSchema.index({ commodity: 1, state: 1, district: 1 });

module.exports = mongoose.model('MarketPrice', marketPriceSchema);
