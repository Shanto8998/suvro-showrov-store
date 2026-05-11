const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ===== MIDDLEWARE =====
app.use(cors()); // যেকোনো ওয়েবসাইট থেকে request আসতে পারবে
app.use(express.json()); // JSON data বুঝতে পারবে

// ===== ROUTES =====
const productsRouter = require('./routes/products');
const ordersRouter = require('./routes/orders');

app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);

// ===== HOME =====
app.get('/', (req, res) => {
  res.json({
    message: '🛒 Suvro & Showrov Store - Backend চালু আছে!',
    version: '1.0.0',
    endpoints: {
      products: '/api/products',
      orders: '/api/orders'
    }
  });
});

// ===== START SERVER =====
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server চালু হয়েছে: http://localhost:${PORT}`);
});
