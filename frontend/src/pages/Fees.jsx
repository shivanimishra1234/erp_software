import React, { useState } from "react";
import "./Fees.css";

export default function Fees() {
  const [activeTab, setActiveTab] = useState("structure");

  // Sample fee structure data
  const feeStructure = [
    {
      id: 1,
      course: "B.Tech Computer Science",
      semester: 1,
      tuitionFee: 45000,
      labFee: 5000,
      libraryFee: 2000,
      examFee: 3000,
      otherFees: 5000,
      totalFee: 60000
    },
    {
      id: 2,
      course: "B.Tech Computer Science",
      semester: 2,
      tuitionFee: 45000,
      labFee: 5000,
      libraryFee: 2000,
      examFee: 3000,
      otherFees: 5000,
      totalFee: 60000
    },
    {
      id: 3,
      course: "MBA",
      semester: 1,
      tuitionFee: 75000,
      labFee: 3000,
      libraryFee: 3000,
      examFee: 4000,
      otherFees: 10000,
      totalFee: 95000
    }
  ];

  // Sample payment records
  const paymentRecords = [
    {
      id: 1,
      studentId: "BT21CS001",
      studentName: "Shivani Kumari",
      course: "B.Tech CS",
      semester: 1,
      feeType: "Semester Fee",
      amount: 60000,
      paidAmount: 60000,
      dueDate: "2024-05-15",
      paymentDate: "2024-05-10",
      status: "Paid",
      receiptNo: "RCP001",
      paymentMethod: "Online"
    },
    {
      id: 2,
      studentId: "BT21CS002", 
      studentName: "Aryan Kumar",
      course: "B.Tech CS",
      semester: 1,
      feeType: "Semester Fee",
      amount: 60000,
      paidAmount: 30000,
      dueDate: "2024-05-15",
      paymentDate: "",
      status: "Partially Paid",
      receiptNo: "RCP002",
      paymentMethod: "Cash"
    },
    {
      id: 3,
      studentId: "MB21001",
      studentName: "Priya Sharma",
      course: "MBA",
      semester: 1,
      feeType: "Semester Fee", 
      amount: 95000,
      paidAmount: 0,
      dueDate: "2024-05-20",
      paymentDate: "",
      status: "Pending",
      receiptNo: "",
      paymentMethod: ""
    }
  ];

  const [selectedCourse, setSelectedCourse] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const courses = ["All", "B.Tech Computer Science", "MBA", "B.Tech Mechanical"];
  const statuses = ["All", "Paid", "Partially Paid", "Pending", "Overdue"];

  const getStatusColor = (status) => {
    switch(status) {
      case "Paid": return "#4caf50";
      case "Partially Paid": return "#ff9800"; 
      case "Pending": return "#2196f3";
      case "Overdue": return "#f44336";
      default: return "#666";
    }
  };

  const filteredPayments = paymentRecords.filter(payment => {
    const matchesCourse = selectedCourse === "All" || payment.course.includes(selectedCourse.split(" ")[1]);
    const matchesStatus = selectedStatus === "All" || payment.status === selectedStatus;
    const matchesSearch = payment.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCourse && matchesStatus && matchesSearch;
  });

  const FeeStructureTab = () => (
    <div className="fee-structure">
      <div className="structure-header">
        <h3>Fee Structure by Course & Semester</h3>
      </div>
      
      <div className="structure-grid">
        {feeStructure.map(fee => (
          <div key={fee.id} className="fee-card">
            <div className="fee-header">
              <h4>{fee.course}</h4>
              <span className="semester-badge">Semester {fee.semester}</span>
            </div>
            
            <div className="fee-breakdown">
              <div className="fee-item">
                <span>Tuition Fee:</span>
                <span>₹{fee.tuitionFee.toLocaleString()}</span>
              </div>
              <div className="fee-item">
                <span>Lab Fee:</span>
                <span>₹{fee.labFee.toLocaleString()}</span>
              </div>
              <div className="fee-item">
                <span>Library Fee:</span>
                <span>₹{fee.libraryFee.toLocaleString()}</span>
              </div>
              <div className="fee-item">
                <span>Exam Fee:</span>
                <span>₹{fee.examFee.toLocaleString()}</span>
              </div>
              <div className="fee-item">
                <span>Other Fees:</span>
                <span>₹{fee.otherFees.toLocaleString()}</span>
              </div>
              <div className="fee-total">
                <span><strong>Total Fee:</strong></span>
                <span><strong>₹{fee.totalFee.toLocaleString()}</strong></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const PaymentRecordsTab = () => (
    <div className="payment-records">
      <div className="payment-controls">
        <input
          type="text"
          placeholder="Search by student name or ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="filter-select"
        >
          {courses.map(course => (
            <option key={course} value={course}>{course}</option>
          ))}
        </select>
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="filter-select"
        >
          {statuses.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>

      <div className="payment-stats">
        <div className="stat-card">
          <h4>Total Records</h4>
          <p>{filteredPayments.length}</p>
        </div>
        <div className="stat-card">
          <h4>Total Collected</h4>
          <p>₹{filteredPayments.reduce((sum, p) => sum + p.paidAmount, 0).toLocaleString()}</p>
        </div>
        <div className="stat-card">
          <h4>Pending Amount</h4>
          <p>₹{filteredPayments.reduce((sum, p) => sum + (p.amount - p.paidAmount), 0).toLocaleString()}</p>
        </div>
      </div>

      <div className="payments-table">
        <table>
          <thead>
            <tr>
              <th>Student Details</th>
              <th>Course</th>
              <th>Fee Type</th>
              <th>Amount</th>
              <th>Paid</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map(payment => (
              <tr key={payment.id}>
                <td>
                  <div className="student-info">
                    <strong>{payment.studentName}</strong>
                    <small>{payment.studentId}</small>
                  </div>
                </td>
                <td>{payment.course} - Sem {payment.semester}</td>
                <td>{payment.feeType}</td>
                <td>₹{payment.amount.toLocaleString()}</td>
                <td>₹{payment.paidAmount.toLocaleString()}</td>
                <td>{new Date(payment.dueDate).toLocaleDateString()}</td>
                <td>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(payment.status) }}
                  >
                    {payment.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="view-btn">View</button>
                    {payment.status !== "Paid" && (
                      <button className="pay-btn">Pay</button>
                    )}
                    {payment.receiptNo && (
                      <button className="receipt-btn">Receipt</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const PaymentFormTab = () => (
    <div className="payment-form">
      <div className="form-header">
        <h3>Make Payment</h3>
      </div>
      
      <form className="fee-payment-form">
        <div className="form-row">
          <div className="form-group">
            <label>Student ID</label>
            <input type="text" placeholder="Enter Student ID" required />
          </div>
          <div className="form-group">
            <label>Student Name</label>
            <input type="text" placeholder="Student Name" readonly />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Course</label>
            <select required>
              <option value="">Select Course</option>
              <option value="btech-cs">B.Tech Computer Science</option>
              <option value="btech-mech">B.Tech Mechanical</option>
              <option value="mba">MBA</option>
            </select>
          </div>
          <div className="form-group">
            <label>Semester</label>
            <select required>
              <option value="">Select Semester</option>
              <option value="1">Semester 1</option>
              <option value="2">Semester 2</option>
              <option value="3">Semester 3</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Fee Type</label>
            <select required>
              <option value="">Select Fee Type</option>
              <option value="semester">Semester Fee</option>
              <option value="exam">Exam Fee</option>
              <option value="library">Library Fee</option>
              <option value="other">Other Fee</option>
            </select>
          </div>
          <div className="form-group">
            <label>Amount</label>
            <input type="number" placeholder="Enter Amount" required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Payment Method</label>
            <select required>
              <option value="">Select Payment Method</option>
              <option value="online">Online Payment</option>
              <option value="cash">Cash</option>
              <option value="cheque">Cheque</option>
              <option value="dd">Demand Draft</option>
            </select>
          </div>
          <div className="form-group">
            <label>Transaction Reference</label>
            <input type="text" placeholder="Transaction ID / Cheque No." />
          </div>
        </div>

        <div className="form-group full-width">
          <label>Remarks</label>
          <textarea placeholder="Additional remarks (optional)" rows="3"></textarea>
        </div>

        <div className="form-actions">
          <button type="button" className="clear-btn">Clear Form</button>
          <button type="submit" className="submit-btn">Process Payment</button>
        </div>
      </form>
    </div>
  );

  return (
    <div className="fees-container">
      <div className="fees-header">
        <h2>Fees Management</h2>
      </div>

      <div className="tab-navigation">
        <button 
          className={activeTab === "structure" ? "active" : ""}
          onClick={() => setActiveTab("structure")}
        >
          💰 Fee Structure
        </button>
        <button 
          className={activeTab === "records" ? "active" : ""}
          onClick={() => setActiveTab("records")}
        >
          📊 Payment Records
        </button>
        <button 
          className={activeTab === "payment" ? "active" : ""}
          onClick={() => setActiveTab("payment")}
        >
          💳 Make Payment
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "structure" && <FeeStructureTab />}
        {activeTab === "records" && <PaymentRecordsTab />}
        {activeTab === "payment" && <PaymentFormTab />}
      </div>
    </div>
  );
}