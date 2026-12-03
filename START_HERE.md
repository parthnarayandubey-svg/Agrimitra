# 🌾 START HERE - Agrimitra Setup Guide

## 🎉 Welcome to Agrimitra!

Your complete agricultural trading platform is ready. Follow these steps to get it running.

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:

- [ ] **Node.js installed** (v14 or higher)
  - Check: Open terminal and run `node --version`
  - If not installed: [Download here](https://nodejs.org/)

- [ ] **MongoDB running**
  - Option 1: Install locally (see `SETUP_MONGODB.md`)
  - Option 2: Use MongoDB Atlas (free cloud) (see `SETUP_MONGODB.md`)

---

## 🚀 Quick Start (3 Steps)

### Step 1: Install MongoDB

**Choose ONE option:**

#### Option A: Local MongoDB (Recommended for beginners)
1. Download from: https://www.mongodb.com/try/download/community
2. Install with default settings
3. MongoDB should auto-start
4. Verify by opening MongoDB Compass

#### Option B: MongoDB Atlas (Cloud - Free)
1. Create account at: https://www.mongodb.com/cloud/atlas/register
2. Create a free cluster (M0)
3. Create database user
4. Whitelist IP: `0.0.0.0/0` (for development)
5. Get connection string
6. Update `server/.env` with your connection string

**Need help?** See detailed instructions in `SETUP_MONGODB.md`

---

### Step 2: Seed Database

Open terminal in the agrimitra folder and run:

```bash
cd server
node seed.js
```

✅ You should see:
```
✅ Connected to MongoDB
✅ Created 5 demo users
✅ Created 6 market prices
🎉 Database seeded successfully!
```

If you see errors, check `SETUP_MONGODB.md` for troubleshooting.

---

### Step 3: Start the Application

From the agrimitra folder:

```bash
npm run dev
```

This starts:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000

**Windows Users**: You can also double-click `START_APP.bat`

---

## ✅ Verify It's Working

1. **Open browser** to: http://localhost:3000
2. You should see the Agrimitra homepage
3. Click **"Login"**
4. Use demo credentials:
   - Email: `farmer@demo.com`
   - Password: `demo123`
5. You'll see the farmer dashboard!

---

## 🎮 Test the Platform

### Test as Farmer:
1. Login: `farmer@demo.com` / `demo123`
2. Click **"List New Product"**
3. Fill the form:
   - Name: "Basmati Rice"
   - Category: Grains
   - Price: 50
   - Quantity: 100 kg
4. Click **"List Product"**
5. See it on your dashboard!

### Test as Buyer:
1. Logout (top right)
2. Login: `buyer@demo.com` / `demo123`
3. Click **"Marketplace"**
4. Click on any product
5. Fill order form and submit
6. Check **"Orders"** page

### Test as Admin:
1. Logout
2. Login: `admin@demo.com` / `demo123`
3. Click **"Admin Panel"**
4. See platform statistics

---

## 📱 Available Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| 👨‍🌾 Farmer | farmer@demo.com | demo123 |
| 🤝 FPO | fpo@demo.com | demo123 |
| 🏭 Wholesaler | buyer@demo.com | demo123 |
| 🏪 Retailer | retailer@demo.com | demo123 |
| ⚙️ Admin | admin@demo.com | demo123 |

---

## 🗺️ Page Navigation

| Page | What You Can Do |
|------|----------------|
| **Home** | See features, get started |
| **Marketplace** | Browse products, filter by category/price |
| **Dashboard** | View your products/orders |
| **Add Product** | List new products (Farmers/FPOs) |
| **Orders** | Manage orders |
| **Profile** | View your account details |
| **Admin** | Platform management (Admin only) |

---

## 🛠️ Troubleshooting

### "MongoDB connection refused"
**Problem**: MongoDB isn't running

**Solutions**:
- **Windows**: Run `net start MongoDB` in cmd (as admin)
- **Mac**: Run `brew services start mongodb-community`
- **Linux**: Run `sudo systemctl start mongod`
- **Cloud**: Use MongoDB Atlas instead

### "Port 3000 or 5000 already in use"
**Problem**: Another app is using the port

**Solution**:
- Close other apps using those ports
- Or kill the process (see QUICKSTART.md)

### "npm command not found"
**Problem**: Node.js not installed

**Solution**:
- Install Node.js from nodejs.org
- Restart your terminal

### Pages not loading/blank screen
**Problem**: Dependencies not installed

**Solution**:
```bash
# Install all dependencies
npm install
cd server && npm install
cd ../client && npm install
```

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| **START_HERE.md** | ⭐ This file - Quick setup |
| **PROJECT_SUMMARY.md** | Complete project overview |
| **QUICKSTART.md** | Detailed setup guide |
| **SETUP_MONGODB.md** | MongoDB installation |
| **README.md** | Full documentation |
| **HACKATHON_BRIEF.md** | Project pitch & brief |

---

## 🎯 What's Built

### ✅ Frontend (React)
- 10 fully functional pages
- Beautiful, responsive design
- User authentication
- Role-based routing
- Real-time updates

### ✅ Backend (Node.js + Express)
- 25+ API endpoints
- JWT authentication
- MongoDB integration
- Order management system
- Admin controls

### ✅ Database (MongoDB)
- 5 collections
- Complete data models
- Demo data seeded
- Relationships configured

---

## 🚀 Ready for Hackathon!

This is a **complete, working project** with:
- ✅ All features implemented
- ✅ Professional UI/UX
- ✅ Clean, documented code
- ✅ Demo data ready
- ✅ Presentation materials

---

## 💡 Tips for Success

1. **Demo Order**: Always demo in this sequence:
   - Show homepage → marketplace
   - Login as farmer → list product
   - Login as buyer → place order
   - Login as admin → show stats

2. **Have Backup**: Keep MongoDB Atlas ready as backup

3. **Practice**: Run through the demo flow 2-3 times before presentation

4. **Screenshots**: Take screenshots for presentation slides

---

## 🎓 Next Steps

After getting familiar with the app:

1. Read `HACKATHON_BRIEF.md` for pitch points
2. Review `PROJECT_SUMMARY.md` for technical details
3. Test all user flows
4. Prepare your demo script
5. Consider deployment (see README.md)

---

## ❓ Need Help?

If stuck:
1. Check the specific guide (MongoDB, Quickstart, etc.)
2. Read error messages carefully
3. Verify prerequisites are installed
4. Try restarting services

---

## 🎊 You're All Set!

Your agricultural trading platform is ready to:
- ✅ Demo at hackathons
- ✅ Deploy to production
- ✅ Extend with new features
- ✅ Present to judges/investors

**Built with ❤️ for making agriculture better! 🌾**

---

**Start the app now:**
```bash
npm run dev
```

**Then visit:** http://localhost:3000

Good luck! 🚀
