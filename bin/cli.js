#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { generateRecords } = require('../src/generator');

function readJson(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

function parseArgs(argv) {
  const args = { count: 1 };
  for (let i = 2; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--schema') {
      args.schema = argv[i + 1];
      i += 1;
    } else if (arg === '--count') {
      args.count = Number(argv[i + 1]);
      i += 1;
    } else if (arg === '--out') {
      args.out = argv[i + 1];
      i += 1;
    } else if (arg === '--help' || arg === '-h') {
      args.help = true;
    }
  }
  return args;
}

function showHelp() {
  console.log('Mock Data Forge CLI');
  console.log('Usage: mock-data-forge --schema schema.json [--count 10] [--out data.json]');
}

const args = parseArgs(process.argv);

if (args.help || !args.schema) {
  showHelp();
  process.exit(args.schema ? 0 : 1);
}

const schemaPath = path.resolve(process.cwd(), args.schema);
const schema = readJson(schemaPath);
const records = generateRecords(schema, args.count);
const output = JSON.stringify(records, null, 2);

if (args.out) {
  fs.writeFileSync(path.resolve(process.cwd(), args.out), output, 'utf8');
  console.log(`Wrote ${records.length} records to ${args.out}`);
} else {
  console.log(output);
}
