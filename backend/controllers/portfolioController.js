const Portfolio = require('../models/Portfolio');
const cloudinary = require('../config/cloudinary');

// @desc    Get all active portfolio items (optionally filter by category)
// @route   GET /api/portfolio?category=Bridal
exports.getPortfolioItems = async (req, res) => {
  try {
    const filter = { isActive: true };
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }

    const items = await Portfolio.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Create portfolio item (with image uploads)
// @route   POST /api/portfolio
// @note    Uses multer fields: 'image', 'beforeImage', 'afterImage'
exports.createPortfolioItem = async (req, res) => {
  try {
    const portfolioData = { ...req.body };

    // Handle multiple file fields
    if (req.files) {
      if (req.files.image && req.files.image[0]) {
        portfolioData.image = req.files.image[0].path;
        portfolioData.imagePublicId = req.files.image[0].filename;
      }
      if (req.files.beforeImage && req.files.beforeImage[0]) {
        portfolioData.beforeImage = req.files.beforeImage[0].path;
        portfolioData.beforeImagePublicId = req.files.beforeImage[0].filename;
      }
      if (req.files.afterImage && req.files.afterImage[0]) {
        portfolioData.afterImage = req.files.afterImage[0].path;
        portfolioData.afterImagePublicId = req.files.afterImage[0].filename;
      }
    }

    const item = await Portfolio.create(portfolioData);
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Update portfolio item
// @route   PUT /api/portfolio/:id
exports.updatePortfolioItem = async (req, res) => {
  try {
    const updateData = { ...req.body };
    const existing = await Portfolio.findById(req.params.id);

    if (!existing) {
      return res.status(404).json({ success: false, error: 'Portfolio item not found' });
    }

    // Handle new image uploads & cleanup old ones
    if (req.files) {
      if (req.files.image && req.files.image[0]) {
        if (existing.imagePublicId) await cloudinary.uploader.destroy(existing.imagePublicId);
        updateData.image = req.files.image[0].path;
        updateData.imagePublicId = req.files.image[0].filename;
      }
      if (req.files.beforeImage && req.files.beforeImage[0]) {
        if (existing.beforeImagePublicId) await cloudinary.uploader.destroy(existing.beforeImagePublicId);
        updateData.beforeImage = req.files.beforeImage[0].path;
        updateData.beforeImagePublicId = req.files.beforeImage[0].filename;
      }
      if (req.files.afterImage && req.files.afterImage[0]) {
        if (existing.afterImagePublicId) await cloudinary.uploader.destroy(existing.afterImagePublicId);
        updateData.afterImage = req.files.afterImage[0].path;
        updateData.afterImagePublicId = req.files.afterImage[0].filename;
      }
    }

    const item = await Portfolio.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, data: item });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Delete portfolio item (and all images from Cloudinary)
// @route   DELETE /api/portfolio/:id
exports.deletePortfolioItem = async (req, res) => {
  try {
    const item = await Portfolio.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, error: 'Portfolio item not found' });
    }

    // Cleanup all images from Cloudinary
    const publicIds = [item.imagePublicId, item.beforeImagePublicId, item.afterImagePublicId]
      .filter(Boolean);
    
    for (const id of publicIds) {
      await cloudinary.uploader.destroy(id);
    }

    await Portfolio.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Portfolio item deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
