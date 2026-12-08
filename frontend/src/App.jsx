
import { useEffect, useState } from "react";
import Services from "./Services";
import JoinQueue from "./JoinQueue";
import CallNextCustomer from "./CallNextCustomer";
import EmployeeDashboard from "./EmployeeDashboard";

function App() {
  const [page, setPage] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);
  const [showServices, setShowServices] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  const [showCallNext, setShowCallNext] = useState(false);
  const [showEmployeeDashboard, setShowEmployeeDashboard] = useState(false);

  // Load the profile if a token already exists
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      fetchProfile(token);
    }
  }, []);

  // Get the logged-in user's profile
  const fetchProfile = async (token) => {
    try {
      const response = await fetch(
        "http://localhost:3000/api/users/me",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        localStorage.removeItem("token");
        setUser(null);
        setMessage(data.message || "Could not load profile");
        return;
      }

      setUser(data.user);
      setMessage("");
    } catch (error) {
      setMessage("Could not load your profile. Please try again.");
    }
  };

  // Register or login
  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    const endpoint = page === "register" ? "register" : "login";

    const body =
      page === "register"
        ? { name, email, password }
        : { email, password };

    try {
      const response = await fetch(
        `http://localhost:3000/api/auth/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(body)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Something went wrong");
        return;
      }

      localStorage.setItem("token", data.token);
      await fetchProfile(data.token);
    } catch (error) {
      setMessage("Cannot connect to the server. Please try again.");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setShowServices(false);
    setShowQueue(false);
    setShowCallNext(false);
    setShowEmployeeDashboard(false);
    setPage("login");
    setName("");
    setEmail("");
    setPassword("");
    setShowPassword(false);
    setMessage("You have logged out successfully.");
  };

  // Manage Services page
  if (user && showServices) {
    return (
      <div>
        <button onClick={() => setShowServices(false)}>
          Back to Profile
        </button>

        <button onClick={handleLogout}>
          Logout
        </button>

        <Services />
      </div>
    );
  }

  // Join Queue page
  if (user && showQueue) {
    return (
      <div>
        <button onClick={() => setShowQueue(false)}>
          Back to Profile
        </button>

        <button onClick={handleLogout}>
          Logout
        </button>

        <JoinQueue />
      </div>
    );
  }

  // Call Next Customer page
  if (user && showCallNext) {
    return (
      <div>
        <button onClick={() => setShowCallNext(false)}>
          Back to Profile
        </button>

        <button onClick={handleLogout}>
          Logout
        </button>

        <CallNextCustomer />
      </div>
    );
  }

  // Employee Dashboard page
  if (user && showEmployeeDashboard && user.role === "employee") {
    return (
      <div>
        <button onClick={() => setShowEmployeeDashboard(false)}>
          Back to Profile
        </button>

        <button onClick={handleLogout}>
          Logout
        </button>

        <EmployeeDashboard />
      </div>
    );
  }

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f4f7fb",
        minHeight: "100vh",
        padding: "60px 20px",
        textAlign: "center"
      }}
    >
      <h1
        id="project-name"
        style={{
          color: "#2563eb",
          fontSize: "36px",
          lineHeight: "1.2",
          marginBottom: "15px"
        }}
      >
        QueueEase - Smart Queue Management System
      </h1>

      <p>Manage queues easily and reduce customer waiting times.</p>

      {user ? (
        <div
          style={{
            backgroundColor: "white",
            maxWidth: "400px",
            margin: "40px auto",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
          }}
        >
          <h2>My Profile</h2>

          <p>
            <strong>Name:</strong> {user.name}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Role:</strong> {user.role}
          </p>

          <button
            onClick={() => setShowQueue(true)}
            style={buttonStyle}
          >
            Join Queue
          </button>

          {user.role === "employee" && (
            <button
              onClick={() => setShowCallNext(true)}
              style={buttonStyle}
            >
              Call Next Customer
            </button>
          )}

          <button
            onClick={() => setShowServices(true)}
            style={buttonStyle}
          >
            Manage Services
          </button>

          {user.role === "employee" && (
            <button
              onClick={() => setShowEmployeeDashboard(true)}
              style={buttonStyle}
            >
              Employee Dashboard
            </button>
          )}

          <button
            onClick={handleLogout}
            style={{
              ...buttonStyle,
              backgroundColor: "#dc2626"
            }}
          >
            Logout
          </button>
        </div>
      ) : (
        <div
          style={{
            backgroundColor: "white",
            maxWidth: "400px",
            margin: "40px auto",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
          }}
        >
          <h2>
            {page === "login" ? "Login" : "Create Account"}
          </h2>

          <form onSubmit={handleSubmit}>
            {page === "register" && (
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={inputStyle}
              />
            )}

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={inputStyle}
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={page === "register" ? 6 : undefined}
              style={inputStyle}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                border: "none",
                background: "none",
                color: "#2563eb",
                cursor: "pointer",
                marginBottom: "10px"
              }}
            >
              {showPassword ? "Hide Password" : "Show Password"}
            </button>

            <button type="submit" style={buttonStyle}>
              {page === "login" ? "Login" : "Register"}
            </button>
          </form>

          {message && <p>{message}</p>}

          <p>
            {page === "login"
              ? "Don't have an account?"
              : "Already have an account?"}{" "}

            <button
              onClick={() => {
                setPage(page === "login" ? "register" : "login");
                setMessage("");
                setShowPassword(false);
              }}
              style={{
                border: "none",
                background: "none",
                color: "#2563eb",
                cursor: "pointer"
              }}
            >
              {page === "login" ? "Register" : "Login"}
            </button>
          </p>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  boxSizing: "border-box",
  border: "1px solid #ccc",
  borderRadius: "6px"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

export default App;
