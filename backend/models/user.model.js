import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
	{
		email: {
			type: String,
			required: true,
			unique: true,
		},
		password: {
			type: String,
			required: true,
		},
		name: {
			type: String,
			required: true,
		},
		avatar: {
			type: String,
			default: "",
		},
		bio: {
			type: String,
			default: "",
			maxlength: 500,
		},
		role: {
			type: String,
			enum: ["user", "admin", "superadmin"],
			default: "user",
		},
		lastLogin: {
			type: Date,
			default: Date.now,
		},
		isVerified: {
			type: Boolean,
			default: false,
		},
		isBanned: {
			type: Boolean,
			default: false,
		},
		banReason: String,
		bannedAt: Date,
		resetPasswordToken: String,
		resetPasswordExpiresAt: Date,
		verificationToken: String,
		verificationTokenExpiresAt: Date,
	twoFactorEnabled: {
		type: Boolean,
		default: false,
	},
	twoFactorSecret: String,
	isDeleted: {
		type: Boolean,
		default: false,
	},
	deletedAt: {
		type: Date,
		default: null,
	},
	deletedBy: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "User",
		default: null,
	},
},
{ timestamps: true }
);export const User = mongoose.model("User", userSchema);
