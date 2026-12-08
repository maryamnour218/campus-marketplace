
const mongoose = require("mongoose");

const queueTicketSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Service",
    required: true,
  },

  ticketNumber: {
    type: Number,
    required: true,
  },

  status: {
    type: String,
    enum: [
      "waiting",
      "called",
      "serving",
      "completed",
      "cancelled",
      "no-show",
    ],
    default: "waiting",
  },

  assignedEmployee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Prevent duplicate ticket numbers within the same service
queueTicketSchema.index(
  { service: 1, ticketNumber: 1 },
  { unique: true }
);

module.exports = mongoose.model("QueueTicket", queueTicketSchema);
