
import { useEffect, useState } from "react";

function CallNextCustomer() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState("");
  const [ticket, setTicket] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:3000/api";
  const token = localStorage.getItem("token");

  useEffect(() => {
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

    fetchServices();
  }, []);

  const handleCallNext = async (e) => {
    e.preventDefault();

    if (!token) {
      setMessage("Please log in first.");
      return;
    }

    if (!selectedService) {
      setMessage("Please select a service.");
      return;
    }

    setLoading(true);
    setMessage("");
    setTicket(null);

    try {
      const response = await fetch(
        `${API_URL}/queue-management/call-next`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            serviceId: selectedService,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not call customer");
      }

      setMessage(data.message);
      setTicket(data.ticket);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", padding: "20px" }}>
      <h1>Call Next Customer</h1>

      <p>Select a service to call its next waiting customer.</p>

      {services.length === 0 ? (
        <p>No services are currently available.</p>
      ) : (
        <form onSubmit={handleCallNext}>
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
            {loading ? "Calling..." : "Call Next Customer"}
          </button>
        </form>
      )}

      {message && <p>{message}</p>}

      {ticket && (
        <div
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginTop: "20px",
            borderRadius: "8px",
          }}
        >
          <h2>Customer Called Successfully</h2>
          <p>Ticket Number: {ticket.ticketNumber}</p>
          <p>Customer: {ticket.customer?.name || "Customer"}</p>
          <p>Status: {ticket.status}</p>
        </div>
      )}
    </div>
  );
}

export default CallNextCustomer;
