import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CloseIcon from '@mui/icons-material/Close';
import LockIcon from '@mui/icons-material/Lock';
import WarningIcon from '@mui/icons-material/Warning';
import toast from "react-hot-toast";
import { useAdminStore } from "../store/adminStore";
import Input from "./Input";
import PasswordStrengthMeter from "./PasswordStrengthMeter";
import colors from "../styles/colors";

const ResetPasswordModal = ({ user, onClose, onSuccess }) => {
	const { resetUserPassword, isLoading } = useAdminStore();
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (password !== confirmPassword) {
			toast.error("Passwords do not match");
			return;
		}

		if (password.length < 6) {
			toast.error("Password must be at least 6 characters");
			return;
		}

		try {
			await resetUserPassword(user._id, password);
			onSuccess();
			onClose();
		} catch (error) {
			console.error("Error resetting password:", error);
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
					<div className='flex items-center justify-between p-6 border-b border-gray-700'>
						<h3 className='text-2xl font-bold text-white'>Reset User Password</h3>
						<button onClick={onClose} className='text-gray-400 hover:text-white transition-colors' disabled={isLoading}>
							<CloseIcon style={{ fontSize: 24 }} />
						</button>
					</div>

					<form onSubmit={handleSubmit} className='p-6 space-y-6'>
						<div className='p-4 bg-gray-900/50 rounded-lg'>
							<p className='text-gray-300 text-sm mb-1'>User</p>
							<p className='text-white font-semibold'>{user.name}</p>
							<p className='text-gray-400 text-sm'>{user.email}</p>
						</div>

						<div className='flex items-start gap-3 p-4 rounded-lg' style={{ backgroundColor: `${colors.warning}33`, border: `1px solid ${colors.warning}` }}>
							<WarningIcon style={{ fontSize: 20, color: colors.warning, flexShrink: 0, marginTop: 2 }} />
							<div className='text-sm text-yellow-300'>
								<p className='font-semibold mb-1'>Security Notice</p>
								<p>
									You are resetting the password for this user. The user will need to use this new password to
									log in. Make sure to communicate the new password securely.
								</p>
							</div>
						</div>

						<Input
							icon={LockIcon}
							type='password'
							placeholder='New Password'
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
						/>

						<PasswordStrengthMeter password={password} />

						<Input
							icon={LockIcon}
							type='password'
							placeholder='Confirm New Password'
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
							required
						/>

						{confirmPassword && password !== confirmPassword && (
							<p className='text-red-500 text-sm mt-1'>Passwords do not match</p>
						)}

						<div className='flex gap-3'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type='submit'
								disabled={isLoading || password !== confirmPassword || password.length < 6}
								className='flex-1 py-3 px-4 text-white font-bold rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
								style={{ backgroundColor: colors.warning }}
								onMouseEnter={(e) => !isLoading && password === confirmPassword && password.length >= 6 && (e.currentTarget.style.backgroundColor = '#e0a800')}
								onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.warning}
							>
								{isLoading ? "Resetting..." : "Reset Password"}
							</motion.button>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type='button'
								onClick={onClose}
								disabled={isLoading}
								className='px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg transition duration-200'
							>
								Cancel
							</motion.button>
						</div>
					</form>
				</motion.div>
			</div>
		</AnimatePresence>
	);
};

export default ResetPasswordModal;
