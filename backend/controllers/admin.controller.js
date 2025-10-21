import { User } from "../models/user.model.js";
import { AuditLog } from "../models/auditLog.model.js";
import { Session } from "../models/session.model.js";
import bcryptjs from "bcryptjs";
import { 
	sendAccountCreatedByAdminEmail,
	sendUserBannedEmail,
	sendUserUnbannedEmail,
	sendAccountDeletedEmail,
	sendRoleChangedEmail,
	sendPasswordResetByAdminEmail
} from "../mailtrap/emails.js";

// Create new user (Admin only)
export const createUser = async (req, res) => {
	try {
		const { name, email, password, role } = req.body;

		if (!name || !email || !password) {
			return res.status(400).json({ success: false, message: "All fields are required" });
		}

		// Check if active user already exists (not deleted)
		const userExists = await User.findOne({ email, isDeleted: false });
		if (userExists) {
			return res.status(400).json({ success: false, message: "User already exists" });
		}

		// Hash password
		const hashedPassword = await bcryptjs.hash(password, 10);

		// Create new user
		const user = new User({
			name,
			email,
			password: hashedPassword,
			role: role || "user",
			isVerified: true, // Auto-verify admin-created users
		});

		await user.save();

		// Get admin info
		const admin = await User.findById(req.userId);
		const createdByName = admin ? `${admin.name} (${admin.email})` : "System Administrator";

		// Send email notification to new user
		try {
			await sendAccountCreatedByAdminEmail(
				user.email,
				user.name,
				user.role,
				createdByName
			);
		} catch (emailError) {
			console.error("Failed to send account creation email:", emailError);
			// Continue even if email fails
		}

		res.status(201).json({
			success: true,
			message: "User created successfully",
			user: {
				...user._doc,
				password: undefined,
			},
		});
	} catch (error) {
		console.log("Error in createUser", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Get dashboard statistics
export const getDashboardStats = async (req, res) => {
	try {
		const totalUsers = await User.countDocuments({ isDeleted: false });
		const verifiedUsers = await User.countDocuments({ isVerified: true, isDeleted: false });
		const bannedUsers = await User.countDocuments({ isBanned: true, isDeleted: false });
		
		// Users registered in last 7 days
		const sevenDaysAgo = new Date();
		sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
		const newUsersThisWeek = await User.countDocuments({
			createdAt: { $gte: sevenDaysAgo },
			isDeleted: false,
		});

		// Users registered in last 30 days
		const thirtyDaysAgo = new Date();
		thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
		const newUsersThisMonth = await User.countDocuments({
			createdAt: { $gte: thirtyDaysAgo },
			isDeleted: false,
		});

		// Role distribution
		const roleDistribution = await User.aggregate([
			{ $match: { isDeleted: false } },
			{ $group: { _id: "$role", count: { $sum: 1 } } },
		]);

		res.status(200).json({
			success: true,
			stats: {
				totalUsers,
				verifiedUsers,
				bannedUsers,
				newUsersThisWeek,
				newUsersThisMonth,
				roleDistribution,
			},
		});
	} catch (error) {
		console.log("Error in getDashboardStats", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Get all users with pagination, search, and filters
export const getAllUsers = async (req, res) => {
	try {
		const { page = 1, limit = 10, search = "", role = "", isVerified = "", isBanned = "" } = req.query;

		// Build filter object
		const filter = { isDeleted: false }; // Only show non-deleted users
		
		if (search) {
			filter.$or = [
				{ name: { $regex: search, $options: "i" } },
				{ email: { $regex: search, $options: "i" } },
			];
		}

		if (role) filter.role = role;
		if (isVerified !== "") filter.isVerified = isVerified === "true";
		if (isBanned !== "") filter.isBanned = isBanned === "true";

		const skip = (parseInt(page) - 1) * parseInt(limit);

		const users = await User.find(filter)
			.select("-password -twoFactorSecret")
			.sort({ createdAt: -1 })
			.skip(skip)
			.limit(parseInt(limit));

		const total = await User.countDocuments(filter);

		res.status(200).json({
			success: true,
			users,
			pagination: {
				total,
				page: parseInt(page),
				limit: parseInt(limit),
				totalPages: Math.ceil(total / parseInt(limit)),
			},
		});
	} catch (error) {
		console.log("Error in getAllUsers", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Get user by ID
export const getUserById = async (req, res) => {
	try {
		const { id } = req.params;

		const user = await User.findOne({ _id: id, isDeleted: false }).select("-password -twoFactorSecret");

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		res.status(200).json({ success: true, user });
	} catch (error) {
		console.log("Error in getUserById", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Update user (admin)
export const updateUser = async (req, res) => {
	try {
		const { id } = req.params;
		const { name, email, bio, avatar, isVerified } = req.body;

		const user = await User.findOne({ _id: id, isDeleted: false });

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		// Prevent modifying superadmin unless requester is superadmin
		if (user.role === "superadmin" && req.user.role !== "superadmin") {
			return res.status(403).json({
				success: false,
				message: "Cannot modify super admin account",
			});
		}

		if (name) user.name = name;
		if (email) user.email = email;
		if (bio !== undefined) user.bio = bio;
		if (avatar !== undefined) user.avatar = avatar;
		if (isVerified !== undefined) user.isVerified = isVerified;

		await user.save();

		res.status(200).json({
			success: true,
			message: "User updated successfully",
			user: { ...user._doc, password: undefined },
		});
	} catch (error) {
		console.log("Error in updateUser", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Change user role
export const changeUserRole = async (req, res) => {
	try {
		const { id } = req.params;
		const { role } = req.body;

		if (!["user", "admin", "superadmin"].includes(role)) {
			return res.status(400).json({
				success: false,
				message: "Invalid role. Must be: user, admin, or superadmin",
			});
		}

		const user = await User.findOne({ _id: id, isDeleted: false });

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		// Only superadmin can create/modify superadmin
		if (role === "superadmin" && req.user.role !== "superadmin") {
			return res.status(403).json({
				success: false,
				message: "Only super admin can assign super admin role",
			});
		}

		// Cannot modify superadmin role unless requester is superadmin
		if (user.role === "superadmin" && req.user.role !== "superadmin") {
			return res.status(403).json({
				success: false,
				message: "Cannot modify super admin role",
			});
		}

		const oldRole = user.role;
		user.role = role;
		await user.save();

		// Get admin info
		const admin = await User.findById(req.userId);
		const changedByName = admin ? `${admin.name} (${admin.email})` : "System Administrator";

		// Send email notification
		try {
			await sendRoleChangedEmail(
				user.email,
				user.name,
				changedByName,
				oldRole,
				role
			);
		} catch (emailError) {
			console.error("Failed to send role changed email:", emailError);
			// Continue even if email fails
		}

		res.status(200).json({
			success: true,
			message: `User role changed to ${role} successfully`,
			user: { ...user._doc, password: undefined },
		});
	} catch (error) {
		console.log("Error in changeUserRole", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Ban user
export const banUser = async (req, res) => {
	try {
		const { id } = req.params;
		const { reason } = req.body;

		const user = await User.findOne({ _id: id, isDeleted: false });

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		// Cannot ban admin/superadmin unless requester is superadmin
		if ((user.role === "admin" || user.role === "superadmin") && req.user.role !== "superadmin") {
			return res.status(403).json({
				success: false,
				message: "Cannot ban admin or super admin",
			});
		}

		user.isBanned = true;
		user.banReason = reason || "Violated terms of service";
		user.bannedAt = new Date();

		await user.save();

		// Get admin info
		const admin = await User.findById(req.userId);
		const bannedByName = admin ? `${admin.name} (${admin.email})` : "System Administrator";

		// Send email notification
		try {
			await sendUserBannedEmail(
				user.email,
				user.name,
				bannedByName,
				user.banReason
			);
		} catch (emailError) {
			console.error("Failed to send user banned email:", emailError);
			// Continue even if email fails
		}

		res.status(200).json({
			success: true,
			message: "User banned successfully",
			user: { ...user._doc, password: undefined },
		});
	} catch (error) {
		console.log("Error in banUser", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Unban user
export const unbanUser = async (req, res) => {
	try {
		const { id } = req.params;

		const user = await User.findOne({ _id: id, isDeleted: false });

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		user.isBanned = false;
		user.banReason = undefined;
		user.bannedAt = undefined;

		await user.save();

		// Get admin info
		const admin = await User.findById(req.userId);
		const unbannedByName = admin ? `${admin.name} (${admin.email})` : "System Administrator";

		// Send email notification
		try {
			await sendUserUnbannedEmail(
				user.email,
				user.name,
				unbannedByName
			);
		} catch (emailError) {
			console.error("Failed to send user unbanned email:", emailError);
			// Continue even if email fails
		}

		res.status(200).json({
			success: true,
			message: "User unbanned successfully",
			user: { ...user._doc, password: undefined },
		});
	} catch (error) {
		console.log("Error in unbanUser", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Delete user (admin) - SOFT DELETE
export const deleteUser = async (req, res) => {
	try {
		const { id } = req.params;

		const user = await User.findById(id);

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		// Check if already deleted
		if (user.isDeleted) {
			return res.status(400).json({
				success: false,
				message: "User is already deleted",
			});
		}

		// Cannot delete superadmin unless requester is superadmin
		if (user.role === "superadmin" && req.user.role !== "superadmin") {
			return res.status(403).json({
				success: false,
				message: "Cannot delete super admin account",
			});
		}

		// Prevent self-deletion
		if (user._id.toString() === req.userId) {
			return res.status(400).json({
				success: false,
				message: "Cannot delete your own account",
			});
		}

		// Soft delete - mark as deleted instead of removing
		user.isDeleted = true;
		user.deletedAt = new Date();
		user.deletedBy = req.userId;
		await user.save();

		// Also soft delete all user's sessions
		await Session.updateMany(
			{ userId: id, isDeleted: false },
			{ 
				$set: { 
					isDeleted: true, 
					deletedAt: new Date(),
					isActive: false 
				} 
			}
		);

		// Log the deletion
		await AuditLog.create({
			userId: req.userId,
			action: "USER_DELETE",
			targetUserId: id,
			details: `User ${user.email} was soft deleted by admin`,
			ipAddress: req.ip,
			userAgent: req.headers["user-agent"],
			status: "SUCCESS",
		});

		// Get admin info
		const admin = await User.findById(req.userId);
		const deletedByName = admin ? `${admin.name} (${admin.email})` : "System Administrator";

		// Send email notification
		try {
			await sendAccountDeletedEmail(
				user.email,
				user.name,
				deletedByName,
				"Account deleted by administrator"
			);
		} catch (emailError) {
			console.error("Failed to send account deleted email:", emailError);
			// Continue even if email fails
		}

		res.status(200).json({
			success: true,
			message: "User deleted successfully",
		});
	} catch (error) {
		console.log("Error in deleteUser", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Reset user password (admin)
export const resetUserPassword = async (req, res) => {
	try {
		const { id } = req.params;
		const { newPassword } = req.body;

		if (!newPassword || newPassword.length < 6) {
			return res.status(400).json({
				success: false,
				message: "New password must be at least 6 characters",
			});
		}

		const user = await User.findOne({ _id: id, isDeleted: false });

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		// Cannot reset superadmin password unless requester is superadmin
		if (user.role === "superadmin" && req.user.role !== "superadmin") {
			return res.status(403).json({
				success: false,
				message: "Cannot reset super admin password",
			});
		}

		const hashedPassword = await bcryptjs.hash(newPassword, 10);
		user.password = hashedPassword;

		await user.save();

		// Get admin info
		const admin = await User.findById(req.userId);
		const resetByName = admin ? `${admin.name} (${admin.email})` : "System Administrator";

		// Send email notification
		try {
			await sendPasswordResetByAdminEmail(
				user.email,
				user.name,
				resetByName
			);
		} catch (emailError) {
			console.error("Failed to send password reset by admin email:", emailError);
			// Continue even if email fails
		}

		res.status(200).json({
			success: true,
			message: "Password reset successfully",
		});
	} catch (error) {
		console.log("Error in resetUserPassword", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Get audit logs
export const getAuditLogs = async (req, res) => {
	try {
		const { page = 1, limit = 50, userId, action, status } = req.query;

		const filter = { isDeleted: false }; // Only show non-deleted logs
		if (userId) filter.userId = userId;
		if (action) filter.action = action;
		if (status) filter.status = status;

		const skip = (parseInt(page) - 1) * parseInt(limit);

		const logs = await AuditLog.find(filter)
			.populate("userId", "name email")
			.populate("targetUserId", "name email")
			.sort({ createdAt: -1 })
			.skip(skip)
			.limit(parseInt(limit));

		const total = await AuditLog.countDocuments(filter);

		res.status(200).json({
			success: true,
			logs,
			pagination: {
				total,
				page: parseInt(page),
				limit: parseInt(limit),
				totalPages: Math.ceil(total / parseInt(limit)),
			},
		});
	} catch (error) {
		console.log("Error in getAuditLogs", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Get user activity (audit logs for specific user)
export const getUserActivity = async (req, res) => {
	try {
		const { id } = req.params;
		const { page = 1, limit = 20 } = req.query;

		const skip = (parseInt(page) - 1) * parseInt(limit);

		const activities = await AuditLog.find({
			$or: [{ userId: id }, { targetUserId: id }],
			isDeleted: false,
		})
			.populate("userId", "name email")
			.populate("targetUserId", "name email")
			.sort({ createdAt: -1 })
			.skip(skip)
			.limit(parseInt(limit));

		const total = await AuditLog.countDocuments({
			$or: [{ userId: id }, { targetUserId: id }],
			isDeleted: false,
		});

		res.status(200).json({
			success: true,
			activities,
			pagination: {
				total,
				page: parseInt(page),
				limit: parseInt(limit),
				totalPages: Math.ceil(total / parseInt(limit)),
			},
		});
	} catch (error) {
		console.log("Error in getUserActivity", error);
		res.status(500).json({ success: false, message: error.message });
	}
};
