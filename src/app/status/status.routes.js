const express = require('express');
const router = express.Router();
const statusController = require('./status.controller');

router.get('/', (req, res) => {
  res.send('OK');
});


module.exports = router;
