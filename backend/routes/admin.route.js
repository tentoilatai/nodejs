import express from "express";
import {
	getDashboardStats,
	getAllUsers,
	getUserById,
	updateUser,
	changeUserRole,
	banUser,
	unbanUser,
	deleteUser,
	resetUserPassword,
} from "../controllers/admin.controller.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { isAdmin, isSuperAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

// All routes require authentication and admin privileges
router.use(verifyToken, isAdmin);

// Dashboard
router.get("/dashboard/stats", getDashboardStats);

// User management
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

// User actions
router.post("/users/:id/ban", banUser);
router.post("/users/:id/unban", unbanUser);
router.put("/users/:id/role", changeUserRole);
router.post("/users/:id/reset-password", resetUserPassword);

export default router;
