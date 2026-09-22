const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Recipe = require('../models/Recipe');
const Category = require('../models/Category');

// DELETE /api/db - Бришење на сите податоци
router.delete('/', async (req, res) => {
  try {
    await User.deleteMany({});
    await Recipe.deleteMany({});
    await Category.deleteMany({});
    res.json({ message: 'Сите податоци се успешно избришани од базата.' });
  } catch (error) {
    res.status(500).json({ message: 'Грешка при бришење', error: error.message });
  }
});

// POST /api/db - Внесување иницијални (seed) податоци
router.post('/', async (req, res) => {
  try {
    await User.deleteMany({});
    await Recipe.deleteMany({});
    await Category.deleteMany({});

    const category = await Category.create({ name: 'Здрава храна', description: 'Финес рецепти' });
    const user = await User.create({ name: 'Тест Корисник', email: 'test@example.com', password: 'password123', role: 'admin' });

    await Recipe.create({
      title: 'Протеинска Овесна Каша',
      ingredients: ['Овес', 'Протеин', 'Млеко'],
      instructions: 'Сварете го овесот и додадете ги состојките.',
      prepTime: 10,
      calories: 320,
      category: category._id,
      author: user._id
    });

    res.status(201).json({ message: 'Иницијалните податоци се успешно внесени!' });
  } catch (error) {
    res.status(500).json({ message: 'Грешка при внесување почетни податоци', error: error.message });
  }
});

module.exports = router;