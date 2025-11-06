import React, { useState } from "react";

const Notices = () => {
  const [notices] = useState([
    {
      id: 1,
      title: "Mid-Term Exams",
      content: "Mid-term exam schedule has been released. Check the portal for detailed timetable.",
      date: "2025-09-15",
      priority: "high",
    },
    {
      id: 2,
      title: "Cultural Fest",
      content: "Annual Cultural Fest will be held on 25th September. Registrations are now open!",
      date: "2025-09-10",
      priority: "medium",
    },
    {
      id: 3,
      title: "Library Notice",
      content: "Library will remain closed on 12th September for maintenance work.",
      date: "2025-09-08",
      priority: "low",
    },
  ]);

  const getPriorityColor = (priority) => {
    if (priority === "high") return "bg-red-500 text-white";
    if (priority === "medium") return "bg-yellow-500 text-black";
    return "bg-green-500 text-white";
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">📢 College Notices</h2>
      <div className="space-y-4">
        {notices.map((notice) => (
          <div
            key={notice.id}
            className="bg-white shadow-lg rounded-2xl p-4 border border-gray-200 hover:shadow-xl transition duration-300"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">{notice.title}</h3>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(notice.priority)}`}>
                {notice.priority.toUpperCase()}
              </span>
            </div>
            <p className="text-gray-700">{notice.content}</p>
            <p className="text-sm text-gray-500 mt-2">📅 {notice.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notices;
