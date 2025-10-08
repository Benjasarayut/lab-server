// lab-4-3-contact-form/middleware/fileManager.js
const fs = require('fs').promises;
const path = require('path');
const DATA_DIR = path.join(__dirname, '../data');

const ensureDataDir = async () => {
  try { await fs.access(DATA_DIR); } catch { await fs.mkdir(DATA_DIR, { recursive:true }); }
};

const readJsonFile = async (filename) => {
  try {
    await ensureDataDir();
    const p = path.join(DATA_DIR, filename);
    const raw = await fs.readFile(p, 'utf8');
    return JSON.parse(raw);
  } catch {
    return []; // ไฟล์ไม่มี → ส่ง array ว่าง
  }
};

const writeJsonFile = async (filename, data) => {
  await ensureDataDir();
  const p = path.join(DATA_DIR, filename);
  await fs.writeFile(p, JSON.stringify(data, null, 2));
  return true;
};

const appendToJsonFile = async (filename, newData) => {
  const existing = await readJsonFile(filename);
  const id = (global.crypto?.randomUUID?.() || String(Date.now()));
  const item = { id, ...newData, createdAt: new Date().toISOString() };
  existing.push(item);
  await writeJsonFile(filename, existing);
  return item;
};

const getFileStats = async () => {
  const [contacts, feedback] = await Promise.all([
    readJsonFile('contacts.json'),
    readJsonFile('feedback.json')
  ]);
  return {
    contacts: contacts.length,
    feedback: feedback.length,
    avgRating: feedback.length ? (feedback.reduce((a,c)=>a+Number(c.rating||0),0)/feedback.length) : 0
  };
};

module.exports = { readJsonFile, writeJsonFile, appendToJsonFile, getFileStats };
