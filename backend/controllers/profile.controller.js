import { User } from "../models/user.model.js";
import bcryptjs from "bcryptjs";

// Get current user profile
export const getProfile = async (req, res) => {
	try {
		const user = await User.findById(req.userId).select("-password -twoFactorSecret");
		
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

		if (name) user.name = name;
		if (bio !== undefined) user.bio = bio;
		if (avatar) user.avatar = avatar;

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

// Delete account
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

		// Verify password
		const isPasswordValid = await bcryptjs.compare(password, user.password);
		if (!isPasswordValid) {
			return res.status(400).json({ success: false, message: "Incorrect password" });
		}

		// Delete user
		await User.findByIdAndDelete(req.userId);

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
