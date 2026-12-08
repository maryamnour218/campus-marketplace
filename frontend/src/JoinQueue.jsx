
import { useEffect, useState } from "react";

function JoinQueue() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState("");
  const [myTickets, setMyTickets] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:3000/api";
  const token = localStorage.getItem("token");

  const fetchServices = async () => {
    try {
      const response = await fetch(`${API_URL}/services`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load services");
      }

      setServices(data.filter((service) => service.isAvailable));
    } catch (error) {
      setMessage(error.message);
    }
  };

  const fetchMyTickets = async () => {
    try {
      const response = await fetch(`${API_URL}/queue/my-tickets`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load tickets");
      }

      setMyTickets(data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    fetchServices();

    if (token) {
      fetchMyTickets();
    }
  }, []);

  const handleJoinQueue = async (e) => {
    e.preventDefault();

    if (!token) {
      setMessage("Please log in before joining a queue.");
      return;
    }

    if (!selectedService) {
      setMessage("Please select a service.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/queue/join`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          serviceId: selectedService,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not join queue");
      }

      setMessage(
        `${data.message} Your ticket number is ${data.ticket.ticketNumber}.`
      );

      setSelectedService("");
      fetchMyTickets();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", padding: "20px" }}>
      <h1>Join a Queue</h1>

      <p>Select an available service to join its queue.</p>

      {services.length === 0 ? (
        <p>No services are currently available.</p>
      ) : (
        <form onSubmit={handleJoinQueue}>
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            required
          >
            <option value="">Select a service</option>

            {services.map((service) => (
              <option key={service._id} value={service._id}>
                {service.name}
              </option>
            ))}
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Joining..." : "Join Queue"}
          </button>
        </form>
      )}

      {message && <p>{message}</p>}

      <h2>My Queue Tickets</h2>

      {myTickets.length === 0 ? (
        <p>You have not joined any queues yet.</p>
      ) : (
        myTickets.map((ticket) => (
          <div
            key={ticket._id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{ticket.service?.name || "Service"}</h3>
            <p>Ticket Number: {ticket.ticketNumber}</p>
            <p>Status: {ticket.status}</p>
            <p>
              Joined: {new Date(ticket.createdAt).toLocaleString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default JoinQueue;
