const FIRST_NAMES = [
  'Ava', 'Mia', 'Noah', 'Liam', 'Zoe', 'Ivy', 'Kai', 'Leo', 'Nora', 'Maya',
  'Aria', 'Eli', 'Finn', 'Luna', 'Owen', 'Ezra', 'Ada', 'Milo', 'Rose', 'Theo'
];

const LAST_NAMES = [
  'Carter', 'Nguyen', 'Patel', 'Kim', 'Garcia', 'Lopez', 'Wright', 'Bennett',
  'Singh', 'Hughes', 'Reed', 'Diaz', 'Morgan', 'Young', 'Stewart'
];

const EMAIL_DOMAINS = ['example.com', 'mail.test', 'mock.io', 'demo.dev'];

const ALPHA_NUM = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function randInt(min, max) {
  const lo = Math.ceil(min);
  const hi = Math.floor(max);
  return Math.floor(Math.random() * (hi - lo + 1)) + lo;
}

function randFloat(min, max, precision) {
  const value = Math.random() * (max - min) + min;
  return Number(value.toFixed(precision));
}

function randString(length) {
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += ALPHA_NUM[Math.floor(Math.random() * ALPHA_NUM.length)];
  }
  return out;
}

function randUuid() {
  const hex = '0123456789abcdef';
  const parts = [8, 4, 4, 4, 12].map(len => {
    let out = '';
    for (let i = 0; i < len; i += 1) {
      out += hex[Math.floor(Math.random() * hex.length)];
    }
    return out;
  });
  return parts.join('-');
}

function randName() {
  return `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`;
}

function randEmail() {
  const name = `${pick(FIRST_NAMES)}.${pick(LAST_NAMES)}`.toLowerCase();
  return `${name}@${pick(EMAIL_DOMAINS)}`;
}

function randPhone() {
  return `+1-${randInt(200, 999)}-${randInt(200, 999)}-${randInt(1000, 9999)}`;
}

function randDateIso() {
  const start = new Date('2018-01-01T00:00:00Z').getTime();
  const end = new Date().getTime();
  const time = randInt(start, end);
  return new Date(time).toISOString();
}

function randImageUrl() {
  const width = randInt(180, 360);
  const height = randInt(180, 360);
  return `https://picsum.photos/${width}/${height}`;
}

function randFileUrl() {
  return `https://example.com/files/${randUuid()}.dat`;
}

function parseSimpleRegex(pattern) {
  const trimmed = pattern.replace(/^\^|\$$/g, '');
  const match = trimmed.match(/^\[([A-Za-z0-9\-_]+)\]\{(\d+)\}$/);
  if (!match) {
    return null;
  }
  const charClass = match[1];
  const length = Number(match[2]);
  return { charClass, length };
}

function fromRegex(pattern) {
  const parsed = parseSimpleRegex(pattern);
  if (!parsed) {
    return null;
  }
  const chars = parsed.charClass;
  let out = '';
  for (let i = 0; i < parsed.length; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

module.exports = {
  pick,
  randInt,
  randFloat,
  randString,
  randUuid,
  randName,
  randEmail,
  randPhone,
  randDateIso,
  randImageUrl,
  randFileUrl,
  fromRegex
};
