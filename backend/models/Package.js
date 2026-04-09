const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Package name is required'],
    trim: true,
  },
  price: {
    type: String,
    required: [true, 'Price is required'],
    trim: true,
  },
  duration: {
    type: String,
    trim: true,
    default: '',
  },
  features: {
    type: [String],
    default: [],
  },
  isHighlighted: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Package', packageSchema);
