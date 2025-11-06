const Item = require('../models/Item');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');

// Create a new item
const createItem = async (req, res) => {
  try {
    const { 
      name, 
      image, 
      description, 
      taxApplicability, 
      tax, 
      baseAmount, 
      discount,
      totalAmount,
      category, 
      subCategory 
    } = req.body;

    // Validate required fields
    if (!name || !image || !description || baseAmount === undefined || totalAmount === undefined || !category) {
      return res.status(400).json({
        success: false,
        message: 'Name, image, description, baseAmount, totalAmount, and category are required'
      });
    }

    // Check if category exists
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // Check if sub-category exists (if provided)
    if (subCategory) {
      const subCategoryExists = await SubCategory.findById(subCategory);
      if (!subCategoryExists) {
        return res.status(404).json({
          success: false,
          message: 'Sub-category not found'
        });
      }
    }

    // Create item with all provided fields including totalAmount
    const item = new Item({
      name,
      image,
      description,
      taxApplicability: taxApplicability || false,
      tax: taxApplicability ? tax : 0,
      baseAmount,
      discount: discount || 0,
      totalAmount,
      category,
      subCategory: subCategory || null
    });

    await item.save();

    // Populate category and sub-category for the response
    await item.populate(['category', 'subCategory']);

    res.status(201).json({
      success: true,
      message: 'Item created successfully',
      data: item
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating item',
      error: error.message
    });
  }
};

// Get all items
const getAllItems = async (req, res) => {
  try {
    const items = await Item.find()
      .populate(['category', 'subCategory'])
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching items',
      error: error.message
    });
  }
};

// Get all items under a category
const getItemsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    // Check if category exists
    const categoryExists = await Category.findById(categoryId);
    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    const items = await Item.find({ category: categoryId })
      .populate(['category', 'subCategory'])
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching items',
      error: error.message
    });
  }
};

// Get all items under a sub-category
const getItemsBySubCategory = async (req, res) => {
  try {
    const { subCategoryId } = req.params;

    // Check if sub-category exists
    const subCategoryExists = await SubCategory.findById(subCategoryId);
    if (!subCategoryExists) {
      return res.status(404).json({
        success: false,
        message: 'Sub-category not found'
      });
    }

    const items = await Item.find({ subCategory: subCategoryId })
      .populate(['category', 'subCategory'])
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching items',
      error: error.message
    });
  }
};

// Get item by ID or name
const getItemByIdOrName = async (req, res) => {
  try {
    const { identifier } = req.params;

    let item;

    // Check if identifier is a valid ObjectId
    if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
      item = await Item.findById(identifier).populate(['category', 'subCategory']);
    } else {
      // Search by name (case-insensitive)
      item = await Item.findOne({ 
        name: { $regex: new RegExp(`^${identifier}$`, 'i') } 
      }).populate(['category', 'subCategory']);
    }

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    res.status(200).json({
      success: true,
      data: item
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching item',
      error: error.message
    });
  }
};

// Search items by name
const searchItems = async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Search query parameter "name" is required'
      });
    }

    // Search for items with partial name match (case-insensitive)
    const items = await Item.find({ 
      name: { $regex: name, $options: 'i' } 
    }).populate(['category', 'subCategory']);

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching items',
      error: error.message
    });
  }
};

// Update item
const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // If category is being updated, check if it exists
    if (updates.category) {
      const categoryExists = await Category.findById(updates.category);
      if (!categoryExists) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }
    }

    // If sub-category is being updated, check if it exists
    if (updates.subCategory) {
      const subCategoryExists = await SubCategory.findById(updates.subCategory);
      if (!subCategoryExists) {
        return res.status(404).json({
          success: false,
          message: 'Sub-category not found'
        });
      }
    }

    const item = await Item.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    ).populate(['category', 'subCategory']);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Item updated successfully',
      data: item
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating item',
      error: error.message
    });
  }
};

module.exports = {
  createItem,
  getAllItems,
  getItemsByCategory,
  getItemsBySubCategory,
  getItemByIdOrName,
  searchItems,
  updateItem
};
