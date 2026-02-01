const express = require('express');
const router = express.Router();
const fileController = require('./files.controller');

router.get('/', fileController.getAll);
router.post('/', fileController.upload);

module.exports = router;
