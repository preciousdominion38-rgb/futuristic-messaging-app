const socket = io();
const chatWindow = document.getElementById('chatWindow');
const sendBtn = document.getElementById('sendBtn');
const usernameInput = document.getElementById('username');
const messageInput = document.getElementById('message');

// Load previous messages
fetch('/api/messages')
  .then(res => res.json())
  .then(messages => {
    messages.forEach(addMessage);
  });

// Listen for new messages
socket.on('chatMessage', addMessage);

// Send message
sendBtn.addEventListener('click', () => {
  const username = usernameInput.value || 'Anonymous';
  const text = messageInput.value;
  if (!text) return;
  socket.emit('chatMessage', { username, text });
  messageInput.value = '';
});

function addMessage(msg) {
  const div = document.createElement('div');
  div.className = 'message';
  div.innerHTML = `<strong>${msg.username}:</strong> ${msg.text}`;
  chatWindow.appendChild(div);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}
