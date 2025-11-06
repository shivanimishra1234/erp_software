import React, { useState } from "react";

export default function Faculty() {
  const [faculty, setFaculty] = useState([
    { id: 1, name: "Dr. Aryan Kumar", email: "aryan@mpgi.edu", department: "Computer Science", subject: "Data Structures" },
    { id: 2, name: "Prof. Sarah Wilson", email: "sarah@mpgi.edu", department: "Mathematics", subject: "Calculus" },
    { id: 3, name: "Dr. Rajesh Patel", email: "rajesh@mpgi.edu", department: "Physics", subject: "Quantum Physics" },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", department: "", subject: "" });
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrEdit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.department || !form.subject) return;
    if (editId) {
      setFaculty(
        faculty.map((f) =>
          f.id === editId ? { ...f, ...form } : f
        )
      );
    } else {
      setFaculty([
        ...faculty,
        { id: Date.now(), name: form.name, email: form.email, department: form.department, subject: form.subject },
      ]);
    }
    setForm({ name: "", email: "", department: "", subject: "" });
    setShowForm(false);
    setEditId(null);
  };

  const handleEdit = (facultyMember) => {
    setForm({ 
      name: facultyMember.name, 
      email: facultyMember.email, 
      department: facultyMember.department, 
      subject: facultyMember.subject 
    });
    setShowForm(true);
    setEditId(facultyMember.id);
  };

  const handleDelete = (id) => {
    setFaculty(faculty.filter((f) => f.id !== id));
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "2rem" }}>
      <div style={{ 
        background: "#fff", 
        borderRadius: "12px", 
        padding: "2rem", 
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)" 
      }}>
        <h2 style={{ color: "#2575fc", marginBottom: "1.5rem", fontSize: "1.8rem" }}>Faculty Management</h2>
        
        <button 
          onClick={() => { 
            setShowForm(true); 
            setForm({ name: "", email: "", department: "", subject: "" }); 
            setEditId(null); 
          }}
          style={{
            background: "#2575fc",
            color: "#fff",
            border: "none",
            padding: "0.75rem 1.5rem",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "600",
            marginBottom: "1.5rem"
          }}
        >
          Add Faculty
        </button>

        {showForm && (
          <div style={{ 
            background: "#f8f9fa", 
            padding: "2rem", 
            borderRadius: "8px", 
            marginBottom: "2rem" 
          }}>
            <h3 style={{ marginBottom: "1rem", color: "#333" }}>
              {editId ? "Edit Faculty" : "Add New Faculty"}
            </h3>
            <form onSubmit={handleAddOrEdit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
                style={{
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem"
                }}
              />
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
                style={{
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem"
                }}
              />
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                required
                style={{
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem"
                }}
              >
                <option value="">Select Department</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Biology">Biology</option>
                <option value="English">English</option>
                <option value="Business">Business</option>
              </select>
              <input
                name="subject"
                placeholder="Primary Subject"
                value={form.subject}
                onChange={handleChange}
                required
                style={{
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem"
                }}
              />
              <div style={{ gridColumn: "1 / -1", display: "flex", gap: "1rem", marginTop: "1rem" }}>
                <button 
                  type="submit"
                  style={{
                    background: "#28a745",
                    color: "#fff",
                    border: "none",
                    padding: "0.75rem 1.5rem",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontSize: "1rem"
                  }}
                >
                  {editId ? "Update" : "Save"}
                </button>
                <button 
                  type="button" 
                  onClick={() => { setShowForm(false); setEditId(null); }}
                  style={{
                    background: "#6c757d",
                    color: "#fff",
                    border: "none",
                    padding: "0.75rem 1.5rem",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontSize: "1rem"
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div style={{ overflowX: "auto" }}>
          <table style={{ 
            width: "100%", 
            borderCollapse: "collapse",
            background: "#fff",
            borderRadius: "8px",
            overflow: "hidden"
          }}>
            <thead style={{ background: "#f8f9fa" }}>
              <tr>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #dee2e6" }}>Name</th>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #dee2e6" }}>Email</th>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #dee2e6" }}>Department</th>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #dee2e6" }}>Subject</th>
                <th style={{ padding: "1rem", textAlign: "center", borderBottom: "1px solid #dee2e6" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {faculty.map((f) => (
                <tr key={f.id} style={{ borderBottom: "1px solid #f1f3f4" }}>
                  <td style={{ padding: "1rem", fontWeight: "500" }}>{f.name}</td>
                  <td style={{ padding: "1rem", color: "#666" }}>{f.email}</td>
                  <td style={{ padding: "1rem" }}>{f.department}</td>
                  <td style={{ padding: "1rem" }}>{f.subject}</td>
                  <td style={{ padding: "1rem", textAlign: "center" }}>
                    <button 
                      onClick={() => handleEdit(f)}
                      style={{
                        background: "#17a2b8",
                        color: "#fff",
                        border: "none",
                        padding: "0.5rem 1rem",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "0.9rem",
                        marginRight: "0.5rem"
                      }}
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(f.id)}
                      style={{
                        background: "#dc3545",
                        color: "#fff",
                        border: "none",
                        padding: "0.5rem 1rem",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "0.9rem"
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {faculty.length === 0 && (
          <div style={{ 
            textAlign: "center", 
            padding: "3rem", 
            color: "#666",
            background: "#f8f9fa",
            borderRadius: "8px",
            marginTop: "1rem"
          }}>
            <p style={{ fontSize: "1.1rem" }}>No faculty members found. Add some to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}