

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const driverRoutes = require("./routes/driverRoutes");

const app = express();
const orderRoutes = require("./routes/orderRoutes");
// Middleware
app.use(cors());
app.use(express.json());

// Driver routes
app.use("/api/drivers", driverRoutes);
app.use("/api/orders", orderRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to DispatchIQ Backend!",
    status: "Running"
  });
});

// Health check API
app.get("/api/health", (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1
    ? "Connected"
    : "Disconnected";

  res.status(200).json({
    success: true,
    message: "DispatchIQ Backend is healthy",
    server: "Running",
    database: dbStatus
  });
});

module.exports = app;
