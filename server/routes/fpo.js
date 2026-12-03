const express = require('express');
const router = express.Router();
const FPO = require('../models/FPO');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/fpo
// @desc    Get all FPOs
// @access  Public
router.get('/', async (req, res) => {
  try {
    const fpos = await FPO.find()
      .populate('admin', 'name email phone')
      .populate('members.farmer', 'name farmerDetails.location');

    res.json({
      success: true,
      count: fpos.length,
      data: fpos
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch FPOs',
      error: error.message
    });
  }
});

// @route   POST /api/fpo
// @desc    Create new FPO
// @access  Private (FPO role)
router.post('/', protect, authorize('fpo'), async (req, res) => {
  try {
    const fpoData = {
      ...req.body,
      admin: req.user.id
    };

    const fpo = await FPO.create(fpoData);

    // Update user's FPO details
    await User.findByIdAndUpdate(req.user.id, {
      'fpoDetails.registrationNumber': req.body.registrationNumber
    });

    res.status(201).json({
      success: true,
      message: 'FPO created successfully',
      data: fpo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create FPO',
      error: error.message
    });
  }
});

// @route   POST /api/fpo/:id/members
// @desc    Add member to FPO
// @access  Private (FPO admin)
router.post('/:id/members', protect, authorize('fpo'), async (req, res) => {
  try {
    const { farmerId } = req.body;

    const fpo = await FPO.findById(req.params.id);

    if (!fpo) {
      return res.status(404).json({
        success: false,
        message: 'FPO not found'
      });
    }

    // Check if user is admin
    if (fpo.admin.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    // Check if farmer exists
    const farmer = await User.findById(farmerId);
    if (!farmer || farmer.role !== 'farmer') {
      return res.status(400).json({
        success: false,
        message: 'Invalid farmer ID'
      });
    }

    // Check if already a member
    const existingMember = fpo.members.find(
      m => m.farmer.toString() === farmerId
    );

    if (existingMember) {
      return res.status(400).json({
        success: false,
        message: 'Farmer is already a member'
      });
    }

    // Add member
    fpo.members.push({
      farmer: farmerId,
      status: 'active'
    });

    await fpo.save();

    // Update farmer's FPO membership
    await User.findByIdAndUpdate(farmerId, {
      'farmerDetails.fpoMembership': fpo._id
    });

    res.json({
      success: true,
      message: 'Member added successfully',
      data: fpo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to add member',
      error: error.message
    });
  }
});

module.exports = router;
