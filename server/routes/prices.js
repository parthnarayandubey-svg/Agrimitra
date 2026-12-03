const express = require('express');
const router = express.Router();
const MarketPrice = require('../models/MarketPrice');

// @route   GET /api/prices
// @desc    Get market prices
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { commodity, state, district } = req.query;
    
    const filter = {};
    if (commodity) filter.commodity = new RegExp(commodity, 'i');
    if (state) filter.state = new RegExp(state, 'i');
    if (district) filter.district = new RegExp(district, 'i');

    const prices = await MarketPrice.find(filter)
      .sort({ priceDate: -1 })
      .limit(50);

    res.json({
      success: true,
      count: prices.length,
      data: prices
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch prices',
      error: error.message
    });
  }
});

// @route   POST /api/prices/seed
// @desc    Seed sample market prices (for demo)
// @access  Public (should be protected in production)
router.post('/seed', async (req, res) => {
  try {
    const samplePrices = [
      {
        commodity: 'Wheat',
        category: 'grains',
        market: 'Pune Mandi',
        state: 'Maharashtra',
        district: 'Pune',
        minPrice: 1800,
        maxPrice: 2200,
        modalPrice: 2000,
        priceUnit: 'per quintal'
      },
      {
        commodity: 'Rice',
        category: 'grains',
        market: 'Mumbai Mandi',
        state: 'Maharashtra',
        district: 'Mumbai',
        minPrice: 2500,
        maxPrice: 3000,
        modalPrice: 2750,
        priceUnit: 'per quintal'
      },
      {
        commodity: 'Tomato',
        category: 'vegetables',
        market: 'Nashik Mandi',
        state: 'Maharashtra',
        district: 'Nashik',
        minPrice: 15,
        maxPrice: 25,
        modalPrice: 20,
        priceUnit: 'per kg'
      },
      {
        commodity: 'Onion',
        category: 'vegetables',
        market: 'Nashik Mandi',
        state: 'Maharashtra',
        district: 'Nashik',
        minPrice: 20,
        maxPrice: 35,
        modalPrice: 28,
        priceUnit: 'per kg'
      },
      {
        commodity: 'Potato',
        category: 'vegetables',
        market: 'Pune Mandi',
        state: 'Maharashtra',
        district: 'Pune',
        minPrice: 12,
        maxPrice: 18,
        modalPrice: 15,
        priceUnit: 'per kg'
      }
    ];

    await MarketPrice.deleteMany({});
    const prices = await MarketPrice.insertMany(samplePrices);

    res.json({
      success: true,
      message: 'Sample prices seeded successfully',
      data: prices
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to seed prices',
      error: error.message
    });
  }
});

module.exports = router;
