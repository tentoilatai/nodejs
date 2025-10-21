import { User } from "../models/user.model.js";
import { Session } from "../models/session.model.js";
import { AuditLog } from "../models/auditLog.model.js";
import bcryptjs from "bcryptjs";
import { isValidBase64Image, validateImageSize } from "../utils/imageHelper.js";
import { sendAccountDeletedEmail } from "../mailtrap/emails.js";

// Get current user profile
export const getProfile = async (req, res) => {
	try {
		const user = await User.findOne({ _id: req.userId, isDeleted: false }).select("-password -twoFactorSecret");
		
		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		res.status(200).json({
			success: true,
			user: {
				...user._doc,
				password: undefined,
			},
		});
	} catch (error) {
		console.log("Error in getProfile", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Update profile (name, bio, avatar)
export const updateProfile = async (req, res) => {
	const { name, bio, avatar } = req.body;

	try {
		const user = await User.findById(req.userId);

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		// Validate and process avatar if provided
		if (avatar) {
			// Check if it's a valid base64 image
			if (!isValidBase64Image(avatar)) {
				return res.status(400).json({
					success: false,
					message: "Invalid image format. Please provide a valid base64 image.",
				});
			}

			// Validate image size (max 2MB)
			const sizeValidation = validateImageSize(avatar, 2);
			if (!sizeValidation.isValid) {
				return res.status(400).json({
					success: false,
					message: `Image size too large. Maximum size is 2MB, your image is ${sizeValidation.sizeInMB}MB`,
				});
			}

			user.avatar = avatar;
		}

		if (name) user.name = name;
		if (bio !== undefined) user.bio = bio;

		await user.save();

		res.status(200).json({
			success: true,
			message: "Profile updated successfully",
			user: {
				...user._doc,
				password: undefined,
			},
		});
	} catch (error) {
		console.log("Error in updateProfile", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Change password
export const changePassword = async (req, res) => {
	const { currentPassword, newPassword } = req.body;

	try {
		if (!currentPassword || !newPassword) {
			return res.status(400).json({
				success: false,
				message: "Please provide both current and new password",
			});
		}

		if (newPassword.length < 6) {
			return res.status(400).json({
				success: false,
				message: "New password must be at least 6 characters",
			});
		}

		const user = await User.findById(req.userId);

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		// Check current password
		const isPasswordValid = await bcryptjs.compare(currentPassword, user.password);
		if (!isPasswordValid) {
			return res.status(400).json({ success: false, message: "Current password is incorrect" });
		}

		// Hash new password
		const hashedPassword = await bcryptjs.hash(newPassword, 10);
		user.password = hashedPassword;

		await user.save();

		res.status(200).json({
			success: true,
			message: "Password changed successfully",
		});
	} catch (error) {
		console.log("Error in changePassword", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Delete account - SOFT DELETE
export const deleteAccount = async (req, res) => {
	const { password } = req.body;

	try {
		if (!password) {
			return res.status(400).json({
				success: false,
				message: "Please provide your password to confirm",
			});
		}

		const user = await User.findById(req.userId);

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		// Check if already deleted
		if (user.isDeleted) {
			return res.status(400).json({
				success: false,
				message: "Account is already deleted",
			});
		}

		// Verify password
		const isPasswordValid = await bcryptjs.compare(password, user.password);
		if (!isPasswordValid) {
			return res.status(400).json({ success: false, message: "Incorrect password" });
		}

		// Soft delete user - mark as deleted instead of removing
		user.isDeleted = true;
		user.deletedAt = new Date();
		user.deletedBy = req.userId; // Self-deletion
		await user.save();

		// Soft delete all user's sessions
		await Session.updateMany(
			{ userId: req.userId, isDeleted: false },
			{ 
				$set: { 
					isDeleted: true, 
					deletedAt: new Date(),
					isActive: false 
				} 
			}
		);

		// Log the account deletion
		await AuditLog.create({
			userId: req.userId,
			action: "ACCOUNT_DELETE",
			details: "User deleted their own account",
			ipAddress: req.ip,
			userAgent: req.headers["user-agent"],
			status: "SUCCESS",
		});

		// Send email notification
		try {
			await sendAccountDeletedEmail(
				user.email,
				user.name,
				`${user.name} (Self)`,
				"User requested account deletion"
			);
		} catch (emailError) {
			console.error("Failed to send account deleted email:", emailError);
			// Continue even if email fails
		}

		// Clear cookie
		res.clearCookie("token");

		res.status(200).json({
			success: true,
			message: "Account deleted successfully",
		});
	} catch (error) {
		console.log("Error in deleteAccount", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Get active sessions
export const getActiveSessions = async (req, res) => {
	try {
		const sessions = await Session.find({
			userId: req.userId,
			isActive: true,
			isDeleted: false,
			expiresAt: { $gt: new Date() },
		}).sort({ lastActivity: -1 });

		res.status(200).json({
			success: true,
			sessions,
		});
	} catch (error) {
		console.log("Error in getActiveSessions", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Logout specific session - SOFT DELETE
export const logoutSession = async (req, res) => {
	try {
		const { sessionId } = req.params;

		const session = await Session.findOne({
			_id: sessionId,
			userId: req.userId,
			isDeleted: false,
		});

		if (!session) {
			return res.status(404).json({ success: false, message: "Session not found" });
		}

		session.isActive = false;
		session.isDeleted = true;
		session.deletedAt = new Date();
		await session.save();

		res.status(200).json({
			success: true,
			message: "Session terminated successfully",
		});
	} catch (error) {
		console.log("Error in logoutSession", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Logout all sessions except current - SOFT DELETE
export const logoutAllSessions = async (req, res) => {
	try {
		const currentToken = req.cookies.token;

		await Session.updateMany(
			{
				userId: req.userId,
				token: { $ne: currentToken },
				isActive: true,
				isDeleted: false,
			},
			{
				$set: { 
					isActive: false,
					isDeleted: true,
					deletedAt: new Date()
				},
			}
		);

		res.status(200).json({
			success: true,
			message: "All other sessions terminated successfully",
		});
	} catch (error) {
		console.log("Error in logoutAllSessions", error);
		res.status(500).json({ success: false, message: error.message });
	}
};

// Get login history
export const getLoginHistory = async (req, res) => {
	try {
		const { page = 1, limit = 20 } = req.query;

		const skip = (parseInt(page) - 1) * parseInt(limit);

		const history = await AuditLog.find({
			userId: req.userId,
			action: "LOGIN",
			isDeleted: false,
		})
			.sort({ createdAt: -1 })
			.skip(skip)
			.limit(parseInt(limit));

		const total = await AuditLog.countDocuments({
			userId: req.userId,
			action: "LOGIN",
			isDeleted: false,
		});

		res.status(200).json({
			success: true,
			history,
			pagination: {
				total,
				page: parseInt(page),
				limit: parseInt(limit),
				totalPages: Math.ceil(total / parseInt(limit)),
			},
		});
	} catch (error) {
		console.log("Error in getLoginHistory", error);
		res.status(500).json({ success: false, message: error.message });
	}
};
