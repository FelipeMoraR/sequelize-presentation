const express = require('express');
const { sequelize, User } = require('./models');

const app = express();
app.use(express.json());

app.get('/', async (_, res) => {
  res.send('Hello word');
});

app.get('/users', async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});

app.listen(3000, async () => {
  try {
    await sequelize.authenticate();
    console.log('DB ok');
  } catch (err) {
    console.error('DB error:', err);
  }
  console.log('Server on http://localhost:3000');
});
