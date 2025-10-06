const express = require('express');
const router = express.Router();
const { sendEmail, scheduleEmail } = require('../utils/emailScheduler');

router.post('/send', async (req, res) => {
  try {
    const { to, subject, text } = req.body;
    if (!to || !subject || !text) {
      return res.status(400).json({ error: 'to, subject, and text are required' });
    }
    await sendEmail(to, subject, text);
    res.json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Email send error:', error);
    res.status(500).json({ error: 'Failed to send email' });
  }
});

router.post('/schedule', async (req, res) => {
  try {
    const { to, subject, text, cronTime } = req.body;
    if (!to || !subject || !text || !cronTime) {
      return res.status(400).json({ error: 'to, subject, text, and cronTime are required' });
    }
    scheduleEmail(to, subject, text, cronTime);
    res.json({ message: 'Email scheduled successfully' });
  } catch (error) {
    console.error('Email schedule error:', error);
    res.status(500).json({ error: 'Failed to schedule email' });
  }
});

module.exports = router;
