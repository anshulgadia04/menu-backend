const mongoose = require('mongoose');

/**
 * Connect to MongoDB using connection string from environment variable MONGODB_URI.
 * Exits the process on fatal connection errors so the host (Heroku/PM2) can restart it.
 */
const connectDB = async () => {
  try {
    // Use mongoose to establish connection. This returns the connection object.
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      // Recommended options (Mongoose 6+ has sensible defaults, but keep readable intent)
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // Log and exit. The exit allows external process managers to attempt a restart.
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
