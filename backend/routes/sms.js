const express = require('express');
const router = express.Router();
const { sendSms, scheduleSms } = require('../utils/smsScheduler');

router.post('/send', async (req, res) => {
  try {
    const { to, message } = req.body;
    if (!to || !message) {
      return res.status(400).json({ error: 'to and message are required' });
    }
    await sendSms(to, message);
    res.json({ message: 'SMS sent successfully' });
  } catch (error) {
    console.error('SMS send error:', error);
    res.status(500).json({ error: 'Failed to send SMS' });
  }
});

router.post('/schedule', async (req, res) => {
  try {
    const { to, message, cronTime } = req.body;
    if (!to || !message || !cronTime) {
      return res.status(400).json({ error: 'to, message, and cronTime are required' });
    }
    scheduleSms(to, message, cronTime);
    res.json({ message: 'SMS scheduled successfully' });
  } catch (error) {
    console.error('SMS schedule error:', error);
    res.status(500).json({ error: 'Failed to schedule SMS' });
  }
});

module.exports = router;
