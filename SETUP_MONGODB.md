# 🗄️ MongoDB Setup Guide

## MongoDB is Required

Agrimitra uses MongoDB as its database. You have 3 options:

---

## Option 1: Install MongoDB Locally (Recommended for Development)

### Windows:

1. **Download MongoDB Community Server**
   - Visit: https://www.mongodb.com/try/download/community
   - Download Windows MSI installer
   - Choose "Complete" installation

2. **Install MongoDB**
   - Run the installer
   - Select "Install MongoDB as a Service"
   - Use default settings

3. **Verify Installation**
   ```bash
   mongod --version
   ```

4. **Start MongoDB Service**
   - MongoDB should auto-start as a Windows service
   - Or manually start:
   ```bash
   net start MongoDB
   ```

5. **Test Connection**
   ```bash
   mongosh
   # You should see MongoDB shell
   ```

### Mac:

```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Verify
mongosh
```

### Linux (Ubuntu/Debian):

```bash
# Import MongoDB public key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Verify
mongosh
```

---

## Option 2: Use MongoDB Atlas (Free Cloud Database)

### Setup Steps:

1. **Create Account**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up for free

2. **Create Cluster**
   - Click "Build a Database"
   - Choose "FREE" (M0 Sandbox)
   - Select a cloud provider & region (closest to you)
   - Click "Create"

3. **Configure Access**
   - **Database Access**: Create a user with password
   - **Network Access**: Add IP Address
     - For development: Use `0.0.0.0/0` (allow all)
     - For production: Whitelist specific IPs

4. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://username:password@cluster.mongodb.net/`

5. **Update `.env` File**
   ```
   MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/agrimitra?retryWrites=true&w=majority
   ```

---

## Option 3: Use Docker (Advanced)

```bash
# Run MongoDB in Docker container
docker run -d -p 27017:27017 --name agrimitra-mongo mongo:latest

# Verify
docker ps
```

---

## 🔧 Configure Agrimitra

After MongoDB is running, update `server/.env`:

```env
# Local MongoDB
MONGODB_URI=mongodb://localhost:27017/agrimitra

# OR MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/agrimitra
```

---

## ✅ Verify Connection

```bash
# From server folder
cd server
node seed.js

# You should see:
# ✅ Connected to MongoDB
# ✅ Created 5 demo users
# ✅ Created 6 market prices
```

---

## 🛠️ Troubleshooting

### "ECONNREFUSED" Error

**Cause**: MongoDB is not running

**Solution**:
- Windows: `net start MongoDB`
- Mac/Linux: `sudo systemctl start mongod`
- Check if service is running

### "Authentication Failed" (Atlas)

**Cause**: Wrong credentials or IP not whitelisted

**Solution**:
- Double-check username/password in connection string
- Whitelist your IP in Network Access
- URL-encode special characters in password

### Port Already in Use

**Cause**: Another MongoDB instance running

**Solution**:
```bash
# Windows
netstat -ano | findstr :27017
taskkill /PID <process_id> /F

# Mac/Linux
lsof -i :27017
kill -9 <process_id>
```

---

## 📊 MongoDB Tools

### MongoDB Compass (GUI)
- Download: https://www.mongodb.com/products/compass
- Connect to: `mongodb://localhost:27017`
- Browse collections visually

### MongoDB Shell
```bash
# Connect
mongosh

# Show databases
show dbs

# Use agrimitra database
use agrimitra

# Show collections
show collections

# View users
db.users.find()

# View products
db.products.find()

# Clear all data (careful!)
db.users.deleteMany({})
db.products.deleteMany({})
```

---

## 🎯 Ready to Start!

Once MongoDB is running and configured:

1. Seed the database:
   ```bash
   cd server
   node seed.js
   ```

2. Start the app:
   ```bash
   cd ..
   npm run dev
   ```

3. Access:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

---

## 🔐 Demo Accounts

After seeding, use these to login:

| Role | Email | Password |
|------|-------|----------|
| Farmer | farmer@demo.com | demo123 |
| FPO | fpo@demo.com | demo123 |
| Wholesaler | buyer@demo.com | demo123 |
| Retailer | retailer@demo.com | demo123 |
| Admin | admin@demo.com | demo123 |

---

**Need Help?** Check QUICKSTART.md for more details!
