const express = require('express');
const rateLimit = require('express-rate-limit');
const { User } = require('../models');
const { sign, protect } = require('../middleware/auth');

const router = express.Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false,
  message: { message: 'Too many login attempts. Try again in 15 minutes.' } });

router.post('/login', limiter, async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email || '').toLowerCase() }).select('+password');
  // Same message for unknown user / wrong password
  if (!user || !(await user.verify(String(password || '')))) return res.status(401).json({ message: 'Invalid email or password' });
  res.json({ token: sign(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});
router.get('/me', protect, (req, res) => res.json({ id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role }));

module.exports = router;
