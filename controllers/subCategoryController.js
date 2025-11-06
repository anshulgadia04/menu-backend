const SubCategory = require('../models/SubCategory');
const Category = require('../models/Category');

// Create a new sub-category
const createSubCategory = async (req, res) => {
  try {
    const { name, image, description, category, taxApplicability, tax } = req.body;

    // Validate required fields
    if (!name || !image || !description || !category) {
      return res.status(400).json({
        success: false,
        message: 'Name, image, description, and category are required'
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

    // Create sub-category. If tax fields are omitted, model middleware will inherit values.
    const subCategory = new SubCategory({
      name,
      image,
      description,
      category,
      taxApplicability,
      tax
    });

    await subCategory.save();

    // Populate category details to return richer response
    await subCategory.populate('category');

    res.status(201).json({
      success: true,
      message: 'Sub-category created successfully',
      data: subCategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating sub-category',
      error: error.message
    });
  }
};

// Get all sub-categories (with category populated)
const getAllSubCategories = async (req, res) => {
  try {
    const subCategories = await SubCategory.find()
      .populate('category')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: subCategories.length,
      data: subCategories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching sub-categories',
      error: error.message
    });
  }
};

// Get all sub-categories under a category
const getSubCategoriesByCategory = async (req, res) => {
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

    const subCategories = await SubCategory.find({ category: categoryId })
      .populate('category')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: subCategories.length,
      data: subCategories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching sub-categories',
      error: error.message
    });
  }
};

// Get sub-category by ID or name
const getSubCategoryByIdOrName = async (req, res) => {
  try {
    const { identifier } = req.params;

    let subCategory;

    // Check if identifier is a valid ObjectId
    if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
      subCategory = await SubCategory.findById(identifier).populate('category');
    } else {
      // Search by name (case-insensitive)
      subCategory = await SubCategory.findOne({ 
        name: { $regex: new RegExp(`^${identifier}$`, 'i') } 
      }).populate('category');
    }

    if (!subCategory) {
      return res.status(404).json({
        success: false,
        message: 'Sub-category not found'
      });
    }

    res.status(200).json({
      success: true,
      data: subCategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching sub-category',
      error: error.message
    });
  }
};

// Update sub-category
const updateSubCategory = async (req, res) => {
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

    const subCategory = await SubCategory.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    ).populate('category');

    if (!subCategory) {
      return res.status(404).json({
        success: false,
        message: 'Sub-category not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Sub-category updated successfully',
      data: subCategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating sub-category',
      error: error.message
    });
  }
};

module.exports = {
  createSubCategory,
  getAllSubCategories,
  getSubCategoriesByCategory,
  getSubCategoryByIdOrName,
  updateSubCategory
};
