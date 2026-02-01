require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 3000,
  DB_URL: process.env.DB_URL || '',
  STORAGE_PATH: process.env.STORAGE_PATH || 'uploads'
};
