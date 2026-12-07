const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const { sendAllNotifications, isEmailTransportReady } = require('../services/notifications');

const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const requestLog = new Map();

function contactRateLimiter(req, res, next) {
  const ip = req.ip || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const timestamps = (requestLog.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    return res.status(429).json({
      success: false,
      message: 'Too many messages sent. Please wait a few minutes before trying again.'
    });
  }

  timestamps.push(now);
  requestLog.set(ip, timestamps);
  if (requestLog.size > 500) {
    for (const [key, times] of requestLog.entries()) {
      if (times.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        requestLog.delete(key);
      }
    }
  }
  next();
}

// POST /api/contact - Submit contact form
router.post(
  '/',
  contactRateLimiter,
  [
    body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
    body('email').trim().isEmail().isLength({ max: 150 }).normalizeEmail().withMessage('Please enter a valid email'),
    body('subject').trim().isLength({ min: 3, max: 200 }).withMessage('Subject must be between 3 and 200 characters'),
    body('message').trim().isLength({ min: 10, max: 2000 }).withMessage('Message must be between 10 and 2000 characters')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validation failed', errors: errors.array() });
    }

    try {
      const { name, email, subject, message } = req.body;
      const contact = new Contact({ name, email, subject, message });
      await contact.save();

      const emailAvailable = isEmailTransportReady() !== false;
      if (emailAvailable) {
        setImmediate(() => {
          sendAllNotifications({ name, email, subject, message }).catch((notifyErr) => {
            console.error('Notification error:', notifyErr.responseCode || notifyErr.code || '', notifyErr.message);
          });
        });
      }

      res.status(201).json({
        success: true,
        emailSent: emailAvailable,
        message: 'Message sent successfully! I will get back to you soon.'
      });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Server error. Please try again.' });
    }
  }
);

module.exports = router;
