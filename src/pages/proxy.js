const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/api/films', async (req, res) => {
  try {
    const response = await fetch('https://www.swapi.tech/api/films');
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Erro no proxy' });
  }
});

app.listen(3001, () => console.log('Proxy rodando na porta 3001'));
