const mongoose = require("mongoose");
const net = require("net");

const isValidIPAddress = (v) => {
  if (v === "" || v === undefined) {
    return true; // Allow empty/unset (optional field)
  }
  if (typeof v !== "string") {
    return false;
  }
  const ip = v.trim();
  if (ip === "") {
    return true;
  }
  // net.isIP returns 4 for IPv4, 6 for IPv6, 0 for invalid
  return net.isIP(ip) !== 0;
};

const serverSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Server name is required"],
      trim: true,
      validate: {
        validator: function (v) {
          const trimmed = v?.trim?.();
          return trimmed && trimmed.length >= 2 && trimmed.length <= 50;
        },
        message: "Server name must be between 2 and 50 characters (trimmed)",
      },
    },

    hostname: {
      type: String,
      required: [true, "Hostname is required"],
      trim: true,
      validate: {
        validator: function (v) {
          const trimmed = v?.trim?.();
          return trimmed && trimmed.length >= 3 && trimmed.length <= 100;
        },
        message: "Hostname must be between 3 and 100 characters (trimmed)",
      },
    },

    ipAddress: {
      type: String,
      trim: true,
      default: "",
      validate: {
        validator: function (v) {
          // Use Node.js built-in net.isIP() for accurate IPv4/IPv6 detection
          // Returns 4 for IPv4, 6 for IPv6, 0 for invalid
          const trimmed = v?.trim?.();
          if (trimmed === "") {
            return true;
          }
          return net.isIP(trimmed) !== 0;
        },
        message:
          "Please provide a valid IPv4 or IPv6 address (optional field)",
      },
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