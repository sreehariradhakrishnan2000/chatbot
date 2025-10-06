const twilio = require('twilio');
const cron = require('node-cron');
const { generateSmsContent } = require('./openai');

async function sendSms(to, message) {
  const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
  await client.messages.create({
    body: message,
    from: process.env.TWILIO_PHONE_NUMBER,
    to,
  });
}

function scheduleSms(to, message, cronTime) {
  cron.schedule(cronTime, async () => {
    try {
      await sendSms(to, message);
      console.log(`Scheduled SMS sent to ${to}`);
    } catch (error) {
      console.error('Scheduled SMS error:', error);
    }
  });
}

module.exports = {
  sendSms,
  scheduleSms,
};
