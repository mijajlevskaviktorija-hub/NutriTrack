const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { verifyToken } = require('../middleware/authMiddleware');

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Регистрација на нов корисник
 *     tags: [Auth]
 *     responses:
 *       201:
 *         description: Успешна регистрација
 */
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name || name.trim().length < 2) {
      return res.status(400).json({ message: 'Името мора да содржи барем 2 карактери.' });
    }
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Внесете валидна е-пошта.' });
    }
    if (!password || password.length < 3) {
      return res.status(400).json({ message: 'Лозинката мора да има барем 3 карактери.' });
    }

    let user = await User.findOne({ email: email.toLowerCase() });
    if (user) {
      return res.status(400).json({ message: 'Корисникот со оваа е-пошта веќе постои.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({
      name: name.trim(),
      email: email.toLowerCase(),
      password: hashedPassword,
      role: 'user'
    });

    await user.save();

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'tajna_nutritrack_tajen_kluc',
      { expiresIn: '1d' }
    );

    res.status(201).json({
      message: 'Корисникот е успешно регистриран',
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: 'Серверска грешка', error: error.message });
  }
});

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Најава на постоечки корисник и генерирање JWT токен
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Успешна најава
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: 'Невалидни податоци за најава' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Невалидни податоци за најава' });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'tajna_nutritrack_tajen_kluc',
      { expiresIn: '1d' }
    );

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: 'Серверска грешка', error: error.message });
  }
});

/**
 * @swagger
 * /api/auth/users:
 *   get:
 *     summary: Листа на сите регистрирани корисници (само за Админ)
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Листа на корисници
 */
router.get('/users', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Само администратор има пристап до листата на корисници.' });
    }
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Грешка при земање корисници', error: error.message });
  }
});

module.exports = router;