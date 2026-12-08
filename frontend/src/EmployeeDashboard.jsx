
import { useEffect, useState } from "react";

function EmployeeDashboard() {
  const [tickets, setTickets] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingTicket, setUpdatingTicket] = useState("");

  const API_URL = "http://localhost:3000/api";
  const token = localStorage.getItem("token");

  // Get all customer tickets
  const fetchTickets = async () => {
    try {
      const response = await fetch(`${API_URL}/queue/all-tickets`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load tickets");
      }

      setTickets(data);
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // Update ticket status
  const handleStatusUpdate = async (ticketId, status) => {
    setUpdatingTicket(ticketId);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/queue/${ticketId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not update status");
      }

      setMessage(data.message);
      await fetchTickets();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setUpdatingTicket("");
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "20px" }}>
      <h1>Employee Dashboard</h1>

      <p>View customer tickets and update their statuses.</p>

      <button onClick={fetchTickets} style={buttonStyle}>
        Refresh Tickets
      </button>

      {message && <p>{message}</p>}

      {loading ? (
        <p>Loading tickets...</p>
      ) : tickets.length === 0 ? (
        <p>No customer tickets found.</p>
      ) : (
        tickets.map((ticket) => (
          <div key={ticket._id} style={ticketStyle}>
            <h3>{ticket.service?.name || "Service"}</h3>

            <p>
              <strong>Customer:</strong>{" "}
              {ticket.customer?.name || "Unknown"}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {ticket.customer?.email || "Unknown"}
            </p>

            <p>
              <strong>Ticket Number:</strong> {ticket.ticketNumber}
            </p>

            <p>
              <strong>Current Status:</strong> {ticket.status}
            </p>

            <p>
              <strong>Joined:</strong>{" "}
              {new Date(ticket.createdAt).toLocaleString()}
            </p>

            <div>
              {["serving", "completed", "no-show"].map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusUpdate(ticket._id, status)}
                  disabled={updatingTicket === ticket._id}
                  style={buttonStyle}
                >
                  {updatingTicket === ticket._id
                    ? "Updating..."
                    : `Mark ${status}`}
                </button>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const buttonStyle = {
  padding: "10px 15px",
  margin: "5px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const ticketStyle = {
  backgroundColor: "white",
  border: "1px solid #ddd",
  borderRadius: "8px",
  padding: "20px",
  marginTop: "15px",
};

export default EmployeeDashboard;
