const express = require('express');
const router = express.Router();
const {
  createSubCategory,
  getAllSubCategories,
  getSubCategoriesByCategory,
  getSubCategoryByIdOrName,
  updateSubCategory
} = require('../controllers/subCategoryController');

// Create sub-category
router.post('/', createSubCategory);

// Get all sub-categories
router.get('/', getAllSubCategories);

// Get all sub-categories under a category
router.get('/category/:categoryId', getSubCategoriesByCategory);

// Get sub-category by ID or name
router.get('/:identifier', getSubCategoryByIdOrName);

// Update sub-category
router.put('/:id', updateSubCategory);

module.exports = router;
