import React from 'react'



export const studentDashboard = (req, res) => {
  res.json({ attendance: "80%", marks: "A", upcoming: [], notices: [] });
};

export const viewAttendance = (req, res) => {
  res.json({ subjectWise: [] });
};

export const viewMarks = (req, res) => {
  res.json({ internal: [], finals: [] });
};

export const viewTimetable = (req, res) => {
  res.json({ timetable: [] });
};

export const chatbotQuery = (req, res) => {
  res.json({ answer: "Chatbot response" });
};

export const viewNotices = (req, res) => {
  res.json({ notices: [] });
};
