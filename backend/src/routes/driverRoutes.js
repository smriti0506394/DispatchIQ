
const express = require("express");
const router = express.Router();

const {
  createDriver,
  getAllDrivers,
  updateDriver,
  deleteDriver
} = require("../controllers/drivercontroller");

// POST /api/drivers
router.post("/", createDriver);

// GET /api/drivers
router.get("/", getAllDrivers);

// PUT /api/drivers/:id
router.put("/:id", updateDriver);

// DELETE /api/drivers/:id
router.delete("/:id", deleteDriver);

module.exports = router;
