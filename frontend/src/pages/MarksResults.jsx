import React, { useState } from "react";
import "./MarksResults.css";

export default function MarksResults() {
  const [selectedSemester, setSelectedSemester] = useState("1");
  const marksData = {
    "1": {
      subjects: [
        { name: "Programming", test1: 85, test2: 78, assignment: 92, total: 85.0, grade: "A" },
        { name: "Mathematics", test1: 76, test2: 82, assignment: 88, total: 82.0, grade: "A" },
        { name: "Physics", test1: 72, test2: 75, assignment: 85, total: 77.3, grade: "B+" }
      ]
    }
  };

  const currentSubjects = marksData[selectedSemester]?.subjects || [];
  const aiInsights = {
    trend: "improving",
    riskSubjects: currentSubjects.filter(s => s.total < 80).map(s => s.name),
    recommendation: "Focus more on Physics practical sessions and problem-solving"
  };

  return (
    <div className="marks-results-container">
      <h2>Marks & Results</h2>
      <select value={selectedSemester} onChange={(e) => setSelectedSemester(e.target.value)}>
        <option value="1">Semester 1</option>
      </select>

      <div className="performance-overview">
        <div className="perf-card"><h4>CGPA</h4><div>8.2</div></div>
        <div className="perf-card"><h4>SGPA</h4><div>8.5</div></div>
        <div className="perf-card"><h4>Percentage</h4><div>82.6%</div></div>
      </div>

      <table>
        <thead>
          <tr><th>Subject</th><th>Test 1</th><th>Test 2</th><th>Assignment</th><th>Average</th><th>Grade</th></tr>
        </thead>
        <tbody>
          {currentSubjects.map((subject, i) => (
            <tr key={i}>
              <td>{subject.name}</td><td>{subject.test1}</td><td>{subject.test2}</td>
              <td>{subject.assignment}</td><td>{subject.total}</td><td>{subject.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="ai-insights">
        <h3>AI Performance Insights</h3>
        <div className={`insight trend-${aiInsights.trend}`}>
          Performance is <strong>{aiInsights.trend}</strong> this semester!
        </div>
        {aiInsights.riskSubjects.length > 0 && (
          <div className="insight risk">Focus on: <strong>{aiInsights.riskSubjects.join(", ")}</strong></div>
        )}
        <div className="insight">{aiInsights.recommendation}</div>
      </div>
    </div>
  );
}
