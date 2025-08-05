const express = require('express');
const Contact = require('../models/Contact');
const router = express.Router();

// POST /api/contact — Submit contact form
router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  try {
    const contact = new Contact({ name, email, message });
    await contact.save();
    res.status(201).json({ message: 'Message sent successfully' });
  } catch (error) {
    console.error('POST /api/contact error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/contact — Get all messages (no auth)
router.get('/', async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    console.error('GET /api/contact error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/contact/:id/read — Mark a message as read (no auth)
router.put('/:id/read', async (req, res) => {
  try {
    await Contact.findByIdAndUpdate(req.params.id, { isRead: true });
    res.json({ message: 'Message marked as read' });
  } catch (error) {
    console.error('PUT /api/contact/:id/read error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
