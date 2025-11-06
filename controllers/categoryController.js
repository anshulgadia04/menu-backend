const Category = require('../models/Category');

// Create a new category
const createCategory = async (req, res) => {
  try {
    const { name, image, description, taxApplicability, tax, taxType } = req.body;

    // Validate required fields
    if (!name || !image || !description) {
      return res.status(400).json({
        success: false,
        message: 'Name, image, and description are required'
      });
    }

    // Build category document. We coerce taxApplicability to a boolean by defaulting to false.
    const category = new Category({
      name,
      image,
      description,
      taxApplicability: taxApplicability || false,
      // Only set tax/taxType when taxApplicability is true
      tax: taxApplicability ? tax : 0,
      taxType: taxApplicability ? taxType : null
    });

    await category.save();

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: category
    });
  } catch (error) {
    // Duplicate key (unique name) error handling
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Category with this name already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error creating category',
      error: error.message
    });
  }
};

// Get all categories (most recent first)
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: error.message
    });
  }
};

// Get category by ID or by name (case-insensitive)
const getCategoryByIdOrName = async (req, res) => {
  try {
    const { identifier } = req.params;

    let category;

    // If identifier looks like a Mongo ObjectId, search by ID
    if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
      category = await Category.findById(identifier);
    } else {
      // Otherwise attempt to match by name (exact, case-insensitive)
      category = await Category.findOne({ 
        name: { $regex: new RegExp(`^${identifier}$`, 'i') } 
      });
    }

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    res.status(200).json({
      success: true,
      data: category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching category',
      error: error.message
    });
  }
};

// Update category by id. Uses runValidators to ensure updates comply with schema.
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const category = await Category.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      data: category
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Category with this name already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error updating category',
      error: error.message
    });
  }
};

module.exports = {
  createCategory,
  getAllCategories,
  getCategoryByIdOrName,
  updateCategory
};
