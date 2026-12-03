const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const path = require('path');
const socketIo = require('socket.io');
const bcrypt = require('bcryptjs');

// Load environment variables
dotenv.config();

// Import in-memory database
const db = require('./database/inMemoryDB');

// Import routes
const jwt = require('jsonwebtoken');

// Auto-seed function — runs every time the server starts
const autoSeed = async () => {
  const bcrypt = require('bcryptjs');

  const demoUsers = [
    { name: 'Farmer Demo', email: 'farmer@demo.com', phone: '9876543210', password: 'demo123', role: 'farmer', verified: true,
      farmerDetails: { landArea: 5, location: { village: 'Shirdi', district: 'Ahmednagar', state: 'Maharashtra', pincode: '423109' }, crops: ['wheat', 'rice'] } },
    { name: 'FPO Demo', email: 'fpo@demo.com', phone: '9876543211', password: 'demo123', role: 'fpo', verified: true,
      fpoDetails: { registrationNumber: 'FPO2024001', headOffice: 'Pune, Maharashtra', memberCount: 50 } },
    { name: 'Wholesaler Demo', email: 'buyer@demo.com', phone: '9876543212', password: 'demo123', role: 'wholesaler', verified: true,
      buyerDetails: { businessName: 'Maharashtra Traders', address: { city: 'Mumbai', state: 'Maharashtra' } } },
    { name: 'Retailer Demo', email: 'retailer@demo.com', phone: '9876543213', password: 'demo123', role: 'retailer', verified: true,
      buyerDetails: { businessName: 'Fresh Mart', address: { city: 'Pune', state: 'Maharashtra' } } },
    { name: 'Admin User', email: 'admin@demo.com', phone: '9876543214', password: 'demo123', role: 'admin', verified: true }
  ];

  const samplePrices = [
    { commodity: 'Wheat', category: 'grains', market: 'Pune Mandi', state: 'Maharashtra', district: 'Pune', minPrice: 1800, maxPrice: 2200, modalPrice: 2000, priceUnit: 'per quintal', priceDate: new Date() },
    { commodity: 'Rice', category: 'grains', market: 'Mumbai Mandi', state: 'Maharashtra', district: 'Mumbai', minPrice: 2500, maxPrice: 3000, modalPrice: 2750, priceUnit: 'per quintal', priceDate: new Date() },
    { commodity: 'Tomato', category: 'vegetables', market: 'Nashik Mandi', state: 'Maharashtra', district: 'Nashik', minPrice: 15, maxPrice: 25, modalPrice: 20, priceUnit: 'per kg', priceDate: new Date() },
    { commodity: 'Onion', category: 'vegetables', market: 'Nashik Mandi', state: 'Maharashtra', district: 'Nashik', minPrice: 20, maxPrice: 35, modalPrice: 28, priceUnit: 'per kg', priceDate: new Date() },
    { commodity: 'Potato', category: 'vegetables', market: 'Pune Mandi', state: 'Maharashtra', district: 'Pune', minPrice: 12, maxPrice: 18, modalPrice: 15, priceUnit: 'per kg', priceDate: new Date() },
    { commodity: 'Sugarcane', category: 'other', market: 'Kolhapur Mandi', state: 'Maharashtra', district: 'Kolhapur', minPrice: 280, maxPrice: 320, modalPrice: 300, priceUnit: 'per quintal', priceDate: new Date() },
    { commodity: 'Soybean', category: 'pulses', market: 'Latur Mandi', state: 'Maharashtra', district: 'Latur', minPrice: 4200, maxPrice: 4800, modalPrice: 4500, priceUnit: 'per quintal', priceDate: new Date() },
    { commodity: 'Cotton', category: 'other', market: 'Akola Mandi', state: 'Maharashtra', district: 'Akola', minPrice: 6000, maxPrice: 7000, modalPrice: 6500, priceUnit: 'per quintal', priceDate: new Date() }
  ];

  // Seed users
  for (const userData of demoUsers) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password, salt);
    db.createUser({ ...userData, password: hashedPassword });
  }

  // Seed prices
  samplePrices.forEach(price => db.createPrice(price));

  // Seed sample products from farmer
  const farmerUser = db.findUserByEmail('farmer@demo.com');
  if (farmerUser) {
    const sampleProducts = [
      { name: 'Basmati Rice', category: 'grains', description: 'Premium quality Basmati rice, freshly harvested. Long grain, aromatic variety.', quantity: { value: 500, unit: 'kg' }, price: 55, priceUnit: 'per kg', qualityGrade: 'A', organic: false, location: { district: 'Ahmednagar', state: 'Maharashtra' }, status: 'available', seller: farmerUser._id, sellerType: 'farmer' },
      { name: 'Fresh Tomatoes', category: 'vegetables', description: 'Farm fresh tomatoes. Perfect for wholesale. Harvested this week.', quantity: { value: 200, unit: 'kg' }, price: 22, priceUnit: 'per kg', qualityGrade: 'A', organic: true, location: { district: 'Ahmednagar', state: 'Maharashtra' }, status: 'available', seller: farmerUser._id, sellerType: 'farmer' },
      { name: 'Wheat (Lokwan)', category: 'grains', description: 'High quality Lokwan wheat. Ideal for flour mills and bakeries.', quantity: { value: 1000, unit: 'kg' }, price: 22, priceUnit: 'per kg', qualityGrade: 'B', organic: false, location: { district: 'Ahmednagar', state: 'Maharashtra' }, status: 'available', seller: farmerUser._id, sellerType: 'farmer' },
      { name: 'Red Onion', category: 'vegetables', description: 'Premium red onion from Nashik region. Low moisture, high shelf life.', quantity: { value: 800, unit: 'kg' }, price: 30, priceUnit: 'per kg', qualityGrade: 'A', organic: false, location: { district: 'Nashik', state: 'Maharashtra' }, status: 'available', seller: farmerUser._id, sellerType: 'farmer' }
    ];
    sampleProducts.forEach(p => db.createProduct(p));
  }

  console.log('💾 Auto-seeded demo data: 5 users, 8 market prices, 4 products');
};

