import express from "express";
import { studentDashboard, viewAttendance, viewMarks, viewTimetable, chatbotQuery, viewNotices } from "../controllers/studentController.js";

const router = express.Router();

router.get("/dashboard", studentDashboard);
router.get("/attendance", viewAttendance);
router.get("/marks", viewMarks);
router.get("/timetable", viewTimetable);
router.post("/chatbot", chatbotQuery);
router.get("/notices", viewNotices);

export default router;
