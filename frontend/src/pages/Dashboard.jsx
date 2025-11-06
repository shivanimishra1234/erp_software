import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <div className="dashboard-welcome">
        <h2>Welcome, <span className="highlight">MPGI User</span>!</h2>
        <p>
          Here are all the features available in your College ERP system. Select a module to get started.
        </p>
      </div>
      <div className="dashboard-features">
        <div className="feature-card" onClick={() => navigate("/students")}>🎓 Student Management</div>
        <div className="feature-card" onClick={() => navigate("/faculty")}>👩‍🏫 Faculty Management</div>
        <div className="feature-card" onClick={() => navigate("/courses")}>📚 Courses & Subjects</div>
        <div className="feature-card" onClick={() => navigate("/attendance")}>🗓️ Attendance Tracking</div>
        <div className="feature-card" onClick={() => navigate("/timetable")}>📅 Timetable / Schedule</div>
        <div className="feature-card" onClick={() => navigate("/examination")}>📝 Examination & Results</div>
        <div className="feature-card" onClick={() => navigate("/fees")}>💳 Fees & Payments</div>
        <div className="feature-card" onClick={() => navigate("/notifications")}>🔔 Notifications / Announcements</div>
        <div className="feature-card" onClick={() => navigate("/library")}>📖 Library Management</div>
        <div className="feature-card" onClick={() => navigate("/hostel")}>🏠 Hostel / Transport</div>
        <div className="feature-card" onClick={() => navigate("/settings")}>⚙️ Settings & Profile</div>
      </div>
    </div>
  );
}