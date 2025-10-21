import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CloseIcon from '@mui/icons-material/Close';
import { useAdminStore } from "../store/adminStore";
import colors from "../styles/colors";
import Input from "./Input";
import AvatarUpload from "./AvatarUpload";

const EditUserModal = ({ user, onClose, onSuccess }) => {
	const { updateUser, isLoading } = useAdminStore();
	const [formData, setFormData] = useState({
		name: user.name || "",
		email: user.email || "",
		bio: user.bio || "",
		avatar: user.avatar || null,
	});

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleAvatarChange = (base64) => {
		setFormData({ ...formData, avatar: base64 });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			await updateUser(user._id, formData);
			onSuccess();
			onClose();
		} catch (error) {
			console.error("Error updating user:", error);
		}
	};

	return (
		<AnimatePresence>
			<div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50'>
				<motion.div
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					exit={{ opacity: 0, scale: 0.95 }}
					className='bg-gray-800 rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto'
				>
					<div className='flex items-center justify-between p-6 border-b border-gray-700'>
						<h3 className='text-2xl font-bold text-white'>Edit User</h3>
						<button onClick={onClose} className='text-gray-400 hover:text-white transition-colors' disabled={isLoading}>
							<CloseIcon style={{ fontSize: 24 }} />
						</button>
					</div>

					<form onSubmit={handleSubmit} className='p-6 space-y-6'>
						<AvatarUpload currentAvatar={formData.avatar} onAvatarChange={handleAvatarChange} />

						<Input
							icon={null}
							type='text'
							name='name'
							placeholder='Name'
							value={formData.name}
							onChange={handleChange}
							required
						/>

						<Input
							icon={null}
							type='email'
							name='email'
							placeholder='Email'
							value={formData.email}
							onChange={handleChange}
							required
						/>

						<div>
							<label className='block text-sm font-medium text-gray-300 mb-2'>Bio</label>
							<textarea
								name='bio'
								value={formData.bio}
								onChange={handleChange}
								placeholder='Bio'
								maxLength={500}
								rows={4}
								className='w-full px-4 py-3 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700 text-white placeholder-gray-400 transition duration-200 resize-none'
								style={{ '&:focus': { borderColor: colors.primary, outline: 'none' } }}
								onFocus={(e) => e.currentTarget.style.borderColor = colors.primary}
								onBlur={(e) => e.currentTarget.style.borderColor = ''}
							/>
						</div>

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
								{isLoading ? "Updating..." : "Update User"}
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

export default EditUserModal;
