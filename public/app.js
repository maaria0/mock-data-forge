const table = document.getElementById('schema-table');
const addRowBtn = document.getElementById('add-row');
const generateBtn = document.getElementById('generate');
const resetBtn = document.getElementById('reset');
const output = document.getElementById('output');
const countInput = document.getElementById('count');
const copyBtn = document.getElementById('copy');

const TYPES = [
  'string', 'integer', 'float', 'boolean',
  'name', 'email', 'phone', 'date',
  'image_url', 'file_url', 'uuid',
  'object', 'array'
];

const starterRows = [
  { name: 'id', type: 'uuid' },
  { name: 'full_name', type: 'name' },
  { name: 'is_active', type: 'boolean' },
  { name: 'avatar', type: 'image_url' }
];

function createRow({ name = '', type = 'string', constraints = '' } = {}) {
  const row = document.createElement('div');
  row.className = 'table-row';

  const nameInput = document.createElement('input');
  nameInput.value = name;
  nameInput.placeholder = 'field_name';

  const typeSelect = document.createElement('select');
  TYPES.forEach(option => {
    const opt = document.createElement('option');
    opt.value = option;
    opt.textContent = option;
    if (option === type) opt.selected = true;
    typeSelect.appendChild(opt);
  });

  const constraintsInput = document.createElement('input');
  constraintsInput.placeholder = '{"min":1,"max":10}';
  constraintsInput.value = constraints;

  const removeBtn = document.createElement('button');
  removeBtn.className = 'ghost';
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', () => row.remove());

  row.appendChild(nameInput);
  row.appendChild(typeSelect);
  row.appendChild(constraintsInput);
  row.appendChild(removeBtn);
  table.appendChild(row);
}

function buildSchema() {
  const rows = table.querySelectorAll('.table-row');
  const schema = {};

  rows.forEach(row => {
    const [nameInput, typeSelect, constraintsInput] = row.querySelectorAll('input, select');
    const key = nameInput.value.trim();
    if (!key) return;

    const type = typeSelect.value;
    const constraintsRaw = constraintsInput.value.trim();
    if (!constraintsRaw) {
      schema[key] = type;
      return;
    }

    try {
      const constraints = JSON.parse(constraintsRaw);
      schema[key] = { type, ...constraints };
    } catch (err) {
      schema[key] = type;
    }
  });

  return schema;
}

async function generate() {
  const schema = buildSchema();
  const count = Number(countInput.value || 1);

  if (!Object.keys(schema).length) {
    output.textContent = 'Add at least one field.';
    return;
  }

  output.textContent = 'Forging data...';

  try {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ schema, count })
    });

    if (!res.ok) {
      throw new Error('Failed to generate data');
    }

    const data = await res.json();
    output.textContent = JSON.stringify(data.records, null, 2);
  } catch (err) {
    output.textContent = 'Could not reach the API. Start the server with: npm start';
  }
}

function resetRows() {
  table.querySelectorAll('.table-row').forEach(row => row.remove());
  starterRows.forEach(createRow);
}

copyBtn.addEventListener('click', async () => {
  const text = output.textContent;
  if (!text || text.includes('appear here')) return;
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = 'Copied!';
    setTimeout(() => {
      copyBtn.textContent = 'Copy';
    }, 1000);
  } catch (err) {
    copyBtn.textContent = 'Failed';
  }
});

addRowBtn.addEventListener('click', () => createRow());
generateBtn.addEventListener('click', generate);
resetBtn.addEventListener('click', resetRows);

resetRows();
