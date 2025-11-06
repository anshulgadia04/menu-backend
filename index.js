// Load environment variables from .env file into process.env
require('dotenv').config();

// Core dependencies
const express = require('express');
const cors = require('cors');

// Database connection helper (connects to MongoDB)
const connectDB = require('./config/db');

// Import routes
const categoryRoutes = require('./routes/categoryRoutes');
const subCategoryRoutes = require('./routes/subCategoryRoutes');
const itemRoutes = require('./routes/itemRoutes');

// Connect to database (async). If the DB connection fails, the helper will exit the process.
connectDB();

// Initialize express application
const app = express();

// --- Middleware ---
// Enable CORS for cross-origin requests (frontend integration)
app.use(cors());

// Parse incoming JSON payloads
app.use(express.json());

// Parse URL-encoded payloads from HTML forms
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Menu Management API is running',
    version: '1.0.0',
    endpoints: {
      categories: '/api/categories',
      subCategories: '/api/subcategories',
      items: '/api/items'
    }
  });
});

// Register API routes (namespaced)
app.use('/api/categories', categoryRoutes);
app.use('/api/subcategories', subCategoryRoutes);
app.use('/api/items', itemRoutes);

// Centralized error handler: any thrown error reaches this middleware
// In development we include the error message in response for debugging
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
