
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  joinQueue,
  getMyTickets,
} = require("../controllers/queueController");

// Join a queue (login required)
router.post("/join", authMiddleware, joinQueue);

// Get the logged-in customer's tickets (login required)
router.get("/my-tickets", authMiddleware, getMyTickets);

module.exports = router;
