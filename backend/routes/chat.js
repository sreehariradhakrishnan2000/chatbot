const express = require('express');
const router = express.Router();
const { getChatResponse } = require('../utils/openai');

router.post('/', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }
    const response = await getChatResponse(message);
    res.json({ reply: response });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to get chat response' });
  }
});

module.exports = router;
