// lab-4-3-contact-form/server.js
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const path = require('path');
const contactRoutes = require('./routes/contact');
const feedbackRoutes = require('./routes/feedback');
const { getFileStats } = require('./middleware/fileManager');

const app = express();
const PORT = process.env.PORT || 3002; // ใช้ 3002 เพื่อไม่ชน

const limiter = rateLimit({ windowMs: 15*60*1000, max: 20 });
app.use(cors());
app.use(express.json({ limit:'1mb' }));
app.use(express.urlencoded({ extended:true }));
app.use(express.static('public'));
app.use('/api', limiter);

app.get('/', (req,res)=> res.sendFile(path.join(__dirname,'public','index.html')));

app.use('/api/contact', contactRoutes);
app.use('/api/feedback', feedbackRoutes);

app.get('/api/docs', (req,res)=>{
  res.json({
    title:'Contact Form API Documentation', version:'1.0.0',
    endpoints:{
      'POST /api/contact':'Submit contact form',
      'GET /api/contact':'List contacts (page, limit)',
      'POST /api/feedback':'Submit feedback',
      'GET /api/feedback/stats':'Feedback stats',
      'GET /api/status':'API & dataset status'
    }
  });
});

app.get('/api/status', async (req,res)=>{
  const stats = await getFileStats();
  res.json({ success:true, ...stats, serverTime: new Date().toISOString() });
});

app.use('*',(req,res)=> res.status(404).json({success:false,message:'Endpoint not found'}));

app.listen(PORT, ()=> {
  console.log(`📨 Contact Form API running on http://localhost:${PORT}`);
  console.log(`📖 API Documentation: http://localhost:${PORT}/api/docs`);
});
