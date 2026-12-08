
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

    // Try to create the next ticket number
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
        // Retry if another request used the same ticket number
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

module.exports = {
  joinQueue,
  getMyTickets,
};
