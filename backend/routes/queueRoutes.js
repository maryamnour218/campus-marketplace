
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  joinQueue,
  getMyTickets,
  getAllTickets,
  updateTicketStatus,
  cancelTicket,
  deleteTicket,
} = require("../controllers/queueController");

// Employee-only middleware
const employeeMiddleware = (req, res, next) => {
  if (req.user.role !== "employee") {
    return res.status(403).json({
      message: "Access denied. Employees only.",
    });
  }

  next();
};

// Join a queue (login required)
router.post("/join", authMiddleware, joinQueue);

// Get the logged-in customer's tickets
router.get("/my-tickets", authMiddleware, getMyTickets);

// Cancel the customer's own ticket
router.patch("/:ticketId/cancel", authMiddleware, cancelTicket);

// Get all queue tickets (employees only)
router.get(
  "/all-tickets",
  authMiddleware,
  employeeMiddleware,
  getAllTickets
);

// Update a customer's ticket status (employees only)
router.put(
  "/:ticketId/status",
  authMiddleware,
  employeeMiddleware,
  updateTicketStatus
);

// Delete an invalid or duplicate ticket (employees only)
router.delete(
  "/:ticketId",
  authMiddleware,
  employeeMiddleware,
  deleteTicket
);

module.exports = router;
