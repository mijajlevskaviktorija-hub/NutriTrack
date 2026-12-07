const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  ingredients: [{ type: String, required: true }],
  instructions: { type: String, required: true },
  prepTime: { type: Number, default: 15 },
  calories: { type: Number, required: true },
  image: { type: String, default: '🥗' },
  category: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Recipe', recipeSchema);