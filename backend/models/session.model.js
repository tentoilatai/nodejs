import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		token: {
			type: String,
			required: true,
			unique: true,
		},
		ipAddress: {
			type: String,
		},
		userAgent: {
			type: String,
		},
		device: {
			type: String,
		},
		browser: {
			type: String,
		},
		os: {
			type: String,
		},
		location: {
			country: String,
			city: String,
		},
		isActive: {
			type: Boolean,
			default: true,
		},
		lastActivity: {
			type: Date,
			default: Date.now,
		},
	expiresAt: {
		type: Date,
		required: true,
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
sessionSchema.index({ userId: 1, isActive: 1 });
sessionSchema.index({ token: 1 });
sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL index

export const Session = mongoose.model("Session", sessionSchema);
