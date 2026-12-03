// In-Memory Database - No MongoDB Required!
// This simulates MongoDB collections using JavaScript objects

class InMemoryDatabase {
  constructor() {
    this.users = [];
    this.products = [];
    this.orders = [];
    this.prices = [];
    this.fpos = [];
    this.autoIncrementIds = {
      users: 1,
      products: 1,
      orders: 1,
      prices: 1,
      fpos: 1
    };
  }

  // Generate unique ID
  generateId(collection) {
    return `${collection}_${this.autoIncrementIds[collection]++}`;
  }

  // Users
  createUser(userData) {
    const user = {
      _id: this.generateId('users'),
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.users.push(user);
    return user;
  }

  findUserByEmail(email) {
    return this.users.find(u => u.email === email);
  }

  findUserByPhone(phone) {
    return this.users.find(u => u.phone === phone);
  }

  findUserById(id) {
    return this.users.find(u => u._id === id);
  }

  updateUser(id, updates) {
    const index = this.users.findIndex(u => u._id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...updates, updatedAt: new Date() };
      return this.users[index];
    }
    return null;
  }

  getAllUsers() {
    return this.users;
  }

  // Products
  createProduct(productData) {
    const product = {
      _id: this.generateId('products'),
      ...productData,
      views: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.products.push(product);
    return product;
  }

  findProducts(filter = {}) {
    return this.products.filter(product => {
      if (filter.status && product.status !== filter.status) return false;
      if (filter.category && product.category !== filter.category) return false;
      if (filter.seller && product.seller !== filter.seller) return false;
      if (filter.minPrice && product.price < filter.minPrice) return false;
      if (filter.maxPrice && product.price > filter.maxPrice) return false;
      if (filter.state && product.location?.state !== filter.state) return false;
      if (filter.district && product.location?.district !== filter.district) return false;
      if (filter.search) {
        const searchLower = filter.search.toLowerCase();
        const matchName = product.name.toLowerCase().includes(searchLower);
        const matchDesc = product.description.toLowerCase().includes(searchLower);
        const matchCategory = product.category.toLowerCase().includes(searchLower);
        if (!matchName && !matchDesc && !matchCategory) return false;
      }
      return true;
    });
  }

  findProductById(id) {
    return this.products.find(p => p._id === id);
  }

  updateProduct(id, updates) {
    const index = this.products.findIndex(p => p._id === id);
    if (index !== -1) {
      this.products[index] = { ...this.products[index], ...updates, updatedAt: new Date() };
      return this.products[index];
    }
    return null;
  }

  deleteProduct(id) {
    const index = this.products.findIndex(p => p._id === id);
    if (index !== -1) {
      this.products.splice(index, 1);
      return true;
    }
    return false;
  }

  countProducts(filter = {}) {
    return this.findProducts(filter).length;
  }

  incrementProductViews(id) {
    const product = this.findProductById(id);
    if (product) {
      product.views = (product.views || 0) + 1;
    }
  }

  // Orders
  createOrder(orderData) {
    const orderNumber = `AGM${Date.now()}${String(this.orders.length + 1).padStart(4, '0')}`;
    const order = {
      _id: this.generateId('orders'),
      orderNumber,
      ...orderData,
      timeline: orderData.timeline || [{
        status: 'pending',
        timestamp: new Date(),
        note: 'Order placed'
      }],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.orders.push(order);
    return order;
  }

  findOrders(filter = {}) {
    return this.orders.filter(order => {
      if (filter.buyer && order.buyer !== filter.buyer) return false;
      if (filter.seller && order.seller !== filter.seller) return false;
      if (filter.status && order.status !== filter.status) return false;
      return true;
    });
  }

  findOrderById(id) {
    return this.orders.find(o => o._id === id);
  }

  updateOrder(id, updates) {
    const index = this.orders.findIndex(o => o._id === id);
    if (index !== -1) {
      this.orders[index] = { ...this.orders[index], ...updates, updatedAt: new Date() };
      return this.orders[index];
    }
    return null;
  }

  countOrders(filter = {}) {
    return this.findOrders(filter).length;
  }

  // Market Prices
  createPrice(priceData) {
    const price = {
      _id: this.generateId('prices'),
      ...priceData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.prices.push(price);
    return price;
  }

  findPrices(filter = {}) {
    return this.prices.filter(price => {
      if (filter.commodity) {
        const regex = new RegExp(filter.commodity, 'i');
        if (!regex.test(price.commodity)) return false;
      }
      if (filter.state) {
        const regex = new RegExp(filter.state, 'i');
        if (!regex.test(price.state)) return false;
      }
      if (filter.district) {
        const regex = new RegExp(filter.district, 'i');
        if (!regex.test(price.district)) return false;
      }
      return true;
    }).sort((a, b) => new Date(b.priceDate) - new Date(a.priceDate));
  }

  clearPrices() {
    this.prices = [];
  }

  // FPOs
  createFPO(fpoData) {
    const fpo = {
      _id: this.generateId('fpos'),
      ...fpoData,
      members: fpoData.members || [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.fpos.push(fpo);
    return fpo;
  }

  findFPOs() {
    return this.fpos;
  }

  findFPOById(id) {
    return this.fpos.find(f => f._id === id);
  }

  updateFPO(id, updates) {
    const index = this.fpos.findIndex(f => f._id === id);
    if (index !== -1) {
      this.fpos[index] = { ...this.fpos[index], ...updates, updatedAt: new Date() };
      return this.fpos[index];
    }
    return null;
  }

  // Populate references
  populateUser(userId) {
    if (!userId) return null;
    const user = this.findUserById(userId);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    return null;
  }

  populateProduct(productId) {
    return this.findProductById(productId);
  }

  populateOrder(order) {
    return {
      ...order,
      buyer: this.populateUser(order.buyer),
      seller: this.populateUser(order.seller),
      product: this.populateProduct(order.product)
    };
  }

  populateOrders(orders) {
    return orders.map(order => this.populateOrder(order));
  }

  populateProducts(products) {
    return products.map(product => ({
      ...product,
      seller: this.populateUser(product.seller)
    }));
  }

  // Clear all data
  clearAll() {
    this.users = [];
    this.products = [];
    this.orders = [];
    this.prices = [];
    this.fpos = [];
    this.autoIncrementIds = {
      users: 1,
      products: 1,
      orders: 1,
      prices: 1,
      fpos: 1
    };
  }
}

// Export singleton instance
const db = new InMemoryDatabase();
module.exports = db;
