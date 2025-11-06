const mongoose = require('mongoose');

// Schema for top-level category. Categories group sub-categories and items.
const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Category name is required'],
    trim: true,
    unique: true // Prevent duplicate category names
  },
  image: {
    type: String,
    required: [true, 'Category image is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Category description is required'],
    trim: true
  },
  // Should items/subcategories inherit tax? If false, tax is zeroed.
  taxApplicability: {
    type: Boolean,
    default: false
  },
  // Tax value (percentage or fixed amount depending on taxType)
  tax: {
    type: Number,
    default: 0,
    min: [0, 'Tax cannot be negative']
  },
  taxType: {
    type: String,
    enum: ['percentage', 'fixed', null],
    default: null
  }
}, {
  timestamps: true
});

// Ensure data consistency before saving: if tax applicability is false, clear tax values
categorySchema.pre('save', function(next) {
  if (!this.taxApplicability) {
    this.tax = 0;
    this.taxType = null;
  }
  next();
});

const Category = mongoose.model('Category', categorySchema);

module.exports = Category;
