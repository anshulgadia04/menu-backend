const mongoose = require('mongoose');

// Sub-category schema represents a nested grouping under a Category.
// It may inherit tax settings from its parent category if not explicitly set.
const subCategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Sub-category name is required'],
    trim: true
  },
  image: {
    type: String,
    required: [true, 'Sub-category image is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Sub-category description is required'],
    trim: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category reference is required']
  },
  // If left null on creation, we'll inherit from parent Category in pre-save middleware
  taxApplicability: {
    type: Boolean,
    default: null
  },
  tax: {
    type: Number,
    default: null,
    min: [0, 'Tax cannot be negative']
  }
}, {
  timestamps: true
});

// On creation: if tax fields are not provided, inherit them from parent Category
subCategorySchema.pre('save', async function(next) {
  if (this.isNew && this.taxApplicability === null) {
    const Category = mongoose.model('Category');
    const category = await Category.findById(this.category);
    if (category) {
      this.taxApplicability = category.taxApplicability;
      this.tax = category.tax;
    }
  }

  // Ensure tax is zero when taxApplicability is false for consistency
  if (!this.taxApplicability) {
    this.tax = 0;
  }
  next();
});

const SubCategory = mongoose.model('SubCategory', subCategorySchema);

module.exports = SubCategory;
