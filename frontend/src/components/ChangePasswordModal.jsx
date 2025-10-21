import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CloseIcon from '@mui/icons-material/Close';
import LockIcon from '@mui/icons-material/Lock';
import { useProfileStore } from "../store/profileStore";
import Input from "./Input";
import PasswordStrengthMeter from "./PasswordStrengthMeter";
import colors from "../styles/colors";

const ChangePasswordModal = ({ onClose }) => {
	const { changePassword, isLoading } = useProfileStore();
	const [formData, setFormData] = useState({
		currentPassword: "",
		newPassword: "",
		confirmPassword: "",
	});
	const [error, setError] = useState("");

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
		setError("");
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");

		// Validation
		if (formData.newPassword.length < 6) {
			setError("New password must be at least 6 characters");
			return;
		}

		if (formData.newPassword !== formData.confirmPassword) {
			setError("Passwords do not match");
			return;
		}

		if (formData.currentPassword === formData.newPassword) {
			setError("New password must be different from current password");
			return;
		}

		try {
			await changePassword(formData.currentPassword, formData.newPassword);
			onClose();
		} catch (error) {
			// Error is handled by store (toast notification)
			console.error("Error changing password:", error);
		}
	};

	return (
		<AnimatePresence>
			<div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50'>
				<motion.div
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					exit={{ opacity: 0, scale: 0.95 }}
					className='bg-gray-800 rounded-2xl shadow-xl max-w-md w-full'
				>
					{/* Header */}
					<div className='flex items-center justify-between p-6 border-b border-gray-700'>
						<h3 className='text-2xl font-bold text-white'>Change Password</h3>
						<button
							onClick={onClose}
							className='text-gray-400 hover:text-white transition-colors'
							disabled={isLoading}
						>
							<CloseIcon style={{ fontSize: 24 }} />
						</button>
					</div>

					{/* Form */}
					<form onSubmit={handleSubmit} className='p-6 space-y-6'>
						{/* Error message */}
						{error && (
							<motion.div
								initial={{ opacity: 0, y: -10 }}
								animate={{ opacity: 1, y: 0 }}
								className='p-3 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg text-red-400 text-sm'
							>
								{error}
							</motion.div>
						)}

						{/* Current Password */}
						<Input
							icon={LockIcon}
							type='password'
							name='currentPassword'
							placeholder='Current password'
							value={formData.currentPassword}
							onChange={handleChange}
							required
						/>

						{/* New Password */}
						<Input
							icon={LockIcon}
							type='password'
							name='newPassword'
							placeholder='New password'
							value={formData.newPassword}
							onChange={handleChange}
							required
						/>

						{/* Password Strength Meter */}
						{formData.newPassword && <PasswordStrengthMeter password={formData.newPassword} />}

						{/* Confirm Password */}
						<Input
							icon={LockIcon}
							type='password'
							name='confirmPassword'
							placeholder='Confirm new password'
							value={formData.confirmPassword}
							onChange={handleChange}
							required
						/>

						{/* Buttons */}
						<div className='flex gap-3'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type='submit'
								disabled={isLoading}
								className='flex-1 py-3 px-4 text-white font-bold rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
								style={{ backgroundColor: colors.primary }}
								onMouseEnter={(e) => !isLoading && (e.currentTarget.style.backgroundColor = colors.primaryHover)}
								onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.primary}
							>
								{isLoading ? (
									<div className='flex items-center justify-center'>
										<div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white'></div>
									</div>
								) : (
									"Change Password"
								)}
							</motion.button>

							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type='button'
								onClick={onClose}
								disabled={isLoading}
								className='px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
							>
								Cancel
							</motion.button>
						</div>

						{/* Security note */}
						<p className='text-xs text-gray-400 text-center'>
							Your password should be at least 6 characters long and include a mix of letters, numbers, and symbols.
						</p>
					</form>
				</motion.div>
			</div>
		</AnimatePresence>
	);
};

export default ChangePasswordModal;
