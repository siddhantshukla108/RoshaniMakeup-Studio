const Package = require('../models/Package');

// @desc    Get all active packages
// @route   GET /api/packages
exports.getPackages = async (req, res) => {
  try {
    const packages = await Package.find({ isActive: true }).sort({ isHighlighted: -1, createdAt: -1 });
    res.status(200).json({
      success: true,
      count: packages.length,
      data: packages,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Create package
// @route   POST /api/packages
exports.createPackage = async (req, res) => {
  try {
    const packageData = { ...req.body };
    if (typeof packageData.features === 'string') {
      packageData.features = JSON.parse(packageData.features);
    }
    const pkg = await Package.create(packageData);
    res.status(201).json({ success: true, data: pkg });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Update package
// @route   PUT /api/packages/:id
exports.updatePackage = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (typeof updateData.features === 'string') {
      updateData.features = JSON.parse(updateData.features);
    }
    const pkg = await Package.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });
    if (!pkg) {
      return res.status(404).json({ success: false, error: 'Package not found' });
    }
    res.status(200).json({ success: true, data: pkg });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Delete package
// @route   DELETE /api/packages/:id
exports.deletePackage = async (req, res) => {
  try {
    const pkg = await Package.findByIdAndDelete(req.params.id);
    if (!pkg) {
      return res.status(404).json({ success: false, error: 'Package not found' });
    }
    res.status(200).json({ success: true, message: 'Package deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
