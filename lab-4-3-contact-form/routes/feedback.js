// lab-4-3-contact-form/routes/feedback.js
const express = require('express');
const router = express.Router();
const { validateFeedback } = require('../middleware/validation');
const { readJsonFile, appendToJsonFile } = require('../middleware/fileManager');

router.post('/', validateFeedback, async (req, res) => {
  const saved = await appendToJsonFile('feedback.json', req.body);
  res.json({ success:true, data:saved });
});

router.get('/stats', async (req, res) => {
  const list = await readJsonFile('feedback.json');
  const total = list.length;
  const avg = total ? (list.reduce((a,c)=>a+Number(c.rating||0),0)/total) : 0;
  const byRating = [1,2,3,4,5].reduce((acc,n)=>{
    acc[n] = list.filter(x=>Number(x.rating)===n).length; return acc;
  }, {});
  res.json({ success:true, total, average: Number(avg.toFixed(2)), byRating });
});

module.exports = router;
