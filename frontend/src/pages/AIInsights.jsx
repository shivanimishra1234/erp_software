import React, { useState } from "react";

export default function AIInsights() {
  const predictions = {
    atRiskStudents: 23,
    expectedDropouts: 3,
    resourceNeeds: { classrooms: 2, labs: 1 },
    performanceTrends: "improving"
  };

  return (
    <div className="ai-insights-container">
      <h2>AI Insights & Predictions</h2>
      
      <div className="insights-grid">
        <div className="insight-card prediction">
          <h3>Students at Risk of Failing</h3>
          <div className="prediction-value">{predictions.atRiskStudents}</div>
          <p>Based on attendance and performance patterns</p>
          <button>View Details</button>
        </div>
        
        <div className="insight-card prediction">
          <h3>Predicted Dropouts</h3>
          <div className="prediction-value">{predictions.expectedDropouts}</div>
          <p>Students likely to discontinue</p>
          <button>Intervention Plan</button>
        </div>
        
        <div className="insight-card resource">
          <h3>Resource Allocation</h3>
          <p>Recommended additional resources:</p>
          <ul>
            <li>Classrooms: {predictions.resourceNeeds.classrooms}</li>
            <li>Labs: {predictions.resourceNeeds.labs}</li>
          </ul>
        </div>
        
        <div className="insight-card trend">
          <h3>Performance Trends</h3>
          <div className="trend-indicator">
            Overall academic performance is <strong>{predictions.performanceTrends}</strong>
          </div>
        </div>
      </div>

      <div className="detailed-analytics">
        <h3>Detailed Analytics</h3>
        <div className="analytics-section">
          <h4>Department-wise Performance</h4>
          <div className="dept-performance">
            <div className="dept-item">Computer Science: 84% avg</div>
            <div className="dept-item">Mathematics: 78% avg</div>
            <div className="dept-item">Physics: 81% avg</div>
          </div>
        </div>
      </div>
    </div>
  );
}
