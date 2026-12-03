const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const MarketPrice = require('./models/MarketPrice');

dotenv.config();

// Demo users data
const demoUsers = [
  {
    name: 'Farmer Demo',
    email: 'farmer@demo.com',
    phone: '9876543210',
    password: 'demo123',
    role: 'farmer',
    verified: true,
    farmerDetails: {
      landArea: 5,
      location: {
        village: 'Shirdi',
        district: 'Ahmednagar',
        state: 'Maharashtra',
        pincode: '423109'
      },
      crops: ['wheat', 'rice', 'sugarcane']
    }
  },
  {
    name: 'FPO Demo',
    email: 'fpo@demo.com',
    phone: '9876543211',
    password: 'demo123',
    role: 'fpo',
    verified: true,
    fpoDetails: {
      registrationNumber: 'FPO2024001',
      headOffice: 'Pune, Maharashtra',
      memberCount: 50,
      description: 'Farmers Producer Organization serving 50+ farmers'
    }
  },
  {
    name: 'Wholesaler Demo',
    email: 'buyer@demo.com',
    phone: '9876543212',
    password: 'demo123',
    role: 'wholesaler',
    verified: true,
    buyerDetails: {
      businessName: 'Maharashtra Traders',
      gstNumber: 'GST1234567890',
      address: {
        street: 'Market Road',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001'
      },
      businessType: 'Wholesale Trading'
    }
  },
  {
    name: 'Retailer Demo',
    email: 'retailer@demo.com',
    phone: '9876543213',
    password: 'demo123',
    role: 'retailer',
    verified: true,
    buyerDetails: {
      businessName: 'Fresh Mart',
      gstNumber: 'GST9876543210',
      address: {
        street: 'Main Street',
        city: 'Pune',
        state: 'Maharashtra',
        pincode: '411001'
      },
      businessType: 'Retail Store'
    }
  },
  {
    name: 'Admin User',
    email: 'admin@demo.com',
    phone: '9876543214',
    password: 'demo123',
    role: 'admin',
    verified: true
  }
];

// Sample market prices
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
    priceUnit: 'per quintal'
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/agrimitra');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await MarketPrice.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create demo users
    const createdUsers = await User.insertMany(demoUsers);
    console.log(`✅ Created ${createdUsers.length} demo users`);

    // Create market prices
    const createdPrices = await MarketPrice.insertMany(samplePrices);
    console.log(`✅ Created ${createdPrices.length} market prices`);

    console.log('\n🎉 Database seeded successfully!\n');
    console.log('Demo Login Credentials:');
    console.log('------------------------');
    demoUsers.forEach(user => {
      console.log(`${user.role.toUpperCase()}: ${user.email} / demo123`);
    });
    console.log('------------------------\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
