# 1) README รวม (root)
cat > README.md <<'MD'
# ENGSE203 – Lab 4 Server (Node.js & Express)

รวมโปรเจ็กต์งาน Lab สัปดาห์ที่ 4
- **Lab 4.1:** Basic HTTP Server & Express
- **Lab 4.2:** Food API (search/filter/statistics + demo page)
- **Lab 4.3:** Contact & Feedback API (validation + file storage + rate limit + demo page)

## โครงสร้าง
lab-4-1-basic-server/
lab-4-2-food-api/
lab-4-3-contact-form/

bash
คัดลอกโค้ด

## ข้อกำหนดพื้นฐาน
- Node.js ≥ 18, npm
- ใช้ `npm install` ครั้งแรกในแต่ละโฟลเดอร์ก่อนรัน

## Quick Start

### Lab 4.1
```bash
cd lab-4-1-basic-server
npm install
npm run dev:http      # HTTP server (port 3000)
# หรือ
npm run dev:express   # Express server (port 3001)
Lab 4.2
bash
คัดลอกโค้ด
cd ../lab-4-2-food-api
npm install
npm run dev           # เริ่ม API (ค่าเริ่มต้น port 3000) 
# ถ้าพอร์ตชน: PORT=3002 npm run dev
Lab 4.3
bash
คัดลอกโค้ด
cd ../lab-4-3-contact-form
npm install
PORT=3080 npm run dev # เดโมนี้ใช้ 3080 เพื่อไม่ชนกับ Lab 4.2

```

หมายเหตุ
ทุกโปรเจ็กต์มีหน้าเดโม HTML ที่ public/index.html

สามารถดูเอกสาร endpoint เพิ่มเติมใน README ของแต่ละโฟลเดอร์
MD
