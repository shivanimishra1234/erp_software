import fs from "fs";
import path from "path";
import { stripDataUrl, imageAHashFromBase64, hammingDistance, ensureDateStr, loadJSON, saveJSON } from "../utils/helpers.js";

const DATA_DIR = path.join(process.cwd(), "data");
const UPLOADS_DIR = path.join(process.cwd(), "uploads");
const ATT_DB = path.join(DATA_DIR, "attendance.json");
const ATT_IMG_DIR = path.join(UPLOADS_DIR, "attendance");
const STUDENTS_DB = path.join(DATA_DIR, "students.json");

export const markAttendance = async (req, res) => {
  try {
    const { subject, date, photo, studentId } = req.body || {};
    if (!subject || !photo) {
      return res.status(400).json({ error: "subject and photo are required" });
    }

    const students = loadJSON(STUDENTS_DB);
    if (!students.length) {
      return res.status(400).json({ error: "No registered student photos" });
    }

    const base64 = stripDataUrl(photo);
    const queryHash = await imageAHashFromBase64(base64);
    const THRESHOLD = 10;

    // Student ID provided
    if (studentId) {
      const s = students.find((x) => x.studentId === studentId);
      const dateStr = ensureDateStr(date);
      const filename = `${Date.now()}-${studentId}${s ? "" : "-unreg"}.png`;
      const imgFile = path.join(ATT_IMG_DIR, filename);
      fs.writeFileSync(imgFile, Buffer.from(base64, "base64"));

      const attendance = loadJSON(ATT_DB);

      if (!s) {
        const record = {
          studentId,
          subject,
          date: dateStr,
          status: "absent",
          photoPath: `/uploads/attendance/${filename}`,
          matchedDistance: null,
          createdAt: new Date().toISOString(),
          reason: "no reference photo",
        };
        attendance.push(record);
        saveJSON(ATT_DB, attendance);
        return res.json({ matched: false, distance: null, record });
      }

      const dist = hammingDistance(queryHash, s.hash);
      const status = dist <= THRESHOLD ? "present" : "absent";
      const record = {
        studentId,
        subject,
        date: dateStr,
        status,
        photoPath: `/uploads/attendance/${filename}`,
        matchedDistance: dist,
        createdAt: new Date().toISOString(),
      };
      attendance.push(record);
      saveJSON(ATT_DB, attendance);
      return res.json({ matched: status === "present", studentId, distance: dist, record });
    }

    // Match with all students
    let best = { student: null, distance: Number.POSITIVE_INFINITY };
    for (const s of students) {
      const d = hammingDistance(queryHash, s.hash);
      if (d < best.distance) best = { student: s, distance: d };
    }

    const dateStr = ensureDateStr(date);

    if (!best.student || best.distance > THRESHOLD) {
      const filename = `${Date.now()}-unknown.png`;
      const imgFile = path.join(ATT_IMG_DIR, filename);
      fs.writeFileSync(imgFile, Buffer.from(base64, "base64"));
      const attendance = loadJSON(ATT_DB);
      const record = {
        studentId: null,
        subject,
        date: dateStr,
        status: "absent",
        photoPath: `/uploads/attendance/${filename}`,
        matchedDistance: best.distance,
        createdAt: new Date().toISOString(),
      };
      attendance.push(record);
      saveJSON(ATT_DB, attendance);
      return res.json({ matched: false, distance: best.distance, record });
    }

    // Save match
    const matchedId = best.student.studentId;
    const filename = `${Date.now()}-${matchedId}.png`;
    const imgFile = path.join(ATT_IMG_DIR, filename);
    fs.writeFileSync(imgFile, Buffer.from(base64, "base64"));

    const attendance = loadJSON(ATT_DB);
    const record = {
      studentId: matchedId,
      subject,
      date: dateStr,
      status: "present",
      photoPath: `/uploads/attendance/${filename}`,
      matchedDistance: best.distance,
      createdAt: new Date().toISOString(),
    };
    attendance.push(record);
    saveJSON(ATT_DB, attendance);

    return res.json({ matched: true, studentId: matchedId, distance: best.distance, record });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to mark attendance" });
  }
};

export const getAttendance = (req, res) => {
  const attendance = loadJSON(ATT_DB);
  res.json(attendance);
};
