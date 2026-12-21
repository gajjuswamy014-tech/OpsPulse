
const mongoose = require("mongoose");
const os = require("os");

const checkHealth = async () => {
  const startTime = Date.now();

  let databaseStatus = "disconnected";

  try {
    if (mongoose.connection.readyState === 1) {
      databaseStatus = "connected";
    }
  } catch (error) {
    databaseStatus = "disconnected";
  }

  return {
    status: databaseStatus === "connected" ? "healthy" : "degraded",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    responseTime: `${Date.now() - startTime}ms`,
    database: databaseStatus,
    server: {
      status: "running",
      platform: os.platform(),
      nodeVersion: process.version
    }
  };
};

module.exports = { checkHealth };
