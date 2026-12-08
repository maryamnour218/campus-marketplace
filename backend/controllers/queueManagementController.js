
const QueueTicket = require("../models/QueueTicket");

// Call the next waiting customer
const callNextCustomer = async (req, res) => {
  try {
    // Only employees can call customers
    if (req.user.role !== "employee") {
      return res.status(403).json({
        message: "Only employees can call the next customer",
      });
    }

    const { serviceId } = req.body;

    if (!serviceId) {
      return res.status(400).json({
        message: "Please select a service",
      });
    }

    // Find the first waiting ticket and update it
    const ticket = await QueueTicket.findOneAndUpdate(
      {
        service: serviceId,
        status: "waiting",
      },
      {
        $set: {
          status: "called",
          assignedEmployee: req.user.id,
        },
      },
      {
        new: true,
        sort: { createdAt: 1, ticketNumber: 1 },
      }
    ).populate("customer", "name email");

    if (!ticket) {
      return res.status(404).json({
        message: "There are no waiting customers in this queue",
      });
    }

    res.status(200).json({
      message: "Customer called successfully!",
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  callNextCustomer,
};
