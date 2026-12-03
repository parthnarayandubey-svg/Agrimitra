const bcrypt = require('bcryptjs');
const db = require('./database/inMemoryDB');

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

const seedDatabase = async () => {
  try {
    console.log('🌾 Seeding In-Memory Database...\n');

    // Clear existing data
    db.clearAll();
    console.log('🗑️  Cleared existing data');

    // Create demo users with hashed passwords
    console.log('\n👥 Creating demo users...');
    for (const userData of demoUsers) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(userData.password, salt);
      
      const user = db.createUser({
        ...userData,
        password: hashedPassword
      });
      
      console.log(`   ✅ Created ${userData.role}: ${userData.email}`);
    }

    // Create market prices
    console.log('\n💰 Creating market prices...');
    samplePrices.forEach(price => {
      db.createPrice(price);
      console.log(`   ✅ ${price.commodity} - ₹${price.modalPrice} ${price.priceUnit}`);
    });

    console.log('\n🎉 Database seeded successfully!\n');
    console.log('═══════════════════════════════════════');
    console.log('         Demo Login Credentials        ');
    console.log('═══════════════════════════════════════');
    demoUsers.forEach(user => {
      console.log(`${user.role.toUpperCase().padEnd(12)} ${user.email.padEnd(25)} demo123`);
    });
    console.log('═══════════════════════════════════════\n');

    console.log('✅ Ready! Now start the server with: npm start\n');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};

seedDatabase();
