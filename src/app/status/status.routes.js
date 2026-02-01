const express = require('express');
const router = express.Router();
const statusController = require('./status.controller');

router.get('/test', statusController.healthCheck);

module.exports = router;
