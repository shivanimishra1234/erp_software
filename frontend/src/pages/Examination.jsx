import React, { useState } from "react";
import "./Examination.css";

export default function Examination() {
  const [activeTab, setActiveTab] = useState("schedule");

  // Sample exam schedule data
  const examSchedule = [
    {
      id: 1,
      subject: "Mathematics",
      date: "2024-05-15",
      time: "09:00 AM - 12:00 PM",
      venue: "Hall A",
      course: "B.Tech CS - Sem 1",
      duration: "3 hours",
      type: "Theory"
    },
    {
      id: 2,
      subject: "Programming Lab",
      date: "2024-05-17",
      time: "02:00 PM - 05:00 PM",
      venue: "Lab 301",
      course: "B.Tech CS - Sem 1",
      duration: "3 hours",
      type: "Practical"
    },
    {
      id: 3,
      subject: "Physics",
      date: "2024-05-20",
      time: "09:00 AM - 12:00 PM",
      venue: "Hall B",
      course: "B.Tech CS - Sem 1",
      duration: "3 hours",
      type: "Theory"
    }
  ];

  // Sample results data
  const results = [
    {
      id: 1,
      studentId: "BT21CS001",
      studentName: "Shivani Kumari",
      course: "B.Tech CS - Sem 1",
      subjects: [
        { name: "Mathematics", marks: 85, maxMarks: 100, grade: "A" },
        { name: "Physics", marks: 78, maxMarks: 100, grade: "B+" },
        { name: "Programming", marks: 92, maxMarks: 100, grade: "A+" },
        { name: "Chemistry", marks: 76, maxMarks: 100, grade: "B+" },
        { name: "English", marks: 82, maxMarks: 100, grade: "A" }
      ],
      totalMarks: 413,
      maxTotalMarks: 500,
      percentage: 82.6,
      cgpa: 8.2,
      result: "PASS"
    }
  ];

  const [selectedCourse, setSelectedCourse] = useState("B.Tech CS - Sem 1");
  const [selectedExamType, setSelectedExamType] = useState("Mid-Term");

  const courses = ["B.Tech CS - Sem 1", "B.Tech CS - Sem 2", "MBA - Sem 1", "MBA - Sem 2"];
  const examTypes = ["Mid-Term", "End-Term", "Internal Assessment"];

  const calculateGrade = (percentage) => {
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B+";
    if (percentage >= 60) return "B";
    if (percentage >= 50) return "C";
    return "F";
  };

  const ExamScheduleTab = () => (
    <div className="exam-schedule">
      <div className="schedule-controls">
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="course-select"
        >
          {courses.map(course => (
            <option key={course} value={course}>{course}</option>
          ))}
        </select>
        <select
          value={selectedExamType}
          onChange={(e) => setSelectedExamType(e.target.value)}
          className="exam-type-select"
        >
          {examTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="schedule-grid">
        {examSchedule.map(exam => (
          <div key={exam.id} className={`exam-card ${exam.type.toLowerCase()}`}>
            <div className="exam-header">
              <h3>{exam.subject}</h3>
              <span className={`exam-type ${exam.type.toLowerCase()}`}>
                {exam.type}
              </span>
            </div>
            <div className="exam-details">
              <div className="detail-item">
                <span className="label">📅 Date:</span>
                <span className="value">{new Date(exam.date).toLocaleDateString()}</span>
              </div>
              <div className="detail-item">
                <span className="label">🕒 Time:</span>
                <span className="value">{exam.time}</span>
              </div>
              <div className="detail-item">
                <span className="label">📍 Venue:</span>
                <span className="value">{exam.venue}</span>
              </div>
              <div className="detail-item">
                <span className="label">⏱️ Duration:</span>
                <span className="value">{exam.duration}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ResultsTab = () => (
    <div className="results-section">
      <div className="results-controls">
        <input
          type="text"
          placeholder="Search by Student ID or Name..."
          className="search-input"
        />
        <button className="download-btn">📄 Download Result</button>
      </div>

      {results.map(student => (
        <div key={student.id} className="result-card">
          <div className="student-info">
            <h3>{student.studentName}</h3>
            <p>ID: {student.studentId} | Course: {student.course}</p>
          </div>

          <div className="marks-table">
            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Marks Obtained</th>
                  <th>Max Marks</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {student.subjects.map((subject, index) => (
                  <tr key={index}>
                    <td>{subject.name}</td>
                    <td>{subject.marks}</td>
                    <td>{subject.maxMarks}</td>
                    <td className={`grade grade-${subject.grade.replace('+', 'plus').toLowerCase()}`}>
                      {subject.grade}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="result-summary">
            <div className="summary-item">
              <span className="label">Total Marks:</span>
              <span className="value">{student.totalMarks}/{student.maxTotalMarks}</span>
            </div>
            <div className="summary-item">
              <span className="label">Percentage:</span>
              <span className="value">{student.percentage}%</span>
            </div>
            <div className="summary-item">
              <span className="label">CGPA:</span>
              <span className="value">{student.cgpa}</span>
            </div>
            <div className="summary-item">
              <span className="label">Result:</span>
              <span className={`value result-${student.result.toLowerCase()}`}>
                {student.result}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const AdmitCardTab = () => (
    <div className="admit-card-section">
      <div className="admit-controls">
        <input
          type="text"
          placeholder="Enter Student ID"
          className="student-input"
        />
        <button className="generate-btn">Generate Admit Card</button>
      </div>

      <div className="admit-card-preview">
        <div className="admit-card">
          <div className="college-header">
            <h2>MPGI College</h2>
            <p>Examination Admit Card</p>
          </div>
          
          <div className="student-details">
            <div className="photo-section">
              <div className="student-photo">
                📷
              </div>
            </div>
            <div className="details-section">
              <div className="detail-row">
                <strong>Student Name:</strong> Shivani Kumari
              </div>
              <div className="detail-row">
                <strong>Roll Number:</strong> BT21CS001
              </div>
              <div className="detail-row">
                <strong>Course:</strong> B.Tech Computer Science
              </div>
              <div className="detail-row">
                <strong>Semester:</strong> 1st Semester
              </div>
              <div className="detail-row">
                <strong>Exam Type:</strong> Mid-Term Examination
              </div>
            </div>
          </div>

          <div className="exam-subjects">
            <h4>Subjects for Examination:</h4>
            <table className="subjects-table">
              <thead>
                <tr>
                  <th>Subject Code</th>
                  <th>Subject Name</th>
                  <th>Date</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>CS101</td>
                  <td>Programming Fundamentals</td>
                  <td>15/05/2024</td>
                  <td>09:00 AM</td>
                </tr>
                <tr>
                  <td>MATH101</td>
                  <td>Mathematics</td>
                  <td>17/05/2024</td>
                  <td>09:00 AM</td>
                </tr>
                <tr>
                  <td>PHY101</td>
                  <td>Physics</td>
                  <td>20/05/2024</td>
                  <td>09:00 AM</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="instructions">
            <h4>Instructions:</h4>
            <ul>
              <li>Bring this admit card to the examination hall</li>
              <li>Carry a valid photo ID</li>
              <li>Report to the exam center 30 minutes before the exam</li>
              <li>Mobile phones are strictly prohibited</li>
            </ul>
          </div>

          <div className="signatures">
            <div className="signature-section">
              <p>Controller of Examinations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="examination-container">
      <div className="examination-header">
        <h2>Examination Management</h2>
      </div>

      <div className="tab-navigation">
        <button 
          className={activeTab === "schedule" ? "active" : ""}
          onClick={() => setActiveTab("schedule")}
        >
          📅 Exam Schedule
        </button>
        <button 
          className={activeTab === "results" ? "active" : ""}
          onClick={() => setActiveTab("results")}
        >
          📊 Results
        </button>
        <button 
          className={activeTab === "admit" ? "active" : ""}
          onClick={() => setActiveTab("admit")}
        >
          🎫 Admit Card
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "schedule" && <ExamScheduleTab />}
        {activeTab === "results" && <ResultsTab />}
        {activeTab === "admit" && <AdmitCardTab />}
      </div>
    </div>
  );
}