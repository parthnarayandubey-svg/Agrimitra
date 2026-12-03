# 🚀 Agrimitra - Quick Start Guide

## Prerequisites

Before you start, make sure you have:

1. **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** - [Download here](https://www.mongodb.com/try/download/community)
   - Or use MongoDB Atlas (cloud)
3. **Git** (optional) - [Download here](https://git-scm.com/)

## 🏃 Quick Start (5 minutes)

### Step 1: Start MongoDB

**Option A - Local MongoDB:**
```bash
# Start MongoDB service
mongod
```

**Option B - MongoDB Atlas:**
- Create a free cluster at mongodb.com/atlas
- Get your connection string
- Update `server/.env` with your MongoDB URI

### Step 2: Install Dependencies

Open terminal in the project folder:

```bash
# Install all dependencies
npm install

# Install backend
cd server
npm install

# Install frontend
cd ../client
npm install
cd ..
```

### Step 3: Seed Database with Demo Data

```bash
cd server
node seed.js
cd ..
```

This creates 5 demo accounts:
- **Farmer**: farmer@demo.com / demo123
- **FPO**: fpo@demo.com / demo123
- **Wholesaler**: buyer@demo.com / demo123
- **Retailer**: retailer@demo.com / demo123
- **Admin**: admin@demo.com / demo123

### Step 4: Start the Application

**Option A - Start Everything (Recommended):**
```bash
npm run dev
```

**Option B - Start Separately:**
```bash
# Terminal 1 - Backend
cd server
npm start

# Terminal 2 - Frontend
cd client
npm start
```

**Option C - Use Batch File (Windows):**
```bash
START_APP.bat
```

### Step 5: Access the App

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## 🎯 Test the Application

### As a Farmer:
1. Login with `farmer@demo.com` / `demo123`
2. Click "List New Product"
3. Fill in product details
4. View your products on Dashboard
5. Check Orders for incoming purchase requests

### As a Wholesaler/Retailer:
1. Login with `buyer@demo.com` / `demo123`
2. Browse Marketplace
3. Click on any product
4. Place an order
5. Track order status in Orders page

### As Admin:
1. Login with `admin@demo.com` / `demo123`
2. Access Admin Dashboard
3. View platform statistics
4. Verify users

## 📱 Key Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | / | Landing page with features |
| Marketplace | /marketplace | Browse all products |
| Dashboard | /dashboard | Role-specific dashboard |
| Orders | /orders | View and manage orders |
| Profile | /profile | User profile details |
| Admin | /admin | Admin panel (admin only) |

## 🔑 API Endpoints

Test these with Postman or cURL:

### Health Check
```bash
GET http://localhost:5000/api/health
```

### Register User
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Farmer",
  "email": "john@example.com",
  "phone": "9876543215",
  "password": "password123",
  "role": "farmer"
}
```

### Login
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "farmer@demo.com",
  "password": "demo123"
}
```

### Get Products
```bash
GET http://localhost:5000/api/products
```

### Get Market Prices
```bash
GET http://localhost:5000/api/prices
```

## 🛠️ Common Issues & Solutions

### MongoDB Connection Error
**Problem**: `MongoServerError: connect ECONNREFUSED`

**Solution**:
1. Make sure MongoDB is running: `mongod`
2. Check MongoDB URI in `server/.env`
3. If using Atlas, whitelist your IP address

### Port Already in Use
**Problem**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solution**:
1. Stop the existing process using that port
2. Or change PORT in `server/.env`

### React App Not Starting
**Problem**: `Command not found: react-scripts`

**Solution**:
```bash
cd client
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors
**Problem**: Frontend can't connect to backend

**Solution**:
- Backend already has CORS enabled
- Check that CLIENT_URL in `server/.env` matches your frontend URL
- Default: `CLIENT_URL=http://localhost:3000`

## 📂 Project Structure

```
agrimitra/
├── client/                 # React Frontend (Port 3000)
│   ├── src/
│   │   ├── components/     # Navbar, etc.
│   │   ├── contexts/       # Auth context
│   │   ├── pages/          # All pages
│   │   └── App.js          # Main app component
│   └── package.json
├── server/                 # Express Backend (Port 5000)
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Auth middleware
│   ├── seed.js             # Database seeder
│   └── index.js            # Server entry
├── .gitignore
├── package.json            # Root package
├── README.md               # Full documentation
└── QUICKSTART.md           # This file
```

## 🎨 Customization

### Change Colors
Edit `client/src/index.css`:
```css
:root {
  --primary: #10b981;      /* Change to your color */
  --primary-dark: #059669; /* Darker shade */
}
```

### Add New User Role
1. Update `server/models/User.js` - add role to enum
2. Update `client/src/pages/RegisterPage.js` - add to roles array
3. Create role-specific features

### Add New Product Category
1. Update `server/models/Product.js` - add to category enum
2. Update `client/src/pages/MarketplacePage.js` - add to categories array

## 📊 Database Collections

- **users** - All user accounts
- **products** - Product listings
- **orders** - Order records
- **fpos** - FPO organizations
- **marketprices** - Mandi price data

## 🧪 Testing Tips

1. **Clear Database**: Delete all data and reseed
   ```bash
   cd server
   node seed.js
   ```

2. **Check Database**: Use MongoDB Compass
   - Connect to: `mongodb://localhost:27017/agrimitra`

3. **API Testing**: Use Postman or Thunder Client

## 🚀 Deployment

### Deploy Backend (Render/Railway)
1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables
4. Deploy

### Deploy Frontend (Vercel/Netlify)
1. Build: `npm run build` (from client folder)
2. Deploy `client/build` folder
3. Set environment variable for API URL

## 📞 Support

If you face any issues:
1. Check this guide first
2. See main README.md
3. Check console logs for errors
4. Ensure all dependencies are installed

## 🎯 Next Steps

- Add payment integration (Razorpay/Stripe)
- Implement image upload (Cloudinary/AWS S3)
- Add SMS notifications (Twilio)
- Create mobile app version
- Add analytics dashboard

---

**Happy Building! 🌾**
