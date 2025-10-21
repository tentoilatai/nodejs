import { User } from "../models/user.model.js";

// Check if user is admin or superadmin
export const isAdmin = async (req, res, next) => {
	try {
		const user = await User.findById(req.userId);

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		if (user.role !== "admin" && user.role !== "superadmin") {
			return res.status(403).json({
				success: false,
				message: "Access denied. Admin privileges required.",
			});
		}

		req.user = user; // Attach user to request
		next();
	} catch (error) {
		console.log("Error in isAdmin middleware", error);
		return res.status(500).json({ success: false, message: "Server error" });
	}
};

// Check if user is superadmin
export const isSuperAdmin = async (req, res, next) => {
	try {
		const user = await User.findById(req.userId);

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		if (user.role !== "superadmin") {
			return res.status(403).json({
				success: false,
				message: "Access denied. Super Admin privileges required.",
			});
		}

		req.user = user;
		next();
	} catch (error) {
		console.log("Error in isSuperAdmin middleware", error);
		return res.status(500).json({ success: false, message: "Server error" });
	}
};

// Check if user has specific role
export const hasRole = (...roles) => {
	return async (req, res, next) => {
		try {
			const user = await User.findById(req.userId);

			if (!user) {
				return res.status(404).json({ success: false, message: "User not found" });
			}

			if (!roles.includes(user.role)) {
				return res.status(403).json({
					success: false,
					message: `Access denied. Required role: ${roles.join(" or ")}`,
				});
			}

			req.user = user;
			next();
		} catch (error) {
			console.log("Error in hasRole middleware", error);
			return res.status(500).json({ success: false, message: "Server error" });
		}
	};
};
