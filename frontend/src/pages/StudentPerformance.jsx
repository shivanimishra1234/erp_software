import React, { useState } from "react";

export default function StudentPerformance() {
  const [selectedClass, setSelectedClass] = useState("B.Tech CS - Sem 1");
  const studentsData = [
    { id: 1, name: "Shivani Kumari", rollNo: "BT21CS001", attendance: 82, avgMarks: 84.5, risk: "low" },
    { id: 2, name: "Aryan Kumar", rollNo: "BT21CS002", attendance: 68, avgMarks: 72.3, risk: "high" },
    { id: 3, name: "Priya Sharma", rollNo: "BT21CS003", attendance: 94, avgMarks: 91.2, risk: "low" }
  ];

  const atRiskStudents = studentsData.filter(s => s.risk === "high" || s.attendance < 75);

  return (
    <div className="performance-container">
      <h2>Student Performance Analytics</h2>
      
      <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
        <option value="B.Tech CS - Sem 1">B.Tech CS - Sem 1</option>
      </select>

      <div className="performance-stats">
        <div className="stat-card">
          <h3>{studentsData.length}</h3>
          <p>Total Students</p>
        </div>
        <div className="stat-card">
          <h3>{atRiskStudents.length}</h3>
          <p>At Risk</p>
        </div>
        <div className="stat-card">
          <h3>{Math.round(studentsData.reduce((sum, s) => sum + s.attendance, 0) / studentsData.length)}%</h3>
          <p>Avg Attendance</p>
        </div>
      </div>

      <div className="ai-alerts">
        <h3>AI Alerts - Students at Risk</h3>
        {atRiskStudents.map(student => (
          <div key={student.id} className="alert-item">
            <strong>{student.name}</strong> - Attendance: {student.attendance}%, Avg Marks: {student.avgMarks}%
            <div className="recommendation">Recommendation: Schedule counseling session and provide extra support</div>
          </div>
        ))}
      </div>

      <table>
        <thead>
          <tr><th>Roll No</th><th>Name</th><th>Attendance</th><th>Avg Marks</th><th>Risk Level</th></tr>
        </thead>
        <tbody>
          {studentsData.map(student => (
            <tr key={student.id}>
              <td>{student.rollNo}</td><td>{student.name}</td><td>{student.attendance}%</td>
              <td>{student.avgMarks}%</td><td className={`risk-${student.risk}`}>{student.risk}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )};
