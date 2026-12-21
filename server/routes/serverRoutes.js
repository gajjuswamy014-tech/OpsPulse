
const express = require("express");
const router = express.Router();

const {
  createServer,
  getServers,
  getServerById,
  updateServer,
  deleteServer,
} = require("../controllers/serverController");

// POST: Add a new server
router.post("/", createServer);

// GET: Get all servers
router.get("/", getServers);

// GET: Get one server by ID
router.get("/:id", getServerById);

// PUT: Update a server
router.put("/:id", updateServer);

// DELETE: Delete a server
router.delete("/:id", deleteServer);

module.exports = router;
