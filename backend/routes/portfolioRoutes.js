const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const {
  getPortfolioItems,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem,
} = require('../controllers/portfolioController');

// Multi-field upload: main image, before image, after image
const portfolioUpload = upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'beforeImage', maxCount: 1 },
  { name: 'afterImage', maxCount: 1 },
]);

router.route('/')
  .get(getPortfolioItems)
  .post(portfolioUpload, createPortfolioItem);

router.route('/:id')
  .put(portfolioUpload, updatePortfolioItem)
  .delete(deletePortfolioItem);

module.exports = router;
