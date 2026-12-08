
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  callNextCustomer,
} = require("../controllers/queueManagementController");

// Employee calls the next waiting customer
router.post(
  "/call-next",
  authMiddleware,
  callNextCustomer
);

module.exports = router;
