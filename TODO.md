# TODO for Fresh AI Chatbot Website Project

## Project Setup
- [x] Create package.json with dependencies
- [x] Create backend directory structure
- [x] Create frontend directory structure

## Backend Development
- [x] Create backend/server.js (Express server with chat, email, sms routes)
- [x] Create backend/routes/chat.js
- [x] Create backend/routes/email.js
- [x] Create backend/routes/sms.js
- [x] Create backend/utils/openai.js (OpenAI API wrapper for chat and SMS generation)
- [x] Create backend/utils/emailScheduler.js (Email scheduling with node-cron)
- [x] Create backend/utils/smsScheduler.js (SMS scheduling with Twilio and node-cron)
- [ ] Create backend/data/users.json (Sample user data for emails and SMS)

## Frontend Development
- [x] Create frontend/index.html (Chat UI)
- [x] Create frontend/style.css (Styling)
- [x] Create frontend/script.js (Chat functionality)

## Testing and Running
- [ ] Install dependencies (npm install)
- [ ] Set up environment variables (.env file)
- [ ] Run backend server (node backend/server.js)
- [ ] Open frontend in browser (frontend/index.html)
- [ ] Test chat functionality
- [ ] Test email scheduling
- [ ] Test SMS sending

## Next Steps
- Add user authentication
- Implement conversation memory
- Add more AI features
- Deploy to production
