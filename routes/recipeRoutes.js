// routes/recipeRoutes.js
const express = require('express');
const { body, param } = require('express-validator');
const validateRequest = require('../middlewares/validateRequest');
const router = express.Router();
const ctrl = require('../controllers/recipeController');

router.post(
  '/',
  [
    body('title').isString().isLength({ min: 1 }).withMessage('Title is required'),
    body('ingredients').isArray({ min: 1 }).withMessage('Ingredients must be an array with at least 1 item'),
    body('steps').isArray({ min: 1 }).withMessage('Steps must be an array with at least 1 item'),
    // optional numeric validations
    body('prepTime').optional().isNumeric(),
    body('cookTime').optional().isNumeric(),
    body('servings').optional().isNumeric()
  ],
  validateRequest,
  ctrl.createRecipe
);

router.get('/', ctrl.getAllRecipes);

router.get(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid recipe id')
  ],
  validateRequest,
  ctrl.getRecipeById
);

router.put(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid recipe id'),
    body('title').optional().isString(),
    body('ingredients').optional().isArray(),
    body('steps').optional().isArray()
  ],
  validateRequest,
  ctrl.updateRecipe
);

router.delete(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid recipe id')],
  validateRequest,
  ctrl.deleteRecipe
);

module.exports = router;
