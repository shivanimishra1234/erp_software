import express from "express";
import { facultyDashboard, manageAttendance, manageMarks, facultyTimetable, studentPerformance } from "../controllers/facultyController.js";

const router = express.Router();

router.get("/dashboard", facultyDashboard);
router.post("/attendance", manageAttendance);
router.post("/marks", manageMarks);
router.get("/timetable", facultyTimetable);
router.get("/performance", studentPerformance);

export default router;
