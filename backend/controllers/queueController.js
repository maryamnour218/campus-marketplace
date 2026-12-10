
const QueueTicket = require("../models/QueueTicket");
const Service = require("../models/Service");

// Join a service queue
const joinQueue = async (req, res) => {
  try {
    const { serviceId } = req.body;

    if (!serviceId) {
      return res.status(400).json({
        message: "Please select a service",
      });
    }

    const service = await Service.findById(serviceId);

    if (!service) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    if (!service.isAvailable) {
      return res.status(400).json({
        message: "This service is currently unavailable",
      });
    }

    let ticket;

    for (let attempt = 0; attempt < 5; attempt++) {
      const lastTicket = await QueueTicket.findOne({
        service: serviceId,
      }).sort({ ticketNumber: -1 });

      const ticketNumber = lastTicket
        ? lastTicket.ticketNumber + 1
        : 1;

      try {
        ticket = await QueueTicket.create({
          customer: req.user.id,
          service: serviceId,
          ticketNumber,
        });

        break;
      } catch (error) {
        if (error.code !== 11000) {
          throw error;
        }
      }
    }

    if (!ticket) {
      return res.status(409).json({
        message: "Could not generate a ticket. Please try again.",
      });
    }

    res.status(201).json({
      message: "You have successfully joined the queue!",
      ticket,
      serviceName: service.name,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get the logged-in customer's queue tickets
const getMyTickets = async (req, res) => {
  try {
    const tickets = await QueueTicket.find({
      customer: req.user.id,
    }).populate("service", "name description");

    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get all queue tickets (employees only)
const getAllTickets = async (req, res) => {
  try {
    const tickets = await QueueTicket.find()
      .populate("customer", "name email")
      .populate("service", "name description")
      .sort({ createdAt: -1 });

    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update a customer's ticket status (employees only)
const updateTicketStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { ticketId } = req.params;

    const allowedStatuses = ["serving", "completed", "no-show"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status. Choose serving, completed, or no-show.",
      });
    }

    const ticket = await QueueTicket.findById(ticketId);

    if (!ticket) {
      return res.status(404).json({
        message: "Queue ticket not found",
      });
    }

    ticket.status = status;
    await ticket.save();

    res.status(200).json({
      message: "Customer status updated successfully!",
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Cancel a customer's own waiting ticket
const cancelTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;

    const ticket = await QueueTicket.findById(ticketId);

    if (!ticket) {
      return res.status(404).json({
        message: "Queue ticket not found",
      });
    }

    if (ticket.customer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can only cancel your own tickets",
      });
    }

    if (ticket.status !== "waiting") {
      return res.status(400).json({
        message: "Only waiting tickets can be cancelled",
      });
    }

    ticket.status = "cancelled";
    await ticket.save();

    res.status(200).json({
      message: "Ticket cancelled successfully!",
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Remove an invalid or duplicate ticket (employees only)
const deleteTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;

    const ticket = await QueueTicket.findByIdAndDelete(ticketId);

    if (!ticket) {
      return res.status(404).json({
        message: "Queue ticket not found",
      });
    }

    res.status(200).json({
      message: "Queue ticket removed successfully!",
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  joinQueue,
  getMyTickets,
  getAllTickets,
  updateTicketStatus,
  cancelTicket,
  deleteTicket,
};
