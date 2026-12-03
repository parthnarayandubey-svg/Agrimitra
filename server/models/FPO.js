const mongoose = require('mongoose');

const fpoSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  registrationNumber: {
    type: String,
    required: true,
    unique: true
  },
  admin: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  members: [{
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    joinedDate: {
      type: Date,
      default: Date.now
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'pending'],
      default: 'active'
    }
  }],
  location: {
    village: String,
    district: String,
    state: String,
    pincode: String
  },
  description: String,
  totalLandArea: {
    type: Number,
    default: 0
  },
  mainCrops: [String],
  established: Date,
  verified: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('FPO', fpoSchema);
