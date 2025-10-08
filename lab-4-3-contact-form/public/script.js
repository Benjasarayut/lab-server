async function loadContacts() {
  const box = document.getElementById('apiResults');
  try {
    box.textContent = 'Loading contacts...';
    const r = await fetch('/api/contact?page=1&limit=10');
    box.textContent = JSON.stringify(await r.json(), null, 2);
  } catch(e) { box.textContent = 'Error: '+e.message; }
}

async function loadFeedbackStats() {
  const box = document.getElementById('apiResults');
  try {
    box.textContent = 'Loading feedback stats...';
    const r = await fetch('/api/feedback/stats');
    box.textContent = JSON.stringify(await r.json(), null, 2);
  } catch(e) { box.textContent = 'Error: '+e.message; }
}

async function loadAPIStatus() {
  const box = document.getElementById('apiResults');
  try {
    box.textContent = 'Loading API status...';
    const r = await fetch('/api/status');
    box.textContent = JSON.stringify(await r.json(), null, 2);
  } catch(e) { box.textContent = 'Error: '+e.message; }
}
