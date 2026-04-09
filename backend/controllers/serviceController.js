const Service = require('../models/Service');
const cloudinary = require('../config/cloudinary');

// @desc    Get all active services
// @route   GET /api/services
exports.getServices = async (req, res) => {
  try {
    const services = await Service.find({ isActive: true }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: services.length,
      data: services,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get single service
// @route   GET /api/services/:id
exports.getService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, error: 'Service not found' });
    }
    res.status(200).json({ success: true, data: service });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Create a service (with optional image upload)
// @route   POST /api/services
exports.createService = async (req, res) => {
  try {
    const serviceData = { ...req.body };

    // Parse features if sent as JSON string
    if (typeof serviceData.features === 'string') {
      serviceData.features = JSON.parse(serviceData.features);
    }

    // If an image was uploaded via multer + cloudinary
    if (req.file) {
      serviceData.image = req.file.path; // Cloudinary URL
      serviceData.imagePublicId = req.file.filename; // Cloudinary public_id
    }

    const service = await Service.create(serviceData);
    res.status(201).json({ success: true, data: service });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Update a service
// @route   PUT /api/services/:id
exports.updateService = async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (typeof updateData.features === 'string') {
      updateData.features = JSON.parse(updateData.features);
    }

    // If a new image was uploaded, delete the old one from Cloudinary
    if (req.file) {
      const existingService = await Service.findById(req.params.id);
      if (existingService && existingService.imagePublicId) {
        await cloudinary.uploader.destroy(existingService.imagePublicId);
      }
      updateData.image = req.file.path;
      updateData.imagePublicId = req.file.filename;
    }

    const service = await Service.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!service) {
      return res.status(404).json({ success: false, error: 'Service not found' });
    }
    res.status(200).json({ success: true, data: service });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Delete a service (and its image from Cloudinary)
// @route   DELETE /api/services/:id
exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, error: 'Service not found' });
    }

    // Delete image from Cloudinary if exists
    if (service.imagePublicId) {
      await cloudinary.uploader.destroy(service.imagePublicId);
    }

    await Service.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Service deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
