const express = require('express');
const router = express.Router();
const {
  createCategory,
  getAllCategories,
  getCategoryByIdOrName,
  updateCategory
} = require('../controllers/categoryController');

// Create category
router.post('/', createCategory);

// Get all categories
router.get('/', getAllCategories);

// Get category by ID or name
router.get('/:identifier', getCategoryByIdOrName);

// Update category
router.put('/:id', updateCategory);

module.exports = router;
