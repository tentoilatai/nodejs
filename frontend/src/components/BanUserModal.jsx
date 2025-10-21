import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CloseIcon from '@mui/icons-material/Close';
import WarningIcon from '@mui/icons-material/Warning';
import { useAdminStore } from "../store/adminStore";
import Input from "./Input";
import colors from "../styles/colors";

const BanUserModal = ({ user, onClose, onSuccess }) => {
	const { banUser, isLoading } = useAdminStore();
	const [reason, setReason] = useState("");

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!reason.trim()) {
			return;
		}
		try {
			await banUser(user._id, reason);
			onSuccess();
			onClose();
		} catch (error) {
			console.error("Error banning user:", error);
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
						<h3 className='text-2xl font-bold text-white'>Ban User</h3>
						<button onClick={onClose} className='text-gray-400 hover:text-white transition-colors' disabled={isLoading}>
							<CloseIcon style={{ fontSize: 24 }} />
						</button>
					</div>

					<form onSubmit={handleSubmit} className='p-6 space-y-6'>
						<div className='flex items-start gap-3 p-4 rounded-lg' style={{ backgroundColor: `${colors.danger}33`, border: `1px solid ${colors.danger}` }}>
							<WarningIcon style={{ fontSize: 20, color: colors.danger, flexShrink: 0, marginTop: 2 }} />
							<div className='text-sm' style={{ color: colors.danger }}>
								<p className='font-semibold mb-1'>Warning: This action will ban the user</p>
								<p>User: <span className='font-semibold'>{user.name}</span> ({user.email})</p>
								<p className='mt-2'>Banned users cannot log in or access the system until unbanned.</p>
							</div>
						</div>

						<div>
							<label className='block text-sm font-medium text-gray-300 mb-2'>
								Ban Reason <span className='text-red-500'>*</span>
							</label>
							<textarea
								value={reason}
								onChange={(e) => setReason(e.target.value)}
								placeholder='Enter the reason for banning this user...'
								maxLength={500}
								rows={4}
								required
								className='w-full px-4 py-3 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700 text-white placeholder-gray-400 transition duration-200 resize-none'
								style={{ '&:focus': { borderColor: colors.danger, outline: 'none' } }}
								onFocus={(e) => e.currentTarget.style.borderColor = colors.danger}
								onBlur={(e) => e.currentTarget.style.borderColor = ''}
							/>
							<p className='mt-1 text-xs text-gray-400'>{reason.length}/500 characters</p>
						</div>

						<div className='flex gap-3'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type='submit'
								disabled={isLoading || !reason.trim()}
								className='flex-1 py-3 px-4 text-white font-bold rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
								style={{ backgroundColor: colors.danger }}
								onMouseEnter={(e) => !isLoading && (e.currentTarget.style.backgroundColor = '#c82333')}
								onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.danger}
							>
								{isLoading ? "Banning..." : "Ban User"}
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

export default BanUserModal;