// Initialize express app
const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve the frontend HTML from /public
app.use(express.static(path.join(__dirname, 'public')));


// Make io accessible to routes
app.set('io', io);
app.set('db', db);

console.log('✅ Using In-Memory Database (No MongoDB required!)');

// Socket.io connection
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// ==================== AUTH MIDDLEWARE ====================
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = db.findUserById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    const { password, ...userWithoutPassword } = user;
    req.user = userWithoutPassword;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `User role '${req.user.role}' is not authorized to access this route`
      });
    }
    next();
  };
};

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

// ==================== AUTH ROUTES ====================
// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, phone, password, role, ...roleSpecificData } = req.body;

    // Check if user exists
    const existingUser = db.findUserByEmail(email) || db.findUserByPhone(phone);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email or phone already exists'
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const userData = {
      name,
      email,
      phone,
      password: hashedPassword,
      role: role || 'farmer',
      verified: false
    };

    // Add role-specific data
    if (role === 'farmer' && roleSpecificData.farmerDetails) {
      userData.farmerDetails = roleSpecificData.farmerDetails;
    } else if (role === 'fpo' && roleSpecificData.fpoDetails) {
      userData.fpoDetails = roleSpecificData.fpoDetails;
    } else if ((role === 'wholesaler' || role === 'retailer') && roleSpecificData.buyerDetails) {
      userData.buyerDetails = roleSpecificData.buyerDetails;
    }

    const user = db.createUser(userData);
    const token = generateToken(user._id);

    const { password: _, ...userResponse } = user;

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: userResponse,
        token
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: error.message
    });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    const user = db.findUserByEmail(email);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const token = generateToken(user._id);
    const { password: _, ...userResponse } = user;

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: userResponse,
        token
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed',
      error: error.message
    });
  }
});

// Get current user
app.get('/api/auth/me', protect, async (req, res) => {
  try {
    res.json({
      success: true,
      data: req.user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user data',
      error: error.message
    });
  }
});

// ==================== USER ROUTES ====================
app.get('/api/users/profile', protect, async (req, res) => {
  try {
    res.json({
      success: true,
      data: req.user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch profile',
      error: error.message
    });
  }
});

app.put('/api/users/profile', protect, async (req, res) => {
  try {
    const allowedFields = ['name', 'phone', 'avatar', 'farmerDetails', 'fpoDetails', 'buyerDetails'];
    const updateData = {};

    Object.keys(req.body).forEach(key => {
      if (allowedFields.includes(key)) {
        updateData[key] = req.body[key];
      }
    });

    const user = db.updateUser(req.user._id, updateData);

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update profile',
      error: error.message
    });
  }
});

