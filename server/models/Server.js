
const mongoose = require("mongoose");

const serverSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Server name is required"],
      trim: true,
    },

    hostname: {
      type: String,
      required: [true, "Hostname is required"],
      trim: true,
    },

    ipAddress: {
      type: String,
      trim: true,
      default: "",
    },

    environment: {
      type: String,
      enum: ["Development", "Testing", "Production"],
      default: "Development",
    },

    status: {
      type: String,
      enum: ["Healthy", "Warning", "Critical", "Offline"],
      default: "Offline",
    },

    cpuUsage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    memoryUsage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    uptime: {
      type: Number,
      default: 0,
      min: 0,
    },

    healthCheckUrl: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Server", serverSchema);
