# Mock Data Forge

Mock Data Forge generates realistic JSON data from a lightweight schema. It includes:
- CLI tool for batch generation
- API server with a GUI for interactive generation

## Requirements
- Node.js 18+

## Install
```bash
npm install
```

## Run the GUI + API
```bash
npm start
```
Open `http://localhost:3000`.

## Run the CLI
```bash
node bin/cli.js --schema examples/schema.json --count 5 --out data.json
```

## Schema Format
Simple types (string values):
```json
{
  "id": "uuid",
  "full_name": "name",
  "email": "email",
  "is_active": "boolean",
  "avatar": "image_url"
}
```

Typed objects with constraints:
```json
{
  "age": { "type": "integer", "min": 18, "max": 65 },
  "score": { "type": "float", "min": 0, "max": 1, "precision": 3 },
  "role": { "type": "string", "enum": ["admin", "member", "guest"] },
  "code": { "type": "string", "regex": "^[A-Z0-9]{6}$" }
}
```

Arrays and nested objects:
```json
{
  "tags": { "type": "array", "items": "string", "min": 2, "max": 4 },
  "profile": {
    "type": "object",
    "schema": {
      "phone": "phone",
      "joined_at": "date"
    }
  }
}
```

## Supported Types
- Primitive: `string`, `integer`, `float`, `boolean`
- Semantic: `name`, `email`, `phone`, `date`, `uuid`
- File: `image_url`, `file_url`
- Complex: `object`, `array`

## Constraints
- `min`, `max` for numbers and array length
- `precision` for floats
- `enum` or `choice` for choosing from a list
- `regex` for basic string patterns (simple character class + length, e.g. `^[A-Z0-9]{6}$`)

## API
POST `/api/generate`
```json
{
  "count": 3,
  "schema": { "id": "uuid", "name": "name" }
}
```
Response:
```json
{ "count": 3, "records": [ { "id": "...", "name": "..." } ] }
```

## Deployment
- Vercel/Netlify: serve the static `public/` folder and run the API with Node
- Docker: optional extension if needed
