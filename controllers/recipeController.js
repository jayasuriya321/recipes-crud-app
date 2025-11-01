// controllers/recipeController.js
const Recipe = require('../models/Recipe');

// Create a new recipe
exports.createRecipe = async (req, res, next) => {
  try {
    const data = req.body;
    const recipe = new Recipe(data);
    const saved = await recipe.save();
    res.status(201).json({ message: 'Recipe created', data: saved });
  } catch (err) {
    next(err);
  }
};

// Get all recipes
exports.getAllRecipes = async (req, res, next) => {
  try {
    // Optionally implement pagination & filtering later
    const recipes = await Recipe.find().sort({ createdAt: -1 });
    res.json({ count: recipes.length, data: recipes });
  } catch (err) {
    next(err);
  }
};

// Get recipe by id
exports.getRecipeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const recipe = await Recipe.findById(id);
    if (!recipe) {
      res.status(404);
      throw new Error('Recipe not found');
    }
    res.json({ data: recipe });
  } catch (err) {
    next(err);
  }
};

// Update recipe by id
exports.updateRecipe = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updated = await Recipe.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!updated) {
      res.status(404);
      throw new Error('Recipe not found');
    }
    res.json({ message: 'Recipe updated', data: updated });
  } catch (err) {
    next(err);
  }
};

// Delete recipe by id
exports.deleteRecipe = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await Recipe.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404);
      throw new Error('Recipe not found');
    }
    res.json({ message: 'Recipe deleted' });
  } catch (err) {
    next(err);
  }
};
