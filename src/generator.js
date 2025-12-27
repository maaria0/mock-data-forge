const { pick, randInt, randFloat, randString, randUuid, randDateIso, randPhone, randEmail, randName, randImageUrl, randFileUrl, fromRegex } = require('./random');

function normalizeDef(def) {
  if (def && typeof def === 'object' && !Array.isArray(def) && !def.type) {
    return { type: 'object', schema: def };
  }
  if (typeof def === 'string') {
    return { type: def };
  }
  return def || { type: 'string' };
}

function applyConstraints(def, value) {
  if (def.enum && Array.isArray(def.enum)) {
    return pick(def.enum);
  }
  if (def.choice && Array.isArray(def.choice)) {
    return pick(def.choice);
  }
  if (def.regex && typeof def.regex === 'string') {
    const generated = fromRegex(def.regex);
    return generated !== null ? generated : value;
  }
  return value;
}

function generateValue(def) {
  const normalized = normalizeDef(def);
  const type = normalized.type;

  if (type === 'object') {
    const schema = normalized.schema || normalized.fields || normalized.properties || {};
    return generateObject(schema);
  }

  if (type === 'array') {
    const items = normalized.items || 'string';
    const min = Number.isFinite(normalized.min) ? normalized.min : 1;
    const max = Number.isFinite(normalized.max) ? normalized.max : Math.max(min, 3);
    const length = Number.isFinite(normalized.length) ? normalized.length : randInt(min, max);
    const out = [];
    for (let i = 0; i < length; i += 1) {
      out.push(generateValue(items));
    }
    return out;
  }

  if (type === 'string') {
    const min = Number.isFinite(normalized.min) ? normalized.min : 6;
    const max = Number.isFinite(normalized.max) ? normalized.max : Math.max(min, 12);
    return applyConstraints(normalized, randString(randInt(min, max)));
  }

  if (type === 'integer') {
    const min = Number.isFinite(normalized.min) ? normalized.min : 0;
    const max = Number.isFinite(normalized.max) ? normalized.max : 1000;
    return applyConstraints(normalized, randInt(min, max));
  }

  if (type === 'float') {
    const min = Number.isFinite(normalized.min) ? normalized.min : 0;
    const max = Number.isFinite(normalized.max) ? normalized.max : 1000;
    const precision = Number.isFinite(normalized.precision) ? normalized.precision : 2;
    return applyConstraints(normalized, randFloat(min, max, precision));
  }

  if (type === 'boolean') {
    return applyConstraints(normalized, Math.random() < 0.5);
  }

  if (type === 'uuid') {
    return applyConstraints(normalized, randUuid());
  }

  if (type === 'name') {
    return applyConstraints(normalized, randName());
  }

  if (type === 'email') {
    return applyConstraints(normalized, randEmail());
  }

  if (type === 'phone') {
    return applyConstraints(normalized, randPhone());
  }

  if (type === 'date') {
    return applyConstraints(normalized, randDateIso());
  }

  if (type === 'image_url') {
    return applyConstraints(normalized, randImageUrl());
  }

  if (type === 'file_url') {
    return applyConstraints(normalized, randFileUrl());
  }

  return applyConstraints(normalized, randString(10));
}

function generateObject(schema) {
  const out = {};
  if (!schema || typeof schema !== 'object') {
    return out;
  }
  for (const [key, def] of Object.entries(schema)) {
    out[key] = generateValue(def);
  }
  return out;
}

function generateRecords(schema, count) {
  const total = Number.isFinite(count) ? count : 1;
  const records = [];
  for (let i = 0; i < total; i += 1) {
    records.push(generateObject(schema));
  }
  return records;
}

module.exports = {
  generateValue,
  generateObject,
  generateRecords
};
