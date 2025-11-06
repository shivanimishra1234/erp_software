import React, { useState } from "react";

export default function Reports() {
  const [reportType, setReportType] = useState("attendance");
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");

  return (
    <div className="reports-container">
      <h2>Attendance & Marks Reports</h2>
      
      <div className="report-controls">
        <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
          <option value="attendance">Attendance Reports</option>
          <option value="marks">Marks Reports</option>
          <option value="performance">Performance Reports</option>
        </select>
        
        <select value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)}>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="semester">Semester</option>
        </select>
        
        <button>Generate Report</button>
        <button>Download PDF</button>
      </div>

      <div className="report-summary">
        <div className="summary-card">
          <h3>Institution-wide Attendance</h3>
          <div className="metric">78.5%</div>
        </div>
        <div className="summary-card">
          <h3>Average Performance</h3>
          <div className="metric">B+</div>
        </div>
        <div className="summary-card">
          <h3>Students at Risk</h3>
          <div className="metric">23</div>
        </div>
      </div>

      <div className="report-content">
        {reportType === "attendance" && (
          <div>
            <h3>Attendance Analytics</h3>
            <p>Department-wise attendance trends and low-attendance alerts</p>
          </div>
        )}
        
        {reportType === "marks" && (
          <div>
            <h3>Academic Performance</h3>
            <p>Grade distribution and performance trends across courses</p>
          </div>
        )}
      </div>
    </div>
  );
}

// TimetableManagement.js - Admin Timetable Management
