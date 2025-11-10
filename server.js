require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const http = require('http');
const { Server } = require('socket.io');
const messageController = require('./controllers/messageController');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// API route
app.get('/api/messages', messageController.getMessages);

// Socket.io
io.on('connection', socket => {
  console.log('A user connected');

  // Load last messages and send to new user
  messageController.getMessages({}, { json: (messages) => socket.emit('loadMessages', messages) });

  // Listen for new messages
  socket.on('chatMessage', async msg => {
    const savedMsg = await messageController.saveMessage(msg);
    io.emit('chatMessage', savedMsg);
  });

  socket.on('disconnect', () => {
    console.log('A user disconnected');
  });
});

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    server.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch(err => console.log('❌ MongoDB connection error:', err));
