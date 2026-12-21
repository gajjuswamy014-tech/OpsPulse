
const mongoose = require("mongoose");
const net = require("net");
const Server = require("../models/Server");

// Helper: Validate an IP address using Node.js built-in net.isIP()
const isValidIPAddress = (v) => {
  if (v === "" || v === undefined) {
    return true;
  }
  if (typeof v !== "string") {
    return false;
  }
  const ip = v.trim();
  if (ip === "") {
    return true;
  }
  return net.isIP(ip) !== 0;
};

// Helper: Validate MongoDB ObjectId
const isValidObjectId = (id) => mongoose.isValidObjectId(id);

// Helper: Validate name (required, trimmed, 2-50 chars)
const isValidName = (name) => {
  if (typeof name !== "string") {
    return false;
  }
  const trimmed = name.trim();
  return trimmed.length >= 2 && trimmed.length <= 50;
};

// Helper: Validate hostname (required, trimmed, 3-100 chars)
const isValidHostname = (hostname) => {
  if (typeof hostname !== "string") {
    return false;
  }
  const trimmed = hostname.trim();
  return trimmed.length >= 3 && trimmed.length <= 100;
};

// Helper: Validate environment
const isValidEnvironment = (environment) => {
  return (
    environment === "Development" ||
    environment === "Testing" ||
    environment === "Production"
  );
};

// Helper: Validate status
const isValidStatus = (status) => {
  return (
    status === "Healthy" ||
    status === "Warning" ||
    status === "Critical" ||
    status === "Offline"
  );
};

// Helper: Validate CPU usage (0-100)
const isValidCPU = (cpu) => {
  return (
    typeof cpu === "number" &&
    Number.isFinite(cpu) &&
    cpu >= 0 &&
    cpu <= 100
  );
};

// Helper: Validate memory usage (0-100)
const isValidMemory = (memory) => {
  return (
    typeof memory === "number" &&
    Number.isFinite(memory) &&
    memory >= 0 &&
    memory <= 100
  );
};

// Helper: Validate finite number >= 0
const isValidNonNegativeNumber = (value) => {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    !Number.isNaN(value) &&
    value >= 0
  );
};

// Helper: Validate healthCheckUrl must be a string if provided
const isValidHealthCheckUrl = (value) => {
  return value === undefined || typeof value === "string";
};

// Create a new server
const createServer = async (req, res) => {
  try {
    let {
      name,
      hostname,
      ipAddress,
      environment,
      status,
      cpuUsage,
      memoryUsage,
      uptime,
      healthCheckUrl,
    } = req.body || {};

    if (!name || !hostname) {
      return res.status(400).json({
        success: false,
        message: "Server name and hostname are required",
      });
    }

    if (typeof name !== "string" || !isValidName(name)) {
      return res.status(400).json({
        success: false,
        message: "Server name must be between 2 and 50 characters (trimmed)",
      });
    }

    if (typeof hostname !== "string" || !isValidHostname(hostname)) {
      return res.status(400).json({
        success: false,
        message: "Hostname must be between 3 and 100 characters (trimmed)",
      });
    }

    if (ipAddress !== undefined && ipAddress !== null && ipAddress !== "") {
      if (typeof ipAddress !== "string" || !isValidIPAddress(ipAddress)) {
        return res.status(400).json({
          success: false,
          message: "Please provide a valid IPv4 or IPv6 address",
        });
      }
    }

    if (environment !== undefined && environment !== null) {
      if (!isValidEnvironment(environment)) {
        return res.status(400).json({
          success: false,
          message: "Environment must be Development, Testing, or Production",
        });
      }
    }

    if (status !== undefined && status !== null) {
      if (!isValidStatus(status)) {
        return res.status(400).json({
          success: false,
          message: "Status must be Healthy, Warning, Critical, or Offline",
        });
      }
    }

    if (cpuUsage !== undefined && cpuUsage !== null) {
      if (!isValidCPU(cpuUsage)) {
        return res.status(400).json({
          success: false,
          message: "CPU usage must be a number between 0 and 100",
        });
      }
    }

    if (memoryUsage !== undefined && memoryUsage !== null) {
      if (!isValidMemory(memoryUsage)) {
        return res.status(400).json({
          success: false,
          message: "Memory usage must be a number between 0 and 100",
        });
      }
    }

    if (uptime !== undefined && uptime !== null) {
      if (!isValidNonNegativeNumber(uptime)) {
        return res.status(400).json({
          success: false,
          message: "Uptime must be a finite number >= 0",
        });
      }
    }

    if (!isValidHealthCheckUrl(healthCheckUrl)) {
      return res.status(400).json({
        success: false,
        message: "healthCheckUrl must be a string",
      });
    }

    const server = await Server.create({
      name: name.trim(),
      hostname: hostname.trim(),
      ipAddress: ipAddress ? ipAddress.trim() : "",
      environment: environment || "Development",
      status: status || "Offline",
      cpuUsage: cpuUsage !== undefined && cpuUsage !== null ? cpuUsage : 0,
      memoryUsage: memoryUsage !== undefined && memoryUsage !== null ? memoryUsage : 0,
      uptime: uptime !== undefined && uptime !== null ? uptime : 0,
      healthCheckUrl: healthCheckUrl || "",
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
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid server ID",
      });
    }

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

    if (updates.name !== undefined) {
      if (typeof updates.name !== "string" || !isValidName(updates.name)) {
        return res.status(400).json({
          success: false,
          message: "Server name must be between 2 and 50 characters (trimmed)",
        });
      }
    }

    if (updates.hostname !== undefined) {
      if (typeof updates.hostname !== "string" || !isValidHostname(updates.hostname)) {
        return res.status(400).json({
          success: false,
          message: "Hostname must be between 3 and 100 characters (trimmed)",
        });
      }
    }

    if (updates.ipAddress !== undefined) {
      if (typeof updates.ipAddress !== "string" || !isValidIPAddress(updates.ipAddress)) {
        return res.status(400).json({
          success: false,
          message: "Please provide a valid IPv4 or IPv6 address",
        });
      }
    }

    if (updates.environment !== undefined) {
      if (!isValidEnvironment(updates.environment)) {
        return res.status(400).json({
          success: false,
          message: "Environment must be Development, Testing, or Production",
        });
      }
    }

    if (updates.status !== undefined) {
      if (!isValidStatus(updates.status)) {
        return res.status(400).json({
          success: false,
          message: "Status must be Healthy, Warning, Critical, or Offline",
        });
      }
    }

    if (updates.cpuUsage !== undefined) {
      if (!isValidCPU(updates.cpuUsage)) {
        return res.status(400).json({
          success: false,
          message: "CPU usage must be a number between 0 and 100",
        });
      }
    }

    if (updates.memoryUsage !== undefined) {
      if (!isValidMemory(updates.memoryUsage)) {
        return res.status(400).json({
          success: false,
          message: "Memory usage must be a number between 0 and 100",
        });
      }
    }

    if (updates.uptime !== undefined) {
      if (!isValidNonNegativeNumber(updates.uptime)) {
        return res.status(400).json({
          success: false,
          message: "Uptime must be a finite number >= 0",
        });
      }
    }

    if (updates.healthCheckUrl !== undefined) {
      if (!isValidHealthCheckUrl(updates.healthCheckUrl)) {
        return res.status(400).json({
          success: false,
          message: "healthCheckUrl must be a string",
        });
      }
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
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid server ID",
      });
    }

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
      message: error.message,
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
