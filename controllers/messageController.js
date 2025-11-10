const Message = require('../models/Message');

// Get last 50 messages
exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: 1 }).limit(50);
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Save new message
exports.saveMessage = async (msg) => {
  const message = new Message(msg);
  return await message.save();
};
