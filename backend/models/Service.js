const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Service title is required'],
    trim: true,
  },
  price: {
    type: String,
    required: [true, 'Price is required'],
    trim: true,
  },
  description: {
    type: String,
    trim: true,
    default: '',
  },
  features: {
    type: [String],
    default: [],
  },
  image: {
    type: String, // Cloudinary URL
    default: '',
  },
  imagePublicId: {
    type: String, // Cloudinary public_id for deletion
    default: '',
  },
  rating: {
    type: Number,
    default: 4.9,
    min: 0,
    max: 5,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Service', serviceSchema);
