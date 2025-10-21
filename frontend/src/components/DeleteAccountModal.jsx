import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CloseIcon from '@mui/icons-material/Close';
import WarningIcon from '@mui/icons-material/Warning';
import LockIcon from '@mui/icons-material/Lock';
import { useProfileStore } from "../store/profileStore";
import colors from "../styles/colors";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import Input from "./Input";

const DeleteAccountModal = ({ onClose }) => {
	const { deleteAccount, isLoading } = useProfileStore();
	const { logout } = useAuthStore();
	const navigate = useNavigate();
	const [password, setPassword] = useState("");
	const [confirmText, setConfirmText] = useState("");
	const [error, setError] = useState("");

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");

		// Validation
		if (confirmText !== "DELETE") {
			setError('Please type "DELETE" to confirm');
			return;
		}

		if (!password) {
			setError("Please enter your password");
			return;
		}

		try {
			await deleteAccount(password);
			logout();
			navigate("/login");
		} catch (error) {
			// Error is handled by store (toast notification)
			console.error("Error deleting account:", error);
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
						<div className='flex items-center gap-3'>
							<AlertTriangle className='w-6 h-6 text-red-500' />
							<h3 className='text-2xl font-bold text-white'>Delete Account</h3>
						</div>
						<button
							onClick={onClose}
							className='text-gray-400 hover:text-white transition-colors'
							disabled={isLoading}
						>
							<X className='w-6 h-6' />
						</button>
					</div>

					{/* Form */}
					<form onSubmit={handleSubmit} className='p-6 space-y-6'>
						{/* Warning */}
						<div className='p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg'>
							<p className='text-red-400 font-semibold mb-2'>⚠️ Warning: This action is irreversible!</p>
							<ul className='text-red-300 text-sm space-y-1 list-disc list-inside'>
								<li>Your account will be permanently deleted</li>
								<li>All your data will be lost</li>
								<li>You cannot undo this action</li>
								<li>All active sessions will be terminated</li>
							</ul>
						</div>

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

						{/* Confirmation text */}
						<div>
							<label className='block text-sm font-medium text-gray-300 mb-2'>
								Type <span className='font-bold text-red-400'>DELETE</span> to confirm
							</label>
							<input
								type='text'
								value={confirmText}
								onChange={(e) => {
									setConfirmText(e.target.value);
									setError("");
								}}
								placeholder='DELETE'
								className='w-full px-4 py-3 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700 focus:border-red-500 focus:ring-2 focus:ring-red-500 text-white placeholder-gray-400 transition duration-200'
								required
							/>
						</div>

						{/* Password */}
						<Input
							icon={Lock}
							type='password'
							name='password'
							placeholder='Enter your password'
							value={password}
							onChange={(e) => {
								setPassword(e.target.value);
								setError("");
							}}
							required
						/>

						{/* Buttons */}
						<div className='flex gap-3'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type='submit'
								disabled={isLoading || confirmText !== "DELETE"}
								className='flex-1 py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
							>
								{isLoading ? (
									<div className='flex items-center justify-center'>
										<div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white'></div>
									</div>
								) : (
									"Delete My Account"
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
					</form>
				</motion.div>
			</div>
		</AnimatePresence>
	);
};

export default DeleteAccountModal;
