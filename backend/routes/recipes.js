const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');
const { verifyToken } = require('../middleware/authMiddleware');

/**
 * @swagger
 * /api/recipes:
 *   get:
 *     summary: Преземи ги сите рецепти од базата
 *     tags: [Recipes]
 *     responses:
 *       200:
 *         description: Успешно вратена листа на рецепти
 */
router.get('/', async (req, res) => {
  try {
    const recipes = await Recipe.find().populate('author', 'name email role').sort({ createdAt: -1 });
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: 'Грешка при земање на рецептите', error: error.message });
  }
});

/**
 * @swagger
 * /api/recipes:
 *   post:
 *     summary: Додај нов рецепт (за најавени корисници)
 *     tags: [Recipes]
 *     responses:
 *       201:
 *         description: Креиран нов рецепт
 */
router.post('/', verifyToken, async (req, res) => {
  try {
    const { title, ingredients, instructions, prepTime, calories, category, image } = req.body;

    const ingredientsArray = Array.isArray(ingredients)
      ? ingredients
      : String(ingredients).split(',').map((i) => i.trim()).filter(Boolean);

    const newRecipe = new Recipe({
      title,
      ingredients: ingredientsArray,
      instructions,
      prepTime: Number(prepTime) || 15,
      calories: Number(calories),
      category,
      image: image || '🥗',
      author: req.user.userId
    });

    const savedRecipe = await newRecipe.save();
    const populated = await savedRecipe.populate('author', 'name email role');
    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ message: 'Грешка при креирање рецепт', error: error.message });
  }
});

/**
 * @swagger
 * /api/recipes/{id}:
 *   put:
 *     summary: Уреди постоечки рецепт (само сопственикот или админ)
 *     tags: [Recipes]
 *     responses:
 *       200:
 *         description: Ажуриран рецепт
 */
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: 'Рецептот не е пронајден.' });
    }

    const isOwner = String(recipe.author) === String(req.user.userId);
    const isAdmin = req.user.role === 'admin';
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Немате дозвола да го уредите овој рецепт.' });
    }

    const { title, ingredients, instructions, calories, category, image } = req.body;
    const ingredientsArray = Array.isArray(ingredients)
      ? ingredients
      : String(ingredients).split(',').map((i) => i.trim()).filter(Boolean);

    recipe.title = title || recipe.title;
    recipe.ingredients = ingredientsArray.length ? ingredientsArray : recipe.ingredients;
    recipe.instructions = instructions || recipe.instructions;
    recipe.calories = calories !== undefined ? Number(calories) : recipe.calories;
    recipe.category = category || recipe.category;
    recipe.image = image !== undefined ? image : recipe.image;

    const updated = await recipe.save();
    const populated = await updated.populate('author', 'name email role');
    res.json(populated);
  } catch (error) {
    res.status(400).json({ message: 'Грешка при уредување рецепт', error: error.message });
  }
});

/**
 * @swagger
 * /api/recipes/{id}:
 *   delete:
 *     summary: Избриши рецепт (само сопственикот или админ)
 *     tags: [Recipes]
 *     responses:
 *       200:
 *         description: Избришан рецепт
 */
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: 'Рецептот не е пронајден.' });
    }

    const isOwner = String(recipe.author) === String(req.user.userId);
    const isAdmin = req.user.role === 'admin';
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Немате дозвола да го избришете овој рецепт.' });
    }

    await Recipe.findByIdAndDelete(req.params.id);
    res.json({ message: 'Рецептот е успешно избришан.' });
  } catch (error) {
    res.status(500).json({ message: 'Грешка при бришење рецепт', error: error.message });
  }
});

module.exports = router;