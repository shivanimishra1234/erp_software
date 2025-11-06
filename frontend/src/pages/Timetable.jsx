import React, { useState } from "react";
import "./Timetable.css";

export default function Timetable() {
  const [selectedClass, setSelectedClass] = useState("B.Tech CS - Sem 1");
  const [viewMode, setViewMode] = useState("weekly"); // weekly or daily

  const classes = [
    "B.Tech CS - Sem 1",
    "B.Tech CS - Sem 2",
    "B.Tech CS - Sem 3",
    "MBA - Sem 1",
    "MBA - Sem 2"
  ];

  const timeSlots = [
    "09:00 - 10:00",
    "10:00 - 11:00",
    "11:00 - 12:00",
    "12:00 - 13:00",
    "13:00 - 14:00", // Lunch
    "14:00 - 15:00",
    "15:00 - 16:00",
    "16:00 - 17:00"
  ];

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const sampleTimetable = {
    "B.Tech CS - Sem 1": {
      Monday: {
        "09:00 - 10:00": { subject: "Mathematics", faculty: "Prof. Priya Sharma", room: "Room 101" },
        "10:00 - 11:00": { subject: "Physics", faculty: "Dr. Rajesh Singh", room: "Lab 201" },
        "11:00 - 12:00": { subject: "Programming", faculty: "Dr. Aryan Kumar", room: "Lab 301" },
        "12:00 - 13:00": { subject: "English", faculty: "Ms. Anita Roy", room: "Room 102" },
        "13:00 - 14:00": { subject: "Lunch Break", faculty: "", room: "" },
        "14:00 - 15:00": { subject: "Chemistry", faculty: "Dr. Meera Patel", room: "Lab 202" },
        "15:00 - 16:00": { subject: "Workshop", faculty: "Mr. Suresh Kumar", room: "Workshop" },
        "16:00 - 17:00": { subject: "Sports", faculty: "Coach Ram", room: "Playground" }
      },
      Tuesday: {
        "09:00 - 10:00": { subject: "Programming", faculty: "Dr. Aryan Kumar", room: "Lab 301" },
        "10:00 - 11:00": { subject: "Mathematics", faculty: "Prof. Priya Sharma", room: "Room 101" },
        "11:00 - 12:00": { subject: "Physics", faculty: "Dr. Rajesh Singh", room: "Lab 201" },
        "12:00 - 13:00": { subject: "Chemistry", faculty: "Dr. Meera Patel", room: "Lab 202" },
        "13:00 - 14:00": { subject: "Lunch Break", faculty: "", room: "" },
        "14:00 - 15:00": { subject: "English", faculty: "Ms. Anita Roy", room: "Room 102" },
        "15:00 - 16:00": { subject: "Library", faculty: "Librarian", room: "Library" },
        "16:00 - 17:00": { subject: "Free Period", faculty: "", room: "" }
      },
      Wednesday: {
        "09:00 - 10:00": { subject: "Chemistry", faculty: "Dr. Meera Patel", room: "Lab 202" },
        "10:00 - 11:00": { subject: "Programming", faculty: "Dr. Aryan Kumar", room: "Lab 301" },
        "11:00 - 12:00": { subject: "Mathematics", faculty: "Prof. Priya Sharma", room: "Room 101" },
        "12:00 - 13:00": { subject: "Physics", faculty: "Dr. Rajesh Singh", room: "Lab 201" },
        "13:00 - 14:00": { subject: "Lunch Break", faculty: "", room: "" },
        "14:00 - 15:00": { subject: "English", faculty: "Ms. Anita Roy", room: "Room 102" },
        "15:00 - 16:00": { subject: "Tutorial", faculty: "Dr. Aryan Kumar", room: "Room 103" },
        "16:00 - 17:00": { subject: "Sports", faculty: "Coach Ram", room: "Playground" }
      },
      Thursday: {
        "09:00 - 10:00": { subject: "Physics", faculty: "Dr. Rajesh Singh", room: "Lab 201" },
        "10:00 - 11:00": { subject: "Chemistry", faculty: "Dr. Meera Patel", room: "Lab 202" },
        "11:00 - 12:00": { subject: "Programming", faculty: "Dr. Aryan Kumar", room: "Lab 301" },
        "12:00 - 13:00": { subject: "Mathematics", faculty: "Prof. Priya Sharma", room: "Room 101" },
        "13:00 - 14:00": { subject: "Lunch Break", faculty: "", room: "" },
        "14:00 - 15:00": { subject: "Workshop", faculty: "Mr. Suresh Kumar", room: "Workshop" },
        "15:00 - 16:00": { subject: "English", faculty: "Ms. Anita Roy", room: "Room 102" },
        "16:00 - 17:00": { subject: "Free Period", faculty: "", room: "" }
      },
      Friday: {
        "09:00 - 10:00": { subject: "Mathematics", faculty: "Prof. Priya Sharma", room: "Room 101" },
        "10:00 - 11:00": { subject: "Programming", faculty: "Dr. Aryan Kumar", room: "Lab 301" },
        "11:00 - 12:00": { subject: "Physics", faculty: "Dr. Rajesh Singh", room: "Lab 201" },
        "12:00 - 13:00": { subject: "Chemistry", faculty: "Dr. Meera Patel", room: "Lab 202" },
        "13:00 - 14:00": { subject: "Lunch Break", faculty: "", room: "" },
        "14:00 - 15:00": { subject: "English", faculty: "Ms. Anita Roy", room: "Room 102" },
        "15:00 - 16:00": { subject: "Project Work", faculty: "Dr. Aryan Kumar", room: "Lab 301" },
        "16:00 - 17:00": { subject: "Seminar", faculty: "Various", room: "Auditorium" }
      },
      Saturday: {
        "09:00 - 10:00": { subject: "Tutorial", faculty: "Dr. Aryan Kumar", room: "Room 103" },
        "10:00 - 11:00": { subject: "Lab Practice", faculty: "Dr. Rajesh Singh", room: "Lab 201" },
        "11:00 - 12:00": { subject: "Workshop", faculty: "Mr. Suresh Kumar", room: "Workshop" },
        "12:00 - 13:00": { subject: "Free Period", faculty: "", room: "" },
        "13:00 - 14:00": { subject: "Lunch Break", faculty: "", room: "" },
        "14:00 - 15:00": { subject: "Sports", faculty: "Coach Ram", room: "Playground" },
        "15:00 - 16:00": { subject: "Cultural Activity", faculty: "Ms. Anita Roy", room: "Auditorium" },
        "16:00 - 17:00": { subject: "Free Period", faculty: "", room: "" }
      }
    }
  };

  const currentTimetable = sampleTimetable[selectedClass] || {};

  const getClassStyle = (subject) => {
    if (!subject || subject === "Free Period") return "free-period";
    if (subject === "Lunch Break") return "lunch-break";
    if (subject.includes("Lab") || ["Programming", "Chemistry", "Physics"].includes(subject)) return "lab-class";
    if (["Sports", "Cultural Activity"].includes(subject)) return "activity-class";
    return "regular-class";
  };

  return (
    <div className="timetable-container">
      <div className="timetable-header">
        <h2>Class Timetable</h2>
        <div className="timetable-controls">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="class-select"
          >
            {classes.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
          <div className="view-toggle">
            <button
              className={viewMode === "weekly" ? "active" : ""}
              onClick={() => setViewMode("weekly")}
            >
              Weekly View
            </button>
            <button
              className={viewMode === "daily" ? "active" : ""}
              onClick={() => setViewMode("daily")}
            >
              Daily View
            </button>
          </div>
        </div>
      </div>

      <div className="timetable-info">
        <div className="info-card">
          <h4>Selected Class</h4>
          <p>{selectedClass}</p>
        </div>
        <div className="info-card">
          <h4>Total Hours/Week</h4>
          <p>42 Hours</p>
        </div>
        <div className="info-card">
          <h4>Working Days</h4>
          <p>6 Days</p>
        </div>
      </div>

      <div className="legend">
        <div className="legend-item">
          <span className="legend-color regular-class"></span>
          <span>Regular Class</span>
        </div>
        <div className="legend-item">
          <span className="legend-color lab-class"></span>
          <span>Lab/Practical</span>
        </div>
        <div className="legend-item">
          <span className="legend-color activity-class"></span>
          <span>Sports/Activities</span>
        </div>
        <div className="legend-item">
          <span className="legend-color lunch-break"></span>
          <span>Lunch Break</span>
        </div>
        <div className="legend-item">
          <span className="legend-color free-period"></span>
          <span>Free Period</span>
        </div>
      </div>

      <div className="timetable-wrapper">
        <table className="timetable">
          <thead>
            <tr>
              <th className="time-header">Time</th>
              {days.map((day) => (
                <th key={day} className="day-header">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map((timeSlot) => (
              <tr key={timeSlot}>
                <td className="time-slot">{timeSlot}</td>
                {days.map((day) => {
                  const classData = currentTimetable[day]?.[timeSlot];
                  return (
                    <td
                      key={`${day}-${timeSlot}`}
                      className={`class-cell ${getClassStyle(classData?.subject)}`}
                    >
                      {classData ? (
                        <div className="class-info">
                          <div className="subject-name">{classData.subject}</div>
                          {classData.faculty && <div className="faculty-name">{classData.faculty}</div>}
                          {classData.room && <div className="room-info">{classData.room}</div>}
                        </div>
                      ) : (
                        <div className="class-info">
                          <div className="subject-name">Free Period</div>
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="timetable-actions">
        <button className="export-btn">📄 Export PDF</button>
        <button className="print-btn">🖨️ Print</button>
        <button className="edit-btn">Edit</button> {/* Fixed: properly closed className */}
      </div>
    </div>
  );
}
