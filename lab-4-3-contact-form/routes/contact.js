// lab-4-3-contact-form/routes/contact.js
const express = require('express');
const router = express.Router();
const { validateContact } = require('../middleware/validation');
const { readJsonFile, appendToJsonFile } = require('../middleware/fileManager');

router.post('/', validateContact, async (req, res) => {
  const saved = await appendToJsonFile('contacts.json', req.body);
  res.json({ success:true, data:saved });
});

router.get('/', async (req, res) => {
  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.max(1, Math.min(100, Number(req.query.limit || 10)));
  const all = await readJsonFile('contacts.json');
  const start = (page-1)*limit;
  const data = all.slice(start, start+limit);
  res.json({
    success:true, data,
    page, limit, total: all.length, pages: Math.ceil(all.length/limit)
  });
});

module.exports = router;
