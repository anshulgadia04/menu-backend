const express = require('express');
const router = express.Router();
const {
  createItem,
  getAllItems,
  getItemsByCategory,
  getItemsBySubCategory,
  getItemByIdOrName,
  searchItems,
  updateItem
} = require('../controllers/itemController');

// Create item
router.post('/', createItem);

// Get all items
router.get('/', getAllItems);

// Search items by name
router.get('/search', searchItems);

// Get all items under a category
router.get('/category/:categoryId', getItemsByCategory);

// Get all items under a sub-category
router.get('/subcategory/:subCategoryId', getItemsBySubCategory);

// Get item by ID or name
router.get('/:identifier', getItemByIdOrName);

// Update item
router.put('/:id', updateItem);

module.exports = router;
