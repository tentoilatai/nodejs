import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		action: {
			type: String,
			required: true,
			enum: [
				"LOGIN",
				"LOGOUT",
				"SIGNUP",
				"PASSWORD_CHANGE",
				"PASSWORD_RESET",
				"PROFILE_UPDATE",
				"ACCOUNT_DELETE",
				"USER_BAN",
				"USER_UNBAN",
				"USER_DELETE",
				"ROLE_CHANGE",
				"EMAIL_VERIFY",
			],
		},
		targetUserId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
		},
		details: {
			type: String,
		},
		ipAddress: {
			type: String,
		},
		userAgent: {
			type: String,
		},
	status: {
		type: String,
		enum: ["SUCCESS", "FAILED"],
		default: "SUCCESS",
	},
	isDeleted: {
		type: Boolean,
		default: false,
	},
	deletedAt: {
		type: Date,
		default: null,
	},
},
{ timestamps: true }
);// Index for faster queries
auditLogSchema.index({ userId: 1, createdAt: -1 });
auditLogSchema.index({ action: 1, createdAt: -1 });

export const AuditLog = mongoose.model("AuditLog", auditLogSchema);
