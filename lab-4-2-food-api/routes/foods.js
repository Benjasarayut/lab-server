const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const FOODS_FILE = path.join(__dirname, '../data/foods.json');
const loadFoods = () => {
  try { return JSON.parse(fs.readFileSync(FOODS_FILE, 'utf8')); }
  catch { return []; }
};

// GET /api/foods  (filtering)
router.get('/', (req, res) => {
  try {
    let foods = loadFoods();
    const { search, category, maxSpicy, vegetarian, available, maxPrice } = req.query;

    if (search) {
      const q = search.toLowerCase();
      foods = foods.filter(f =>
        f.name.toLowerCase().includes(q) || (f.description || '').toLowerCase().includes(q)
      );
    }
    if (category) foods = foods.filter(f => f.category === category);
    if (maxSpicy) foods = foods.filter(f => Number(f.spicyLevel) <= Number(maxSpicy));
    if (vegetarian !== undefined) {
      const val = String(vegetarian).toLowerCase() === 'true';
      foods = foods.filter(f => Boolean(f.vegetarian) === val);
    }
    if (available !== undefined) {
      const val = String(available).toLowerCase() === 'true';
      foods = foods.filter(f => Boolean(f.available) === val);
    }
    if (maxPrice) foods = foods.filter(f => Number(f.price) <= Number(maxPrice));

    res.json({ success: true, data: foods, total: foods.length, filters: req.query });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Error fetching foods' });
  }
});

// GET /api/foods/:id
router.get('/:id', (req, res) => {
  const foods = loadFoods();
  const item = foods.find(f => String(f.id) === String(req.params.id));
  if (!item) return res.status(404).json({ success: false, message: 'Food not found' });
  res.json({ success: true, data: item });
});

// GET /api/foods/category/:category
router.get('/category/:category', (req, res) => {
  const foods = loadFoods().filter(f => f.category === req.params.category);
  res.json({ success: true, data: foods, total: foods.length });
});

// GET /api/foods/random
router.get('/random/item', (req, res) => {
  const foods = loadFoods();
  if (!foods.length) return res.status(404).json({ success: false, message: 'No data' });
  const item = foods[Math.floor(Math.random() * foods.length)];
  res.json({ success: true, data: item });
});

module.exports = router;
