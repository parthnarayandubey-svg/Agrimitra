const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

// @route   GET /api/orders
// @desc    Get user's orders (buyer or seller)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { status, role } = req.query;
    
    const filter = {};
    
    // Filter by user role
    if (role === 'buyer') {
      filter.buyer = req.user.id;
    } else if (role === 'seller') {
      filter.seller = req.user.id;
    } else {
      // Show both
      filter.$or = [{ buyer: req.user.id }, { seller: req.user.id }];
    }
    
    if (status) filter.status = status;

    const orders = await Order.find(filter)
      .populate('buyer', 'name phone email')
      .populate('seller', 'name phone email')
      .populate('product', 'name category images price')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders',
      error: error.message
    });
  }
});

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('buyer', 'name phone email')
      .populate('seller', 'name phone email')
      .populate('product');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check authorization
    if (
      order.buyer.toString() !== req.user.id && 
      order.seller.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order'
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order',
      error: error.message
    });
  }
});

// @route   POST /api/orders
// @desc    Create new order
// @access  Private (Wholesaler, Retailer)
router.post('/', protect, async (req, res) => {
  try {
    const { productId, quantity, deliveryAddress, notes } = req.body;

    // Get product
    const product = await Product.findById(productId).populate('seller');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    if (product.status !== 'available') {
      return res.status(400).json({
        success: false,
        message: 'Product is not available'
      });
    }

    // Check if buyer is trying to buy their own product
    if (product.seller._id.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot buy your own product'
      });
    }

    // Calculate total price
    const totalPrice = product.price * quantity.value;

    // Create order
    const order = await Order.create({
      buyer: req.user.id,
      seller: product.seller._id,
      product: productId,
      quantity,
      totalPrice,
      deliveryAddress,
      notes,
      timeline: [{
        status: 'pending',
        timestamp: new Date(),
        note: 'Order placed'
      }]
    });

    // Update product status if full quantity ordered
    if (quantity.value >= product.quantity.value) {
      product.status = 'reserved';
      await product.save();
    }

    // Emit socket event
    const io = req.app.get('io');
    if (io) {
      io.emit('newOrder', {
        orderId: order._id,
        sellerId: product.seller._id,
        buyerId: req.user.id
      });
    }

    const populatedOrder = await Order.findById(order._id)
      .populate('buyer', 'name phone email')
      .populate('seller', 'name phone email')
      .populate('product');

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: populatedOrder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create order',
      error: error.message
    });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Private
router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status, note } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check authorization (seller can update or admin)
    if (order.seller.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this order'
      });
    }

    // Update status
    order.status = status;
    order.timeline.push({
      status,
      timestamp: new Date(),
      note: note || `Order ${status}`
    });

    await order.save();

    // Emit socket event
    const io = req.app.get('io');
    if (io) {
      io.emit('orderUpdate', {
        orderId: order._id,
        status,
        buyerId: order.buyer,
        sellerId: order.seller
      });
    }

    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update order status',
      error: error.message
    });
  }
});

module.exports = router;
