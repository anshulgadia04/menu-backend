const mongoose = require('mongoose');

// Item represents the final purchasable product. It belongs to a Category
// and optionally to a SubCategory. totalAmount is derived from baseAmount - discount.
const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Item name is required'],
    trim: true
  },
  image: {
    type: String,
    required: [true, 'Item image is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Item description is required'],
    trim: true
  },
  // Whether tax applies to this specific item
  taxApplicability: {
    type: Boolean,
    default: false
  },
  tax: {
    type: Number,
    default: 0,
    min: [0, 'Tax cannot be negative']
  },
  baseAmount: {
    type: Number,
    required: [true, 'Base amount is required'],
    min: [0, 'Base amount cannot be negative']
  },
  discount: {
    type: Number,
    default: 0,
    min: [0, 'Discount cannot be negative']
  },
  // totalAmount is the final amount after applying discount
  totalAmount: {
    type: Number,
    required: [true, 'Total amount is required']
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category reference is required']
  },
  subCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SubCategory',
    default: null
  }
}, {
  timestamps: true
});

// Ensure tax is zero when not applicable.
itemSchema.pre('save', function(next) {
  if (!this.taxApplicability) {
    this.tax = 0;
  }
  next();
});

const Item = mongoose.model('Item', itemSchema);

module.exports = Item;
