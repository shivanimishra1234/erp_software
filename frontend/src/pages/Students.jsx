import React, { useState } from "react";
import "./Students.css";

export default function Students() {
  const [students, setStudents] = useState([
    { id: 1, name: "Shivani", roll: "101", course: "B.Tech" },
    { id: 2, name: "Aryan", roll: "102", course: "MBA" },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", roll: "", course: "" });
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrEdit = (e) => {
    e.preventDefault();
    if (!form.name || !form.roll || !form.course) return;
    if (editId) {
      setStudents(
        students.map((s) =>
          s.id === editId ? { ...s, ...form } : s
        )
      );
    } else {
      setStudents([
        ...students,
        { id: Date.now(), name: form.name, roll: form.roll, course: form.course },
      ]);
    }
    setForm({ name: "", roll: "", course: "" });
    setShowForm(false);
    setEditId(null);
  };

  const handleEdit = (student) => {
    setForm({ name: student.name, roll: student.roll, course: student.course });
    setShowForm(true);
    setEditId(student.id);
  };

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="students-container">
      <h2>Student Management</h2>
      <button onClick={() => { setShowForm(true); setForm({ name: "", roll: "", course: "" }); setEditId(null); }}>
        Add Student
      </button>
      {showForm && (
        <form onSubmit={handleAddOrEdit} style={{ margin: "1rem 0" }}>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="roll"
            placeholder="Roll No"
            value={form.roll}
            onChange={handleChange}
            required
          />
          <input
            name="course"
            placeholder="Course"
            value={form.course}
            onChange={handleChange}
            required
          />
          <button type="submit">{editId ? "Update" : "Save"}</button>
          <button type="button" onClick={() => { setShowForm(false); setEditId(null); }}>
            Cancel
          </button>
        </form>
      )}
      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.roll}</td>
              <td>{s.name}</td>
              <td>{s.course}</td>
              <td>
                <button onClick={() => handleEdit(s)}>Edit</button>
                <button onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}