import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import database from "./config/database.js";

// Route imports (existing)
import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import facultyRoutes from "./routes/facultyRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

// Models (new)
import Student from "./models/Student.js";
import Attendance from "./models/Attendance.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" })); // no images now

// Health check
app.get("/", (req, res) => {
  res.send("Backend running successfully 🚀");
});

// Helpers
function ensureDateStr(dateStr) {
  if (dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  return new Date().toISOString().slice(0, 10);
}
function isNonEmptyString(v, max = 100) {
  return typeof v === "string" && v.trim().length > 0 && v.trim().length <= max;
}

// =====================
// STUDENTS (name + studentId only)
// =====================

// Kept original path for compatibility; now accepts only { studentId, name }
app.post("/api/students/registerPhoto", async (req, res) => {
  try {
    const { studentId, name } = req.body || {};
    if (!isNonEmptyString(studentId) || !isNonEmptyString(name)) {
      return res.status(400).json({ error: "studentId and name are required" });
    }

    const cleanId = String(studentId).trim();
    const cleanName = String(name).trim();

    const student = await Student.findOneAndUpdate(
      { studentId: cleanId },
      { $set: { name: cleanName } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    return res.json({
      ok: true,
      student: {
        studentId: student.studentId,
        name: student.name,
        createdAt: student.createdAt,
        updatedAt: student.updatedAt,
      },
    });
  } catch (err) {
    console.error("Error registering/updating student:", err);
    if (err?.code === 11000) {
      return res.status(409).json({ error: "studentId already exists" });
    }
    return res.status(500).json({ error: "Failed to register/update student" });
  }
});

// Optional clearer alias
app.post("/api/students/register", async (req, res) => {
  try {
    const { studentId, name } = req.body || {};
    if (!isNonEmptyString(studentId) || !isNonEmptyString(name)) {
      return res.status(400).json({ error: "studentId and name are required" });
    }

    const cleanId = String(studentId).trim();
    const cleanName = String(name).trim();

    const student = await Student.findOneAndUpdate(
      { studentId: cleanId },
      { $set: { name: cleanName } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    return res.json({
      ok: true,
      student: {
        studentId: student.studentId,
        name: student.name,
        createdAt: student.createdAt,
        updatedAt: student.updatedAt,
      },
    });
  } catch (err) {
    console.error("Error registering/updating student:", err);
    if (err?.code === 11000) {
      return res.status(409).json({ error: "studentId already exists" });
    }
    return res.status(500).json({ error: "Failed to register/update student" });
  }
});

// List students
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find({}, { _id: 0, __v: 0 }).sort({ createdAt: -1 }).lean();
    res.json(students);
  } catch (err) {
    console.error("Error fetching students:", err);
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

// =====================
// ATTENDANCE (no images; per-day duplicate prevention)
// =====================

app.post("/api/attendance", async (req, res) => {
  try {
    const { studentId, name, date } = req.body || {};
    if (!isNonEmptyString(studentId) || !isNonEmptyString(name)) {
      return res.status(400).json({ error: "studentId and name are required" });
    }

    const cleanId = String(studentId).trim();
    const cleanName = String(name).trim();
    const dateStr = ensureDateStr(date);

    // Upsert to avoid duplicates per day, update name if changed
    const record = await Attendance.findOneAndUpdate(
      { studentId: cleanId, date: dateStr },
      { $set: { name: cleanName } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    return res.json({
      ok: true,
      record: {
        studentId: record.studentId,
        name: record.name,
        date: record.date,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
      },
    });
  } catch (err) {
    console.error("Error marking attendance:", err);
    if (err?.code === 11000) {
      return res.status(409).json({ error: "Attendance already marked for this student on this date" });
    }
    res.status(500).json({ error: "Failed to mark attendance" });
  }
});

// List attendance records
app.get("/api/attendance", async (req, res) => {
  try {
    const attendance = await Attendance.find({}, { _id: 0, __v: 0 }).sort({ createdAt: -1 }).lean();
    res.json(attendance);
  } catch (err) {
    console.error("Error fetching attendance:", err);
    res.status(500).json({ error: "Failed to fetch attendance" });
  }
});

// =====================
// ROUTES MOUNTING
// =====================
app.use("/api/auth", authRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/admin", adminRoutes);

// =====================
// START SERVER
// =====================
const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
  await database();
  console.log(`✅ Server running on port ${PORT}`);
});