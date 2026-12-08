import { useEffect, useState } from "react";

function Services() {
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const API_URL = "http://localhost:3000/api/services";

  const fetchServices = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setServices(data);
    } catch (error) {
      setMessage("Could not load services");
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      
    const response = await fetch(url, {
    method: editingId ? "PUT" : "POST",
    headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify({ name, description }),
    });


      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setMessage(data.message);
      setName("");
      setDescription("");
      setEditingId(null);
      fetchServices();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleEdit = (service) => {
    setEditingId(service._id);
    setName(service.name);
    setDescription(service.description);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setMessage(data.message);
      fetchServices();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", padding: "20px" }}>
      <h1>Manage Services</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Service name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <textarea
          placeholder="Service description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          {editingId ? "Update Service" : "Add Service"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setName("");
              setDescription("");
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <p>{message}</p>

      <h2>Available Services</h2>

      {services.map((service) => (
        <div key={service._id} style={{ border: "1px solid gray", padding: "15px", marginBottom: "10px" }}>
          <h3>{service.name}</h3>
          <p>{service.description}</p>

          <button onClick={() => handleEdit(service)}>
            Edit
          </button>

          <button onClick={() => handleDelete(service._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Services;