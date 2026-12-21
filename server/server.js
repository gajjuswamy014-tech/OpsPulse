
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const serverRoutes = require("./routes/serverRoutes");
const healthRoutes = require("./routes/healthRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});

// Welcome route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to OpsPulse API",
  });
});

// Health check routes
app.use("/api/health", healthRoutes);

// Server management routes
app.use("/api/servers", serverRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// Start backend
const PORT = process.env.PORT || 5001;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "127.0.0.1", () => {
      console.log("----------------------------------");
      console.log("       OpsPulse Backend");
      console.log("----------------------------------");
      console.log(`Server running at http://127.0.0.1:${PORT}`);
      console.log(`Health check: http://127.0.0.1:${PORT}/api/health`);
      console.log("----------------------------------");
    });
  } catch (error) {
    console.error("Backend startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
