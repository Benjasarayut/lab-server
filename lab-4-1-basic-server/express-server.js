const express = require('express');
const app = express();
const PORT = 3001;

const students = [
  { id: 1, name: 'สมชาย ใจดี', major: 'วิศวกรรมซอฟต์แวร์', year: 3 },
  { id: 2, name: 'สมหญิง แสนดี', major: 'วิศวกรรมคอมพิวเตอร์', year: 2 },
  { id: 3, name: 'อนันต์ อินทรี', major: 'วิศวกรรมซอฟต์แวร์', year: 1 },
];

app.use(express.json());

// GET /
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Express Server',
    endpoints: [
      'GET /',
      'GET /students',
      'GET /students/:id',
      'GET /students/major/:major',
      'GET /stats',
    ],
  });
});

// GET /students
app.get('/students', (req, res) => {
  res.json({ success: true, data: students });
});

// GET /students/:id
app.get('/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const stu = students.find((s) => s.id === id);
  if (!stu) return res.status(404).json({ success: false, message: 'Student not found' });
  res.json({ success: true, data: stu });
});

// GET /students/major/:major
app.get('/students/major/:major', (req, res) => {
  const major = req.params.major;
  const list = students.filter((s) => s.major.includes(major));
  res.json({ success: true, data: list });
});

// (Optional) GET /stats
app.get('/stats', (req, res) => {
  const total = students.length;
  const byMajor = students.reduce((acc, s) => {
    acc[s.major] = (acc[s.major] || 0) + 1;
    return acc;
  }, {});
  res.json({ success: true, total, byMajor });
});

// 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Not Found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Express Server running on http://localhost:${PORT}`);
  console.log('Available endpoints: /, /students, /students/:id, /students/major/:major, /stats');
});
