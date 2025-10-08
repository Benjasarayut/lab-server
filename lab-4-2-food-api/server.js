const express = require('express');
const cors = require('cors');
const path = require('path');
const logger = require('./middleware/logger');
const foodRoutes = require('./routes/foods');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use(logger);

// Root
app.get('/', (req, res) => {
  res.json({
    message: '🍜 Welcome to Food API!',
    version: '1.0.0',
    endpoints: {
      foods: '/api/foods',
      search: '/api/foods?search=ผัด',
      category: '/api/foods?category=แกง',
      spicy: '/api/foods?maxSpicy=3',
      vegetarian: '/api/foods?vegetarian=true',
      documentation: '/api/docs'
    }
  });
});

// Foods routes
app.use('/api/foods', foodRoutes);

// Docs
app.get('/api/docs', (req, res) => {
  res.json({
    title: 'Food API Documentation',
    version: '1.0.0',
    endpoints: {
      'GET /api/foods': 'list with filtering (search, category, maxSpicy, vegetarian, available, maxPrice)',
      'GET /api/foods/:id': 'get one item',
      'GET /api/foods/category/:category': 'by category',
      'GET /api/foods/random/item': 'random item',
      'GET /api/stats': 'dataset stats'
    }
  });
});

// Stats
app.get('/api/stats', (req, res) => {
  try {
    const foods = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/foods.json'), 'utf8'));
    const total = foods.length;
    const byCategory = foods.reduce((acc, f) => ((acc[f.category] = (acc[f.category] || 0) + 1), acc), {});
    const avgPrice = total ? +(foods.reduce((s, f) => s + Number(f.price), 0) / total).toFixed(2) : 0;
    const spicyMax = Math.max(...foods.map(f => f.spicyLevel || 0));
    res.json({ success: true, total, byCategory, avgPrice, spicyMax });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Error computing stats' });
  }
});

// 404
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: 'API endpoint not found', requestedUrl: req.originalUrl });
});

app.listen(PORT, () => {
  console.log(`🚀 Food API Server running on http://localhost:${PORT}`);
  console.log(`📖 API Documentation: http://localhost:${PORT}/api/docs`);
});