// ==================== PRODUCT ROUTES ====================
app.get('/api/products', async (req, res) => {
  try {
    const { category, status, minPrice, maxPrice, state, district, seller, search, page = 1, limit = 12 } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (status) filter.status = status;
    if (state) filter.state = state;
    if (district) filter.district = district;
    if (seller) filter.seller = seller;
    if (minPrice) filter.minPrice = Number(minPrice);
    if (maxPrice) filter.maxPrice = Number(maxPrice);
    if (search) filter.search = search;

    let products = db.findProducts(filter);
    products = db.populateProducts(products);

    const total = products.length;
    const skip = (page - 1) * limit;
    const paginatedProducts = products.slice(skip, skip + Number(limit));

    res.json({
      success: true,
      count: paginatedProducts.length,
      total,
      pages: Math.ceil(total / limit),
      currentPage: Number(page),
      data: paginatedProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch products',
      error: error.message
    });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = db.findProductById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    db.incrementProductViews(req.params.id);

    const populatedProduct = {
      ...product,
      seller: db.populateUser(product.seller)
    };

    res.json({
      success: true,
      data: populatedProduct
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch product',
      error: error.message
    });
  }
});

app.post('/api/products', protect, authorize('farmer', 'fpo'), async (req, res) => {
  try {
    const productData = {
      ...req.body,
      seller: req.user._id,
      sellerType: req.user.role,
      status: 'available'
    };

    if (!productData.location && req.user.farmerDetails?.location) {
      productData.location = req.user.farmerDetails.location;
    }

    const product = db.createProduct(productData);

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create product',
      error: error.message
    });
  }
});

app.put('/api/products/:id', protect, async (req, res) => {
  try {
    let product = db.findProductById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    if (product.seller !== req.user._id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this product'
      });
    }

    product = db.updateProduct(req.params.id, req.body);

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update product',
      error: error.message
    });
  }
});

app.delete('/api/products/:id', protect, async (req, res) => {
  try {
    const product = db.findProductById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    if (product.seller !== req.user._id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this product'
      });
    }

    db.deleteProduct(req.params.id);

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete product',
      error: error.message
    });
  }
});

// ==================== ORDER ROUTES ====================
app.get('/api/orders', protect, async (req, res) => {
  try {
    const { status, role } = req.query;
    
    const filter = {};
    
    if (role === 'buyer') {
      filter.buyer = req.user._id;
    } else if (role === 'seller') {
      filter.seller = req.user._id;
    } else {
      filter.buyer = req.user._id;
      const sellerOrders = db.findOrders({ seller: req.user._id });
      const buyerOrders = db.findOrders(filter);
      let orders = [...buyerOrders, ...sellerOrders];
      
      if (status) {
        orders = orders.filter(o => o.status === status);
      }
      
      orders = db.populateOrders(orders).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      return res.json({
        success: true,
        count: orders.length,
        data: orders
      });
    }
    
    if (status) filter.status = status;

    let orders = db.findOrders(filter);
    orders = db.populateOrders(orders).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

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

app.get('/api/orders/:id', protect, async (req, res) => {
  try {
    const order = db.findOrderById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.buyer !== req.user._id && order.seller !== req.user._id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order'
      });
    }

    const populatedOrder = db.populateOrder(order);

    res.json({
      success: true,
      data: populatedOrder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order',
      error: error.message
    });
  }
});

app.post('/api/orders', protect, async (req, res) => {
  try {
    const { productId, quantity, deliveryAddress, notes } = req.body;

    const product = db.findProductById(productId);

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

    if (product.seller === req.user._id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot buy your own product'
      });
    }

    const totalPrice = product.price * quantity.value;

    const order = db.createOrder({
      buyer: req.user._id,
      seller: product.seller,
      product: productId,
      quantity,
      totalPrice,
      deliveryAddress,
      notes,
      status: 'pending',
      paymentStatus: 'pending'
    });

    if (quantity.value >= product.quantity.value) {
      db.updateProduct(productId, { status: 'reserved' });
    }

    const io = req.app.get('io');
    if (io) {
      io.emit('newOrder', {
        orderId: order._id,
        sellerId: product.seller,
        buyerId: req.user._id
      });
    }

    const populatedOrder = db.populateOrder(order);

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

app.put('/api/orders/:id/status', protect, async (req, res) => {
  try {
    const { status, note } = req.body;

    const order = db.findOrderById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.seller !== req.user._id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this order'
      });
    }

    const timeline = [...order.timeline, {
      status,
      timestamp: new Date(),
      note: note || `Order ${status}`
    }];

    const updatedOrder = db.updateOrder(req.params.id, { status, timeline });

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
      data: updatedOrder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update order status',
      error: error.message
    });
  }
});

