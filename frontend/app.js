const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send(`
    <h2>🌟 Welcome to Nova App</h2>
    <form action="/submit" method="post">
      <label>Name:</label>
      <input type="text" name="name" required />
      <br><br>
      <label>Email:</label>
      <input type="email" name="email" required />
      <br><br>
      <button type="submit">Submit</button>
    </form>
  `);
});

app.post('/submit', async (req, res) => {
  const { name, email } = req.body;
  try {
    const response = await axios.post('http://backend:5000/process', { name, email });
    res.send(`<h3>${response.data.message}</h3>`);
  } catch (err) {
    res.send(`<p>❌ Error sending data to backend: ${err.message}</p>`);
  }
});

app.listen(3000, () => console.log('✅ Nova Frontend running on port 3000'));
