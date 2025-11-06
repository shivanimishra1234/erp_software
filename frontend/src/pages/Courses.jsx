import React, { useState } from "react";

export default function Courses() {
  const [courses, setCourses] = useState([
    { id: 1, name: "Data Structures", code: "CS301", credits: 4, semester: "3rd", instructor: "Dr. Aryan Kumar" },
    { id: 2, name: "Calculus", code: "MATH201", credits: 3, semester: "2nd", instructor: "Prof. Sarah Wilson" },
    { id: 3, name: "Quantum Physics", code: "PHY401", credits: 4, semester: "4th", instructor: "Dr. Rajesh Patel" },
    { id: 4, name: "Database Systems", code: "CS302", credits: 3, semester: "3rd", instructor: "Dr. Aryan Kumar" },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", code: "", credits: "", semester: "", instructor: "" });
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrEdit = (e) => {
    e.preventDefault();
    if (!form.name || !form.code || !form.credits || !form.semester || !form.instructor) return;
    if (editId) {
      setCourses(
        courses.map((c) =>
          c.id === editId ? { ...c, ...form, credits: parseInt(form.credits) } : c
        )
      );
    } else {
      setCourses([
        ...courses,
        { 
          id: Date.now(), 
          name: form.name, 
          code: form.code, 
          credits: parseInt(form.credits), 
          semester: form.semester, 
          instructor: form.instructor 
        },
      ]);
    }
    setForm({ name: "", code: "", credits: "", semester: "", instructor: "" });
    setShowForm(false);
    setEditId(null);
  };

  const handleEdit = (course) => {
    setForm({ 
      name: course.name, 
      code: course.code, 
      credits: course.credits.toString(), 
      semester: course.semester, 
      instructor: course.instructor 
    });
    setShowForm(true);
    setEditId(course.id);
  };

  const handleDelete = (id) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

  const filteredCourses = filter === "all" 
    ? courses 
    : courses.filter(c => c.semester === filter);

  const semesters = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"];

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem" }}>
      <div style={{ 
        background: "#fff", 
        borderRadius: "12px", 
        padding: "2rem", 
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)" 
      }}>
        <h2 style={{ color: "#2575fc", marginBottom: "1.5rem", fontSize: "1.8rem" }}>Courses & Subjects</h2>
        
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <button 
            onClick={() => { 
              setShowForm(true); 
              setForm({ name: "", code: "", credits: "", semester: "", instructor: "" }); 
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
              fontWeight: "600"
            }}
          >
            Add Course
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <label style={{ fontWeight: "500", color: "#333" }}>Filter by Semester:</label>
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              style={{
                padding: "0.5rem 1rem",
                border: "1px solid #ddd",
                borderRadius: "6px",
                fontSize: "1rem"
              }}
            >
              <option value="all">All Semesters</option>
              {semesters.map(sem => (
                <option key={sem} value={sem}>{sem} Semester</option>
              ))}
            </select>
          </div>
        </div>

        {showForm && (
          <div style={{ 
            background: "#f8f9fa", 
            padding: "2rem", 
            borderRadius: "8px", 
            marginBottom: "2rem" 
          }}>
            <h3 style={{ marginBottom: "1rem", color: "#333" }}>
              {editId ? "Edit Course" : "Add New Course"}
            </h3>
            <form onSubmit={handleAddOrEdit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <input
                name="name"
                placeholder="Course Name"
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
                name="code"
                placeholder="Course Code (e.g., CS301)"
                value={form.code}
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
                name="credits"
                type="number"
                placeholder="Credits"
                value={form.credits}
                onChange={handleChange}
                required
                min="1"
                max="6"
                style={{
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem"
                }}
              />
              <select
                name="semester"
                value={form.semester}
                onChange={handleChange}
                required
                style={{
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem"
                }}
              >
                <option value="">Select Semester</option>
                {semesters.map(sem => (
                  <option key={sem} value={sem}>{sem} Semester</option>
                ))}
              </select>
              <input
                name="instructor"
                placeholder="Instructor Name"
                value={form.instructor}
                onChange={handleChange}
                required
                style={{
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  gridColumn: "1 / -1"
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

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "1.5rem" }}>
          {filteredCourses.map((course) => (
            <div key={course.id} style={{
              background: "#fff",
              border: "1px solid #e9ecef",
              borderRadius: "8px",
              padding: "1.5rem",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              transition: "transform 0.2s, box-shadow 0.2s",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)";
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                <div>
                  <h3 style={{ color: "#2575fc", margin: "0 0 0.5rem 0", fontSize: "1.2rem" }}>{course.name}</h3>
                  <p style={{ color: "#666", margin: "0", fontSize: "0.9rem" }}>{course.code}</p>
                </div>
                <span style={{
                  background: "#e3f2fd",
                  color: "#1976d2",
                  padding: "0.25rem 0.75rem",
                  borderRadius: "12px",
                  fontSize: "0.8rem",
                  fontWeight: "500"
                }}>
                  {course.credits} Credits
                </span>
              </div>
              
              <div style={{ marginBottom: "1rem" }}>
                <p style={{ margin: "0.25rem 0", color: "#333" }}>
                  <strong>Semester:</strong> {course.semester}
                </p>
                <p style={{ margin: "0.25rem 0", color: "#333" }}>
                  <strong>Instructor:</strong> {course.instructor}
                </p>
              </div>

              <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
                <button 
                  onClick={() => handleEdit(course)}
                  style={{
                    background: "#17a2b8",
                    color: "#fff",
                    border: "none",
                    padding: "0.5rem 1rem",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                    flex: 1
                  }}
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(course.id)}
                  style={{
                    background: "#dc3545",
                    color: "#fff",
                    border: "none",
                    padding: "0.5rem 1rem",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                    flex: 1
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div style={{ 
            textAlign: "center", 
            padding: "3rem", 
            color: "#666",
            background: "#f8f9fa",
            borderRadius: "8px",
            marginTop: "1rem"
          }}>
            <p style={{ fontSize: "1.1rem" }}>
              {filter === "all" 
                ? "No courses found. Add some to get started!" 
                : `No courses found for ${filter} semester.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}