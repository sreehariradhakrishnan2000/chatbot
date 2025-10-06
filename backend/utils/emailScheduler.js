const nodemailer = require('nodemailer');
const cron = require('node-cron');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendEmail(to, subject, text) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject,
    text,
  };
  await transporter.sendMail(mailOptions);
}

function scheduleEmail(to, subject, text, cronTime) {
  cron.schedule(cronTime, async () => {
    try {
      await sendEmail(to, subject, text);
      console.log(`Scheduled email sent to ${to}`);
    } catch (error) {
      console.error('Scheduled email error:', error);
    }
  });
}

module.exports = {
  sendEmail,
  scheduleEmail,
};
