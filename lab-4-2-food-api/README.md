Lab 4.2 – Food API

API ส่งข้อมูลเมนูอาหาร พร้อมตัวกรอง/ค้นหา และหน้าเดโม

รันโปรเจ็กต์
npm install
npm run dev                 # ค่าเริ่มต้นพอร์ต 3000
# หรือกำหนดเอง: PORT=3002 npm run dev


Base URL: http://localhost:<PORT> (เช่น 3000)

Demo page: GET / → หน้า HTML ทดสอบ API

Docs: GET /api/docs

Endpoints

GET /api/foods – รายการเมนู (รองรับ filter/query)

GET /api/foods/:id – รายการตาม ID

GET /api/foods/category/:category – ตามหมวด

GET /api/foods/random – สุ่ม 1 รายการ

GET /api/stats – สถิติ dataset

GET /api/docs – เอกสารสรุป

Query ที่รองรับของ /api/foods

search (ค้นหาจากชื่อ/คำอธิบาย)

category

maxSpicy (ระดับความเผ็ดสูงสุด)

vegetarian (true|false)

available (true|false)

maxPrice (ราคาไม่เกิน)

ตัวอย่างทดสอบ
```
curl http://localhost:3000/api/foods
curl "http://localhost:3000/api/foods?search=ผัด"
curl "http://localhost:3000/api/foods?category=แกง"
curl "http://localhost:3000/api/foods?vegetarian=true"
curl "http://localhost:3000/api/foods?maxSpicy=3"
curl http://localhost:3000/api/foods/1
curl http://localhost:3000/api/foods/random
curl http://localhost:3000/api/stats
```
โครงสร้างไฟล์

server.js – ตั้งค่าแอป + routes + docs

routes/foods.js – โลจิกของ API

data/foods.json – ข้อมูลตัวอย่าง

middleware/logger.js – middleware log

public/index.html – หน้าเดโมกดเรียก API
MD
