import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

export const mailtrapClient = nodemailer.createTransport({
	host: process.env.SMTP_HOST,
	port: process.env.SMTP_PORT,
	secure: false, // true for 465, false for other ports
	auth: {
		user: process.env.SMTP_USER,
		pass: process.env.SMTP_PASS,
	},
	tls: {
		rejectUnauthorized: false
	}
});

export const sender = {
	email: "noreply@kaiz.vn",
	name: "Kaiz",
};
