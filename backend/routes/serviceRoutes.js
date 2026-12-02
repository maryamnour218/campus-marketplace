const express = require("express");
const router = express.Router();

const {
  addService,
  getServices,
  updateService,
  deleteService,
} = require("../controllers/serviceController");

// Add service
router.post("/", addService);

// Get all services
router.get("/", getServices);

// Edit service
router.put("/:id", updateService);

// Delete service
router.delete("/:id", deleteService);

module.exports = router;