// ==================== PRICE ROUTES ====================
app.get('/api/prices', async (req, res) => {
  try {
    const { commodity, state, district } = req.query;
    
    const filter = {};
    if (commodity) filter.commodity = commodity;
    if (state) filter.state = state;
    if (district) filter.district = district;

    const prices = db.findPrices(filter).slice(0, 50);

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

app.post('/api/prices/seed', async (req, res) => {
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
        priceUnit: 'per quintal',
        priceDate: new Date()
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
        priceUnit: 'per quintal',
        priceDate: new Date()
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
        priceUnit: 'per kg',
        priceDate: new Date()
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
        priceUnit: 'per kg',
        priceDate: new Date()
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
        priceUnit: 'per kg',
        priceDate: new Date()
      },
      {
        commodity: 'Sugarcane',
        category: 'other',
        market: 'Kolhapur Mandi',
        state: 'Maharashtra',
        district: 'Kolhapur',
        minPrice: 280,
        maxPrice: 320,
        modalPrice: 300,
        priceUnit: 'per quintal',
        priceDate: new Date()
      }
    ];

    db.clearPrices();
    samplePrices.forEach(price => db.createPrice(price));

    res.json({
      success: true,
      message: 'Sample prices seeded successfully',
      data: samplePrices
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to seed prices',
      error: error.message
    });
  }
});

// ==================== ADMIN ROUTES ====================
app.get('/api/admin/stats', protect, authorize('admin'), async (req, res) => {
  try {
    const users = db.getAllUsers();
    const allProducts = db.findProducts();
    const allOrders = db.findOrders();

    const stats = {
      users: {
        total: users.length,
        farmers: users.filter(u => u.role === 'farmer').length,
        fpos: users.filter(u => u.role === 'fpo').length,
        wholesalers: users.filter(u => u.role === 'wholesaler').length,
        retailers: users.filter(u => u.role === 'retailer').length,
        verified: users.filter(u => u.verified).length
      },
      products: {
        total: allProducts.length,
        available: allProducts.filter(p => p.status === 'available').length,
        sold: allProducts.filter(p => p.status === 'sold').length
      },
      orders: {
        total: allOrders.length,
        pending: allOrders.filter(o => o.status === 'pending').length,
        confirmed: allOrders.filter(o => o.status === 'confirmed').length,
        delivered: allOrders.filter(o => o.status === 'delivered').length,
        cancelled: allOrders.filter(o => o.status === 'cancelled').length
      }
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics',
      error: error.message
    });
  }
});

app.get('/api/admin/users', protect, authorize('admin'), async (req, res) => {
  try {
    const users = db.getAllUsers().map(u => {
      const { password, ...userWithoutPassword } = u;
      return userWithoutPassword;
    });

    res.json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch users',
      error: error.message
    });
  }
});

app.put('/api/admin/users/:id/verify', protect, authorize('admin'), async (req, res) => {
  try {
    const user = db.updateUser(req.params.id, { verified: true });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User verified successfully',
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to verify user',
      error: error.message
    });
  }
});

// ==================== FPO ROUTES ====================
app.get('/api/fpo', async (req, res) => {
  try {
    const fpos = db.findFPOs();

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

app.post('/api/fpo', protect, authorize('fpo'), async (req, res) => {
  try {
    const fpoData = {
      ...req.body,
      admin: req.user._id
    };

    const fpo = db.createFPO(fpoData);

    db.updateUser(req.user._id, {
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

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Agrimitra API is running (In-Memory Mode)', database: 'In-Memory' });
});

// Serve frontend for all non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!', 
    error: process.env.NODE_ENV === 'development' ? err.message : undefined 
  });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, async () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`💾 Database: In-Memory (No MongoDB needed!)`);
  console.log(`🔗 Frontend: http://localhost:3000`);
  await autoSeed();
  console.log('\n✅ Agrimitra is LIVE! Open http://localhost:3000');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  Demo logins:');
  console.log('  Farmer     → farmer@demo.com   / demo123');
  console.log('  Wholesaler → buyer@demo.com    / demo123');
  console.log('  Admin      → admin@demo.com    / demo123');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
});

module.exports = { app, io };
