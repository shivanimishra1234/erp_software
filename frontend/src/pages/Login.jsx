import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login({ setAuth }) {
  const [role, setRole] = useState("student");
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    let isValid = false;

    if (role === "student" && id === "shivani" && password === "123") {
      isValid = true;
    } else if (role === "faculty" && id === "aryan" && password === "124") {
      isValid = true;
    } else if (role === "admin" && id === "admin" && password === "admin") {
      isValid = true;
    }

    if (isValid) {
      setAuth({ isLoggedIn: true, role });
      setError("");

      // ✅ Redirect to correct dashboard based on role
      if (role === "student") {
        navigate("/"); // Student Dashboard
      } else if (role === "faculty") {
        navigate("/"); // Faculty Dashboard
      } else if (role === "admin") {
        navigate("/"); // Admin Dashboard
      }
    } else {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="welcome-message">
          <h2>Welcome to MPGI College ERP</h2>
          <p>Please login as Student, Faculty, or Admin to continue.</p>
        </div>

        {/* Role Toggle */}
        <div className="role-toggle">
          <button
            className={role === "student" ? "active" : ""}
            onClick={() => {
              setRole("student");
              setError("");
            }}
          >
            Student
          </button>
          <button
            className={role === "faculty" ? "active" : ""}
            onClick={() => {
              setRole("faculty");
              setError("");
            }}
          >
            Faculty
          </button>
          <button
            className={role === "admin" ? "active" : ""}
            onClick={() => {
              setRole("admin");
              setError("");
            }}
          >
            Admin
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder={
              role === "student"
                ? "Student ID"
                : role === "faculty"
                ? "Faculty ID"
                : "Admin ID"
            }
            value={id}
            onChange={(e) => setId(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>

        {/* Error Message */}
        {error && <div style={{ color: "red", marginTop: "1rem" }}>{error}</div>}

        {/* Demo Credentials */}
        <div style={{ marginTop: "1.5rem", fontSize: "0.95rem", color: "#888" }}>
          <b>Demo Student:</b> shivani / 123<br />
          <b>Demo Faculty:</b> aryan / 124<br />
          <b>Demo Admin:</b> admin / admin
        </div>
      </div>
    </div>
  );      
}
