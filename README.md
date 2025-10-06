# AI Chatbot Website

An AI-powered chatbot website with integrated email and SMS functionality. This project allows users to interact with an AI chatbot, send emails, and schedule SMS messages using OpenAI's GPT-4, Nodemailer, and Twilio services.

## Features

- **AI Chatbot**: Interactive chat interface powered by OpenAI's GPT-4
- **Email Integration**: Send emails using Nodemailer
- **SMS Integration**: Schedule and send SMS messages using Twilio
- **Web Interface**: Clean, responsive UI for easy interaction
- **RESTful API**: Backend API endpoints for chat, email, and SMS operations

## Tech Stack

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework for API development
- **OpenAI API**: For AI-powered chat responses
- **Nodemailer**: Email sending functionality
- **Twilio API**: SMS sending functionality
- **Node-cron**: Task scheduling for SMS

### Frontend
- **HTML5**: Structure
- **CSS3**: Styling with modern gradients and responsive design
- **Vanilla JavaScript**: Client-side functionality

## Project Structure

```
ai-chatbot-website/
├── backend/
│   ├── server.js              # Main server file
│   ├── routes/
│   │   ├── chat.js            # Chat API routes
│   │   ├── email.js           # Email API routes
│   │   └── sms.js             # SMS API routes
│   └── utils/
│       ├── openai.js          # OpenAI API utilities
│       ├── emailScheduler.js  # Email scheduling utilities
│       └── smsScheduler.js    # SMS scheduling utilities
├── public/
│   ├── index.html             # Main chatbot UI
│   ├── script.js              # Frontend JavaScript
│   └── style.css              # CSS styles
├── package.json               # Dependencies and scripts
├── .env                       # Environment variables (not committed)
└── README.md                  # This file
```

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd ai-chatbot-website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory with the following variables:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_email_password
   TWILIO_ACCOUNT_SID=your_twilio_account_sid
   TWILIO_AUTH_TOKEN=your_twilio_auth_token
   TWILIO_PHONE_NUMBER=your_twilio_phone_number
   ```

   - **OPENAI_API_KEY**: Get from [OpenAI API](https://platform.openai.com/api-keys)
   - **EMAIL_USER/EMAIL_PASS**: Gmail credentials (enable 2FA and use app password)
   - **TWILIO_***: Get from [Twilio Console](https://console.twilio.com/)

## Running the Application

1. **Start the server**:
   ```bash
   npm start
   ```
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

2. **Access the application**:
   - Open your browser and go to: `http://localhost:5000/chatbot`
   - The chatbot interface will load with a beautiful gradient background

## API Endpoints

### Chat API
- **POST /api/chat**
  - Body: `{ "message": "Your message here" }`
  - Response: `{ "reply": "AI response" }`

### Email API
- **POST /api/email/send**
  - Body: `{ "to": "recipient@example.com", "subject": "Subject", "text": "Message" }`
  - Response: Success/error message

### SMS API
- **POST /api/sms/send**
  - Body: `{ "to": "+1234567890", "message": "SMS content" }`
  - Response: Success/error message

- **POST /api/sms/schedule**
  - Body: `{ "to": "+1234567890", "message": "SMS content", "scheduleTime": "2024-01-01T12:00:00Z" }`
  - Response: Success/error message

## Usage

1. **Chat with AI**:
   - Type your message in the input field
   - Press Enter or click Send
   - Receive AI-powered responses

2. **Send Emails**:
   - Use API endpoints or integrate with frontend forms

3. **Send SMS**:
   - Use API endpoints for immediate or scheduled SMS

## Development

- **Frontend**: Static files served from `/public`
- **Backend**: REST API with Express.js
- **Environment**: Node.js environment with dotenv for configuration

## Security Notes

- Never commit `.env` file to version control
- Use strong passwords and API keys
- Enable 2FA on email accounts
- Regularly rotate API keys

## Troubleshooting

- **Server won't start**: Check if all environment variables are set correctly
- **Chat not working**: Verify OPENAI_API_KEY is valid
- **Email not sending**: Check EMAIL_USER and EMAIL_PASS, ensure app password if using Gmail
- **SMS not working**: Verify Twilio credentials and phone number

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC License - see package.json for details

## Support

For issues or questions, please open an issue in the repository or contact the maintainers.
