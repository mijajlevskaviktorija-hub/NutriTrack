const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');

// Вземи ги сите рецепти
router.get('/', async (req, res) => {
  try {
    const recipes = await Recipe.find().populate('category', 'name').populate('author', 'name');
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: 'Грешка при земање на рецептите', error: error.message });
  }
});

// Додај нов рецепт
router.post('/', async (req, res) => {
  try {
    const { title, ingredients, instructions, prepTime, calories, category, author } = req.body;

    const newRecipe = new Recipe({
      title,
      ingredients,
      instructions,
      prepTime,
      calories,
      category,
      author
    });

    const savedRecipe = await newRecipe.save();
    res.status(201).json(savedRecipe);
  } catch (error) {
    res.status(400).json({ message: 'Грешка при креирање рецепт', error: error.message });
  }
});

module.exports = router;