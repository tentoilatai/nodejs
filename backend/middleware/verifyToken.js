import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export const verifyToken = async (req, res, next) => {
	const token = req.cookies.token;
	if (!token) return res.status(401).json({ success: false, message: "Unauthorized - no token provided" });
	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET);

		if (!decoded) return res.status(401).json({ success: false, message: "Unauthorized - invalid token" });

		// Check if user is banned
		const user = await User.findById(decoded.userId).select("isBanned banReason");
		
		if (!user) {
			return res.status(401).json({ success: false, message: "User not found" });
		}

		if (user.isBanned) {
			return res.status(403).json({
				success: false,
				message: "Account has been banned",
				reason: user.banReason,
			});
		}

		req.userId = decoded.userId;
		next();
	} catch (error) {
		console.log("Error in verifyToken ", error);
		return res.status(500).json({ success: false, message: "Server error" });
	}
};
