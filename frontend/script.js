const chatBox = document.getElementById('chat-box');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

function appendMessage(message, sender) {
  const messageElem = document.createElement('div');
  messageElem.classList.add('message', sender);
  messageElem.textContent = message;
  chatBox.appendChild(messageElem);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage(message) {
  appendMessage(message, 'user');
  userInput.value = '';
  try {
    const response = await fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    const data = await response.json();
    if (data.reply) {
      appendMessage(data.reply, 'bot');
    } else {
      appendMessage('Sorry, no response from server.', 'bot');
    }
  } catch (error) {
    appendMessage('Error connecting to server.', 'bot');
  }
}

chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const message = userInput.value.trim();
  if (message) {
    sendMessage(message);
  }
});
