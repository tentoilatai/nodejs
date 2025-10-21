import express from "express";
import {
	getProfile,
	updateProfile,
	changePassword,
	deleteAccount,
	getActiveSessions,
	logoutSession,
	logoutAllSessions,
	getLoginHistory,
} from "../controllers/profile.controller.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

// All routes require authentication
router.get("/", verifyToken, getProfile);
router.put("/update", verifyToken, updateProfile);
router.post("/change-password", verifyToken, changePassword);
router.delete("/delete", verifyToken, deleteAccount);

// Sessions management
router.get("/sessions", verifyToken, getActiveSessions);
router.delete("/sessions/:sessionId", verifyToken, logoutSession);
router.post("/sessions/logout-all", verifyToken, logoutAllSessions);

// Login history
router.get("/login-history", verifyToken, getLoginHistory);

export default router;
