const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');
const { ensureAuth } = require('../middleware/auth');

router.post('/search', ensureAuth, apiController.searchImages);

router.get('/history', ensureAuth, apiController.getHistory);

router.get('/top-searches', ensureAuth, apiController.getTopSearches);

router.delete('/history/:id', ensureAuth, apiController.deleteHistory);

module.exports = router;