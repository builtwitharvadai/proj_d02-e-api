// server.js
const express = require('express');

const app = express();
app.disable('x-powered-by');

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
