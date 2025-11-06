import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

// Common Pages
import Login from "./pages/Login";
import Register from "./pages/Register"; 
import Profile from "./pages/Profile";

// Student Module Pages  
import Dashboard from "./pages/Dashboard"; // Student Dashboard
import Attendance from "./pages/Attendance"; // Student Attendance view
import Timetable from "./pages/Timetable"; // Student Timetable
import Chatbot from "./pages/Chatbot"; // Chatbot Page
import Notices from "./pages/Notices"; // Notices & Announcements

// Faculty Module Pages
import Faculty from "./pages/Faculty"; // Faculty Dashboard
// (uncomment if needed later)
 import AttendanceManagement from "./pages/AttendanceManagement"; 
import MarksManagement from "./pages/MarksManagement"; 
 import StudentPerformance from "./pages/StudentPerformance"; 

// Admin Module Pages
import Admin from "./pages/Admin"; // Admin Dashboard
import Students from "./pages/Students"; 
import Courses from "./pages/Courses"; 
 import Reports from "./pages/Reports"; 
 import TimetableManagement from "./pages/TimetableManagement"; 
import AIInsights from "./pages/AIInsights"; 
 import AdminNotices from "./pages/AdminNotices"; 
import AdminRegister from "./pages/AdminRegister"; 

// Shared Pages
import Examination from "./pages/Examination";

import "./App.css";

function AppContent({ auth, setAuth }) {
  if (!auth.isLoggedIn) {
    return <Login setAuth={setAuth} />;
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar setAuth={setAuth} role={auth.role} />
      <div className="main-content" style={{ flex: 1, minHeight: 0 }}>
        <Routes>
          {/* Common Routes */}
          <Route path="/profile" element={<Profile auth={auth} />} />
          <Route path="/register" element={<Register />} />

          {/* Student Routes */}
          {auth.role === "student" && (
            <>
              <Route path="/" element={<Dashboard />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/timetable" element={<Timetable />} />
              <Route path="/chatbot" element={<Chatbot />} />
              <Route path="/notices" element={<Notices />} />
            </>
          )}

          {/* Faculty Routes */}
          {auth.role === "faculty" && (
            <>
              <Route path="/" element={<Faculty />} />
              <Route path="/timetable" element={<Timetable />} />
              <Route path="/notices" element={<Notices />} />
            </>
          )}

          {/* Admin Routes */}
          {auth.role === "admin" && (
            <>
              <Route path="/" element={<Admin />} />
              <Route path="/students" element={<Students />} />
              <Route path="/faculty" element={<Faculty />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/ai-insights" element={<AIInsights />} />
              <Route path="/admin-register" element={<AdminRegister />} />
            </>
          )}

          {/* Shared Routes */}
          <Route path="/examination" element={<Examination />} />

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  const [auth, setAuth] = useState({ isLoggedIn: false, role: null });

  return (
    <Router>
      <AppContent auth={auth} setAuth={setAuth} />
    </Router>
  );
}

export default App;
