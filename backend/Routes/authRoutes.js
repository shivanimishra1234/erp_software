import express from "express";
import { login, registerStudent, getProfile, updateProfile } from "../controllers/authController.js";

const router = express.Router();

router.post("/login", login);
router.post("/register", registerStudent); // only students
router.get("/profile", getProfile);
router.put("/profile", updateProfile);

export default router;
