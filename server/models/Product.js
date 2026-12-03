const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['grains', 'vegetables', 'fruits', 'pulses', 'spices', 'dairy', 'other']
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  images: [{
    type: String
  }],
  quantity: {
    value: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: 0
    },
    unit: {
      type: String,
      required: true,
      enum: ['kg', 'quintal', 'ton', 'liter', 'piece']
    }
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  priceUnit: {
    type: String,
    default: 'per kg',
    enum: ['per kg', 'per quintal', 'per ton', 'per liter', 'per piece']
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  sellerType: {
    type: String,
    enum: ['farmer', 'fpo']
  },
  location: {
    village: String,
    district: String,
    state: String,
    pincode: String
  },
  harvestDate: {
    type: Date
  },
  availableFrom: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['available', 'sold', 'reserved', 'expired'],
    default: 'available'
  },
  qualityGrade: {
    type: String,
    enum: ['A', 'B', 'C'],
    default: 'B'
  },
  organic: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for search
productSchema.index({ name: 'text', category: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
