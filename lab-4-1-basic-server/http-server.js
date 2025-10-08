const http = require('http');
const url = require('url');

const PORT = 3000;

// ข้อมูลจำลอง
const students = [
  { id: 1, name: 'สมชาย ใจดี', major: 'วิศวกรรมซอฟต์แวร์', year: 3 },
  { id: 2, name: 'สมหญิง แสนดี', major: 'วิศวกรรมคอมพิวเตอร์', year: 2 },
  { id: 3, name: 'อนันต์ อินทรี', major: 'วิศวกรรมซอฟต์แวร์', year: 1 },
];

const send = (res, status, data) => {
  res.statusCode = status;
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
};

const server = http.createServer((req, res) => {
  const { pathname } = url.parse(req.url, true);
  const method = req.method;

  // GET /
  if (method === 'GET' && pathname === '/') {
    return send(res, 200, {
      message: '🌐 Welcome to Node HTTP Server',
      endpoints: [
        'GET /',
        'GET /students',
        'GET /students/:id',
        'GET /students/major/:major',
      ],
    });
  }

  // GET /students
  if (method === 'GET' && pathname === '/students') {
    return send(res, 200, { success: true, data: students });
  }

  // GET /students/:id
  const idMatch = pathname.match(/^\/students\/(\d+)$/);
  if (method === 'GET' && idMatch) {
    const id = Number(idMatch[1]);
    const stu = students.find((s) => s.id === id);
    if (!stu) return send(res, 404, { success: false, message: 'Student not found' });
    return send(res, 200, { success: true, data: stu });
  }

  // GET /students/major/:major
  const majorMatch = pathname.match(/^\/students\/major\/(.+)$/);
  if (method === 'GET' && majorMatch) {
    const major = decodeURIComponent(majorMatch[1]);
    const list = students.filter((s) => s.major.includes(major));
    return send(res, 200, { success: true, data: list });
  }

  // 404
  return send(res, 404, { success: false, message: 'Not Found' });
});

server.listen(PORT, () => {
  console.log(`🌐 HTTP Server running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('  GET /');
  console.log('  GET /students');
  console.log('  GET /students/:id');
  console.log('  GET /students/major/:major');
});
