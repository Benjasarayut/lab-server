Lab 4.1 – Basic Server (HTTP vs Express)
เป้าหมาย

สร้าง HTTP Server ด้วย http module และเทียบกับ Express.js

Scripts

npm run dev:http → รัน HTTP server ที่ http://localhost:3000

npm run dev:express → รัน Express server ที่ http://localhost:3001

Endpoints (ทั้งสองเวอร์ชัน)

GET / – ข้อความต้อนรับ + รายการ endpoints

GET /students – รายชื่อนักศึกษาทั้งหมด

GET /students/:id – นักศึกษาตาม ID

GET /students/major/:major – กรองตามสาขา

ตัวอย่างทดสอบ (HTTP server ที่พอร์ต 3000)
curl http://localhost:3000/
curl http://localhost:3000/students
curl http://localhost:3000/students/1
# ถ้าพิมพ์ major ภาษาไทย ให้ใช้เครื่องหมายคำพูด
curl "http://localhost:3000/students/major/วิศวกรรม"

โครงสร้างไฟล์สำคัญ

http-server.js – เวอร์ชัน http module

express-server.js – เวอร์ชัน Express

comparison.md – สรุปความต่างที่นักศึกษาทำ
MD
