import React from "react";

const Profile = ({ auth }) => {
  if (!auth?.isLoggedIn) {
    return (
      <div style={{ textAlign: "center", marginTop: "3rem" }}>
        <h2>⚠️ Please login to view your profile.</h2>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "500px", margin: "2rem auto", padding: "1.5rem", background: "#fff", borderRadius: "12px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
      <h2 style={{ marginBottom: "1rem", color: "#2c3e50" }}>👤 User Profile</h2>
      <p><strong>Role:</strong> {auth.role}</p>
      <p><strong>Status:</strong> Logged In ✅</p>
      <p><strong>User ID:</strong> {auth.role === "student" ? "shivani" : auth.role === "faculty" ? "aryan" : "admin"}</p>
    </div>
  );
};

export default Profile;
