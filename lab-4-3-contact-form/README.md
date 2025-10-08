Lab 4.3 – Contact & Feedback API

ฟอร์มติดต่อ + ให้คะแนน/ความเห็น พร้อม validation และบันทึกไฟล์

รันโปรเจ็กต์
npm install
PORT=3080 npm run dev    # ใช้ 3080 เพื่อไม่ชนกับ Lab 4.2


หน้าเดโม: GET / (ฟอร์มสวยงาม + ปุ่มทดสอบ API)

Docs: GET /api/docs

Endpoints หลัก

POST /api/contact – บันทึกฟอร์มติดต่อ (validate)

GET /api/contact – ดูรายการติดต่อ (รองรับ page, limit)

POST /api/feedback – ส่งคะแนนและความคิดเห็น

GET /api/feedback/stats – สถิติคะแนน

GET /api/status – สถานะ API

GET /api/docs – เอกสาร API

ตัวอย่างทดสอบ
# ส่ง contact
```
curl -X POST http://localhost:3080/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"ทดสอบ","email":"test@mail.com","subject":"hello","message":"ข้อความทดสอบ"}'
```
# ดู contact (หน้า 1, จำนวน 10)
curl "http://localhost:3080/api/contact?page=1&limit=10"

# ส่ง feedback
```
curl -X POST http://localhost:3080/api/feedback \
  -H "Content-Type: application/json" \
  -d '{"rating":5,"comment":"ดีมาก"}'
```
# สถิติ
```
curl http://localhost:3080/api/feedback/stats
curl http://localhost:3080/api/status
```
โครงสร้างไฟล์

server.js – ตั้งค่าแอป, rate limit, routes, docs

routes/contact.js, routes/feedback.js

middleware/validation.js, middleware/fileManager.js

data/contacts.json, data/feedback.json

public/index.html, public/style.css, public/script.js
MD

5) commit & push

```

git add README.md lab-4-1-basic-server/README.md lab-4-2-food-api/README.md lab-4-3-contact-form/README.md
git commit -m "docs: add README for root and labs 4.1–4.3"
git push -u origin main
