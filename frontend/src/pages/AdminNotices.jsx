import React, { useState } from "react";

export default function AdminNotices() {
  const [notices, setNotices] = useState([
    {
      id: 1,
      title: "Mid-term Exams",
      content: "Exam schedule released",
      target: "all",
      priority: "high",
      date: "2024-05-01",
    },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    content: "",
    target: "all",
    priority: "medium",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotices([
      { id: Date.now(), ...form, date: new Date().toISOString().split("T")[0] },
      ...notices,
    ]);
    setForm({ title: "", content: "", target: "all", priority: "medium" });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    setNotices(notices.filter((notice) => notice.id !== id));
  };

  return (
    <div className="admin-notices p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Notices & Announcements Management</h2>

      {/* Toggle Form Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        {showForm ? "Cancel" : "Add New Notice"}
      </button>

      {/* Notice Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 border rounded-lg shadow">
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            className="w-full p-2 mb-2 border rounded"
          />
          <textarea
            placeholder="Content"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            required
            className="w-full p-2 mb-2 border rounded"
          />
          <div className="flex gap-4 mb-2">
            <select
              value={form.target}
              onChange={(e) => setForm({ ...form, target: e.target.value })}
              className="p-2 border rounded"
            >
              <option value="all">All</option>
              <option value="students">Students</option>
              <option value="teachers">Teachers</option>
            </select>
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
              className="p-2 border rounded"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Save Notice
          </button>
        </form>
      )}

      {/* Notices List */}
      <ul className="space-y-4">
        {notices.map((notice) => (
          <li
            key={notice.id}
            className="p-4 border rounded-lg shadow flex justify-between items-start"
          >
            <div>
              <h3 className="text-lg font-semibold">{notice.title}</h3>
              <p className="text-gray-700">{notice.content}</p>
              <p className="text-sm text-gray-500">
                Target: {notice.target} | Priority: {notice.priority} | Date: {notice.date}
              </p>
            </div>
            <button
              onClick={() => handleDelete(notice.id)}
              className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
