import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CloseIcon from '@mui/icons-material/Close';
import WarningIcon from '@mui/icons-material/Warning';
import { useAdminStore } from "../store/adminStore";
import Input from "./Input";
import colors from "../styles/colors";

const DeleteUserConfirmModal = ({ user, onClose, onSuccess }) => {
	const { deleteUser, isLoading } = useAdminStore();
	const [confirmText, setConfirmText] = useState("");

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (confirmText !== "DELETE") {
			return;
		}
		try {
			await deleteUser(user._id);
			onSuccess();
			onClose();
		} catch (error) {
			console.error("Error deleting user:", error);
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
						<h3 className='text-2xl font-bold text-white'>Delete User</h3>
						<button onClick={onClose} className='text-gray-400 hover:text-white transition-colors' disabled={isLoading}>
							<CloseIcon className='w-6 h-6' />
						</button>
					</div>

					<form onSubmit={handleSubmit} className='p-6 space-y-6'>
						<div className='flex items-start gap-3 p-4 bg-red-900/20 border border-red-500/50 rounded-lg'>
							<WarningIcon className='w-5 h-5 text-red-500 flex-shrink-0 mt-0.5' />
							<div className='text-sm text-red-300'>
								<p className='font-semibold mb-1'>DANGER: This action is irreversible!</p>
								<p className='mb-2'>You are about to permanently delete:</p>
								<div className='p-2 bg-red-950/50 rounded'>
									<p className='font-semibold'>{user.name}</p>
									<p className='text-xs'>{user.email}</p>
								</div>
								<p className='mt-2'>This will:</p>
								<ul className='list-disc list-inside mt-1 space-y-1'>
									<li>Permanently delete all user data</li>
									<li>Remove all user sessions</li>
									<li>Delete user login history</li>
									<li>Remove user from all systems</li>
								</ul>
								<p className='mt-2 font-semibold'>This action cannot be undone!</p>
							</div>
						</div>

						<div>
							<label className='block text-sm font-medium text-gray-300 mb-2'>
								To confirm, type <span className='font-bold text-red-500'>DELETE</span> in the box below:
							</label>
							<Input
								icon={null}
								type='text'
								placeholder='Type DELETE to confirm'
								value={confirmText}
								onChange={(e) => setConfirmText(e.target.value)}
								required
							/>
							{confirmText && confirmText !== "DELETE" && (
								<p className='text-red-500 text-sm mt-1'>Please type DELETE exactly as shown</p>
							)}
						</div>

						<div className='flex gap-3'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type='submit'
								disabled={isLoading || confirmText !== "DELETE"}
								className='flex-1 py-3 px-4 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold rounded-lg shadow-lg hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
							>
								{isLoading ? "Deleting..." : "Delete User Permanently"}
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

export default DeleteUserConfirmModal;
