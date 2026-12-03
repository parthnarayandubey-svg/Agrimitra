# 🌾 Agrimitra - Friend of Agriculture

A comprehensive digital platform connecting farmers, FPOs, wholesalers, and retailers to enable transparent, efficient, and fair agricultural trade.

## 🚀 Features

- **Multi-role Authentication**: Farmers, FPOs, Wholesalers, Retailers, Admin
- **Smart Marketplace**: Browse and filter products by category, price, location
- **Real-time Market Prices**: Live mandi price updates
- **Order Management**: Complete order lifecycle tracking
- **Product Listings**: Farmers/FPOs can list their produce with details
- **Admin Dashboard**: Platform oversight and user verification
- **Responsive Design**: Works seamlessly on desktop and mobile

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router v6
- Axios
- Socket.IO Client
- Lucide React Icons

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Socket.IO
- bcryptjs

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   cd agrimitra
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install

   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Configure Environment**
   - Copy `server/.env.example` to `server/.env`
   - Update MongoDB URI and other configs as needed
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/agrimitra
   JWT_SECRET=your_secret_key
   CLIENT_URL=http://localhost:3000
   ```

4. **Start MongoDB**
   ```bash
   mongod
   ```

5. **Seed Market Prices (Optional)**
   ```bash
   # In a separate terminal, once server is running
   curl -X POST http://localhost:5000/api/prices/seed
   ```

6. **Run the application**
   ```bash
   # From root directory
   npm run dev
   ```

   This runs both frontend (port 3000) and backend (port 5000) concurrently.

   Or run separately:
   ```bash
   # Terminal 1 - Backend
   npm run server

   # Terminal 2 - Frontend
   npm run client
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 👥 Demo Accounts

Use these credentials for quick testing:

| Role | Email | Password |
|------|-------|----------|
| Farmer | farmer@demo.com | demo123 |
| Wholesaler | buyer@demo.com | demo123 |
| Admin | admin@demo.com | demo123 |

*Note: Create these accounts first through the registration page, or seed them manually in MongoDB*

## 📁 Project Structure

```
agrimitra/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # Reusable components
│       ├── contexts/       # React contexts (Auth)
│       ├── pages/          # Page components
│       ├── App.js
│       └── index.js
├── server/                 # Express backend
│   ├── middleware/         # Auth middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   └── index.js
├── HACKATHON_BRIEF.md      # Project documentation
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Farmer/FPO only)
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Orders
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id/status` - Update order status

### Market Prices
- `GET /api/prices` - Get market prices
- `POST /api/prices/seed` - Seed sample data

### Admin
- `GET /api/admin/stats` - Platform statistics
- `GET /api/admin/users` - All users
- `PUT /api/admin/users/:id/verify` - Verify user

## 🎯 Key User Flows

### Farmer Journey
1. Register as Farmer
2. Complete profile with land details
3. List products on marketplace
4. Receive and manage orders
5. Track sales and earnings

### Buyer Journey
1. Register as Wholesaler/Retailer
2. Browse marketplace
3. Filter by category, price, location
4. View real-time market prices
5. Place orders directly with farmers
6. Track order status

### Admin Journey
1. Login to admin panel
2. View platform statistics
3. Verify new users
4. Monitor transactions
5. Resolve disputes

## 🚀 Deployment

### Backend (Render/Railway/Heroku)
1. Set environment variables
2. Deploy from GitHub
3. Ensure MongoDB connection

### Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy `client/build` folder
3. Update API proxy settings

## 📝 License

MIT License - feel free to use this project for learning or hackathons!

## 👥 Team

Built for hackathon submission

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

---

**Agrimitra** - Empowering farmers, connecting markets. 🌾
