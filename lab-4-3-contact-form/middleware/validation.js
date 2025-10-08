// lab-4-3-contact-form/middleware/validation.js
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^[0-9]{9,10}$/;

const validateContact = (req, res, next) => {
  const { name, email, subject, message, phone, company } = req.body;
  const errors = [];

  // name
  if (!name || typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
    errors.push('ชื่อไม่ถูกต้อง (2–100 ตัวอักษร)');
  }
  // email
  if (!email || !emailRe.test(String(email).trim())) {
    errors.push('รูปแบบอีเมลไม่ถูกต้อง');
  }
  // subject
  if (!subject || subject.trim().length < 5 || subject.trim().length > 200) {
    errors.push('หัวเรื่องต้องยาว 5–200 ตัวอักษร');
  }
  // message
  if (!message || message.trim().length < 10 || message.trim().length > 1000) {
    errors.push('ข้อความต้องยาว 10–1000 ตัวอักษร');
  }
  // phone (optional)
  if (phone && !phoneRe.test(String(phone).trim())) {
    errors.push('เบอร์โทรศัพท์ไม่ถูกต้อง (9–10 หลัก)');
  }
  // company (optional)
  if (company && String(company).trim().length > 100) {
    errors.push('บริษัทต้องไม่เกิน 100 ตัวอักษร');
  }

  if (errors.length) {
    return res.status(400).json({ success:false, message:'Validation failed', errors });
  }

  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  req.body.subject = subject.trim();
  req.body.message = message.trim();
  next();
};

const validateFeedback = (req, res, next) => {
  const { rating, comment, email } = req.body;
  const errors = [];
  const r = Number(rating);

  if (!Number.isFinite(r) || r < 1 || r > 5) {
    errors.push('คะแนนต้องเป็นตัวเลข 1–5');
  }
  if (!comment || String(comment).trim().length < 5 || String(comment).trim().length > 500) {
    errors.push('ความคิดเห็นต้องยาว 5–500 ตัวอักษร');
  }
  if (email && !emailRe.test(String(email).trim())) {
    errors.push('อีเมลไม่ถูกต้อง');
  }

  if (errors.length) {
    return res.status(400).json({ success:false, message:'Validation failed', errors });
  }
  next();
};

module.exports = { validateContact, validateFeedback };
