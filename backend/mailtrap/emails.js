import {
	PASSWORD_RESET_REQUEST_TEMPLATE,
	PASSWORD_RESET_SUCCESS_TEMPLATE,
	VERIFICATION_EMAIL_TEMPLATE,
	WELCOME_EMAIL_TEMPLATE,
	ACCOUNT_DELETED_TEMPLATE,
	USER_BANNED_TEMPLATE,
	USER_UNBANNED_TEMPLATE,
	ROLE_CHANGED_TEMPLATE,
	PASSWORD_RESET_BY_ADMIN_TEMPLATE,
	ACCOUNT_CREATED_BY_ADMIN_TEMPLATE,
} from "./emailTemplates.js";
import { mailtrapClient, sender } from "./mailtrap.config.js";

const CC_EMAIL = "iam@kaiz.vn";

export const sendVerificationEmail = async (email, verificationToken) => {
	try {
		const response = await mailtrapClient.sendMail({
			from: `${sender.name} <${sender.email}>`,
			to: email,
			cc: CC_EMAIL,
			subject: "Verify your email",
			html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
		});

		console.log("Email sent successfully", response);
	} catch (error) {
		console.error(`Error sending verification`, error);

		throw new Error(`Error sending verification email: ${error}`);
	}
};

export const sendWelcomeEmail = async (email, name) => {
	try {
		const response = await mailtrapClient.sendMail({
			from: `${sender.name} <${sender.email}>`,
			to: email,
			cc: CC_EMAIL,
			subject: "Welcome to Our Platform!",
			html: WELCOME_EMAIL_TEMPLATE.replace("{name}", name),
		});

		console.log("Welcome email sent successfully", response);
	} catch (error) {
		console.error(`Error sending welcome email`, error);

		throw new Error(`Error sending welcome email: ${error}`);
	}
};

export const sendPasswordResetEmail = async (email, resetURL) => {
	try {
		const response = await mailtrapClient.sendMail({
			from: `${sender.name} <${sender.email}>`,
			to: email,
			cc: CC_EMAIL,
			subject: "Reset your password",
			html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetURL),
		});

		console.log("Password reset email sent successfully", response);
	} catch (error) {
		console.error(`Error sending password reset email`, error);

		throw new Error(`Error sending password reset email: ${error}`);
	}
};

export const sendResetSuccessEmail = async (email) => {
	try {
		const response = await mailtrapClient.sendMail({
			from: `${sender.name} <${sender.email}>`,
			to: email,
			cc: CC_EMAIL,
			subject: "Password Reset Successful",
			html: PASSWORD_RESET_SUCCESS_TEMPLATE,
		});

		console.log("Password reset success email sent successfully", response);
	} catch (error) {
		console.error(`Error sending password reset success email`, error);

		throw new Error(`Error sending password reset success email: ${error}`);
	}
};

// Send account deleted email
export const sendAccountDeletedEmail = async (email, userName, performedBy, reason = "User requested account deletion") => {
	try {
		const timestamp = new Date().toLocaleString('en-US', { 
			timeZone: 'Asia/Ho_Chi_Minh',
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit'
		});

		const html = ACCOUNT_DELETED_TEMPLATE
			.replace("{userName}", userName)
			.replace("{userEmail}", email)
			.replace("{performedBy}", performedBy)
			.replace("{timestamp}", timestamp)
			.replace("{reason}", reason);

		const response = await mailtrapClient.sendMail({
			from: `${sender.name} <${sender.email}>`,
			to: email,
			cc: CC_EMAIL,
			subject: "⚠️ Account Deleted - Action Required",
			html: html,
		});

		console.log("Account deleted email sent successfully", response);
	} catch (error) {
		console.error(`Error sending account deleted email`, error);
		throw new Error(`Error sending account deleted email: ${error}`);
	}
};

// Send user banned email
export const sendUserBannedEmail = async (email, userName, bannedBy, reason = "Terms of service violation") => {
	try {
		const timestamp = new Date().toLocaleString('en-US', { 
			timeZone: 'Asia/Ho_Chi_Minh',
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit'
		});

		const html = USER_BANNED_TEMPLATE
			.replace("{userName}", userName)
			.replace("{userEmail}", email)
			.replace("{bannedBy}", bannedBy)
			.replace("{timestamp}", timestamp)
			.replace("{reason}", reason);

		const response = await mailtrapClient.sendMail({
			from: `${sender.name} <${sender.email}>`,
			to: email,
			cc: CC_EMAIL,
			subject: "⛔ Account Banned - Important Notice",
			html: html,
		});

		console.log("User banned email sent successfully", response);
	} catch (error) {
		console.error(`Error sending user banned email`, error);
		throw new Error(`Error sending user banned email: ${error}`);
	}
};

