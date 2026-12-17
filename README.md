# E-api

Tiny Node.js Express backend API with a single GET / endpoint returning {"ok":true}

## Prerequisites

- Node.js 18+
- npm

## Install

```bash
npm install
```

## Run

```bash
npm start
```

The server listens on the port given by the `PORT` environment variable (default `3000`), e.g.:

```bash
PORT=4000 npm start
```

## API

### `GET /`

Returns HTTP 200 with `Content-Type: application/json` and body:

```json
{"ok":true}
```

Example:

```bash
curl http://localhost:3000/
```

## Files

- server.js
- package.json
- README.md
- .gitignore
