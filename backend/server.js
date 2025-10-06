require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const chatRouter = require('./routes/chat');
const emailRouter = require('./routes/email');
const smsRouter = require('./routes/sms');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

app.use('/api/chat', chatRouter);
app.use('/api/email', emailRouter);
app.use('/api/sms', smsRouter);

app.get('/', (req, res) => {
  res.send('AI Chatbot Backend is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
