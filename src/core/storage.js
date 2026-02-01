const path = require('path');
const multer = require('multer');
const config = require('./config');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, config.STORAGE_PATH);
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});

module.exports = multer({ storage });
