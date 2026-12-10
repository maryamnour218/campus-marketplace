
import { useEffect, useState } from "react";

function ManageTickets({ user }) {
  const [tickets, setTickets] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const API_URL = "/api";
  const token = localStorage.getItem("token");
  const isEmployee = user?.role === "employee";

  const fetchTickets = async () => {
    setLoading(true);
    setMessage("");

    try {
      const endpoint = isEmployee
        ? "/queue/all-tickets"
        : "/queue/my-tickets";

      const response = await fetch(`${API_URL}${endpoint}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load tickets.");
      }

      setTickets(Array.isArray(data) ? data : []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleCancel = async (ticketId) => {
    try {
      const response = await fetch(
        `${API_URL}/queue/${ticketId}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not cancel ticket.");
      }

      setMessage(data.message || "Ticket cancelled successfully.");
      fetchTickets();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleDelete = async (ticketId) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this ticket?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/queue/${ticketId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not remove ticket.");
      }

      setMessage(data.message || "Ticket removed successfully.");
      fetchTickets();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={containerStyle}>
      <h1>Manage Queue Tickets</h1>

      <p>
        {isEmployee
          ? "View and remove invalid or duplicate queue tickets."
          : "View your queue tickets and cancel tickets that are still waiting."}
      </p>

      {message && <p>{message}</p>}

      {loading ? (
        <p>Loading tickets...</p>
      ) : tickets.length === 0 ? (
        <p>No tickets found.</p>
      ) : (
        tickets.map((ticket) => (
          <div key={ticket._id} style={ticketStyle}>
            <h3>
              {ticket.service?.name || "Service"}
            </h3>

            <p>
              <strong>Ticket Number:</strong> {ticket.ticketNumber}
            </p>

            <p>
              <strong>Status:</strong> {ticket.status}
            </p>

            <p>
              <strong>Joined:</strong>{" "}
              {new Date(ticket.createdAt).toLocaleString()}
            </p>

            {isEmployee && ticket.customer && (
              <p>
                <strong>Customer:</strong>{" "}
                {ticket.customer.name || ticket.customer.email || "Customer"}
              </p>
            )}

            {!isEmployee && ticket.status === "waiting" && (
              <button
                onClick={() => handleCancel(ticket._id)}
                style={cancelButtonStyle}
              >
                Cancel Ticket
              </button>
            )}

            {isEmployee && (
              <button
                onClick={() => handleDelete(ticket._id)}
                style={deleteButtonStyle}
              >
                Remove Ticket
              </button>
            )}
          </div>
        ))
      )}

      <button onClick={fetchTickets} style={refreshButtonStyle}>
        Refresh Tickets
      </button>
    </div>
  );
}

const containerStyle = {
  maxWidth: "700px",
  margin: "40px auto",
  padding: "20px",
  fontFamily: "Arial, sans-serif",
};

const ticketStyle = {
  border: "1px solid #ccc",
  borderRadius: "8px",
  padding: "15px",
  marginBottom: "15px",
  backgroundColor: "#fff",
};

const cancelButtonStyle = {
  backgroundColor: "#f59e0b",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "6px",
  cursor: "pointer",
};

const deleteButtonStyle = {
  backgroundColor: "#dc2626",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "6px",
  cursor: "pointer",
};

const refreshButtonStyle = {
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "6px",
  cursor: "pointer",
};

export default ManageTickets;
