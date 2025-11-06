import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ setAuth, role }) => {
  const navigate = useNavigate();

  const renderStudentLinks = () => (
    <>
      <button className="navbar-link" onClick={() => navigate("/")}>
        Dashboard
      </button>
      <button className="navbar-link" onClick={() => navigate("/attendance")}>
        Attendance
      </button>
      <button className="navbar-link" onClick={() => navigate("/marks")}>
        Marks/Results
      </button>
      <button className="navbar-link" onClick={() => navigate("/timetable")}>
        Timetable
      </button>
      <button className="navbar-link" onClick={() => navigate("/chatbot")}>
        Chatbot
      </button>
      <button className="navbar-link" onClick={() => navigate("/notices")}>
        Notices
      </button>
    </>
  );

  const renderFacultyLinks = () => (
    <>
      <button className="navbar-link" onClick={() => navigate("/")}>
        Dashboard
      </button>
      <button className="navbar-link" onClick={() => navigate("/attendance-management")}>
        Attendance
      </button>
      <button className="navbar-link" onClick={() => navigate("/marks-management")}>
        Marks
      </button>
      <button className="navbar-link" onClick={() => navigate("/timetable")}>
        Timetable
      </button>
      <button className="navbar-link" onClick={() => navigate("/student-performance")}>
        Performance
      </button>
      <button className="navbar-link" onClick={() => navigate("/notices")}>
        Notices
      </button>
    </>
  );

  const renderAdminLinks = () => (
    <>
      <button className="navbar-link" onClick={() => navigate("/")}>
        Dashboard
      </button>
      <button className="navbar-link" onClick={() => navigate("/students")}>
        Students
      </button>
      <button className="navbar-link" onClick={() => navigate("/faculty")}>
        Faculty
      </button>
      <button className="navbar-link" onClick={() => navigate("/courses")}>
        Courses
      </button>
      <button className="navbar-link" onClick={() => navigate("/reports")}>
        Reports
      </button>
      <button className="navbar-link" onClick={() => navigate("/timetable-management")}>
        Timetables
      </button>
      <button className="navbar-link" onClick={() => navigate("/ai-insights")}>
        AI Insights
      </button>
      <button className="navbar-link" onClick={() => navigate("/notices")}>
        Notices
      </button>
    </>
  );

  return (
    <nav className="navbar">
      <span className="navbar-title">MPGI College ERP</span>
      <div className="navbar-links">
        {role === "student" && renderStudentLinks()}
        {role === "faculty" && renderFacultyLinks()}
        {role === "admin" && renderAdminLinks()}
      </div>
      <div className="navbar-right">
        <button className="navbar-link" onClick={() => navigate("/profile")}>
          Profile
        </button>
        <button
          className="navbar-logout"
          onClick={() => setAuth({ isLoggedIn: false, role: null })}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;