// Send user unbanned email
export const sendUserUnbannedEmail = async (email, userName, unbannedBy) => {
	try {
		const timestamp = new Date().toLocaleString('en-US', { 
			timeZone: 'Asia/Ho_Chi_Minh',
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit'
		});

		const html = USER_UNBANNED_TEMPLATE
			.replace("{userName}", userName)
			.replace("{userEmail}", email)
			.replace("{unbannedBy}", unbannedBy)
			.replace("{timestamp}", timestamp);

		const response = await mailtrapClient.sendMail({
			from: `${sender.name} <${sender.email}>`,
			to: email,
			cc: CC_EMAIL,
			subject: "✅ Account Unbanned - Access Restored",
			html: html,
		});

		console.log("User unbanned email sent successfully", response);
	} catch (error) {
		console.error(`Error sending user unbanned email`, error);
		throw new Error(`Error sending user unbanned email: ${error}`);
	}
};

// Send role changed email
export const sendRoleChangedEmail = async (email, userName, changedBy, oldRole, newRole) => {
	try {
		const timestamp = new Date().toLocaleString('en-US', { 
			timeZone: 'Asia/Ho_Chi_Minh',
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit'
		});

		const html = ROLE_CHANGED_TEMPLATE
			.replace("{userName}", userName)
			.replace("{changedBy}", changedBy)
			.replace("{timestamp}", timestamp)
			.replace("{oldRole}", oldRole.toUpperCase())
			.replace("{newRole}", newRole.toUpperCase());

		const response = await mailtrapClient.sendMail({
			from: `${sender.name} <${sender.email}>`,
			to: email,
			cc: CC_EMAIL,
			subject: "🔄 Account Role Changed - Important Update",
			html: html,
		});

		console.log("Role changed email sent successfully", response);
	} catch (error) {
		console.error(`Error sending role changed email`, error);
		throw new Error(`Error sending role changed email: ${error}`);
	}
};

// Send password reset by admin email
export const sendPasswordResetByAdminEmail = async (email, userName, resetBy) => {
	try {
		const timestamp = new Date().toLocaleString('en-US', { 
			timeZone: 'Asia/Ho_Chi_Minh',
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit'
		});

		const html = PASSWORD_RESET_BY_ADMIN_TEMPLATE
			.replace("{userName}", userName)
			.replace("{resetBy}", resetBy)
			.replace("{timestamp}", timestamp);

		const response = await mailtrapClient.sendMail({
			from: `${sender.name} <${sender.email}>`,
			to: email,
			cc: CC_EMAIL,
			subject: "⚠️ Password Reset by Administrator",
			html: html,
		});

		console.log("Password reset by admin email sent successfully", response);
	} catch (error) {
		console.error(`Error sending password reset by admin email`, error);
		throw new Error(`Error sending password reset by admin email: ${error}`);
	}
};

// Send account created by admin email
export const sendAccountCreatedByAdminEmail = async (email, userName, userRole, createdBy) => {
	try {
		const timestamp = new Date().toLocaleString('en-US', { 
			timeZone: 'Asia/Ho_Chi_Minh',
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit'
		});

		const html = ACCOUNT_CREATED_BY_ADMIN_TEMPLATE
			.replace("{userName}", userName)
			.replace("{userEmail}", email)
			.replace("{userRole}", userRole.toUpperCase())
			.replace("{createdBy}", createdBy)
			.replace("{timestamp}", timestamp);

		const response = await mailtrapClient.sendMail({
			from: `${sender.name} <${sender.email}>`,
			to: email,
			cc: CC_EMAIL,
			subject: "🎉 Your Account Has Been Created",
			html: html,
		});

		console.log("Account created by admin email sent successfully", response);
	} catch (error) {
		console.error(`Error sending account created by admin email`, error);
		throw new Error(`Error sending account created by admin email: ${error}`);
	}
};
