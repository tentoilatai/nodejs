import express from "express";
import {
	getProfile,
	updateProfile,
	changePassword,
	deleteAccount,
} from "../controllers/profile.controller.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

// All routes require authentication
router.get("/", verifyToken, getProfile);
router.put("/update", verifyToken, updateProfile);
router.post("/change-password", verifyToken, changePassword);
router.delete("/delete", verifyToken, deleteAccount);

export default router;
