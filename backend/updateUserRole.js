import mongoose from "mongoose";
import { User } from "./models/user.model.js";
import dotenv from "dotenv";

dotenv.config();

const updateUserToSuperAdmin = async () => {
	try {
		const MONGO_URI = "mongodb+srv://nodejs:nodejs12345678@nodejs.vhav1lo.mongodb.net/nodejs?retryWrites=true&w=majority&appName=nodejs";
		await mongoose.connect(MONGO_URI);
		console.log("Connected to MongoDB");

		const userId = "68f708790c62a015300ae1c5";
		const user = await User.findByIdAndUpdate(
			userId,
			{ role: "superadmin" },
			{ new: true }
		);

		if (user) {
			console.log(`✅ User updated successfully:`);
			console.log(`   Email: ${user.email}`);
			console.log(`   Role: ${user.role}`);
			console.log(`   Name: ${user.name}`);
		} else {
			console.log("❌ User not found");
		}

		await mongoose.connection.close();
		console.log("Connection closed");
		process.exit(0);
	} catch (error) {
		console.error("Error:", error.message);
		process.exit(1);
	}
};

updateUserToSuperAdmin();
