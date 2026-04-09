const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Portfolio title is required'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Bridal', 'Hair', 'Makeup', 'Nails', 'Spa'],
    trim: true,
  },
  image: {
    type: String, // Cloudinary URL
    default: '',
  },
  imagePublicId: {
    type: String,
    default: '',
  },
  beforeImage: {
    type: String, // Cloudinary URL for before/after slider
    default: '',
  },
  beforeImagePublicId: {
    type: String,
    default: '',
  },
  afterImage: {
    type: String, // Cloudinary URL for before/after slider
    default: '',
  },
  afterImagePublicId: {
    type: String,
    default: '',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
