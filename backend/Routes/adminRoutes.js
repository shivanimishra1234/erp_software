import express from "express";
import { adminDashboard, userManagement, courseManagement, reports, timetableManagement, aiInsights, adminNotices } from "../controllers/adminController.js";

const router = express.Router();

router.get("/dashboard", adminDashboard);
router.post("/users", userManagement);
router.post("/courses", courseManagement);
router.get("/reports", reports);
router.post("/timetable", timetableManagement);
router.get("/insights", aiInsights);
router.post("/notices", adminNotices);

export default router;
