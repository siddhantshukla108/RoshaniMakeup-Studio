const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
} = require('../controllers/serviceController');

router.route('/')
  .get(getServices)
  .post(upload.single('image'), createService);

router.route('/:id')
  .get(getService)
  .put(upload.single('image'), updateService)
  .delete(deleteService);

module.exports = router;
