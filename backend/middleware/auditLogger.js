import { AuditLog } from "../models/auditLog.model.js";

// Create audit log entry
export const createAuditLog = async (data) => {
	try {
		const auditLog = new AuditLog(data);
		await auditLog.save();
		return auditLog;
	} catch (error) {
		console.error("Error creating audit log:", error);
	}
};

// Middleware to log actions
export const auditLogger = (action) => {
	return async (req, res, next) => {
		// Store original send function
		const originalSend = res.send;

		// Override send function to capture response
		res.send = function (data) {
			// Restore original send
			res.send = originalSend;

			// Parse response data
			let responseData;
			try {
				responseData = typeof data === "string" ? JSON.parse(data) : data;
			} catch (e) {
				responseData = {};
			}

			// Create audit log after response
			setImmediate(async () => {
				try {
					await createAuditLog({
						userId: req.userId || req.user?._id,
						action,
						targetUserId: req.params.id || req.body.userId,
						details: req.body.reason || req.body.details || action,
						ipAddress: req.ip || req.connection.remoteAddress,
						userAgent: req.get("user-agent"),
						status: responseData.success ? "SUCCESS" : "FAILED",
					});
				} catch (error) {
					console.error("Error in audit logger:", error);
				}
			});

			// Send original response
			return originalSend.call(this, data);
		};

		next();
	};
};
