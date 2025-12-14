const express = require('express');
const app = express();

/*
  INTENTIONAL VULNERABILITY
  CodeQL should detect reflected XSS here
*/
app.get('/search', (req, res) => {
  const q = req.query.q;
  res.send("Search results for: " + q);
});

app.listen(3000, () => {
  console.log('App running on port 3000');
});

