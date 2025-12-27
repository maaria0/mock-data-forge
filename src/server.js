const express = require('express');
const path = require('path');
const { generateRecords } = require('./generator');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, '..', 'public')));

app.post('/api/generate', (req, res) => {
  const schema = req.body && req.body.schema ? req.body.schema : req.body;
  const count = req.body && Number.isFinite(req.body.count) ? req.body.count : 1;

  if (!schema || typeof schema !== 'object') {
    return res.status(400).json({ error: 'Schema must be an object.' });
  }

  const records = generateRecords(schema, count);
  return res.json({ count: records.length, records });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Mock Data Forge running on http://localhost:${PORT}`);
});
