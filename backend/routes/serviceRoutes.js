const express = require("express");
const router = express.Router();

const {
  addService,
  getServices,
  updateService,
  deleteService,
} = require("../controllers/serviceController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// View services (any logged-in user)
router.get("/", getServices);

// Add service
router.post("/", authMiddleware, roleMiddleware("employee"), addService);

// Edit service
router.put("/:id", authMiddleware, roleMiddleware("employee"), updateService);

// Delete service
router.delete("/:id", authMiddleware, roleMiddleware("employee"), deleteService);
module.exports = router;
