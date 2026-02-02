const express = require('express');
const pkg = require('../package.json');
const app = express();
const errorHandler = require('./core/errorHandler');

// Routers
const productRoutes = require('./app/products/products.routes');
const orderRoutes = require('./app/orders/orders.routes');
const userRoutes = require('./app/users/users.routes');
const fileRoutes = require('./app/files/files.routes');
const statusRoutes = require('./app/status/status.routes');

app.use(express.json());

// Version endpoint
app.get('/api/version', (req, res) => {
  res.json({
    name: pkg.name,
    version: pkg.version,
    commit: (process.env.GIT_COMMIT || 'unknown').trim(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Status route
app.use('/api/status', statusRoutes);

// Register routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/files', fileRoutes);
app.get('/', (req, res) => {
  res.send('W2PPro backend is running');
});

// Global error handler
app.use(errorHandler);

module.exports = app;
