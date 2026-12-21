
const { checkHealth } = require("../services/healthCheckService");

const getHealthStatus = async (req, res) => {
  try {
    const healthData = await checkHealth();

    const statusCode =
      healthData.status === "healthy" ? 200 : 503;

    return res.status(statusCode).json({
      success: true,
      message: "Health check completed",
      data: healthData
    });

  } catch (error) {
    console.error("Health check error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to perform health check",
      error: error.message
    });
  }
};

module.exports = { getHealthStatus };
