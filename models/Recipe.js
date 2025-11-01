// models/Recipe.js
const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const RecipeSchema = new Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: 150,
  },
  description: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  ingredients: {
    type: [String],
    required: [true, 'Ingredients are required'],
    validate: {
      validator: v => Array.isArray(v) && v.length > 0,
      message: 'At least one ingredient is required'
    }
  },
  steps: {
    type: [String],
    required: [true, 'Steps are required'],
    validate: {
      validator: v => Array.isArray(v) && v.length > 0,
      message: 'At least one step is required'
    }
  },
  prepTime: { type: Number, default: 0 }, // minutes
  cookTime: { type: Number, default: 0 }, // minutes
  servings: { type: Number, default: 1 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Recipe', RecipeSchema);
