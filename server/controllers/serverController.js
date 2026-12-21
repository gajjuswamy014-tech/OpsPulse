
const Server = require("../models/Server");

// Create a new server
const createServer = async (req, res) => {
  try {
    const {
      name,
      hostname,
      ipAddress,
      environment,
      status,
      cpuUsage,
      memoryUsage,
      uptime,
      healthCheckUrl,
    } = req.body;

    if (!name || !hostname) {
      return res.status(400).json({
        success: false,
        message: "Server name and hostname are required",
      });
    }

    const server = await Server.create({
      name,
      hostname,
      ipAddress,
      environment,
      status,
      cpuUsage,
      memoryUsage,
      uptime,
      healthCheckUrl,
    });

    return res.status(201).json({
      success: true,
      message: "Server added successfully",
      data: server,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all servers
const getServers = async (req, res) => {
  try {
    const servers = await Server.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: servers.length,
      data: servers,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get one server by ID
const getServerById = async (req, res) => {
  try {
    const server = await Server.findById(req.params.id);

    if (!server) {
      return res.status(404).json({
        success: false,
        message: "Server not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: server,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid server ID",
    });
  }
};

// Update a server
const updateServer = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "hostname",
      "ipAddress",
      "environment",
      "status",
      "cpuUsage",
      "memoryUsage",
      "uptime",
      "healthCheckUrl",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    const server = await Server.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!server) {
      return res.status(404).json({
        success: false,
        message: "Server not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Server updated successfully",
      data: server,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete a server
const deleteServer = async (req, res) => {
  try {
    const server = await Server.findByIdAndDelete(req.params.id);

    if (!server) {
      return res.status(404).json({
        success: false,
        message: "Server not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Server deleted successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid server ID",
    });
  }
};

module.exports = {
  createServer,
  getServers,
  getServerById,
  updateServer,
  deleteServer,
};
